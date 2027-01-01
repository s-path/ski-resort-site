import type { Metadata } from "next";
import Link from "next/link";
import { ExternalIcon } from "@/components/Badges";
import { GuidePage, ResortList } from "@/components/GuidePage";
import { IconHeading } from "@/components/IconHeading";
import { BulletList, Panel } from "@/components/Panel";
import { driveFrom, formatMinutes } from "@/lib/drive";
import type { Resort } from "@/lib/resorts";
import { SEASON_LABEL } from "@/lib/season";
import { pageMetadata } from "@/lib/seo";
import { todayInTokyo } from "@/lib/site";
import {
  type WeekdayTicket,
  weekdayDeals,
  weekdayTickets,
} from "@/lib/weekday-tickets";

const title = "平日が安いスキー場【2026-27】リフト券の平日と土日祝の差額で比較";
const description =
  "関東から行けるスキー場のうち、大人1日券が平日と土日祝で違うスキー場を、差額が大きい順にまとめました。平日休みの人や、有給で滑りに行く日に。年末年始など平日でも土日祝料金になる期間、平日無料・平日シーズン券などのお得な券も。料金は各スキー場の公式サイトの料金表から。";

export const metadata: Metadata = pageMetadata("/weekday", title, description);

export const revalidate = 21600;

const yen = (n: number) => `${n.toLocaleString("ja-JP")}円`;

/** "2027-02-28" → "2/28" */
const md = (iso: string) => {
  const [, m, d] = iso.split("-");
  return `${Number(m)}/${Number(d)}`;
};

function noteFor(list: WeekdayTicket[]) {
  return (r: Resort) => {
    const x = list.find((y) => y.resort.id === r.id);
    if (!x) return null;
    const tokyo = driveFrom(r, "tokyo");
    const season = SEASON_LABEL[x.season].short;
    const extra = [
      x.saturdayOnly && "日曜・祝日は平日と同じ料金",
      x.until && `${md(x.until)}までの料金`,
      x.holidayPeriod &&
        `${md(x.holidayPeriod.from)}〜${md(x.holidayPeriod.until)}は平日も土日祝の料金`,
    ].filter(Boolean);
    return (
      <span className="flex flex-col gap-0.5">
        <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <strong className="font-bold text-navy-950">
            平日 {yen(x.weekday)}
          </strong>
          <span className="text-xs text-sub">
            {x.saturdayOnly ? "土曜" : "土日祝"} {yen(x.holiday)}
          </span>
          {season && (
            <span className="rounded bg-sun-100 px-1.5 text-[11px] font-semibold text-sun-700">
              {season}
            </span>
          )}
        </span>
        <span className="text-xs text-sub">
          平日なら
          <strong className="font-bold text-navy-700">
            {yen(x.saving)}安い
          </strong>
          {tokyo && `・東京駅から車で約${formatMinutes(tokyo.minutes)}`}
        </span>
        {extra.length > 0 && (
          <span className="text-xs text-sub">{extra.join("。")}</span>
        )}
        {/* 行全体がスキー場ページへのリンクなので、出典のリンクは上に重ねる */}
        <a
          href={x.source.url}
          target="_blank"
          rel="noopener noreferrer"
          className="tlink relative z-10 inline-flex w-fit items-center gap-1 text-xs font-semibold text-navy-700"
        >
          出典：{r.name} {x.source.label}
          <ExternalIcon />
          <span className="sr-only">（新しいタブで開く）</span>
        </a>
      </span>
    );
  };
}

