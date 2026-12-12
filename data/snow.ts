import type { GelandeSnow } from "@/lib/resort-types";

// ゲレンデの積雪（公式発表）。毎朝の確認で、公式サイト・公式SNS・索道協会のページから取る。
// 予報やお天気ウィジェットの値は入れない。値が書かれていても時刻のないものは observedAt を空にする。
// checkedAt から SNOW_MAX_AGE_DAYS 日を過ぎたものは表示しない（古い積雪を出さないため）。

export const GELANDE_SNOW: GelandeSnow[] = [
  {
    resortId: "goryu",
    top: 55,
    base: 30,
    source: {
      label:
        "エイブル白馬五竜 公式サイト（マウンテンレポート：アルプス平・とおみ）",
      url: "https://www.hakubagoryu.jp/mountain-report-and-forecast/",
    },
    checkedAt: "2026-12-12T09:57",
  },
  {
    resortId: "karuizawa-prince",
    top: 0,
    base: 50,
    source: {
      label: "軽井沢プリンスホテルスキー場 公式サイト（コースマップ・積雪量）",
      url: "https://www.princehotels.co.jp/ski/karuizawa/winter/coursemap/",
    },
    checkedAt: "2026-12-12T09:57",
  },
  {
    resortId: "shiga-yakebitaiyama",
    top: 30,
    base: 30,
    source: {
      label: "焼額山スキー場 公式サイト（コースマップ・積雪量）",
      url: "https://www.princehotels.co.jp/ski/shiga/winter/coursemap/",
    },
    checkedAt: "2026-12-12T09:57",
  },
  {
    resortId: "sugadaira",
    depth: 30,
    source: {
      label: "菅平高原スノーリゾート 公式サイト",
      url: "https://sugadaira-snowresort.com/",
    },
    checkedAt: "2026-12-12T09:57",
  },
  {
    resortId: "shiga-yokoteyama",
    depth: 20,
    source: {
      label: "志賀高原索道協会 リフト運行情報（横手山・2026/12/12更新）",
      url: "https://shigakogen-ski.or.jp/lift/index.php",
    },
    checkedAt: "2026-12-12T09:57",
  },
  {
    resortId: "shiga-takamagahara",
    depth: 30,
    source: {
      label:
        "志賀高原索道協会 リフト運行情報（高天ヶ原マンモス・2026/12/12更新）",
      url: "https://shigakogen-ski.or.jp/lift/index.php",
    },
    checkedAt: "2026-12-12T09:57",
  },
];
