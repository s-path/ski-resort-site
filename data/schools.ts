// スキー・スノーボードスクールのグループレッスン（だれでも申し込める一般レッスン）。
// - 料金・時間・対象は、スキー場かスクールの公式サイトの料金表どおりに入れる（リフト券は別）
// - プライベートレッスンだけのスクールは入れない
// - 今季（2026-27）の開校期間か料金だと書かれていれば season: "current"、年の書かれていない料金表は "unverified"

export type SchoolSport = "スキー" | "スノーボード" | "スキー・スノーボード";

export type SchoolLesson = {
  resortId: string;
  /** スクール名 */
  school: string;
  sport: SchoolSport;
  /** レッスン名（公式の表記。例：「一般クラス」「デビューレッスン」） */
  lesson: string;
  /** 対象（例：「中学生以上」） */
  target?: string;
  /** いちばん短いコマの時間（分）と料金（円） */
  minutes: number;
  price: number;
  /** 長いコマ（1日など）があれば */
  longer?: { minutes: number; price: number };
  /** 初心者向けのクラスや方針が公式に書かれていれば、その内容を短く */
  beginner?: string;
  note?: string;
  season: "current" | "unverified";
  source: { label: string; url: string };
  /** 公式サイトで確かめた日（YYYY-MM-DD） */
  checkedAt: string;
};

const CHECKED = "2026-12-15";

const src = (label: string, url: string) => ({ label, url });

const FUJITEN = src(
  "ふじてんスノーリゾート 公式サイト（スクール）",
  "https://www.fujiten.net/school/",
);
const YETI_SKI = src(
  "スノーパーク イエティ 公式サイト（スキースクール）",
  "https://www.yeti-resort.com/school/ski.html",
);
const YETI_BOARD = src(
  "スノーパーク イエティ 公式サイト（スノーボードスクール）",
  "https://www.yeti-resort.com/school/board.html",
);
const MARUNUMA = src(
  "丸沼高原 公式サイト（スクール）",
  "https://www.marunuma.jp/winter/school/",
);
const KARUIZAWA_SCHOOL = src(
  "軽井沢スキー学校 公式サイト（レッスン内容・料金）",
  "http://www.saj-karuizawa.com/lesson.html",
);
const TAMBARA = src(
  "たんばらスキーパーク 公式サイト（スクール）",
  "https://www.tambara.co.jp/winter/school/",
);

