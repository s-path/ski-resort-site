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
    checkedAt: "2026-12-22T08:11",
  },
  {
    resortId: "shiga-yakebitaiyama",
    top: 40,
    base: 40,
    observedAt: "2026-12-22T07:45",
    source: {
      label: "志賀高原 焼額山スキー場 公式サイト（積雪情報）",
      url: "https://www.princehotels.co.jp/ski/shiga/winter/",
    },
    checkedAt: "2026-12-22T08:56",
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
    depth: 20,
    source: {
      label: "志賀高原索道協会 リフト運行情報（横手山）",
      url: "https://shigakogen-ski.or.jp/lift/index.php",
    },
    checkedAt: "2026-12-22T07:58",
  },
  {
    resortId: "shiga-takamagahara",
    depth: 50,
    source: {
      label: "志賀高原索道協会 リフト運行情報（高天ヶ原マンモス）",
      url: "https://shigakogen-ski.or.jp/lift/index.php",
    },
    checkedAt: "2026-12-22T07:58",
  },
  {
    resortId: "shiga-ichinose-family",
    depth: 30,
    source: {
      label: "志賀高原索道協会 リフト運行情報（一の瀬ファミリー）",
      url: "https://shigakogen-ski.or.jp/lift/index.php",
    },
    checkedAt: "2026-12-22T07:58",
  },
  {
    resortId: "shiga-kumanoyu",
    depth: 30,
    source: {
      label: "志賀高原索道協会 リフト運行情報（熊の湯）",
      url: "https://shigakogen-ski.or.jp/lift/index.php",
    },
    checkedAt: "2026-12-22T07:58",
  },
  {
    resortId: "happo",
    // 兎平（1,400m）の値。黒菱と山麓は12/21の更新のため入れない
    depth: 50,
    observedAt: "2026-12-22T07:22",
    source: {
      label: "白馬八方尾根スキー場 公式サイト（積雪：兎平 1,400m）",
      url: "https://www.happo-one.jp/",
    },
    checkedAt: "2026-12-22T08:03",
  },
  {
    resortId: "nekoma",
    top: 60,
    base: 44,
    observedAt: "2026-12-21T17:51",
    source: {
      label: "星野リゾート ネコマ マウンテン 公式サイト（北エリアの積雪）",
      url: "https://www.nekoma.co.jp/",
    },
    checkedAt: "2026-12-22T09:05",
  },
  {
    resortId: "grandeco",
    depth: 45,
    observedAt: "2026-12-22T07:53",
    source: {
      label: "グランデコスノーリゾート 公式サイト（ゲレンデ情報）",
      url: "https://grandecoresort.co.jp/snow/course/",
    },
    checkedAt: "2026-12-22T08:03",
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
    depth: 7,
    source: {
      label: "戸隠スキー場 公式サイト（トップの積雪・2026/12/22表示）",
      url: "https://www.togakusi.com/ski/",
    },
    checkedAt: "2026-12-22T07:59",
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
    resortId: "tangram",
    depth: 15,
    observedAt: "2026-12-22T07:36",
    source: {
      label: "タングラムスキーサーカス 公式サイト（CONDITION）",
      url: "https://www.tangram.jp/ski/",
    },
    checkedAt: "2026-12-22T08:00",
  },
  {
    resortId: "yachiho",
    depth: 45,
    source: {
      label:
        "八千穂高原スキー場 公式サイト（TODAY'S YACHIHO・2026年12月22日更新）",
      url: "https://yachiho-kogen.com/ski/manage25-26/index5_1-2.shtml",
    },
    checkedAt: "2026-12-22T08:03",
  },
  {
    resortId: "manza",
    base: 40,
    source: {
      label: "万座温泉スキー場 公式サイト（積雪情報・山麓）",
      url: "https://www.princehotels.co.jp/ski/manza/winter/coursemap/",
    },
    checkedAt: "2026-12-22T08:11",
  },
  {
    resortId: "hunter",
    depth: 50,
    source: {
      label: "ハンターマウンテン塩原 公式サイト（運行情報・2026/12/22表示）",
      url: "https://www.hunter.co.jp/winter/gelande/",
    },
    checkedAt: "2026-12-22T08:11",
  },
  {
    resortId: "tambara",
    depth: 40,
    source: {
      label: "たんばらスキーパーク 公式サイト（運行情報・2026/12/22表示）",
      url: "https://www.tambara.co.jp/winter/gelande/",
    },
    checkedAt: "2026-12-22T08:11",
  },
  {
    resortId: "ryuo",
    depth: 30,
    source: {
      label: "竜王スキーパーク 公式サイト（TODAY'S RYUOO・12/22表示）",
      url: "https://ryuoo.com/winter/",
    },
    checkedAt: "2026-12-22T08:14",
  },
  {
    resortId: "jigatake",
    depth: 40,
    observedAt: "2026-12-22T07:45",
    source: {
      label: "爺ガ岳スキー場 公式サイト（今日のゲレンデ状況）",
      url: "https://jiigatake.com/",
    },
    checkedAt: "2026-12-22T08:10",
  },
  {
    resortId: "kurohime",
    top: 20,
    base: 10,
    source: {
      label: "黒姫高原スノーパーク 公式サイト（ゲレンデ情報・12/22表示）",
      url: "https://kurohime-kogen.co.jp/winter/",
    },
    checkedAt: "2026-12-22T08:13",
  },
];
