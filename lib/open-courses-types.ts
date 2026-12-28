/** ある日に滑れるコースの本数（公式発表）。データは data/open-courses.ts */
export type OpenCourses = {
  resortId: string;
  /** 滑れるコースの本数（一部だけ滑れるコースも1本に数える） */
  open: number;
  /** 全コースの本数 */
  total: number;
  /** open のうち、一部だけ滑れるコースの本数 */
  partial?: number;
  /** 動いているリフト・ゴンドラの数 */
  liftsOpen?: number;
  /** リフト・ゴンドラの全数 */
  liftsTotal?: number;
  /** 本数に添える短い説明 */
  note?: string;
  /** 公式に書かれた更新の日時（"2026-12-28T07:00"、時刻がなければ "2026-12-28"） */
  asOf: string;
  /** 公式のコース表に日付がない（asOf は、同じ公式サイトの当日の表示と合わせて確かめた日） */
  undated?: true;
  source: { label: string; url: string };
  /** 出典がその日だけのページ（値が古くなったら、公式ページの案内にも使わない） */
  datedSource?: true;
  /** このサイトが公式サイトで確かめた日時 */
  checkedAt: string;
};

/** 複数のエリアを合わせた本数 */
export type OpenCoursesTotal = Pick<
  OpenCourses,
  "open" | "total" | "partial" | "asOf" | "source" | "checkedAt"
>;

/** 順位に入れられなかった理由 */
export type OpenCoursesSkipReason =
  | "unpublished"
  | "zero"
  | "old"
  | "undated"
  | "after-hours"
  | "tomorrow"
  | "unreadable";

export type OpenCoursesSkipped = {
  resortId: string;
  reason: OpenCoursesSkipReason;
  /** 確かめた日 */
  checkedAt: string;
};
