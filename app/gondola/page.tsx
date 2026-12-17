import type { Metadata } from "next";
import Link from "next/link";
import { GuidePage, ResortList } from "@/components/GuidePage";
import { IconHeading } from "@/components/IconHeading";
import { BulletList, Panel } from "@/components/Panel";
import { DRIVE_MADE_AT, driveFrom, formatMinutes } from "@/lib/drive";
import { NO_VALUE, type Resort, resorts } from "@/lib/resorts";
import { pageMetadata } from "@/lib/seo";
import { formatJaDate } from "@/lib/site";

const title =
  "ゴンドラ・ロープウェイがあるスキー場【2026-27】関東から行ける・東京から近い順";
const description =
  "関東から行けるスキー場のうち、ゴンドラやロープウェイがあるスキー場を東京駅からの車の所要時間が短い順にまとめました。3時間以内・3〜4時間・4時間超に分け、ゴンドラかロープウェイか、最長滑走距離、新幹線の駅から近いスキー場も一覧で比べられます。";

export const metadata: Metadata = pageMetadata("/gondola", title, description);

// オープン予定日を過ぎたら「営業中」に切り替わるよう、6時間ごとに作り直す
export const revalidate = 21600;

type Kind = "ゴンドラ" | "ロープウェイ";

/** 東京駅からの時間で分ける区切り（分） */
const BANDS = [
  { max: 180, heading: "東京駅から3時間以内" },
  { max: 240, heading: "東京駅から3時間〜4時間" },
  { max: Infinity, heading: "東京駅から4時間超" },
] as const;

type Row = {
  resort: Resort;
  kinds: Kind[];
  minutes: number;
  exit?: string;
  /** ゴンドラ・ロープウェイについてサイトのデータにある項目（例：「ロープウェイ 166人乗り」） */
  facts: string[];
  /** 最長滑走距離（サイトのデータにあれば） */
  longest?: string;
};

const LIFT_WORD = /ゴンドラ|ロープウェ|ドラゴンドラ/;
const LONGEST_LABEL = /最長滑走|ロングラン|ダウンヒル/;

const hasValue = (v: string) => v !== "" && !v.includes(NO_VALUE);

function factsOf(r: Resort): string[] {
  const out = new Set<string>();
  for (const s of [...(r.detail?.specs ?? []), ...r.stats]) {
    if (LIFT_WORD.test(s.label) && hasValue(s.value)) {
      out.add(`${s.label} ${s.value}`);
    }
  }
  for (const l of r.detail?.lifts ?? []) {
    if (LIFT_WORD.test(l.label)) {
      out.add(l.count > 1 ? `${l.label} ${l.count}基` : l.label);
    }
  }
  return [...out];
}

function longestOf(r: Resort): string | undefined {
  const s = [...(r.detail?.specs ?? []), ...r.stats].find(
    (x) => LONGEST_LABEL.test(x.label) && hasValue(x.value),
  );
  return s ? `${s.label} ${s.value}` : undefined;
}

function rows(): Row[] {
  return resorts
    .filter((r) => r.status !== "closed")
    .flatMap((r) => {
      const kinds = (["ゴンドラ", "ロープウェイ"] as const).filter((k) =>
        r.tags.includes(k),
      );
      if (kinds.length === 0) return [];
      const d = driveFrom(r, "tokyo");
      if (!d) return [];
      return [
        {
          resort: r,
          kinds: [...kinds],
          minutes: d.minutes,
          exit: d.estimate.highway?.exit,
          facts: factsOf(r),
          longest: longestOf(r),
        },
      ];
    })
    .sort(
      (a, b) =>
        a.minutes - b.minutes ||
        a.resort.name.localeCompare(b.resort.name, "ja"),
    );
}

function KindChip({ kind }: { kind: Kind }) {
  return (
    <span
      className={`inline-flex items-center rounded px-1.5 py-0.5 text-[11px] font-bold ${
        kind === "ロープウェイ"
          ? "bg-[#FFF1E0] text-[#8A4B00]"
          : "bg-[#E6F2FF] text-navy-700"
      }`}
    >
      {kind}
    </span>
  );
}

function noteFor(list: Row[]) {
  return (r: Resort) => {
    const row = list.find((x) => x.resort.id === r.id);
    if (!row) return null;
    const extra = [...row.facts, row.longest].filter(Boolean).join("・");
    return (
      <span className="flex flex-col gap-1">
        <span className="flex flex-wrap items-center gap-1.5">
          {row.kinds.map((k) => (
            <KindChip key={k} kind={k} />
          ))}
          <span>
            <span className="font-bold text-navy-950">
              東京駅から約{formatMinutes(row.minutes)}
            </span>
            {row.exit ? `（${row.exit}で降りる）` : "（一般道）"}
          </span>
        </span>
        {extra && <span className="text-xs text-sub">{extra}</span>}
      </span>
    );
  };
}

