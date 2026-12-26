/** コースのレベル。初級〜中級のように幅があるコースは2つ並べる */
export type CourseLevel = "beginner" | "intermediate" | "advanced";

/** 1本のコース。公式に載っていない項目は入れない */
export type Course = {
  name: string;
  level?: CourseLevel | CourseLevel[];
  /** 滑走距離（m） */
  length?: number;
  /** 最大斜度（度） */
  maxSlope?: number;
};

/** スキー場のコース一覧と出典 */
export type ResortCourses = {
  courses: Course[];
  source: { label: string; url: string };
  /** 一部のコースを別の公式ページで確かめたときの、もう1つの出典 */
  extraSource?: { label: string; url: string; checkedAt: string };
  /** 出典で確かめた日（YYYY-MM-DD） */
  checkedAt: string;
};

/** その日のコースの滑走状況。open＝滑走可、partial＝一部滑走可（上部のみ等）、closed＝滑走不可 */
export type CourseStatus = "open" | "partial" | "closed";

/** スキー場ごとの、その日のコースの滑走状況（公式のゲレンデ情報・コースオープン状況から取る） */
export type ResortCourseStatus = {
  resortId: string;
  /** コース名 → 滑走状況。コース名は lib/resort-courses.ts と同じ表記にする。公式に載っていないコースは入れない */
  courses: Record<string, CourseStatus>;
  source: { label: string; url: string };
  /** 公式が示している更新時刻（YYYY-MM-DDTHH:mm）。書かれていなければ入れない */
  observedAt?: string;
  /** 公式サイトで確かめた日時（YYYY-MM-DDTHH:mm、日本時間） */
  checkedAt: string;
};
