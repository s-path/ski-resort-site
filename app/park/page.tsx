import type { Metadata } from "next";
import Link from "next/link";
import { GuidePage, ResortList } from "@/components/GuidePage";
import { IconHeading } from "@/components/IconHeading";
import { BulletList, Panel } from "@/components/Panel";
import { DRIVE_MADE_AT, formatMinutes } from "@/lib/drive";
import { PARKS_CHECKED_AT, type ParkRow, parkRows } from "@/lib/parks";
import type { Resort } from "@/lib/resorts";
import { SEASON_LABEL } from "@/lib/season";
import { pageMetadata } from "@/lib/seo";
import { formatJaDate } from "@/lib/site";

const title =
  "スノーパーク・ハーフパイプがあるスキー場【2026-27】関東から行ける・東京から近い順";
const description =
  "関東から行けるスキー場のうち、キッカーやジブなどのアイテムがあるスノーパーク、ハーフパイプがあるスキー場を、東京駅からの車の所要時間が短い順にまとめました。初心者向けのパーク、ヘルメット・使用料などの決まりも各スキー場の公式サイトで確かめて載せています。";

export const metadata: Metadata = pageMetadata("/park", title, description);

// オープン予定日を過ぎたら「営業中」に切り替わるよう、6時間ごとに作り直す
export const revalidate = 21600;

/** 東京駅からの時間で分ける区切り（分） */
const BANDS = [
  { max: 180, heading: "東京駅から3時間以内" },
  { max: 240, heading: "東京駅から3時間〜4時間" },
  { max: Infinity, heading: "東京駅から4時間超" },
] as const;

function Chip({ children, tone }: { children: string; tone: "pipe" | "easy" }) {
  return (
    <span
      className={`inline-flex items-center rounded px-1.5 py-0.5 text-[11px] font-bold ${
        tone === "pipe"
          ? "bg-[#FFF1E0] text-[#8A4B00]"
          : "bg-[#E6F2FF] text-navy-700"
      }`}
    >
      {children}
    </span>
  );
}

function noteFor(list: ParkRow[]) {
  return (r: Resort) => {
    const row = list.find((x) => x.resort.id === r.id);
    if (!row) return null;
    const p = row.park;
    const season = SEASON_LABEL[p.season].info;
    return (
      <span className="flex flex-col gap-1">
        <span className="flex flex-wrap items-center gap-1.5">
          {p.halfpipe && <Chip tone="pipe">ハーフパイプ</Chip>}
          {p.beginner && <Chip tone="easy">初心者向けパーク</Chip>}
          <span>
            <span className="font-bold text-navy-950">
              東京駅から約{formatMinutes(row.minutes)}
            </span>
            {row.exit ? `（${row.exit}で降りる）` : "（一般道）"}
          </span>
        </span>
        <span className="text-xs text-[#4B5563]">
          <span className="font-semibold text-navy-950">
            {p.parks.join("・")}
          </span>
          ：{p.features}
        </span>
        {p.springOnly && (
          <span className="text-xs font-semibold text-[#8A4B00]">
            春だけのパーク（{p.springOnly}）
          </span>
        )}
        {p.halfpipe && (
          <span className="text-xs text-sub">
            {p.halfpipe}
            {p.season === "previous" ? "（昨季の情報）" : ""}
          </span>
        )}
        {p.beginner && (
          <span className="text-xs text-sub">初心者向け：{p.beginner}</span>
        )}
        {p.rules && <span className="text-xs text-sub">決まり：{p.rules}</span>}
        <a
          href={p.source.url}
          target="_blank"
          rel="noopener noreferrer"
          className="relative z-10 self-start text-xs text-sub underline underline-offset-2 hover:text-navy-700"
        >
          出典：{p.source.label}
          {season ? `（${season}）` : ""}
          <span className="sr-only">（新しいタブで開く）</span>
        </a>
      </span>
    );
  };
}

