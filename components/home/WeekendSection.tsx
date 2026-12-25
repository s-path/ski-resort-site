import Link from "next/link";
import { Chevron } from "@/components/Chevron";
import { hoursOn, liftHoursFor } from "@/lib/lift-hours";
import { prefColor } from "@/lib/prefectures";
import {
  AREA_GROUPS,
  formatShortDate,
  openThisWeekend,
  type Resort,
  resorts,
  statusOn,
  weekendDays,
} from "@/lib/resorts";
import { SEASON_LABEL } from "@/lib/season";
import { todayInTokyo } from "@/lib/site";
import { adultPriceOn, getTickets, yen } from "@/lib/tickets";
import { type DayTab, DayTabs } from "./DayTabs";
import { type ResortTip, ResortTips } from "./ResortTips";

/** 名前の横に付けるラベル（土日とも営業中のものには付けない） */
type Tag = { text: string; bg: string; fg: string };
const NEW_TAG = { bg: "#FEF9C3", fg: "#713F12" };
const SUN_TAG = { bg: "#DBEAFE", fg: "#1E3A8A" };

/** 前の日（YYYY-MM-DD） */
function dayBefore(day: string): string {
  const d = new Date(`${day}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() - 1);
  return d.toISOString().slice(0, 10);
}

function tagOf(r: Resort, today: string, sat: string, sun: string): Tag | null {
  if (statusOn(r, sat) !== "open")
    return { text: `${formatShortDate(sun)}のみ`, ...SUN_TAG };
  if (statusOn(r, today) === "open") {
    // 週末の当日にオープン・再開したところは、昨日までと違うことが分かるように札を付ける
    if (today < sat || statusOn(r, dayBefore(today)) === "open") return null;
    return r.openingDate === today
      ? { text: "本日OPEN", ...NEW_TAG }
      : { text: "本日再開", ...NEW_TAG };
  }
  // 今は滑れず、週末までに始まる：オープン前ならオープン日、休業中なら再開
  if (r.openingDate && r.openingDate > today)
    return { text: `${formatShortDate(r.openingDate)} OPEN`, ...NEW_TAG };
  return { text: "再開", ...NEW_TAG };
}

/** 「今日」「明日」の一覧の札：その日にオープン・再開する所だけ */
function dayTagOf(r: Resort, day: string, word: "本日" | "明日"): Tag | null {
  if (statusOn(r, dayBefore(day)) === "open") return null;
  return r.openingDate === day
    ? { text: `${word}OPEN`, ...NEW_TAG }
    : { text: `${word}再開`, ...NEW_TAG };
}

/** その日の週の月曜の前の日（先週の日曜）。この日に滑れなかった所が「今週から滑れるようになった所」 */
function lastSunday(day: string): string {
  const d = new Date(`${day}T00:00:00Z`);
  const sinceMonday = (d.getUTCDay() + 6) % 7;
  d.setUTCDate(d.getUTCDate() - sinceMonday - 1);
  return d.toISOString().slice(0, 10);
}

/** 今週（月曜〜）に入ってから滑れるようになったスキー場か（オープン・再開のどちらも） */
function isNewThisWeek(r: Resort, day: string): boolean {
  return statusOn(r, lastSunday(day)) !== "open";
}

/** 次の日（YYYY-MM-DD） */
function dayAfter(day: string): string {
  const d = new Date(`${day}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + 1);
  return d.toISOString().slice(0, 10);
}

const WEEKDAYS = ["日", "月", "火", "水", "木", "金", "土"];
function weekdayOf(day: string): string {
  return WEEKDAYS[new Date(`${day}T00:00:00Z`).getUTCDay()];
}

/** チップの左上に付ける「NEW」の丸 */
const NEW_DOT = "#EF4444";

/** スマホで短く見せる名前（「〜スキー場」などを省く。正式名はリンク先にある） */
function shortName(name: string): string {
  return name.replace(/(スキー場|スキーリゾート|スノーリゾート)$/, "");
}

/** スマホの2列で、名前とラベルが半分の幅（約165px）に収まらなければ1行を使う */
function isWide(name: string, tag: Tag | null): boolean {
  // 札の文字は10px：数字・記号は約6.5px、かなと漢字は約10px
  const tagPx = tag
    ? [...tag.text].reduce(
        (n, ch) => n + (/[\x20-\x7e]/.test(ch) ? 6.5 : 10),
        0,
      ) + 18
    : 0;
  const px = name.length * 13 + tagPx + 42; // 余白・枠・矢印
  return px > 165;
}

// スキー場が多い県はカードを横に広げ、チップを横に並べる（PCで1列だけ縦長にならないように）
function spanClass(n: number): string {
  if (n >= 10) return "sm:col-span-2 lg:col-span-3";
  if (n >= 6) return "lg:col-span-2";
  return "";
}

