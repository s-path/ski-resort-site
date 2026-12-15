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
    // 今日の日付で更新されていたのは いいもり だけ（アルプス平・とおみは 12/15 16:44、Hakuba47 は 12/15 08:05 更新のため入れない）
    // いいもりは公式のコース14本すべて「滑走不可」
    courses: { いいもりゲレンデ: "closed" },
    source: {
      label: "エイブル白馬五竜 公式サイト（ゲレンデ状況）",
      url: "https://www.hakubagoryu.jp/ski/gelande/slope-conditions/",
    },
    observedAt: "2026-12-16T07:07",
    checkedAt: "2026-12-16T07:55",
  },
];
