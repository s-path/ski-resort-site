import type { GelandeSnow } from "@/lib/resort-types";

// ゲレンデの積雪（公式発表）。毎朝の確認で、公式サイト・公式SNS・索道協会のページから取る。
// 予報やお天気ウィジェットの値は入れない。値が書かれていても時刻のないものは observedAt を空にする。
// checkedAt から SNOW_MAX_AGE_DAYS 日を過ぎたものは表示しない（古い積雪を出さないため）。

export const GELANDE_SNOW: GelandeSnow[] = [
  {
    resortId: "goryu",
    top: 60,
    base: 30,
    source: {
      label:
        "エイブル白馬五竜 公式サイト（マウンテンレポート：アルプス平・とおみ）",
      url: "https://www.hakubagoryu.jp/mountain-report-and-forecast/",
    },
    checkedAt: "2026-12-24T09:20",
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
    checkedAt: "2026-12-24T09:20",
  },
  {
    resortId: "shiga-yakebitaiyama",
    top: 40,
    base: 40,
    observedAt: "2026-12-24T07:45",
    source: {
      label: "志賀高原 焼額山スキー場 公式サイト（積雪情報）",
      url: "https://www.princehotels.co.jp/ski/shiga/winter/",
    },
    checkedAt: "2026-12-24T09:20",
  },
  {
    resortId: "sugadaira",
    depth: 50,
    observedAt: "2026-12-24T08:00",
    source: {
      label: "菅平高原スノーリゾート 公式サイト",
      url: "https://sugadaira-snowresort.com/",
    },
    checkedAt: "2026-12-24T09:20",
  },
  {
    resortId: "shiga-yokoteyama",
    depth: 20,
    source: {
      label: "志賀高原索道協会 リフト運行情報（横手山）",
      url: "https://shigakogen-ski.or.jp/lift/index.php",
    },
    checkedAt: "2026-12-24T09:20",
  },
  {
    resortId: "shiga-takamagahara",
    depth: 50,
    source: {
      label: "志賀高原索道協会 リフト運行情報（高天ヶ原マンモス）",
      url: "https://shigakogen-ski.or.jp/lift/index.php",
    },
    checkedAt: "2026-12-24T09:20",
  },
  {
    resortId: "shiga-ichinose-family",
    depth: 30,
    source: {
      label: "志賀高原索道協会 リフト運行情報（一の瀬ファミリー）",
      url: "https://shigakogen-ski.or.jp/lift/index.php",
    },
    checkedAt: "2026-12-24T09:20",
  },
  {
    resortId: "shiga-kumanoyu",
    depth: 30,
    source: {
      label: "志賀高原索道協会 リフト運行情報（熊の湯）",
      url: "https://shigakogen-ski.or.jp/lift/index.php",
    },
    checkedAt: "2026-12-24T09:20",
  },
  {
    resortId: "happo",
    // 兎平（1,400m）の値
    depth: 58,
    observedAt: "2026-12-24T07:29",
    source: {
      label: "白馬八方尾根スキー場 公式サイト（積雪：兎平 1,400m）",
      url: "https://www.happo-one.jp/",
    },
    checkedAt: "2026-12-24T09:20",
  },
  {
    resortId: "nekoma",
    top: 58,
    base: 37,
    observedAt: "2026-12-23T17:51",
    source: {
      label: "星野リゾート ネコマ マウンテン 公式サイト（北エリアの積雪）",
      url: "https://www.nekoma.co.jp/",
    },
    checkedAt: "2026-12-24T09:20",
  },
  {
    resortId: "grandeco",
    depth: 40,
    observedAt: "2026-12-24T07:45",
    source: {
      label: "グランデコスノーリゾート 公式サイト（ゲレンデ情報）",
      url: "https://grandecoresort.co.jp/snow/course/",
    },
    checkedAt: "2026-12-24T09:20",
  },
  {
    resortId: "fujiten",
    depth: 20,
    observedAt: "2026-12-24T08:14",
    source: {
      label: "ふじてんスノーリゾート 公式サイト（本日のゲレンデ情報）",
      url: "https://www.fujiten.net/slopeguide/condition/",
    },
    checkedAt: "2026-12-24T09:20",
  },
  {
    resortId: "togakushi",
    depth: 20,
    source: {
      label: "戸隠スキー場 公式サイト（トップの積雪・2026/12/24表示）",
      url: "https://www.togakusi.com/ski/",
    },
    checkedAt: "2026-12-24T09:20",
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
  {
    resortId: "yachiho",
    depth: 45,
    source: {
      label:
        "八千穂高原スキー場 公式サイト（TODAY'S YACHIHO・2026年12月24日更新）",
      url: "https://yachiho-kogen.com/ski/manage25-26/index5_1-2.shtml",
    },
    checkedAt: "2026-12-24T09:20",
  },
  {
    resortId: "manza",
    base: 40,
    source: {
      label: "万座温泉スキー場 公式サイト（積雪情報・山麓）",
      url: "https://www.princehotels.co.jp/ski/manza/winter/coursemap/",
    },
    checkedAt: "2026-12-24T09:20",
  },
  {
    resortId: "hunter",
    depth: 50,
    source: {
      label: "ハンターマウンテン塩原 公式サイト（運行情報・2026/12/24表示）",
      url: "https://www.hunter.co.jp/winter/gelande/",
    },
    checkedAt: "2026-12-24T09:20",
  },
  {
    resortId: "tambara",
    depth: 50,
    source: {
      label: "たんばらスキーパーク 公式サイト（運行情報・2026/12/24表示）",
      url: "https://www.tambara.co.jp/winter/gelande/",
    },
    checkedAt: "2026-12-24T09:20",
  },
  {
    resortId: "ryuo",
    depth: 30,
    source: {
      label: "竜王スキーパーク 公式サイト（TODAY'S RYUOO・12/24表示）",
      url: "https://ryuoo.com/winter/",
    },
    checkedAt: "2026-12-24T09:20",
  },
  {
    resortId: "jigatake",
    depth: 40,
    observedAt: "2026-12-24T07:39",
    source: {
      label: "爺ガ岳スキー場 公式サイト（今日のゲレンデ状況）",
      url: "https://jiigatake.com/",
    },
    checkedAt: "2026-12-24T09:20",
  },
  {
    resortId: "kurohime",
    top: 10,
    base: 5,
    source: {
      label: "黒姫高原スノーパーク 公式サイト（ゲレンデ情報・12/24表示）",
      url: "https://kurohime-kogen.co.jp/winter/",
    },
    checkedAt: "2026-12-24T09:20",
  },
  {
    resortId: "kagura",
    top: 40,
    base: 20,
    observedAt: "2026-12-24T07:00",
    source: {
      label: "かぐらスキー場 公式サイト（積雪情報）",
      url: "https://www.princehotels.co.jp/ski/kagura/winter/",
    },
    checkedAt: "2026-12-24T09:20",
  },
  {
    resortId: "naeba",
    top: 20,
    base: 5,
    observedAt: "2026-12-24T08:00",
    source: {
      label: "苗場スキー場 公式サイト（積雪情報）",
      url: "https://www.princehotels.co.jp/ski/naeba/winter/",
    },
    checkedAt: "2026-12-24T09:20",
  },
  {
    resortId: "okutadami",
    top: 25,
    observedAt: "2026-12-24T08:00",
    source: {
      label: "奥只見丸山スキー場 公式サイト（ゲレンデ情報・山頂）",
      url: "https://www.okutadami.co.jp/ski/",
    },
    checkedAt: "2026-12-24T09:20",
  },
  {
    resortId: "kazawa",
    depth: 60,
    observedAt: "2026-12-24T07:00",
    source: {
      label: "鹿沢スノーエリア 公式サイト（ゲレンデ情報）",
      url: "http://www.kazawa.com/snow/",
    },
    checkedAt: "2026-12-24T09:20",
  },
  {
    resortId: "kurumayama",
    depth: 30,
    observedAt: "2026-12-24T08:00",
    source: {
      label: "車山高原SKYPARKスキー場 公式サイト（今日の車山）",
      url: "https://winter.kurumayama-skypark.com/today",
    },
    checkedAt: "2026-12-24T09:20",
  },
  {
    resortId: "norn",
    depth: 30,
    observedAt: "2026-12-24T07:15",
    source: {
      label: "ノルンみなかみスキー場 公式サイト（本日のノルン）",
      url: "https://norn.co.jp/winter/gerande/",
    },
    checkedAt: "2026-12-24T09:20",
  },
  {
    resortId: "adatara",
    depth: 25,
    source: {
      label: "あだたら高原スキー場 公式サイト（2026/12/24更新）",
      url: "https://www.adatara-resort.com/ski/",
    },
    checkedAt: "2026-12-24T09:20",
  },
  {
    resortId: "sunmeadows",
    depth: 30,
    source: {
      label:
        "サンメドウズ清里スキー場 公式サイト（本日のコンディション・2026/12/24表示）",
      url: "https://www.sunmeadows.co.jp/winter/today/",
    },
    checkedAt: "2026-12-24T09:20",
  },
  {
    resortId: "kusatsu",
    depth: 20,
    observedAt: "2026-12-24T08:00",
    source: {
      label: "草津温泉スキー場 公式サイト（本日のゲレンデ情報）",
      url: "https://www.932-onsen.com/winter/news/339.php",
    },
    checkedAt: "2026-12-24T09:40",
  },
];
