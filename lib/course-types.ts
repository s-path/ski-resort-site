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
  /** 出典で確かめた日（YYYY-MM-DD） */
  checkedAt: string;
};