/**
 * 見出しと最初に見せる一覧を、曜日と時刻（日本時間）で切り替える。
 * - 月曜〜木曜の正午まで：今日
 * - 木曜の正午〜金曜の正午：今日と週末の両方（最初は今日）
 * - 金曜の正午〜日曜：今週末
 */
type Phase = "today" | "both" | "weekend";
export function phaseAt(now: Date): Phase {
  const t = new Date(now.getTime() + 9 * 60 * 60 * 1000); // 日本時間
  const dow = t.getUTCDay(); // 0=日
  const beforeNoon = t.getUTCHours() < 12;
  if (dow === 0 || dow === 6) return "weekend";
  if (dow === 5) return beforeNoon ? "both" : "weekend";
  if (dow === 4) return beforeNoon ? "today" : "both";
  return "today";
}
const HEADS: Record<
  Phase,
  { eyebrow: string; title: string; initial: string }
> = {
  today: { eyebrow: "TODAY", title: "今日滑れるスキー場", initial: "today" },
  both: {
    eyebrow: "TODAY & WEEKEND",
    title: "今日・週末滑れるスキー場",
    initial: "today",
  },
  weekend: {
    eyebrow: "THIS WEEKEND",
    title: "今週末滑れるスキー場",
    initial: "weekend",
  },
};

/** チップにマウスを乗せたときに出す箱の中身（その日のリフトの時間と、大人1日券の料金）。days は1日か、週末の土・日 */
function tipOf(r: Resort, days: string[]): ResortTip {
  const h = liftHoursFor(r.id);
  const t = getTickets(r.id);
  // 週末は、土日のうち営業する日の安いほう（土曜だけ高い所があるため）
  const open = days.filter((d) => statusOn(r, d) === "open");
  const prices = open.flatMap((d) => adultPriceOn(r.id, d) ?? []);
  return {
    hours: h ? hoursOn(h, open[0] ?? days[0]) : undefined,
    price: prices.length > 0 ? `${yen(Math.min(...prices))}円〜` : undefined,
    priceNote: t ? (SEASON_LABEL[t.season].info ?? undefined) : undefined,
  };
}

