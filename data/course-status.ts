import type { ResortCourseStatus } from "@/lib/course-types";

// コースの滑走状況（その日の公式発表）。1日2回（朝6時・昼12時ごろ）の確認で、公式サイトの
// 「コースオープン状況」「本日のゲレンデ」など公式のゲレンデ情報から取る。
// - コース名は lib/resort-courses.ts のコース名と同じ表記にする（違う名前があると build が失敗する）
// - 公式に載っているコースだけ入れる。載っていないコースは入れない（表示は「—」になる）
// - 予報・まとめサイトの値、今日の値か分からないもの（昨季の表示が残っているなど）は入れない
// - 確認した日（checkedAt の日付）が今日のものだけ表示する。翌日になると自動で出なくなる
// - 今季休業・オープン前・一時休業のスキー場は入れない（コース単位の状況ではないため）

export const COURSE_STATUS: ResortCourseStatus[] = [
  {
    resortId: "goryu",
    // とおみゲレンデは公式の表示が「とおみゲレンデ：滑走可能」「とおみゲレンデ（上部）：滑走不可」のため一部可とした（2026/12/22 06:36 更新）
    // いいもりは公式のコースすべて「滑走不可」（2026/12/22 07:07 更新）
    // アルプス平は公式がコース単位（パノラマ・グランプリなど）の表示で、一覧のゲレンデ名と対応づけられないため入れない
    courses: {
      とおみゲレンデ: "partial",
      いいもりゲレンデ: "closed",
    },
    source: {
      label: "エイブル白馬五竜 公式サイト（ゲレンデ状況）",
      url: "https://www.hakubagoryu.jp/ski/gelande/slope-conditions/",
    },
    observedAt: "2026-12-22T06:36",
    checkedAt: "2026-12-22T08:03",
  },
  {
    resortId: "grandeco",
    // 公式のコース状況（Last Update 2026-12-22 07:53）
    courses: {
      Tree: "open",
      "Main Street": "partial",
      "The Rock": "closed",
      View: "closed",
      Powder: "closed",
      Freeride: "closed",
      Alpen: "closed",
      Forest: "closed",
      "Fall Line": "closed",
    },
    source: {
      label: "EN RESORT Grandeco 公式サイト（コース・リフト状況）",
      url: "https://grandecoresort.co.jp/snow/course/",
    },
    observedAt: "2026-12-22T07:53",
    checkedAt: "2026-12-22T08:03",
  },
  {
    resortId: "kawaba",
    // 公式の「本日のコースコンディション」（2026.12.22）で滑走可能とあるのは桜川コースだけ。ほかのコースは載っていないため入れない
    courses: {
      桜川コース: "open",
    },
    source: {
      label: "川場スキー場 公式サイト（本日のコースコンディション）",
      url: "https://www.kawaba.co.jp/topics/475/",
    },
    checkedAt: "2026-12-22T08:00",
  },
];
