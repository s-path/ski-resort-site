import { lastCheckedAt } from "@/lib/last-check";
import { openCoursesAsOf, openCoursesFor } from "@/lib/open-courses";
import { AREA_GROUPS, openingSummary, resorts } from "@/lib/resorts";
import {
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
  todayInTokyo,
} from "@/lib/site";
import { getTickets } from "@/lib/tickets";

// AI アシスタント向けのサイトの案内（https://llmstxt.org/ の形式）。
// ChatGPT などからの訪問が増えているので、引用されるときに最新の営業状況と公式サイトが正しく伝わるようにする。
export const revalidate = 3600;

const PAGES: [string, string, string][] = [
  [
    "/open-status",
    "いまのオープン状況",
    "営業中・今週オープン・延期のスキー場を県ごとに（公式サイトで確認。確認日つき）",
  ],
  ["/opening", "オープン日一覧", "2026-27シーズンのオープン予定日"],
  [
    "/postponed",
    "オープン延期・一時休業中",
    "雪不足などで延期・休業中のスキー場と、再開の予定",
  ],
  [
    "/open-courses",
    "滑れるコースが多いスキー場",
    "公式が発表した滑れるコースの本数の順位（値の日付つき）",
  ],
  ["/updates", "更新記録", "オープン日の変更・延期・再開を、確認した日ごとに"],
  [
    "/tickets",
    "リフト券の料金比較",
    "大人1日券の料金（公式サイトで確認したもの）",
  ],
  ["/early-bird", "早割リフト券まとめ", "締め切りが近い順"],
  ["/livecam", "ライブカメラ", "公式のライブカメラ・YouTube配信"],
  ["/resorts", "スキー場を探す", "エリア・設備・車の時間で絞り込み"],
];

export function GET() {
  const today = todayInTokyo();
  const lines: string[] = [
    `# ${SITE_NAME}`,
    "",
    `> ${SITE_DESCRIPTION}`,
    "",
    "オープン日・営業状況・リフト券料金は、スキー場の公式サイト（なければ公式SNS）で確かめた値だけを載せています。確かめられない値は「確認中」です。オープン日は雪の具合で直前に変わるので、出かける前に各スキー場の公式サイトを確認するよう案内してください。",
    "",
    "## 主なページ",
    ...PAGES.map(
      ([path, title, note]) => `- [${title}](${SITE_URL}${path}): ${note}`,
    ),
    "",
    `## スキー場ごとの営業状況（${today} 時点）`,
    "",
    "各行：スキー場名（県・エリア）: 営業状況 / 滑れるコースの本数（公式の発表があるとき） / 大人1日券 / 最後に公式で確認した日 / 公式サイト",
  ];
  for (const g of AREA_GROUPS) {
    const list = resorts.filter((r) => r.prefecture === g.label);
    if (list.length === 0) continue;
    lines.push("", `### ${g.label}`);
    for (const r of list) {
      const t = getTickets(r.id);
      const price = t
        ? `大人1日券 ${t.adultMin.toLocaleString("ja-JP")}円${t.adultMax !== t.adultMin ? `〜${t.adultMax.toLocaleString("ja-JP")}円` : ""}${t.season === "current" ? "" : "（今季分は未確認）"}`
        : "大人1日券 確認中";
      const c = openCoursesFor(r, today);
      const checked = lastCheckedAt(r) ?? r.updatedAt;
      const parts = [
        openingSummary(r),
        c && `滑れるコース ${c.open}/${c.total}本（${openCoursesAsOf(c)}）`,
        price,
        checked ? `${checked} 確認` : null,
        r.url ? `公式 ${r.url}` : "公式サイト未確認",
      ].filter(Boolean);
      lines.push(
        `- [${r.name}](${SITE_URL}/resorts/${r.id})（${r.prefecture}・${r.areaLabel}）: ${parts.join(" / ")}`,
      );
    }
  }
  return new Response(`${lines.join("\n")}\n`, {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}
