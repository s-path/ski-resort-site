import type { Metadata } from "next";
import Link from "next/link";
import { GuidePage, ResortList } from "@/components/GuidePage";
import { IconHeading } from "@/components/IconHeading";
import { BulletList, Panel } from "@/components/Panel";
import { getResort, type Resort } from "@/lib/resorts";
import {
  endText,
  SEASON_END,
  type SeasonEnd,
  seasonEndGroups,
} from "@/lib/season-end";
import { pageMetadata } from "@/lib/seo";
import { formatJaDate } from "@/lib/site";

const title = "春スキーはいつまで？GWまで滑れるスキー場【2026-27 営業終了日】";
const description =
  "関東から行けるスキー場の今季（2026-27）の営業終了（予定）日を、ゴールデンウィーク（5月）まで・4月まで・3月までに分けてまとめました。日付は各スキー場の公式サイトで確認。";

export const metadata: Metadata = pageMetadata("/spring", title, description);

export const revalidate = 21600;

const resortsOf = (list: SeasonEnd[]): Resort[] =>
  list.flatMap((s) => {
    const r = getResort(s.resortId);
    return r ? [r] : [];
  });

function noteFor(list: SeasonEnd[]) {
  return (r: Resort) => {
    const s = list.find((x) => x.resortId === r.id);
    if (!s) return null;
    return (
      <span className="flex flex-col gap-0.5">
        <span>
          <strong className="font-bold text-navy-950">{endText(s)}</strong>
          {s.area && `（${s.area}）`}
        </span>
        {s.note && <span className="text-xs text-sub">{s.note}</span>}
        <a
          href={s.source.url}
          target="_blank"
          rel="noopener noreferrer"
          className="relative z-10 self-start text-xs text-sub underline underline-offset-2 hover:text-navy-700"
        >
          出典：{s.source.label}
          <span className="sr-only">（新しいタブで開く）</span>
        </a>
      </span>
    );
  };
}

export default function SpringPage() {
  const groups = seasonEndGroups();
  const may = groups.find((g) => g.id === "may")?.items ?? [];
  const latest = SEASON_END.filter((s) => s.endDate).sort((a, b) =>
    (b.endDate ?? "").localeCompare(a.endDate ?? ""),
  )[0];
  const latestName = latest ? getResort(latest.resortId)?.name : undefined;
  return (
    <GuidePage
      path="/spring"
      title={title}
      lead={`公式サイトで今季の営業終了（予定）日を確かめられた${SEASON_END.length}か所のうち、ゴールデンウィーク（5月）まで営業する予定なのは${may.length}か所です。${latestName && latest?.endDate ? `いちばん遅くまで滑れるのは${latestName}（${endText(latest)}）。` : ""}標高の高いスキー場ほど遅くまで営業する傾向があり、湯沢・みなかみの多くは3月末〜4月上旬に営業を終えます。`}
      items={resortsOf(SEASON_END)}
      prefFilter
    >
      {groups.map((g) => (
        <section key={g.id} className="flex flex-col gap-4">
          <IconHeading icon="calendar" count={`${g.items.length}か所`}>
            {g.heading}
          </IconHeading>
          <ResortList items={resortsOf(g.items)} note={noteFor(g.items)} />
        </section>
      ))}

      <Panel icon="sun" title="春スキーで気をつけること" tone="mist">
        <BulletList>
          <li>
            営業終了日は「予定」です。雪が少ないと早く終わり、多いと延びることがあります。出かける前に各スキー場の公式サイトで確かめてください。
          </li>
          <li>
            春は山麓のゲレンデから先に営業を終え、山頂付近だけの営業になるスキー場が多いです。滑れるコースが減るので、ゲレンデ情報も見ておくと安心です。
          </li>
          <li>
            雪がやわらかく重くなるので、午前中のほうが滑りやすい日が多いです。日差しが強いので、日焼け止めとゴーグル（またはサングラス）を忘れずに。持ち物は
            <Link href="/gear" className="tlink font-semibold">
              持っていく小物リスト
            </Link>
            にまとめています。
          </li>
          <li>
            3月下旬からリフト券が安くなる「春料金」のスキー場もあります。料金は
            <Link href="/tickets" className="tlink font-semibold">
              リフト券の料金比較
            </Link>
            で比べられます。
          </li>
        </BulletList>
      </Panel>

      <p className="text-[11px] leading-relaxed text-muted">
        {formatJaDate(SEASON_END[0].checkedAt)}
        に各スキー場の公式サイトで確認した、今季（2026-27）の営業期間の予定です。公式サイトで営業終了日を確かめられなかったスキー場は入っていません。
      </p>
    </GuidePage>
  );
}
