import type { Metadata } from "next";
import Link from "next/link";
import { ExternalIcon } from "@/components/Badges";
import { GuidePage, ResortList } from "@/components/GuidePage";
import { IconHeading } from "@/components/IconHeading";
import { BulletList, Panel } from "@/components/Panel";
import { driveFrom, formatMinutes } from "@/lib/drive";
import {
  type GelandeSnow,
  type Resort,
  resorts,
  SNOW_MAX_AGE_DAYS,
} from "@/lib/resorts";
import { pageMetadata } from "@/lib/seo";
import { formatJaDate, todayInTokyo } from "@/lib/site";

const title = "積雪が多いスキー場ランキング【2026-27】公式発表のゲレンデ積雪";
const description =
  "関東から行けるスキー場を、各スキー場の公式サイトが発表しているゲレンデの積雪が多い順に並べました。山頂・山麓の積雪、発表の時刻、東京駅から車で行く時間の目安も比べられます。積雪は公式で確かめた値だけで、3日より古い値は出しません。";

export const metadata: Metadata = pageMetadata(
  "/snow-depth",
  title,
  description,
);

// 毎朝の確認で積雪が更新されたらすぐ出るよう、1時間ごとに作り直す
export const revalidate = 3600;

/** 積雪で分ける区切り（cm 以上） */
const BANDS = [
  { min: 100, heading: "積雪100cm以上" },
  { min: 50, heading: "積雪50〜99cm" },
  { min: 0, heading: "積雪50cm未満" },
] as const;

type Row = { resort: Resort; snow: GelandeSnow; max: number };

/** いちばん多い地点の積雪（cm） */
function maxDepth(s: GelandeSnow): number {
  const values = [s.top, s.base, s.depth].filter(
    (v): v is number => v !== undefined,
  );
  return values.length > 0 ? Math.max(...values) : 0;
}

function rows(): Row[] {
  return resorts
    .filter((r) => r.status !== "closed")
    .flatMap((r) => {
      const snow = r.snow;
      if (!snow) return [];
      return [{ resort: r, snow, max: maxDepth(snow) }];
    })
    .filter((x) => x.max > 0)
    .sort(
      (a, b) =>
        b.max - a.max ||
        (b.snow.base ?? b.snow.depth ?? 0) -
          (a.snow.base ?? a.snow.depth ?? 0) ||
        a.resort.name.localeCompare(b.resort.name, "ja"),
    );
}

/** "2026-12-24T07:45" → "12/24 7:45" */
function shortDateTime(iso: string) {
  const [date, time = ""] = iso.split("T");
  const [, m, d] = date.split("-").map(Number);
  const [h, min] = time.split(":");
  return time ? `${m}/${d} ${Number(h)}:${min}` : `${m}/${d}`;
}

function depthText(s: GelandeSnow) {
  if (s.top !== undefined && s.base !== undefined)
    return `山頂 ${s.top}cm・山麓 ${s.base}cm`;
  if (s.top !== undefined) return `山頂 ${s.top}cm`;
  if (s.base !== undefined) return `山麓 ${s.base}cm`;
  return `積雪 ${s.depth}cm`;
}

function noteFor(list: Row[], all: Row[]) {
  return (r: Resort) => {
    const row = list.find((x) => x.resort.id === r.id);
    if (!row) return null;
    const rank = all.findIndex((x) => x.max === row.max) + 1;
    const tokyo = driveFrom(r, "tokyo");
    const s = row.snow;
    return (
      <span className="flex flex-col gap-0.5">
        <span>
          <span className="font-bold text-navy-950">
            {rank}位　{depthText(s)}
          </span>
        </span>
        <span className="text-xs text-sub">
          {s.observedAt
            ? `公式の発表 ${shortDateTime(s.observedAt)}`
            : `${shortDateTime(s.checkedAt)}に確認`}
          {tokyo && `・東京駅から車で約${formatMinutes(tokyo.minutes)}`}
        </span>
        {/* 行全体がスキー場ページへのリンクなので、出典のリンクは上に重ねる */}
        <a
          href={s.source.url}
          target="_blank"
          rel="noopener noreferrer"
          className="tlink relative z-10 inline-flex w-fit items-center gap-1 text-xs font-semibold text-navy-700"
        >
          出典：{s.source.label}
          <ExternalIcon />
          <span className="sr-only">（新しいタブで開く）</span>
        </a>
      </span>
    );
  };
}

