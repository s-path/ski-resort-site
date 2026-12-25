import { LIFT_HOURS, type LiftHours } from "@/data/lift-hours";
import { resorts } from "./resorts";

/** データにないスキー場の id や、時刻の書き間違いがあれば build のときに止める */
(function assertLiftHours() {
  const ids = new Set(resorts.map((r) => r.id));
  const time = /^\d{1,2}:\d{2}$/;
  const bad = LIFT_HOURS.filter(
    (h) =>
      !ids.has(h.resortId) ||
      ![
        h.holidayStart,
        h.weekdayStart,
        h.end,
        h.weekdayEnd ?? h.end,
        h.early?.start ?? h.holidayStart,
        h.early?.end ?? h.end,
      ].every((t) => time.test(t)),
  ).map((h) => h.resortId);
  if (bad.length > 0) {
    throw new Error(`data/lift-hours.ts の誤り：${bad.join(", ")}`);
  }
})();

/** "8:30" → 510（分） */
export function minutesOf(t: string): number {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
}

export function liftHoursFor(resortId: string): LiftHours | undefined {
  return LIFT_HOURS.find((h) => h.resortId === resortId);
}

/** 2026-27シーズンの平日にあたる祝日（振替休日を含む） */
const HOLIDAYS = new Set([
  "2027-01-11",
  "2027-02-11",
  "2027-02-23",
  "2027-03-22",
  "2027-04-29",
  "2027-05-03",
  "2027-05-04",
  "2027-05-05",
]);

/**
 * その日の営業時間（"8:30-16:30"）。平日と土日祝で違うときは、その日にあたるほうだけを返す。
 * 年末年始の平日は、土日祝と同じ時間にするかがスキー場によって違うので、両方を返す
 */
export function hoursOn(h: LiftHours, day: string): string {
  if (h.early && day <= h.early.until) return `${h.early.start}-${h.early.end}`;
  const holiday = `${h.holidayStart}-${h.end}`;
  const weekday = `${h.weekdayStart}-${h.weekdayEnd ?? h.end}`;
  if (holiday === weekday) return holiday;
  const dow = new Date(`${day}T00:00:00Z`).getUTCDay();
  if (dow === 0 || dow === 6 || HOLIDAYS.has(day)) return holiday;
  const md = day.slice(5);
  if (md >= "12-28" || md <= "01-05")
    return `平日${weekday} / 土日祝${holiday}`;
  return weekday;
}

/** 「8:00〜16:00（平日は8:30から）」 */
export function hoursText(h: LiftHours): string {
  const base = `${h.holidayStart}〜${h.end}`;
  if (h.weekdayEnd && h.weekdayEnd !== h.end)
    return `${base}（平日は${h.weekdayStart}〜${h.weekdayEnd}）`;
  return h.weekdayStart === h.holidayStart
    ? base
    : `${base}（平日は${h.weekdayStart}から）`;
}

/** 土日祝の営業開始が早い順 */
export function liftHoursByStart(): LiftHours[] {
  return [...LIFT_HOURS].sort(
    (a, b) =>
      minutesOf(a.holidayStart) - minutesOf(b.holidayStart) ||
      minutesOf(b.end) - minutesOf(a.end),
  );
}

export type { LiftHours };
export { LIFT_HOURS };