export default function ParkPage() {
  const all = parkRows();
  const winter = all.filter((x) => !x.park.springOnly);
  const spring = all.filter((x) => x.park.springOnly);
  const groups = BANDS.map((b, i) => ({
    ...b,
    items: winter.filter(
      (x) => x.minutes <= b.max && (i === 0 || x.minutes > BANDS[i - 1].max),
    ),
  })).filter((g) => g.items.length > 0);
  const pipes = winter.filter((x) => x.park.halfpipe);
  const easy = winter.filter((x) => x.park.beginner);
  const within3h = winter.filter((x) => x.minutes <= 180);
  const nearest = winter[0];
  return (
    <GuidePage
      path="/park"
      title={title}
      lead={`関東から行けるスキー場のうち、公式サイトでスノーパーク（キッカーやジブなどのアイテムがあるエリア）を確かめられた${winter.length}か所を、東京駅から車で行くときの所要時間が短い順に並べました。ハーフパイプがあるのは${pipes.length}か所、初心者向けのパークがあるのは${easy.length}か所です。3時間以内で行けるのは${within3h.length}か所${nearest ? `で、いちばん近いのは${nearest.resort.name}（約${formatMinutes(nearest.minutes)}）` : ""}です。時間は渋滞や雪道を含まない目安です。`}
      items={all.map((x) => x.resort)}
      prefFilter
    >
      <Panel icon="sparkle" title="パークを選ぶときのポイント" tone="mist">
        <BulletList>
          <li>
            はじめてなら、小さなキッカーやワイドなボックスが並ぶ「初心者向けパーク」があるスキー場が安心です。一覧では
            <strong className="font-bold">初心者向けパーク</strong>
            の印を付けています。
          </li>
          <li>
            ハーフパイプがあるのは
            {pipes.map((x) => x.resort.name).join("・")}
            です。パイプは雪が十分に積もってから作るので、使えるようになるのはスキー場のオープンより後になることが多いです。
          </li>
          <li>
            パークで練習する技は
            <Link href="/tricks" className="tlink font-semibold">
              スノーボードの技の一覧
            </Link>
            にまとめています。ヘルメットやプロテクターなどの持ち物は
            <Link href="/gear" className="tlink font-semibold">
              持っていく小物リスト
            </Link>
            も見てください。
          </li>
        </BulletList>
      </Panel>

      {groups.map((g) => (
        <section key={g.heading} className="flex flex-col gap-4">
          <IconHeading icon="sparkle" count={`${g.items.length}か所`}>
            {g.heading}
          </IconHeading>
          <ResortList
            items={g.items.map((x) => x.resort)}
            note={noteFor(g.items)}
          />
        </section>
      ))}

      {spring.length > 0 && (
        <section className="flex flex-col gap-4">
          <IconHeading icon="sun" count={`${spring.length}か所`}>
            春だけのパーク
          </IconHeading>
          <ResortList
            items={spring.map((x) => x.resort)}
            note={noteFor(spring)}
          />
        </section>
      )}

      <Panel icon="clock" title="出かける前に知っておきたいこと">
        <BulletList>
          <li>
            パークはゲレンデに雪がそろってから作ります。オープン直後や雪の少ない時期は、パークがまだない・アイテムが少ないことがよくあります。行く前に各スキー場の公式サイトで、その日のパークの状況を確かめてください。
          </li>
          <li>
            アイテムの種類や大きさは、積雪やシーズンの時期で変わります。この一覧のアイテムは公式の紹介ページに書かれているもので、年の書かれていないページは「今季分か未確認」、昨季の配置図しかないものは「昨季の情報」と出典の横に書いています。
          </li>
          <li>
            ヘルメットの着用・事前の申し込み・別途の使用料が必要なパークや、レンタルの板では入れないパークもあります（一覧の「決まり」）。ほかのスキー場でも、ヘルメットとプロテクターは着けておくと安心です。
          </li>
          <li>
            アイテムに入る前は、前の人が着地して抜けたのを確かめ、着地のあたりで止まらないようにしましょう。はじめての日は、まず横からほかの人の滑り方を見てから入ると流れがつかめます。
          </li>
          <li>
            時間は東京駅を出発して、高速道路を渋滞なしで走ったときの目安です。土日の朝夕は1〜2時間ほど余裕をみて、スタッドレスタイヤかチェーンを必ず用意してください（
            <Link href="/near-tokyo" className="tlink font-semibold">
              東京から近いスキー場
            </Link>
            ）。
          </li>
        </BulletList>
      </Panel>

      <p className="text-xs leading-[1.7] text-sub">
        パーク・ハーフパイプの情報は、{formatJaDate(PARKS_CHECKED_AT)}
        に各スキー場の公式サイトで確かめたものです。公式サイトでパークを確かめられなかったスキー場は入っていません。所要時間は地図をもとにした概算（
        {formatJaDate(DRIVE_MADE_AT)}
        作成）で、渋滞・積雪・チェーン規制は含みません。
      </p>
    </GuidePage>
  );
}
