import type { Course, CourseLevel } from "./course-types";
import { RESORT_COURSES } from "./resort-courses";
import { type Resort, resorts } from "./resorts";

// 初心者向けの特集（/beginner）で使う集計。
// コース名・レベル・長さ・最大斜度は lib/resort-courses.ts（公式のコース紹介）の値をそのまま使う。

/** 「ゆるやかで長い初級コース」とみなす長さ（m）と最大斜度（度） */
export const LONG_BEGINNER_MIN_LENGTH = 1500;
export const LONG_BEGINNER_MAX_SLOPE = 20;
/** 「初級コースが半分以上」を数えるときに必要な、レベルの分かるコースの本数 */
export const SHARE_MIN_COURSES = 6;

const levelsOf = (c: Course): CourseLevel[] =>
  c.level === undefined ? [] : Array.isArray(c.level) ? c.level : [c.level];

/** 初級だけのコース（初級〜中級のような幅のあるコースは含めない） */
const isPureBeginner = (c: Course) => {
  const l = levelsOf(c);
  return l.length > 0 && l.every((x) => x === "beginner");
};

/** 移動用の連絡コースは「滑って楽しむ初級コース」から外す */
const isConnector = (c: Course) => c.name.includes("連絡");

const active = () => resorts.filter((r) => r.status !== "closed");

export type LongBeginnerRow = {
  resort: Resort;
  course: Course & { length: number; maxSlope: number };
};

/**
 * 1.5km以上・最大斜度20度以下の初級コースがあるスキー場（いちばん長いコースで比べ、長い順）。
 * 長さか最大斜度が公式に載っていないコースは、比べられないので入れない
 */
export function longBeginnerRows(): LongBeginnerRow[] {
  return active()
    .flatMap((resort) => {
      const list = RESORT_COURSES[resort.id]?.courses ?? [];
      const best = list
        .filter(
          (c): c is LongBeginnerRow["course"] =>
            isPureBeginner(c) &&
            !isConnector(c) &&
            c.length !== undefined &&
            c.maxSlope !== undefined &&
            c.length >= LONG_BEGINNER_MIN_LENGTH &&
            c.maxSlope <= LONG_BEGINNER_MAX_SLOPE,
        )
        .sort((a, b) => b.length - a.length || a.maxSlope - b.maxSlope)[0];
      return best ? [{ resort, course: best }] : [];
    })
    .sort(
      (a, b) =>
        b.course.length - a.course.length ||
        a.course.maxSlope - b.course.maxSlope ||
        a.resort.name.localeCompare(b.resort.name, "ja"),
    );
}

export type ShareRow = {
  resort: Resort;
  /** 初級を含むコースの本数（初級〜中級も含む） */
  beginner: number;
  /** レベルの分かるコースの本数 */
  total: number;
  /** 公式が出している初級の割合（%）。出していなければ undefined */
  official?: number;
};

/** レベルの分かるコースが6本以上あり、そのうち初級を含むコースが半分以上のスキー場（割合の高い順） */
export function beginnerShareRows(): ShareRow[] {
  return active()
    .flatMap((resort) => {
      const leveled = (RESORT_COURSES[resort.id]?.courses ?? []).filter(
        (c) => levelsOf(c).length > 0,
      );
      const beginner = leveled.filter((c) =>
        levelsOf(c).includes("beginner"),
      ).length;
      const total = leveled.length;
      if (total < SHARE_MIN_COURSES || beginner * 2 < total) return [];
      return [
        {
          resort,
          beginner,
          total,
          official: resort.detail?.levels?.beginner,
        },
      ];
    })
    .sort(
      (a, b) =>
        b.beginner / b.total - a.beginner / a.total ||
        b.beginner - a.beginner ||
        a.resort.name.localeCompare(b.resort.name, "ja"),
    );
}

/** タグ「初心者ゲレンデ」のあるスキー場 */
export function beginnerAreaResorts(): Resort[] {
  return active().filter((r) => r.tags.includes("初心者ゲレンデ"));
}

/** コースの出典（スキー場の公式サイト）と確認日 */
export function courseSource(id: string) {
  const c = RESORT_COURSES[id];
  return c ? { ...c.source, checkedAt: c.checkedAt } : undefined;
}