/** 県の色のカードに、スキー場のチップを並べる */
function Cards({
  list,
  tagFor,
  weekOf,
}: {
  list: Resort[];
  tagFor: (r: Resort) => Tag | null;
  /** 「今週から滑れる」を判断する日（その日の週で見る） */
  weekOf: string;
}) {
  if (list.length === 0)
    return (
      <p className="rounded-xl bg-mist px-4 py-4 text-[13px] text-sub">
        この日に営業予定のスキー場は、まだありません。
      </p>
    );
  // 県の並びはサイト全体と同じ（群馬・栃木・新潟・長野…）
  const known = AREA_GROUPS.map((g) => g.label);
  const prefs = [
    ...known.filter((p) => list.some((r) => r.prefecture === p)),
    // 県の区分にない県（静岡など）のスキー場も漏らさず、最後に並べる
    ...[...new Set(list.map((r) => r.prefecture))].filter(
      (p) => !known.includes(p),
    ),
  ];
  return (
    <div className="grid grid-cols-1 items-start gap-3 sm:grid-cols-2 sm:grid-flow-row-dense lg:grid-cols-3">
      {prefs.map((p) => {
        const c = prefColor(p);
        const rs = list.filter((r) => r.prefecture === p);
        return (
          <div
            key={p}
            className={`overflow-hidden rounded-xl border border-line bg-white ${spanClass(rs.length)}`}
          >
            <p
              className="flex items-center justify-between px-4 py-2 text-sm font-bold"
              style={{ background: c.bg, color: c.fg }}
            >
              {p}
              <span className="text-xs">{rs.length}か所</span>
            </p>
            <ul className="grid grid-flow-row-dense grid-cols-2 gap-1.5 p-2.5 sm:flex sm:flex-wrap sm:p-3">
              {rs.map((r) => {
                const tag = tagFor(r);
                const fresh = isNewThisWeek(r, weekOf);
                const short = shortName(r.name);
                return (
                  <li
                    key={r.id}
                    className={isWide(short, tag) ? "col-span-2" : ""}
                  >
                    <Link
                      href={`/resorts/${r.id}`}
                      data-tip={`${weekOf}:${r.id}`}
                      className="group relative flex h-full items-center gap-1.5 rounded-full border border-line px-2.5 py-1.5 text-[13px] font-semibold leading-snug text-navy-950 transition-opacity hover:opacity-60 motion-reduce:transition-none"
                    >
                      {fresh && (
                        <span
                          className="absolute -left-0.5 -top-0.5 h-2.5 w-2.5 rounded-full ring-2 ring-white"
                          style={{ background: NEW_DOT }}
                        >
                          <span className="sr-only">今週から滑れる</span>
                        </span>
                      )}
                      <span className="min-w-0 truncate sm:hidden">
                        {short}
                      </span>
                      <span className="hidden sm:inline">{r.name}</span>
                      <Chevron size={14} className="-ml-1 text-muted" />
                      {tag && (
                        <span
                          className="shrink-0 rounded-full px-1.5 text-[10px] font-bold tracking-wide"
                          style={{ background: tag.bg, color: tag.fg }}
                        >
                          {tag.text}
                        </span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        );
      })}
    </div>
  );
}

/**
 * トップの「滑れるスキー場」。今日・明日・今週末を切り替えて、その日に営業予定のスキー場を
 * 県の色のカードにまとめて並べる。見出しと最初に見せる一覧は、曜日と時刻で変わる（phaseAt）
 */
export function WeekendSection() {
  const today = todayInTokyo();
  const tomorrow = dayAfter(today);
  const [sat, sun] = weekendDays(today);
  const openOn = (day: string) =>
    resorts.filter((r) => statusOn(r, day) === "open");
  const todayList = openOn(today);
  const tomorrowList = openOn(tomorrow);
  const weekendList = openThisWeekend(resorts, today);
  if (
    todayList.length === 0 &&
    tomorrowList.length === 0 &&
    weekendList.length === 0
  )
    return null;
  const phase = phaseAt(new Date());
  const head = HEADS[phase];
  const caution =
    "雪不足で直前に変わることがあるので、出かける前に公式サイトで確かめてください";
  const tabs: DayTab[] = [
    {
      key: "today",
      label: "今日",
      eyebrow: "TODAY",
      title: "今日滑れるスキー場",
      count: todayList.length,
      note: `${formatShortDate(today)}（${weekdayOf(today)}）に営業中のスキー場（公式発表から）。${caution}`,
      content: (
        <Cards
          list={todayList}
          tagFor={(r) => dayTagOf(r, today, "本日")}
          weekOf={today}
        />
      ),
    },
    {
      key: "tomorrow",
      label: "明日",
      eyebrow: "TOMORROW",
      title: "明日滑れるスキー場",
      count: tomorrowList.length,
      note: `${formatShortDate(tomorrow)}（${weekdayOf(tomorrow)}）の営業予定（公式発表から）。${caution}`,
      content: (
        <Cards
          list={tomorrowList}
          tagFor={(r) => dayTagOf(r, tomorrow, "明日")}
          weekOf={tomorrow}
        />
      ),
    },
    {
      key: "weekend",
      label: "今週末",
      eyebrow: "THIS WEEKEND",
      title: "今週末滑れるスキー場",
      count: weekendList.length,
      note: `${formatShortDate(sat)}（土）・${formatShortDate(sun)}（日）の営業予定（公式発表から）。${caution}`,
      content: (
        <Cards
          list={weekendList}
          tagFor={(r) => tagOf(r, today, sat, sun)}
          weekOf={sat}
        />
      ),
    },
  ];
  const tips = Object.fromEntries(
    // 時間と料金は平日と土日祝で違うことがあるので、タブの日ごとに作る（Cards の weekOf と同じ日）
    (
      [
        [[today], todayList],
        [[tomorrow], tomorrowList],
        [[sat, sun], weekendList],
      ] as const
    ).flatMap(([days, list]) =>
      list.map((r) => [`${days[0]}:${r.id}`, tipOf(r, [...days])] as const),
    ),
  );
  return (
    <section
      id="weekend"
      className="reveal mx-auto flex max-w-[1200px] scroll-mt-4 flex-col gap-5 px-4 pt-12 sm:px-6 sm:pt-14"
    >
      <ResortTips tips={tips}>
        <DayTabs
          tabs={tabs}
          initial={head.initial}
          initialHead={{ eyebrow: head.eyebrow, title: head.title }}
          legend={
            <ul className="-mb-2 -mt-2 flex flex-wrap items-center gap-x-3 gap-y-px text-[11px] leading-[1.3] text-sub">
              <li className="flex items-center gap-1">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 shrink-0 rounded-full"
                  style={{ background: NEW_DOT }}
                />
                <span className="font-bold text-navy-950">NEW</span>
                今週から滑れるようになった所
              </li>
              <li className="flex items-center gap-1">
                <span
                  className="shrink-0 rounded-full px-1.5 text-[10px] font-bold leading-[1.3]"
                  style={{ background: NEW_TAG.bg, color: NEW_TAG.fg }}
                >
                  OPEN・再開
                </span>
                その日から滑れる所
              </li>
              <li className="flex items-center gap-1">
                <span
                  className="shrink-0 rounded-full px-1.5 text-[10px] font-bold leading-[1.3]"
                  style={{ background: SUN_TAG.bg, color: SUN_TAG.fg }}
                >
                  のみ
                </span>
                週末のうちその日だけ滑れる所
              </li>
            </ul>
          }
        />
      </ResortTips>
    </section>
  );
}