export const SCHOOL_LESSONS: SchoolLesson[] = [
  // ---- 山梨・静岡 ----
  {
    resortId: "fujiten",
    school: "ふじてんスクール",
    sport: "スキー",
    lesson: "一般クラス",
    target: "中学生以上",
    minutes: 120,
    price: 4000,
    longer: { minutes: 240, price: 6000 },
    beginner: "「初心者でも1日教われば見違えるほど滑れるように」と案内",
    note: "クラスレッスンは2026/12/25〜2027/3/22",
    season: "current",
    source: FUJITEN,
    checkedAt: CHECKED,
  },
  {
    resortId: "fujiten",
    school: "ふじてんスクール",
    sport: "スノーボード",
    lesson: "一般クラス",
    target: "中学生以上",
    minutes: 120,
    price: 5000,
    longer: { minutes: 240, price: 7000 },
    note: "クラスレッスンは2026/12/25〜2027/3/22",
    season: "current",
    source: FUJITEN,
    checkedAt: CHECKED,
  },
  {
    resortId: "yeti",
    school: "イエティスノースクール",
    sport: "スキー",
    lesson: "一般レッスン",
    target: "中学生以上",
    minutes: 90,
    price: 4500,
    beginner: "初めて滑る人を優先したクラス編成。平日は初心者クラスのみ",
    note: "受講は満5歳から（キッズレッスンは5,000円）",
    season: "unverified",
    source: YETI_SKI,
    checkedAt: CHECKED,
  },
  {
    resortId: "yeti",
    school: "イエティスノースクール",
    sport: "スノーボード",
    lesson: "一般レッスン",
    target: "中学生以上",
    minutes: 90,
    price: 4500,
    beginner: "初めて滑る人を優先したクラス編成",
    season: "unverified",
    source: YETI_BOARD,
    checkedAt: CHECKED,
  },
  // ---- 新潟 ----
  {
    resortId: "kagura",
    school: "田代スキー・スノーボードスクール",
    sport: "スキー・スノーボード",
    lesson: "一般レッスン",
    target: "小学4年生以上",
    minutes: 120,
    price: 5000,
    longer: { minutes: 240, price: 7000 },
    note: "スキー・スノーボード同じ料金",
    season: "unverified",
    source: src(
      "かぐらスキー場 公式サイト（スクール）",
      "https://www.princehotels.co.jp/ski/kagura/winter/school/",
    ),
    checkedAt: CHECKED,
  },
  {
    resortId: "muikamachi-hakkaisan",
    school: "八海山スキースクール",
    sport: "スキー",
    lesson: "一般レッスン",
    target: "5才から",
    minutes: 120,
    price: 5000,
    longer: { minutes: 240, price: 7500 },
    beginner: "初心者のクラス（Cクラス）がある",
    note: "不定期開催のため、行く前にスクールへ問い合わせが必要",
    season: "unverified",
    source: src(
      "六日町八海山スキー場 公式サイト（スクール）",
      "https://www.princehotels.co.jp/ski/hakkaisan/winter/school/",
    ),
    checkedAt: CHECKED,
  },
  {
    resortId: "suginohara",
    school: "王子スノースクール 妙高杉ノ原校",
    sport: "スキー・スノーボード",
    lesson: "デビューレッスン",
    target: "小学生以上",
    minutes: 60,
    price: 6000,
    beginner: "初めての人だけが対象のレッスン",
    note: "予約制。開校は2026/12/19〜2027/3/28",
    season: "current",
    source: src(
      "妙高杉ノ原スキー場 公式サイト（スクール）",
      "https://www.princehotels.co.jp/ski/myoko/winter/school/",
    ),
    checkedAt: CHECKED,
  },
  // ---- 群馬 ----
  {
    resortId: "marunuma",
    school: "丸沼高原スノーボードスクール",
    sport: "スノーボード",
    lesson: "一般",
    minutes: 90,
    price: 5000,
    longer: { minutes: 180, price: 9000 },
    note: "開校は2026/12/5〜2027/4/4（予定）",
    season: "current",
    source: MARUNUMA,
    checkedAt: CHECKED,
  },
  {
    resortId: "marunuma",
    school: "片品スキー学校 丸沼分校",
    sport: "スキー",
    lesson: "一般",
    minutes: 120,
    price: 6000,
    longer: { minutes: 240, price: 9000 },
    note: "開校は2026/12/19〜2027/4/4（予定）",
    season: "current",
    source: MARUNUMA,
    checkedAt: CHECKED,
  },
  {
    resortId: "oze-iwakura",
    school: "尾瀬岩鞍スキースクール",
    sport: "スキー",
    lesson: "一般レッスン",
    minutes: 120,
    price: 6000,
    longer: { minutes: 240, price: 9000 },
    season: "unverified",
    source: src(
      "ホワイトワールド尾瀬岩鞍 公式サイト（スクール）",
      "https://www.oze-iwakura.co.jp/ski/school/",
    ),
    checkedAt: CHECKED,
  },
  {
    resortId: "tambara",
    school: "たんばらスノーボードスクール",
    sport: "スノーボード",
    lesson: "グループレッスン",
    target: "大人子供共通",
    minutes: 90,
    price: 6000,
    longer: { minutes: 180, price: 11500 },
    beginner: "技術レベルと年齢で班を分ける",
    season: "unverified",
    source: TAMBARA,
    checkedAt: CHECKED,
  },
  {
    resortId: "tambara",
    school: "たんばらスキースクール",
    sport: "スキー",
    lesson: "グループレッスン",
    target: "大人子供共通",
    minutes: 120,
    price: 6600,
    longer: { minutes: 240, price: 12100 },
    beginner: "「初心者から上級者まで、どんな方も大歓迎」と案内",
    season: "unverified",
    source: TAMBARA,
    checkedAt: CHECKED,
  },
  {
    resortId: "manza",
    school: "インターアルペン万座スノースクール",
    sport: "スキー・スノーボード",
    lesson: "土休日 初心者向けグループレッスン",
    target: "スキー小学1年生〜・スノーボード中学1年生〜",
    minutes: 120,
    price: 8000,
    longer: { minutes: 240, price: 12000 },
    beginner: "グループレッスンは初心者向けクラスだけを開講",
    note: "完全予約制（2026-2027シーズン料金）",
    season: "current",
    source: src(
      "万座温泉スキー場 公式サイト（スクール）",
      "https://www.princehotels.co.jp/ski/manza/winter/school/",
    ),
    checkedAt: CHECKED,
  },
  {
    resortId: "hunter",
    school: "ハンターマウンテン塩原スキースクール",
    sport: "スキー",
    lesson: "一般",
    target: "中学生以上",
    minutes: 120,
    price: 5000,
    longer: { minutes: 240, price: 9000 },
    beginner: "初めての人・まだ止まれない人のクラス（Aクラス）がある",
    note: "オンライン予約のみ（受講日の3日前まで）。スキー場の一時休業中は休校",
    season: "current",
    source: src(
      "Hunter Mountain SKI SCHOOL 公式サイト",
      "https://hm-skischool.com/",
    ),
    checkedAt: CHECKED,
  },
  {
    resortId: "kawaba",
    school: "川場スキースクール（SAJ公認）",
    sport: "スキー",
    lesson: "一般レッスン",
    minutes: 120,
    price: 5000,
    longer: { minutes: 240, price: 8000 },
    beginner: "初めての人から上級者まで、滑りを見て班分け",
    note: "初めての人はスノーエスカレーター使用料1,500円が別にかかる",
    season: "unverified",
    source: src(
      "川場スキースクール 公式サイト（レッスン）",
      "http://kawabaskischool.net/lesson.php",
    ),
    checkedAt: CHECKED,
  },
  {
    resortId: "karuizawa-prince",
    school: "軽井沢スキー学校（SAJ公認）",
    sport: "スキー",
    lesson: "グループレッスン",
    target: "小学生以上",
    minutes: 120,
    price: 7000,
    longer: { minutes: 240, price: 14000 },
    beginner: "初めての人向けの「初心クラス」がある",
    note: "当日受付（2026-27シーズンの料金）",
    season: "current",
    source: KARUIZAWA_SCHOOL,
    checkedAt: CHECKED,
  },
  {
    resortId: "karuizawa-prince",
    school: "軽井沢スキー学校（SAJ公認）",
    sport: "スノーボード",
    lesson: "グループレッスン",
    target: "小学4年生以上",
    minutes: 120,
    price: 7000,
    longer: { minutes: 240, price: 14000 },
    beginner: "初めての人向けの「初心クラス」がある",
    note: "スキーセンターで当日受付（2026-27シーズンの料金）",
    season: "current",
    source: KARUIZAWA_SCHOOL,
    checkedAt: CHECKED,
  },
];
