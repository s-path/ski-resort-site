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

/**
 * その日に合わせた営業時間の行。
 * シーズンのはじめだけ時間が違う期間はその時間だけ、土日祝と平日が違えば2行にする
 */
export function hoursRows(
  h: LiftHours,
  day: string,
): { label?: string; time: string }[] {
  if (h.early && day <= h.early.until)
    return [{ time: `${h.early.start}〜${h.early.end}` }];
  const holiday = `${h.holidayStart}〜${h.end}`;
  const weekday = `${h.weekdayStart}〜${h.weekdayEnd ?? h.end}`;
  if (holiday === weekday) return [{ time: holiday }];
  return [
    { label: "平日", time: weekday },
    { label: "土日祝", time: holiday },
  ];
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