export default function WeekdayPage() {
  const today = todayInTokyo();
  const all = weekdayTickets(today);
  const deals = weekdayDeals(today);
  const groups = [
    {
      id: "big",
      heading: "平日が1,000円以上安いスキー場",
      items: all.filter((x) => x.saving >= 1000),
    },
    {
      id: "small",
      heading: "平日が1,000円未満安いスキー場",
      items: all.filter((x) => x.saving < 1000),
    },
  ].filter((g) => g.items.length > 0);
  const top = all[0];
  const topNames = top
    ? all
        .filter((x) => x.saving === top.saving)
        .map((x) => x.resort.name)
        .join("・")
    : "";
  const big = all.filter((x) => x.saving >= 1000).length;
  const saturdayOnly = all.filter((x) => x.saturdayOnly);
  const periods = all.filter((x) => x.holidayPeriod).length;
  const notCurrent = all.filter((x) => x.season !== "current").length;
  const checked = [...new Set(all.map((x) => x.checkedAt))].sort();
  const checkedText =
    checked.length > 1
      ? `${md(checked[0])}〜${md(checked[checked.length - 1])}`
      : checked[0]
        ? md(checked[0])
        : "";
  return (
    <GuidePage
      path="/weekday"
      title={title}
      lead={`大人1日券（窓口）が平日と土日祝で違うスキー場${all.length}か所を、平日のほうがいくら安いかの大きい順に並べました。${top ? `差がいちばん大きいのは${topNames}で、平日なら${yen(top.saving)}安くなります。` : ""}${big}か所は平日のほうが1,000円以上安いので、平日に休める人は、滑りに行く日を平日にするだけでリフト券代を抑えられます。${periods > 0 ? `${periods}か所は年末年始など平日でも土日祝の料金になる期間があるので、その期間は各スキー場の欄に書いています。` : ""}`}
      items={all.map((x) => x.resort)}
      prefFilter
    >
      {groups.map((g) => (
        <section key={g.id} className="flex flex-col gap-4">
          <IconHeading icon="ticket" count={`${g.items.length}か所`}>
            {g.heading}
          </IconHeading>
          <ResortList
            items={g.items.map((x) => x.resort)}
            note={noteFor(g.items)}
          />
        </section>
      ))}

      <p className="-mt-4 text-xs leading-relaxed text-sub">
        大人1日券の窓口の料金です。Web券・早割・特定日（1月の3連休など）の料金とは比べていません。平日と土日祝の料金が期間で変わるスキー場は、いまの期間（終わっていればその次の期間）の料金を出しています。
        {saturdayOnly.length > 0 &&
          `${saturdayOnly.map((x) => x.resort.name).join("・")}は土曜だけ高い料金で、日曜・祝日は平日と同じ料金です。`}
        料金は{checkedText}
        に各スキー場の公式サイトで確認した料金表のとおりです
        {notCurrent > 0 &&
          `（${notCurrent}か所は今季分か未確認の料金で、そのことを表示しています）`}
        。料金は変わることがあるので、買う前に公式サイトで確かめてください。平日と土日祝が同じ料金のスキー場は載せていません。
      </p>

      {deals.length > 0 && (
        <section className="flex flex-col gap-4">
          <IconHeading icon="deal" count={`${deals.length}か所`}>
            平日に使えるお得な券
          </IconHeading>
          <ul className="grid gap-3 sm:grid-cols-2">
            {deals.map(({ resort, deal, season, source }) => {
              const label = SEASON_LABEL[season].short;
              return (
                <li
                  key={`${resort.id}-${deal.title}`}
                  className="flex flex-col gap-2 rounded-xl border border-line p-5"
                >
                  <p className="text-xs font-semibold text-sub">
                    <Link href={`/resorts/${resort.id}`} className="tlink">
                      {resort.name}
                    </Link>
                  </p>
                  <h3 className="flex flex-wrap items-center gap-2 text-base font-bold text-navy-950">
                    {deal.title}
                    {label && (
                      <span className="rounded bg-sun-100 px-1.5 text-[11px] font-semibold text-sun-700">
                        {label}
                      </span>
                    )}
                  </h3>
                  <p className="text-sm leading-[1.8] text-[#4B5563]">
                    {deal.detail}
                  </p>
                  <a
                    href={deal.url ?? source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tlink inline-flex w-fit items-center gap-1 text-xs font-semibold text-navy-700"
                  >
                    出典：{resort.name} {source.label}
                    <ExternalIcon />
                    <span className="sr-only">（新しいタブで開く）</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      <Panel icon="calendar" title="平日に行くときの注意" tone="mist">
        <BulletList>
          <li>
            年末年始は、平日でも土日祝の料金になるスキー場があります。祝日（1/11・2/11・2/23・3/22など）は土日祝の料金です。
          </li>
          <li>
            平日はリフトの営業開始が土日祝より遅いスキー場があります。営業時間は
            <Link href="/early-morning" className="tlink font-semibold">
              朝早く滑れるスキー場
            </Link>
            で確かめられます。
          </li>
          <li>
            東京駅からの車の時間は、渋滞・雪道を含まない目安です。平日は土日より渋滞が少ないことが多いですが、朝夕の通勤の時間帯や雪の日は時間がかかります。
          </li>
          <li>
            シャトルバスには、土日祝だけ運行する路線や便があります。電車・バスで行くときは
            <Link href="/shuttle" className="tlink font-semibold">
              シャトルバスで行けるスキー場
            </Link>
            で運行日を確かめてください。
          </li>
        </BulletList>
      </Panel>

      <Panel icon="ticket" title="土日に行くなら">
        <p className="text-sm leading-[1.8] text-[#4B5563]">
          土日祝しか行けないときは、Web割・早割で窓口より安く買えるスキー場があります。
          <Link href="/tickets" className="tlink font-semibold">
            リフト券の料金比較
          </Link>
          と
          <Link href="/early-bird" className="tlink font-semibold">
            早割リフト券まとめ
          </Link>
          、短く滑るなら
          <Link href="/short-ticket" className="tlink font-semibold">
            4時間券・半日券があるスキー場
          </Link>
          、交通費・レンタルを含めた総額は
          <Link href="/cost" className="tlink font-semibold">
            1日の費用（総額で比較）
          </Link>
          で比べられます。
        </p>
      </Panel>
    </GuidePage>
  );
}
