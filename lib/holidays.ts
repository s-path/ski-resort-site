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

/** 曜日（0=日〜6=土） */
export function dayOfWeek(day: string): number {
  return new Date(`${day}T00:00:00Z`).getUTCDay();
}

/** 土日祝か（元日は、扱いがスキー場ごとの年末年始の決まりによるので含めない） */
export function isHoliday(day: string): boolean {
  const dow = dayOfWeek(day);
  return dow === 0 || dow === 6 || HOLIDAYS.has(day);
}
