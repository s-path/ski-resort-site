import type { Metadata } from "next";
import { GuidePage } from "@/components/GuidePage";
import { IconHeading } from "@/components/IconHeading";
import type { IconName } from "@/components/Icons";
import { NightCard } from "@/components/NightCard";
import { BulletList, Panel } from "@/components/Panel";
import { type NightState, nightRows } from "@/lib/night-status";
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
