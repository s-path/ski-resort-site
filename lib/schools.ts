import { SCHOOL_LESSONS, type SchoolLesson } from "@/data/schools";
import { resorts } from "./resorts";

/** データにないスキー場の id を書いていたら、build のときに止める */
function assertSchoolIds() {
  const ids = new Set(resorts.map((r) => r.id));
  const bad = SCHOOL_LESSONS.filter((s) => !ids.has(s.resortId)).map(
    (s) => s.resortId,
  );
  if (bad.length > 0) {
    throw new Error(
      `data/schools.ts の誤り：知らないスキー場 ${bad.join(", ")}`,
    );
  }
}
assertSchoolIds();

/** 「2時間」「90分」のような表記 */
export function lessonLength(min: number) {
  if (min % 60 === 0) return `${min / 60}時間`;
  return `${min}分`;
}

export const yen = (n: number) => `${n.toLocaleString("ja-JP")}円`;

/** 「2時間 4,000円」 */
export function lessonPrice(s: { minutes: number; price: number }) {
  return `${lessonLength(s.minutes)} ${yen(s.price)}`;
}

export type SchoolResort = {
  resortId: string;
  lessons: SchoolLesson[];
  /** いちばん安いコマ */
  cheapest: SchoolLesson;
};

/** スキー場ごとにまとめ、いちばん安いコマの料金が安い順に（同じなら時間が長い順） */
export function schoolResorts(): SchoolResort[] {
  const map = new Map<string, SchoolLesson[]>();
  for (const s of SCHOOL_LESSONS) {
    map.set(s.resortId, [...(map.get(s.resortId) ?? []), s]);
  }
  return [...map.entries()]
    .map(([resortId, lessons]) => {
      const sorted = [...lessons].sort(
        (a, b) => a.price - b.price || b.minutes - a.minutes,
      );
      return { resortId, lessons: sorted, cheapest: sorted[0] };
    })
    .sort(
      (a, b) =>
        a.cheapest.price - b.cheapest.price ||
        b.cheapest.minutes - a.cheapest.minutes,
    );
}

/** 初心者向けのクラス・方針が公式に書かれているスキー場 */
export function beginnerSchoolResorts(): SchoolResort[] {
  return schoolResorts()
    .map((r) => ({ ...r, lessons: r.lessons.filter((l) => l.beginner) }))
    .filter((r) => r.lessons.length > 0)
    .map((r) => ({ ...r, cheapest: r.lessons[0] }));
}

export type { SchoolLesson };
export { SCHOOL_LESSONS };

/** そのスキー場のグループレッスン（安い順） */
export function schoolLessonsFor(resortId: string): SchoolLesson[] {
  return SCHOOL_LESSONS.filter((s) => s.resortId === resortId).sort(
    (a, b) => a.price - b.price || b.minutes - a.minutes,
  );
}