export default function GondolaPage() {
  const all = rows();
  const groups = BANDS.map((b, i) => ({
    ...b,
    items: all.filter(
      (x) => x.minutes <= b.max && (i === 0 || x.minutes > BANDS[i - 1].max),
    ),
  })).filter((g) => g.items.length > 0);
  const ropeway = all.filter((x) => x.kinds.includes("ロープウェイ")).length;
  const gondola = all.filter((x) => x.kinds.includes("ゴンドラ")).length;
  const within3h = all.filter((x) => x.minutes <= 180);
  const nearest = all[0];
  const byTrain = all.filter((x) => x.resort.tags.includes("新幹線で行ける"));
  const spring = all.filter((x) => x.resort.tags.includes("春スキー")).length;
  return (
    <GuidePage
      path="/gondola"
      title={title}
      lead={`関東から行けるスキー場のうち、ゴンドラかロープウェイがある${all.length}か所を、東京駅から車で行くときの所要時間が短い順に並べました（ゴンドラ${gondola}か所・ロープウェイ${ropeway}か所。両方あるスキー場は両方に数えています）。3時間以内で行けるのは${within3h.length}か所${nearest ? `で、いちばん近いのは${nearest.resort.name}（約${formatMinutes(nearest.minutes)}）` : ""}です。時間は渋滞や雪道を含まない目安です。`}
      items={all.map((x) => x.resort)}
      prefFilter
    >
      <Panel
        icon="sparkle"
        title="ゴンドラ・ロープウェイがあると何がいい？"
        tone="mist"
      >
        <BulletList>
          <li>
            屋根のある箱に座って上がれるので、吹雪の日や寒い日でも体が冷えにくく、移動中に休めます。リフトが苦手な子どもや初心者も乗りやすい乗り物です。
          </li>
          <li>
            標高の高いところまで一気に上がれるので、山頂から麓まで長く滑れるスキー場が多くなります。長いコースだけを比べるなら
            <Link href="/long-run" className="tlink font-semibold">
              ロングコースがあるスキー場
            </Link>
            も見てください。
          </li>
          <li>
            上のほうは雪がよく残るため、この一覧の{all.length}か所のうち{spring}
            か所は春スキーもできるスキー場です（
            <Link href="/spring" className="tlink font-semibold">
              春スキー・いつまで滑れる？
            </Link>
            ）。
          </li>
        </BulletList>
      </Panel>

      {groups.map((g) => (
        <section key={g.heading} className="flex flex-col gap-4">
          <IconHeading icon="gondola" count={`${g.items.length}か所`}>
            {g.heading}
          </IconHeading>
          <ResortList
            items={g.items.map((x) => x.resort)}
            note={noteFor(g.items)}
          />
        </section>
      ))}

      {byTrain.length > 0 && (
        <Panel icon="train" title="車がなくても行きやすいスキー場">
          <p className="text-sm leading-[1.8] text-[#4B5563]">
            {byTrain.map((x) => x.resort.name).join("・")}
            は、新幹線の駅から近く、車がなくてもゴンドラ・ロープウェイに乗れます。ほかの電車で行けるスキー場は
            <Link href="/train" className="tlink font-semibold">
              電車で行けるスキー場
            </Link>
            にまとめています。
          </p>
        </Panel>
      )}

      <Panel icon="clock" title="乗る前に知っておきたいこと">
        <BulletList>
          <li>
            ゴンドラ・ロープウェイは強風や雷で止まることがあります。止まると山頂側のコースに行けなくなるので、風の強い予報の日は各スキー場の公式サイトで運行状況を確かめてから出かけてください。
          </li>
          <li>
            スキー場のオープンより遅れて動き出すゴンドラや、スキー営業の前に観光営業だけ始めるロープウェイもあります。一覧の「オープン」の日付と、各スキー場のページの営業状況を確かめてください。
          </li>
          <li>
            朝いちばんと、帰りに下りのゴンドラを使う夕方は乗り場が混みやすくなります。山頂に上がってからのコースが中級以上だけのスキー場もあるので、初心者はゲレンデマップでコースを確かめてから乗りましょう。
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
        ゴンドラ・ロープウェイの有無・最長滑走距離は、このサイトのスキー場データから出しています。運行状況や営業時間は各スキー場の公式サイトで確かめてください。所要時間は地図をもとにした概算（
        {formatJaDate(DRIVE_MADE_AT)}
        作成）で、渋滞・積雪・チェーン規制は含みません。
      </p>
    </GuidePage>
  );
}
