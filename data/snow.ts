import type { GelandeSnow } from "@/lib/resort-types";

// ゲレンデの積雪（公式発表）。毎朝の確認で、公式サイト・公式SNS・索道協会のページから取る。
// 予報やお天気ウィジェットの値は入れない。値が書かれていても時刻のないものは observedAt を空にする。
// checkedAt から SNOW_MAX_AGE_DAYS 日を過ぎたものは表示しない（古い積雪を出さないため）。

export const GELANDE_SNOW: GelandeSnow[] = [
  {
    resortId: "goryu",
    top: 50,
    base: 30,
    source: {
      label:
        "エイブル白馬五竜 公式サイト（マウンテンレポート：アルプス平・とおみ）",
      url: "https://www.hakubagoryu.jp/mountain-report-and-forecast/",
    },
    checkedAt: "2026-12-16T07:55",
  },
  {
    resortId: "tsugaike",
    top: 78,
    base: 0,
    source: {
      label: "つがいけマウンテンリゾート 公式サイト（スノー：山頂駅・山麓駅）",
      url: "https://www.tsugaike.gr.jp/snow",
    },
    checkedAt: "2026-12-13T07:02",
  },
  {
    resortId: "karuizawa-prince",
    top: 0,
    base: 50,
    source: {
      label: "軽井沢プリンスホテルスキー場 公式サイト（コースマップ・積雪量）",
      url: "https://www.princehotels.co.jp/ski/karuizawa/winter/coursemap/",
    },
    checkedAt: "2026-12-13T07:02",
  },
  {
    resortId: "shiga-yakebitaiyama",
    depth: 30,
    source: {
      label: "志賀高原索道協会 リフト運行情報（焼額山・2026/12/17更新）",
      url: "https://shigakogen-ski.or.jp/lift/index.php",
    },
    checkedAt: "2026-12-17T10:18",
  },
  {
    resortId: "sugadaira",
    depth: 30,
    source: {
      label: "菅平高原スノーリゾート 公式サイト",
      url: "https://sugadaira-snowresort.com/",
    },
    checkedAt: "2026-12-13T07:02",
  },
  {
    resortId: "shiga-yokoteyama",
    depth: 15,
    source: {
      label: "志賀高原索道協会 リフト運行情報（横手山・2026/12/17更新）",
      url: "https://shigakogen-ski.or.jp/lift/index.php",
    },
    checkedAt: "2026-12-17T10:18",
  },
  {
    resortId: "shiga-takamagahara",
    depth: 30,
    source: {
      label:
        "志賀高原索道協会 リフト運行情報（高天ヶ原マンモス・2026/12/17更新）",
      url: "https://shigakogen-ski.or.jp/lift/index.php",
    },
    checkedAt: "2026-12-17T10:18",
  },
  {
    resortId: "shiga-ichinose-family",
    depth: 15,
    source: {
      label:
        "志賀高原索道協会 リフト運行情報（一の瀬ファミリー・2026/12/17更新）",
      url: "https://shigakogen-ski.or.jp/lift/index.php",
    },
    checkedAt: "2026-12-17T10:18",
  },
  {
    resortId: "shiga-kumanoyu",
    depth: 15,
    source: {
      label: "志賀高原索道協会 リフト運行情報（熊の湯・2026/12/17更新）",
      url: "https://shigakogen-ski.or.jp/lift/index.php",
    },
    checkedAt: "2026-12-17T10:18",
  },
  {
    resortId: "happo",
    // 黒菱（1,680m）が公式の積雪表示でいちばん上の地点。山麓（ゴンドラ山麓駅）は12/15更新のため入れない
    top: 60,
    observedAt: "2026-12-17T08:01",
    source: {
      label: "白馬八方尾根スキー場 公式サイト（積雪：黒菱 1,680m）",
      url: "https://www.happo-one.jp/",
    },
    checkedAt: "2026-12-17T10:18",
  },
  {
    resortId: "nekoma",
    base: 25,
    observedAt: "2026-12-12T16:39",
    source: {
      label: "星野リゾート ネコマ マウンテン 公式サイト（山麓の積雪）",
      url: "https://www.nekoma.co.jp/",
    },
    checkedAt: "2026-12-13T07:02",
  },
  {
    resortId: "grandeco",
    depth: 30,
    observedAt: "2026-12-13T07:36",
    source: {
      label: "グランデコスノーリゾート 公式サイト（ゲレンデ情報）",
      url: "https://grandecoresort.co.jp/snow/course/",
    },
    checkedAt: "2026-12-14T06:30",
  },
  {
    resortId: "fujiten",
    depth: 0,
    observedAt: "2026-12-16T06:14",
    source: {
      label: "ふじてんスノーリゾート 公式サイト（本日のゲレンデ情報）",
      url: "https://www.fujiten.net/slopeguide/condition/",
    },
    checkedAt: "2026-12-16T07:55",
  },
  {
    resortId: "togakushi",
    depth: 5,
    source: {
      label: "戸隠スキー場 公式サイト（トップの積雪・2026/12/16表示）",
      url: "https://www.togakusi.com/ski/",
    },
    checkedAt: "2026-12-16T07:55",
  },
  {
    resortId: "gala",
    depth: 0,
    source: {
      label: "GALA湯沢スキー場 公式サイト（トップの現況）",
      url: "https://gala.co.jp/winter/",
    },
    checkedAt: "2026-12-13T07:02",
  },
  {
    resortId: "urabandai",
    depth: 0,
    source: {
      label: "裏磐梯スキー場 公式サイト（12/14の積雪）",
      url: "https://www.urabandai-ski.jp/",
    },
    checkedAt: "2026-12-14T06:30",
  },
  {
    resortId: "takahata",
    depth: 0,
    source: {
      label: "北日光高畑スキー場 公式サイト（12/14の積雪）",
      url: "https://www.takahata-ski.net/",
    },
    checkedAt: "2026-12-14T06:30",
  },
  {
    resortId: "mt-t",
    depth: 1,
    observedAt: "2026-12-13T12:05",
    source: {
      label: "Mt.T by 星野リゾート 公式サイト（コンディション）",
      url: "https://tanigawadake-joch.com/mt-t/conditions/",
    },
    checkedAt: "2026-12-14T06:30",
  },
];
