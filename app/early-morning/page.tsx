import type { Metadata } from "next";
import Link from "next/link";
import { GuidePage, ResortList } from "@/components/GuidePage";
import { IconHeading } from "@/components/IconHeading";
import { BulletList, Panel } from "@/components/Panel";
import {
  hoursText,
  LIFT_HOURS,
  type LiftHours,
  liftHoursByStart,
  minutesOf,
} from "@/lib/lift-hours";
import { getResort, type Resort } from "@/lib/resorts";
import { pageMetadata } from "@/lib/seo";
import { formatJaDate } from "@/lib/site";

const title = "朝早く滑れるスキー場【リフト営業時間一覧 2026-27】7時・8時から";
const description =
  "関東から行けるスキー場のリフト営業時間を、朝の営業開始が早い順にまとめました。土日祝は7時・8時から滑れるスキー場も。平日との違い、営業終了の時間も各スキー場の公式サイトで確認。";

export const metadata: Metadata = pageMetadata(
  "/early-morning",
  title,
  description,
);

export const revalidate = 21600;

const resortsOf = (list: LiftHours[]): Resort[] =>
  list.flatMap((h) => {
    const r = getResort(h.resortId);
    return r ? [r] : [];
  });

function noteFor(list: LiftHours[]) {
  return (r: Resort) => {
    const h = list.find((x) => x.resortId === r.id);
    if (!h) return null;
    return (
      <span className="flex flex-col gap-0.5">
        <strong className="font-bold text-navy-950">{hoursText(h)}</strong>
        {(h.period || h.note) && (
          <span className="text-xs text-sub">
            {[h.period, h.note].filter(Boolean).join("。")}
          </span>
        )}
        <a
          href={h.source.url}
          target="_blank"
          rel="noopener noreferrer"
          className="relative z-10 self-start text-xs text-sub underline underline-offset-2 hover:text-navy-700"
        >
          出典：{h.source.label}
          <span className="sr-only">（新しいタブで開く）</span>
        </a>
      </span>
    );
  };
}

export default function EarlyMorningPage() {
  const sorted = liftHoursByStart();
  const groups = [
    {
      id: "before8",
      heading: "土日祝は8時より前から滑れるスキー場",
      items: sorted.filter((h) => minutesOf(h.holidayStart) < 8 * 60),
    },
    {
      id: "at8",
      heading: "土日祝は8時から滑れるスキー場",
      items: sorted.filter((h) => minutesOf(h.holidayStart) === 8 * 60),
    },
    {
      id: "after8",
      heading: "8時半以降に営業を始めるスキー場",
      items: sorted.filter((h) => minutesOf(h.holidayStart) > 8 * 60),
    },
  ].filter((g) => g.items.length > 0);
  const early = sorted.filter((h) => minutesOf(h.holidayStart) <= 8 * 60);
  const weekdayLater = LIFT_HOURS.filter(
    (h) => h.weekdayStart !== h.holidayStart,
  ).length;
  const first = sorted[0];
  const firstName = first ? getResort(first.resortId)?.name : undefined;
  return (
    <GuidePage
      path="/early-morning"
      title={title}
      lead={`公式サイトでリフトの営業時間を確かめられた${LIFT_HOURS.length}か所のうち、土日祝に8時までに営業を始めるのは${early.length}か所です。${firstName && first ? `いちばん早いのは${firstName}（土日祝${first.holidayStart}から）。` : ""}${weekdayLater}か所は平日の営業開始が土日祝より15分〜1時間半遅いので、平日に行くときは時間に気をつけてください。`}
      items={resortsOf(sorted)}
      prefFilter
    >
      {groups.map((g) => (
        <section key={g.id} className="flex flex-col gap-4">
          <IconHeading icon="clock" count={`${g.items.length}か所`}>
            {g.heading}
          </IconHeading>
          <ResortList items={resortsOf(g.items)} note={noteFor(g.items)} />
        </section>
      ))}

      <Panel icon="sun" title="朝イチに滑るなら" tone="mist">
        <BulletList>
          <li>
            朝いちばんは、夜のうちに整えたばかりのゲレンデ（圧雪したての斜面）を滑れます。混む前に何本も滑れるのも朝の良いところです。
          </li>
          <li>
            リフト券の売り場は、リフトの営業開始より少し前に開くスキー場が多いです。Webで先に買っておけば、窓口に並ばずにすみます。お得な買い方は
            <Link href="/early-bird" className="tlink font-semibold">
              早割リフト券まとめ
            </Link>
            で比べられます。
          </li>
          <li>
            土日祝は駐車場が早い時間に埋まるスキー場があります。駐車場の料金は
            <Link href="/parking" className="tlink font-semibold">
              駐車場が無料のスキー場
            </Link>
            、夜まで滑るなら
            <Link href="/night" className="tlink font-semibold">
              ナイター営業のスキー場
            </Link>
            も見てください。
          </li>
        </BulletList>
      </Panel>

      <p className="text-[11px] leading-relaxed text-muted">
        {formatJaDate(LIFT_HOURS[0].checkedAt)}
        に各スキー場の公式サイトで確認した、今季のメインの期間のリフト営業時間です。初滑りや春の期間、天候で変わることがあります。公式サイトで営業時間を確かめられなかったスキー場は入っていません。
      </p>
    </GuidePage>
  );
}
