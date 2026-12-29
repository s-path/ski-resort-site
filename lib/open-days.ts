import { hoursOn, liftHoursFor } from "./lift-hours";
import { prefColor } from "./prefectures";
import {
  AREA_GROUPS,
  formatShortDate,
  openThisWeekend,
  type Resort,
  resorts,
  statusOn,
  weekendDays,
} from "./resorts";
import { SEASON_LABEL } from "./season";
import { todayInTokyo } from "./site";
import { adultPriceOn, getTickets, yen } from "./tickets";

// 「今日・明日・今週末滑れるスキー場」のデータ。トップと、各ページの下部（/api/open-days）で使う。
// 画面に渡すのは文字と色だけにして、スキー場の全データをブラウザに送らない

/** チップにマウスを乗せたときに出す箱の中身 */
export type OpenDayTip = {
  /** その日のリフトの時間（「8:30-16:30」）。公式で確かめていなければ空 */
  hours?: string;
  /** その日の大人1日券の料金（「6,000円〜」） */
  price?: string;
  /** 昨季・未確認の料金のときの断り */
  priceNote?: string;
};
/** 名前の横に付けるラベル（土日とも営業中のものには付けない） */
export type OpenDayTag = { text: string; bg: string; fg: string };
const NEW_TAG = { bg: "#FEF9C3", fg: "#713F12" };
const SUN_TAG = { bg: "#DBEAFE", fg: "#1E3A8A" };

export type OpenDayItem = {
  id: string;
  name: string;
  short: string;
  /** スマホの2列で1行を使う */
  wide: boolean;
  /** 今週から滑れるようになった */
  fresh: boolean;
  tag: OpenDayTag | null;
  tip: OpenDayTip;
};
export type OpenDayPref = {
  name: string;
  bg: string;
  fg: string;
  items: OpenDayItem[];
};
export type OpenDayTab = {
  key: string;
  label: string;
  eyebrow: string;
  title: string;
  count: number;
  note: string;
  /** この日の週で「今週から滑れる」を見る。チップの箱のキーにも使う */
  day: string;
  prefs: OpenDayPref[];
};
export type OpenDaysData = {
  initial: string;
  head: { eyebrow: string; title: string };
  tabs: OpenDayTab[];
};

/** 前の日（YYYY-MM-DD） */
function dayBefore(day: string): string {
  const d = new Date(`${day}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() - 1);
  return d.toISOString().slice(0, 10);
}

function tagOf(
  r: Resort,
  today: string,
  sat: string,
  sun: string,
): OpenDayTag | null {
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
function dayTagOf(
  r: Resort,
  day: string,
  word: "本日" | "明日",
): OpenDayTag | null {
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

/** スマホで短く見せる名前（「〜スキー場」などを省く。正式名はリンク先にある） */
function shortName(name: string): string {
  return name.replace(/(スキー場|スキーリゾート|スノーリゾート)$/, "");
}

/** スマホの2列で、名前とラベルが半分の幅（約165px）に収まらなければ1行を使う */
function isWide(name: string, tag: OpenDayTag | null): boolean {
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
function tipOf(r: Resort, days: string[]): OpenDayTip {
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

/** 県ごとにまとめる。県の並びはサイト全体と同じ（群馬・栃木・新潟・長野…） */
function groupByPref(
  list: Resort[],
  days: string[],
  tagFor: (r: Resort) => OpenDayTag | null,
): OpenDayPref[] {
  const known = AREA_GROUPS.map((g) => g.label);
  const prefs = [
    ...known.filter((p) => list.some((r) => r.prefecture === p)),
    // 県の区分にない県（静岡など）のスキー場も漏らさず、最後に並べる
    ...[...new Set(list.map((r) => r.prefecture))].filter(
      (p) => !known.includes(p),
    ),
  ];
  return prefs.map((p) => {
    const c = prefColor(p);
    return {
      name: p,
      bg: c.bg,
      fg: c.fg,
      items: list
        .filter((r) => r.prefecture === p)
        .map((r) => {
          const tag = tagFor(r);
          const short = shortName(r.name);
          return {
            id: r.id,
            name: r.name,
            short,
            wide: isWide(short, tag),
            fresh: isNewThisWeek(r, days[0]),
            tag,
            // 時間と料金は平日と土日祝で違うことがあるので、タブの日ごとに作る
            tip: tipOf(r, days),
          };
        }),
    };
  });
}

/** 今日・明日・今週末の一覧。どの日も滑れる所がなければ null */
export function openDays(now = new Date()): OpenDaysData | null {
  const today = todayInTokyo();
  const tomorrow = dayAfter(today);
  const [sat, sun] = weekendDays(today);
  const openOn = (day: string) =>
    resorts.filter((r) => statusOn(r, day) === "open");
  const todayList = openOn(today);
  const tomorrowList = openOn(tomorrow);
  const weekendList = openThisWeekend(resorts, today);
  if (todayList.length + tomorrowList.length + weekendList.length === 0)
    return null;
  const { eyebrow, title, initial } = HEADS[phaseAt(now)];
  const caution =
    "雪不足で直前に変わることがあるので、出かける前に公式サイトで確かめてください";
  return {
    initial,
    head: { eyebrow, title },
    tabs: [
      {
        key: "today",
        label: "今日",
        eyebrow: "TODAY",
        title: "今日滑れるスキー場",
        count: todayList.length,
        note: `${formatShortDate(today)}（${weekdayOf(today)}）に営業中のスキー場（公式発表から）。${caution}`,
        day: today,
        prefs: groupByPref(todayList, [today], (r) =>
          dayTagOf(r, today, "本日"),
        ),
      },
      {
        key: "tomorrow",
        label: "明日",
        eyebrow: "TOMORROW",
        title: "明日滑れるスキー場",
        count: tomorrowList.length,
        note: `${formatShortDate(tomorrow)}（${weekdayOf(tomorrow)}）の営業予定（公式発表から）。${caution}`,
        day: tomorrow,
        prefs: groupByPref(tomorrowList, [tomorrow], (r) =>
          dayTagOf(r, tomorrow, "明日"),
        ),
      },
      {
        key: "weekend",
        label: "今週末",
        eyebrow: "THIS WEEKEND",
        title: "今週末滑れるスキー場",
        count: weekendList.length,
        note: `${formatShortDate(sat)}（土）・${formatShortDate(sun)}（日）の営業予定（公式発表から）。${caution}`,
        day: sat,
        prefs: groupByPref(weekendList, [sat, sun], (r) =>
          tagOf(r, today, sat, sun),
        ),
      },
    ],
  };
}
