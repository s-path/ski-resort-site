import type { Course, CourseLevel } from "./course-types";
import { RESORT_COURSES } from "./resort-courses";
import { type Resort, resorts } from "./resorts";

// コースのデータ（lib/resort-courses.ts、公式のコース紹介どおり）から作る特集の集計。
// 公式に長さ・斜度が載っていないコースは比べられないので入れない

const active = () => resorts.filter((r) => r.status !== "closed");

const levelsOf = (c: Course): CourseLevel[] =>
  c.level === undefined ? [] : Array.isArray(c.level) ? c.level : [c.level];

/** 移動用の連絡コースとクロスカントリーのコースは「滑って楽しむコース」から外す */
const isConnector = (c: Course) => /連絡|クロカン/.test(c.name);

export type CourseRow = {
  resort: Resort;
  course: Course;
  /** そのスキー場のコースの本数 */
  total: number;
};

const coursesOf = (id: string) => RESORT_COURSES[id]?.courses ?? [];

const byName = (a: Resort, b: Resort) => a.name.localeCompare(b.name, "ja");

/** スキー場ごとのいちばん長いコース（連絡コースを除く。長い順） */
export function longestRows(): (CourseRow & { length: number })[] {
  return active()
    .flatMap((resort) => {
      const list = coursesOf(resort.id);
      const best = list
        .filter((c) => !isConnector(c) && c.length !== undefined)
        .sort((a, b) => (b.length ?? 0) - (a.length ?? 0))[0];
      return best?.length
        ? [{ resort, course: best, total: list.length, length: best.length }]
        : [];
    })
    .sort((a, b) => b.length - a.length || byName(a.resort, b.resort));
}

/** スキー場ごとのいちばん急なコース（最大斜度。急な順） */
export function steepestRows(): (CourseRow & { slope: number })[] {
  return active()
    .flatMap((resort) => {
      const list = coursesOf(resort.id);
      const best = list
        .filter((c) => c.maxSlope !== undefined)
        .sort((a, b) => (b.maxSlope ?? 0) - (a.maxSlope ?? 0))[0];
      return best?.maxSlope
        ? [{ resort, course: best, total: list.length, slope: best.maxSlope }]
        : [];
    })
    .sort((a, b) => b.slope - a.slope || byName(a.resort, b.resort));
}

export type CountRow = {
  resort: Resort;
  /** コースの本数（連絡コースを除く） */
  count: number;
  beginner: number;
  intermediate: number;
  advanced: number;
};

/** コースの本数が多い順（連絡コースを除く） */
export function courseCountRows(): CountRow[] {
  return active()
    .flatMap((resort) => {
      const list = coursesOf(resort.id).filter((c) => !isConnector(c));
      if (list.length === 0) return [];
      const has = (l: CourseLevel) =>
        list.filter((c) => levelsOf(c).includes(l)).length;
      return [
        {
          resort,
          count: list.length,
          beginner: has("beginner"),
          intermediate: has("intermediate"),
          advanced: has("advanced"),
        },
      ];
    })
    .sort((a, b) => b.count - a.count || byName(a.resort, b.resort));
}

/** 上級を含むコースの本数が多い順（レベルの分かるコースが6本以上のスキー場） */
export function advancedRows(): (CountRow & { leveled: number })[] {
  return courseCountRows()
    .map((r) => ({
      ...r,
      leveled: coursesOf(r.resort.id).filter(
        (c) => !isConnector(c) && levelsOf(c).length > 0,
      ).length,
    }))
    .filter((r) => r.leveled >= 6 && r.advanced > 0)
    .sort(
      (a, b) =>
        b.advanced - a.advanced ||
        b.advanced / b.leveled - a.advanced / a.leveled ||
        byName(a.resort, b.resort),
    );
}

/** コースの出典（スキー場の公式サイト） */
export function courseSourceOf(id: string) {
  const c = RESORT_COURSES[id];
  return c ? { ...c.source, checkedAt: c.checkedAt } : undefined;
}

export const meters = (m: number) => `${m.toLocaleString("ja-JP")}m`;