export default function SnowDepthPage() {
  const today = todayInTokyo();
  const all = rows();
  const groups = BANDS.map((b, i) => ({
    ...b,
    items: all.filter(
      (x) => x.max >= b.min && (i === 0 || x.max < BANDS[i - 1].min),
    ),
  })).filter((g) => g.items.length > 0);
  const top = all[0];
  const topNames = top
    ? all
        .filter((x) => x.max === top.max)
        .map((x) => x.resort.name)
        .join("・")
    : "";
  const over50 = all.filter((x) => x.max >= 50).length;
  const latestCheck = all
    .map((x) => x.snow.checkedAt.slice(0, 10))
    .sort()
    .at(-1);
  return (
    <GuidePage
      path="/snow-depth"
      title={title}
      lead={
        all.length > 0
          ? `各スキー場の公式サイトが発表しているゲレンデの積雪を、多い順に並べました。いま積雪を確かめられているのは${all.length}か所で、いちばん多いのは${topNames}（${top.max}cm）。50cm以上は${over50}か所です。積雪はコースの一番多い地点の値で並べています。積雪が多くても全部のコースが滑れるとは限らないので、出かける前に公式のゲレンデ情報も確かめてください。`
          : "各スキー場の公式サイトが発表しているゲレンデの積雪を、多い順に並べるページです。いまは確かめられた新しい積雪がありません。各スキー場の公式サイトで確認してください。"
      }
      items={all.map((x) => x.resort)}
      prefFilter={all.length > 0}
      note={
        <>
          {latestCheck && (
            <>
              <time dateTime={latestCheck}>{formatJaDate(latestCheck)}</time>
              時点の公式発表。
            </>
          )}
          積雪は朝と昼で変わるので、出かける前に各スキー場の公式サイトで確認してください。
        </>
      }
    >
      {groups.map((g) => (
        <section key={g.heading} className="flex flex-col gap-4">
          <IconHeading icon="snow" count={`${g.items.length}か所`}>
            {g.heading}
          </IconHeading>
          <ResortList
            items={g.items.map((x) => x.resort)}
            note={noteFor(g.items, all)}
          />
        </section>
      ))}

      {all.length === 0 && (
        <p className="rounded-xl border border-line p-5 text-sm leading-[1.8] text-[#4B5563]">
          {formatJaDate(today)}
          時点で、公式サイトで確かめられた{SNOW_MAX_AGE_DAYS}
          日以内の積雪はありません。営業しているスキー場は
          <Link href="/open-status" className="tlink font-semibold">
            いまのオープン状況
          </Link>
          で確かめられます。
        </p>
      )}

      <Panel icon="sparkle" title="積雪の数字の見方" tone="mist">
        <BulletList>
          <li>
            「山頂」「山麓」は、スキー場が発表している上と下の地点の積雪です。標高が高い山頂のほうが多いことがほとんどで、山麓が少ないときは、下のコースや麓へ戻るコースが滑れないこともあります。
          </li>
          <li>
            積雪の多さは、コースがどれだけ開いているかとは別です。シーズンの初めは人工降雪機で雪を作ったコースだけで営業していることもあり、積雪が少なくても滑れるスキー場もあります。滑れるコースの本数は
            <Link href="/open-courses" className="tlink font-semibold">
              滑れるコースが多いスキー場
            </Link>
            で比べられます。
          </li>
          <li>
            積雪が多い日でも、新しく降った雪かどうか（新雪）や、雪が締まっているかは数字だけでは分かりません。降雪の翌朝は道路も雪道になりやすいので、スタッドレスタイヤかチェーンは必ず用意してください。
          </li>
          <li>
            東京駅からの時間は、渋滞・積雪・チェーン規制を含まない車の目安です。雪の日は1〜2時間ほど余裕をみてください。
          </li>
        </BulletList>
      </Panel>

      <Panel icon="snow" title="載っていないスキー場があるのは">
        <p className="text-sm leading-[1.8] text-[#4B5563]">
          このページには、各スキー場の公式サイト・公式SNSなどで確かめた積雪だけを載せています。確かめてから
          {SNOW_MAX_AGE_DAYS}
          日を過ぎた値や、天気予報・お天気サイトの値は出しません。そのため、営業中でも積雪を発表していないスキー場や、まだ確かめていないスキー場は載っていません。営業中のスキー場の一覧は
          <Link href="/open-status" className="tlink font-semibold">
            いまのオープン状況
          </Link>
          、遅くまで滑れるスキー場は
          <Link href="/spring" className="tlink font-semibold">
            春スキー・いつまで滑れる？
          </Link>
          にまとめています。
        </p>
      </Panel>

      <p className="text-xs leading-[1.7] text-sub">
        積雪は各スキー場の公式サイト（出典は各行のリンク）が発表した値です。「公式の発表」は公式サイトに書かれた観測・更新の時刻、「確認」はこのサイトが公式サイトで確かめた時刻です。並びは山頂・山麓のうち多いほうの積雪の順で、同じ値なら山麓が多い順にしています。
      </p>
    </GuidePage>
  );
}
