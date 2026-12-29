import type { Metadata } from "next";
import Link from "next/link";
import { GuidePage, ResortList } from "@/components/GuidePage";
import { IconHeading } from "@/components/IconHeading";
import { BulletList, Panel } from "@/components/Panel";
import { formatMinutes } from "@/lib/drive";
import {
  ONSEN_CHECKED_AT,
  type OnsenKind,
  type OnsenRow,
  onsenRows,
} from "@/lib/onsen";
import type { Resort } from "@/lib/resorts";
import { pageMetadata } from "@/lib/seo";
import { formatJaDate } from "@/lib/site";

const title = "温泉に入れるスキー場【2026-27】ゲレンデ内・すぐ隣の日帰り温泉";
const description =
  "関東から行けるスキー場のうち、センターハウスの中やゲレンデのすぐ隣で日帰り温泉に入れるところを、東京駅から車で近い順にまとめました。大人の入浴料・時間、リフト券を見せると安くなる温泉も。各スキー場・温泉の公式サイトで確認。";

export const metadata: Metadata = pageMetadata("/onsen", title, description);

// オープン予定日を過ぎたら「営業中」に切り替わるよう、6時間ごとに作り直す
export const revalidate = 21600;

const GROUPS: { kind: OnsenKind; heading: string; lead: string }[] = [
  {
    kind: "inside",
    heading: "ゲレンデの建物の中に温泉がある",
    lead: "センターハウスや日帰りスキーセンターの中にあるので、滑り終わってそのまま入れます。外に出ずに着替えまで済むのがいちばんの良さです。",
  },
  {
    kind: "next",
    heading: "ゲレンデのすぐ隣で入れる",
    lead: "ゲレンデ直結・隣のホテルの温泉や、ゲレンデから歩いてすぐの日帰り温泉です。ホテルの温泉は、日によって日帰りで入れないことがあります。",
  },
  {
    kind: "town",
    heading: "温泉街の外湯・リフト券で安くなる温泉",
    lead: "ゲレンデからは少し離れますが、温泉街の共同浴場や、リフト券を見せると入浴料が安くなる温泉です。行き方は各公式サイトで確かめてください。",
  },
];

function Sources({ row }: { row: OnsenRow }) {
  return (
    <span className="flex flex-col gap-0.5">
      {row.onsen.sources.map((s) => (
        <a
          key={s.url}
          href={s.url}
          target="_blank"
          rel="noopener noreferrer"
          className="relative z-10 self-start text-xs text-sub underline underline-offset-2 hover:text-navy-700"
        >
          出典：{s.label}
          <span className="sr-only">（新しいタブで開く）</span>
        </a>
      ))}
    </span>
  );
}

function noteFor(list: OnsenRow[]) {
  return (r: Resort) => {
    const row = list.find((x) => x.resort.id === r.id);
    if (!row) return null;
    const o = row.onsen;
    const detail = [o.adult, o.hours].filter(Boolean).join("・");
    return (
      <span className="flex flex-col gap-0.5">
        <strong className="font-bold text-navy-950">{o.name}</strong>
        {o.place && <span className="text-sm text-[#4B5563]">{o.place}</span>}
        {detail && <span className="text-xs text-sub">{detail}</span>}
        {o.perk && (
          <span className="text-xs font-semibold text-navy-700">
            特典：{o.perk}
          </span>
        )}
        {o.note && <span className="text-xs text-sub">{o.note}</span>}
        {row.minutes !== undefined && (
          <span className="text-xs text-sub">
            東京駅から車で約{formatMinutes(row.minutes)}（目安）
          </span>
        )}
        <Sources row={row} />
      </span>
    );
  };
}

export default function OnsenPage() {
  const groups = GROUPS.map((g) => ({ ...g, rows: onsenRows(g.kind) })).filter(
    (g) => g.rows.length > 0,
  );
  const all = groups.flatMap((g) => g.rows);
  const close = [
    ...(groups.find((g) => g.kind === "inside")?.rows ?? []),
    ...(groups.find((g) => g.kind === "next")?.rows ?? []),
  ];
  const minMinutes = Math.min(
    ...close.flatMap((x) => (x.minutes === undefined ? [] : [x.minutes])),
  );
  const nearest = close.filter((x) => x.minutes === minMinutes);
  const nearestText =
    nearest.length === 0
      ? ""
      : `で、東京駅から車でいちばん近いのは約${formatMinutes(minMinutes)}の${nearest
          .slice(0, 3)
          .map((x) => x.resort.name)
          .join("・")}${nearest.length > 3 ? `など${nearest.length}か所` : ""}`;
  const withPerk = all.filter((x) => x.onsen.perk).length;
  return (
    <GuidePage
      path="/onsen"
      title={title}
      lead={`滑ったあとに冷えた体を温泉で温めてから帰れるスキー場を、公式サイトで確かめて${all.length}か所まとめました。ゲレンデの建物の中か、すぐ隣で日帰り温泉に入れるのは${close.length}か所${nearestText}です。リフト券やシーズン券で入浴料が安くなる所は${withPerk}か所あります。入浴できるのは昼すぎから夕方までの所が多いので、帰る時間とあわせて確かめてください。`}
      items={all.map((x) => x.resort)}
      prefFilter
    >
      {groups.map((g) => (
        <section key={g.kind} className="flex flex-col gap-4">
          <IconHeading icon="onsen" count={`${g.rows.length}か所`}>
            {g.heading}
          </IconHeading>
          <p className="text-sm leading-[1.8] text-[#4B5563]">{g.lead}</p>
          <ResortList
            items={g.rows.map((x) => x.resort)}
            note={noteFor(g.rows)}
          />
        </section>
      ))}

      <Panel icon="sparkle" title="スキー場の温泉を使うときのコツ" tone="mist">
        <BulletList>
          <li>
            ゲレンデの温泉は、昼すぎに開いて夕方に閉まる所が多くあります。上の一覧で時間を見て、滑る時間と入る時間を先に決めておくと、入りそびれません。
          </li>
          <li>
            リフトが止まる直前は、同じことを考える人で混みます。少し早めに切り上げると、ゆっくり入れます。
          </li>
          <li>
            タオルは有料のレンタルか、持ち込みの所がほとんどです。持っていく物は
            <Link href="/gear" className="tlink font-semibold">
              持っていく小物リスト
            </Link>
            にまとめています。
          </li>
          <li>
            車で行くときは、温泉で温まったあとの雪道の運転に気をつけてください。眠くなりやすいので、休んでから出るのがおすすめです。所要時間は渋滞・積雪を含まない目安です。
          </li>
          <li>
            ゲレンデの近くに泊まって、朝も夜も温泉に入るなら
            <Link href="/stay" className="tlink font-semibold">
              泊まりで行きやすいスキー場
            </Link>
            も見てください。
          </li>
        </BulletList>
      </Panel>

      <p className="text-[11px] leading-relaxed text-muted">
        {formatJaDate(ONSEN_CHECKED_AT)}
        に各スキー場・温泉施設・ホテルの公式サイトで確かめた内容です。料金は大人1人の入浴料で、時間・休館日はスキー場の営業や貸切で変わることがあります。宿泊者しか入れないお風呂、公式で日帰り入浴やゲレンデからの近さを確かめられなかった温泉は入れていません。東京駅からの時間は地図をもとにした車の概算です。
      </p>
    </GuidePage>
  );
}
