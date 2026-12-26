import type { Metadata } from "next";
import Link from "next/link";
import { ExternalIcon, PrefChip } from "@/components/Badges";
import { Chevron } from "@/components/Chevron";
import { GuidePage } from "@/components/GuidePage";
import { IconHeading } from "@/components/IconHeading";
import { Icon, type IconName } from "@/components/Icons";
import { BulletList, Panel } from "@/components/Panel";
import { type NightRow, type NightState, nightRows } from "@/lib/night-status";
import { SEASON_LABEL } from "@/lib/season";
import { pageMetadata } from "@/lib/seo";
import { todayInTokyo } from "@/lib/site";

const title =
  "ナイター営業のスキー場【2026-27】営業期間中の所・これから始まる所";
const description =
  "関東から行けるスキー場のナイター営業を、いま営業期間中・これから始まる・延期や休業中に分けてまとめました。営業日・時間・ナイター券の料金を一覧で比べられます。";

export const metadata: Metadata = pageMetadata("/night", title, description);

// 日付とスキー場の営業状況で分け方が変わるので、1時間ごとに作り直す
export const revalidate = 3600;

const GROUPS: {
  state: NightState;
  icon: IconName;
  title: string;
  lead: string;
}[] = [
  {
    state: "now",
    icon: "moon",
    title: "いま営業期間中のナイター",
    lead: "ナイターの期間に入っているスキー場です。毎日ではない所もあるので、営業日を確かめてから出かけてください。閉まる時間が遅い順です。",
  },
  {
    state: "soon",
    icon: "calendar",
    title: "これから始まるナイター",
    lead: "始まる日が早い順です。雪の量によって延びることがあります。",
  },
  {
    state: "waiting",
    icon: "clock",
    title: "延期・休業・確認中",
    lead: "スキー場のオープンが延びている所、休業中の所、ナイターが始まったと公式サイトで確かめられていない所です。営業日や時間は、公式に出ている予定です。",
  },
  {
    state: "ended",
    icon: "moon",
    title: "今季のナイターが終わったスキー場",
    lead: "来季の参考にどうぞ。",
  },
];

export default function NightPage() {
  const groups = nightRows(todayInTokyo());
  const rows = GROUPS.flatMap((g) => groups[g.state]);
  const { now, soon } = groups;
  return (
    <GuidePage
      path="/night"
      title={title}
      lead={`ナイター営業があるスキー場${rows.length}か所を、いまの状況で分けました。いま営業期間中なのは${now.length}か所${now.length > 0 ? `（${now.map(({ r }) => r.name).join("・")}）` : ""}、これから始まるのは${soon.length}か所です。スキー場の延期や休業は、公式発表をもとに反映しています。`}
      items={rows.map(({ r }) => r)}
      prefFilter
    >
      {GROUPS.filter((g) => groups[g.state].length > 0).map((g) => (
        <section
          key={g.state}
          className="flex flex-col gap-3"
          aria-labelledby={`night-${g.state}`}
        >
          <IconHeading
            icon={g.icon}
            id={`night-${g.state}`}
            count={`${groups[g.state].length}か所`}
          >
            {g.title}
          </IconHeading>
          <p className="text-sm leading-[1.8] text-[#4B5563]">{g.lead}</p>
          <ol data-pref-list className="flex flex-col gap-3">
            {groups[g.state].map((row) => (
              <NightCard key={row.r.id} row={row} />
            ))}
          </ol>
        </section>
      ))}

      <Panel icon="sparkle" title="ナイターを楽しむコツ" tone="mist">
        <BulletList>
          <li>
            夜は昼より冷え込みます。ネックウォーマーやインナーを1枚多めに。
          </li>
          <li>
            ゴーグルは暗い場所でも見やすい、明るい色（イエローやクリア）のレンズがおすすめです。
          </li>
          <li>
            ナイター券は夕方から売り出すスキー場が多く、1日券より安く滑れます。
          </li>
          <li>
            帰りの道は凍りやすいので、スタッドレスタイヤと時間に余裕をもって。
          </li>
        </BulletList>
      </Panel>
    </GuidePage>
  );
}

const STATE_CLASS: Record<NightState, string> = {
  now: "bg-[#DCFCE7] text-[#166534]",
  soon: "bg-sky-100 text-navy-700",
  waiting: "bg-sun-100 text-sun-700",
  ended: "bg-mist text-sub",
};

function NightCard({ row: { n, r, state, label } }: { row: NightRow }) {
  const seasonNote = SEASON_LABEL[n.season].info;
  return (
    <li
      data-pref={r.prefecture}
      className="flex flex-col gap-3 rounded-xl border border-line p-4 sm:p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="flex flex-wrap items-center gap-2">
          <PrefChip prefecture={r.prefecture} />
          <Link
            href={`/resorts/${r.id}`}
            className="tlink group inline-flex items-center gap-0.5 text-base font-bold text-navy-950"
          >
            {r.name}
            <Chevron size={16} />
          </Link>
          <span
            className={`rounded-full px-2.5 py-1 text-xs font-semibold ${STATE_CLASS[state]}`}
          >
            {label}
          </span>
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-navy-950 px-3 py-1 text-sm font-bold tabular-nums text-white">
          <Icon name="moon" size={14} />
          {n.hours}
        </span>
      </div>
      <dl className="grid grid-cols-1 gap-x-6 gap-y-2 text-sm sm:grid-cols-3">
        <div>
          <dt className="text-xs text-sub">営業日</dt>
          <dd>{n.days}</dd>
        </div>
        <div>
          <dt className="text-xs text-sub">期間</dt>
          <dd className="tabular-nums">{n.period}</dd>
        </div>
        <div>
          <dt className="text-xs text-sub">ナイター券</dt>
          <dd className="tabular-nums">
            {n.price
              ? `大人 ${n.price.adult}${n.price.child ? ` / こども ${n.price.child}` : ""}`
              : "確認中"}
          </dd>
        </div>
      </dl>
      {n.hold && state === "waiting" && (
        <p className="rounded-lg bg-mist px-3 py-2 text-[13px] leading-[1.7] text-navy-950">
          {n.hold.text}（
          <a
            href={n.hold.source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="tlink [&>svg]:ml-0.5 [&>svg]:inline [&>svg]:align-[-1px]"
          >
            {n.hold.source.label}
            <ExternalIcon />
            <span className="sr-only">（新しいタブで開く）</span>
          </a>
          ・{n.hold.checkedAt.replaceAll("-", "/")}確認）
        </p>
      )}
      {(n.area || n.note) && (
        <p className="text-[13px] leading-[1.7] text-[#4B5563]">
          {[n.area && `コース：${n.area}`, n.note].filter(Boolean).join("。")}
        </p>
      )}
      <p className="flex flex-wrap items-center gap-x-3 text-xs text-sub">
        {seasonNote && (
          <span className="rounded bg-[#FFFBD1] px-1.5 py-0.5 font-semibold text-[#7A5600]">
            {seasonNote}
          </span>
        )}
        <span>
          出典：
          <a
            href={n.source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="tlink text-sub [&>svg]:ml-0.5 [&>svg]:inline [&>svg]:align-[-1px]"
          >
            {n.source.label}
            <ExternalIcon />
            <span className="sr-only">（新しいタブで開く）</span>
          </a>
        </span>
      </p>
    </li>
  );
}
