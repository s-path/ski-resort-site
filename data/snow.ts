import type { GelandeSnow } from "@/lib/resort-types";

// ゲレンデの積雪（公式発表）。毎朝の確認で、公式サイト・公式SNS・索道協会のページから取る。
// 予報やお天気ウィジェットの値は入れない。値が書かれていても時刻のないものは observedAt を空にする。
// checkedAt から SNOW_MAX_AGE_DAYS 日を過ぎたものは表示しない（古い積雪を出さないため）。

export const GELANDE_SNOW: GelandeSnow[] = [
  {
    resortId: "goryu",
    top: 170,
    base: 90,
    source: {
      label:
        "エイブル白馬五竜 公式サイト（マウンテンレポート：アルプス平・とおみ）",
      url: "https://www.hakubagoryu.jp/mountain-report-and-forecast/",
    },
    checkedAt: "2027-01-02T09:26",
  },
  {
    resortId: "tsugaike",
    top: 170,
    base: 100,
    source: {
      label:
        "つがいけマウンテンリゾート 公式サイト（スノー：山頂駅・山麓駅・12/29表示）",
      url: "https://www.tsugaike.gr.jp/snow",
    },
    checkedAt: "2026-12-29T11:01",
  },
  {
    resortId: "karuizawa-prince",
    top: 50,
    base: 50,
    observedAt: "2027-01-02T08:00",
    source: {
      label:
        "軽井沢プリンスホテルスキー場 公式サイト（トップの積雪情報・人工雪）",
      url: "https://www.princehotels.co.jp/ski/karuizawa/winter/",
    },
    checkedAt: "2027-01-02T09:25",
  },
  {
    resortId: "shiga-yakebitaiyama",
    depth: 80,
    source: {
      label: "志賀高原索道協会 リフト運行情報（焼額山・2027/01/02更新）",
      url: "https://shigakogen-ski.or.jp/lift/index.php",
    },
    checkedAt: "2027-01-02T09:31",
  },
  {
    resortId: "sugadaira",
    depth: 60,
    observedAt: "2026-12-31T06:30",
    source: {
      label: "菅平高原スノーリゾート 公式サイト",
      url: "https://sugadaira-snowresort.com/",
    },
    checkedAt: "2026-12-31T09:36",
  },
  {
    resortId: "shiga-yokoteyama",
    depth: 25,
    source: {
      label: "志賀高原索道協会 リフト運行情報（横手山・2027/01/02更新）",
      url: "https://shigakogen-ski.or.jp/lift/index.php",
    },
    checkedAt: "2027-01-02T09:31",
  },
  {
    resortId: "shiga-takamagahara",
    depth: 80,
    source: {
      label:
        "志賀高原索道協会 リフト運行情報（高天ヶ原マンモス・2027/01/02更新）",
      url: "https://shigakogen-ski.or.jp/lift/index.php",
    },
    checkedAt: "2027-01-02T09:31",
  },
  {
    resortId: "shiga-ichinose-family",
    depth: 100,
    source: {
      label:
        "志賀高原索道協会 リフト運行情報（一の瀬ファミリー・2027/01/02更新）",
      url: "https://shigakogen-ski.or.jp/lift/index.php",
    },
    checkedAt: "2027-01-02T09:31",
  },
  {
    resortId: "shiga-kumanoyu",
    depth: 60,
    source: {
      label: "志賀高原索道協会 リフト運行情報（熊の湯・2027/01/02更新）",
      url: "https://shigakogen-ski.or.jp/lift/index.php",
    },
    checkedAt: "2027-01-02T09:31",
  },
  {
    resortId: "happo",
    depth: 161,
    observedAt: "2027-01-02T06:37",
    source: {
      label: "白馬八方尾根スキー場 公式サイト（積雪：兎平 1,400m）",
      url: "https://www.happo-one.jp/",
    },
    checkedAt: "2027-01-02T09:26",
  },
  {
    resortId: "nekoma",
    top: 112,
    base: 74,
    observedAt: "2027-01-02T07:53",
    source: {
      label: "星野リゾート ネコマ マウンテン 公式サイト（トップの積雪）",
      url: "https://www.nekoma.co.jp/",
    },
    checkedAt: "2027-01-02T09:36",
  },
  {
    resortId: "grandeco",
    depth: 120,
    observedAt: "2027-01-02T07:40",
    source: {
      label: "グランデコスノーリゾート 公式サイト（ゲレンデ情報）",
      url: "https://grandecoresort.co.jp/snow/course/",
    },
    checkedAt: "2027-01-02T09:26",
  },
  {
    resortId: "fujiten",
    depth: 40,
    observedAt: "2027-01-01T09:14",
    source: {
      label: "ふじてんスノーリゾート 公式サイト（本日のゲレンデ情報）",
      url: "https://www.fujiten.net/slopeguide/condition/",
    },
    checkedAt: "2027-01-01T09:36",
  },
  {
    resortId: "togakushi",
    depth: 150,
    observedAt: "2027-01-02T09:00",
    source: {
      label: "戸隠スキー場 公式サイト（トップの積雪・9:00更新）",
      url: "https://www.togakusi.com/ski/",
    },
    checkedAt: "2027-01-02T09:26",
  },
  {
    resortId: "urabandai",
    depth: 30,
    source: {
      label: "裏磐梯スキー場 公式サイト（最新ゲレンデ情報・12/31）",
      url: "https://www.urabandai-ski.jp/",
    },
    checkedAt: "2026-12-31T09:32",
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
    resortId: "yachiho",
    depth: 50,
    source: {
      label:
        "八千穂高原スキー場 公式サイト（TODAY'S YACHIHO・2026年12月31日更新）",
      url: "https://yachiho-kogen.com/ski/manage25-26/index5_1-2.shtml",
    },
    checkedAt: "2026-12-31T09:26",
  },
  {
    resortId: "manza",
    top: 50,
    base: 50,
    observedAt: "2027-01-02T08:00",
    source: {
      label: "万座温泉スキー場 公式サイト（積雪情報：山頂・山麓）",
      url: "https://www.princehotels.co.jp/ski/manza/winter/",
    },
    checkedAt: "2027-01-02T09:25",
  },
  {
    resortId: "hunter",
    depth: 60,
    source: {
      label: "ハンターマウンテン塩原 公式サイト（ゲレンデ情報・1/1表示）",
      url: "https://www.hunter.co.jp/winter/gelande/",
    },
    checkedAt: "2027-01-01T09:31",
  },
  {
    resortId: "tambara",
    depth: 80,
    source: {
      label: "たんばらスキーパーク 公式サイト（ゲレンデ情報・2027/01/02表示）",
      url: "https://www.tambara.co.jp/winter/gelande/",
    },
    checkedAt: "2027-01-02T09:26",
  },
  {
    resortId: "ryuo",
    depth: 80,
    source: {
      label: "竜王スキーパーク 公式サイト（TODAY'S RYUOO・1/2表示）",
      url: "https://ryuoo.com/winter/",
    },
    checkedAt: "2027-01-02T09:37",
  },
  {
    resortId: "jigatake",
    depth: 60,
    observedAt: "2027-01-01T07:12",
    source: {
      label: "爺ガ岳スキー場 公式サイト（今日のゲレンデ状況）",
      url: "https://jiigatake.com/",
    },
    checkedAt: "2027-01-01T09:26",
  },
  {
    resortId: "kagura",
    top: 120,
    base: 50,
    observedAt: "2027-01-02T07:00",
    source: {
      label: "かぐらスキー場 公式サイト（積雪情報）",
      url: "https://www.princehotels.co.jp/ski/kagura/winter/",
    },
    checkedAt: "2027-01-02T09:25",
  },
  {
    resortId: "naeba",
    top: 80,
    base: 50,
    observedAt: "2027-01-02T08:00",
    source: {
      label: "苗場スキー場 公式サイト（積雪情報）",
      url: "https://www.princehotels.co.jp/ski/naeba/winter/",
    },
    checkedAt: "2027-01-02T09:25",
  },
  {
    resortId: "okutadami",
    depth: 100,
    observedAt: "2026-12-30T08:00",
    source: {
      label: "奥只見丸山スキー場 公式サイト（ゲレンデ情報）",
      url: "https://www.okutadami.co.jp/ski/",
    },
    checkedAt: "2026-12-30T20:47",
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
    depth: 40,
    observedAt: "2027-01-01T06:00",
    source: {
      label: "車山高原SKYPARKスキー場 公式サイト（今日の車山）",
      url: "https://winter.kurumayama-skypark.com/today",
    },
    checkedAt: "2027-01-01T23:13",
  },
  {
    resortId: "norn",
    depth: 30,
    observedAt: "2027-01-01T06:40",
    source: {
      label: "ノルンみなかみスキー場 公式サイト（本日のノルン）",
      url: "https://norn.co.jp/winter/gerande/",
    },
    checkedAt: "2027-01-01T11:28",
  },
  {
    resortId: "adatara",
    depth: 35,
    source: {
      label: "あだたら高原スキー場 公式サイト（2027/1/2更新）",
      url: "https://www.adatara-resort.com/ski/",
    },
    checkedAt: "2027-01-02T09:26",
  },
  {
    resortId: "sunmeadows",
    depth: 40,
    observedAt: "2027-01-01T08:00",
    source: {
      label: "サンメドウズ清里スキー場 公式サイト（本日の状況・1/1 8:00現在）",
      url: "http://www.sunmeadows.co.jp/",
    },
    checkedAt: "2027-01-01T09:26",
  },
  {
    resortId: "kusatsu",
    depth: 30,
    observedAt: "2027-01-01T05:00",
    source: {
      label: "草津温泉スキー場 公式サイト（本日のゲレンデ情報）",
      url: "https://www.932-onsen.com/winter/news/339.php",
    },
    checkedAt: "2027-01-01T09:26",
  },
  {
    resortId: "minowa",
    depth: 60,
    source: {
      label: "イナワシロ箕輪スキー場 公式サイト（1/2の情報）",
      url: "https://www.inawashiro-minowa.com/",
    },
    checkedAt: "2027-01-02T07:51",
  },
  {
    resortId: "minenohara",
    depth: 60,
    source: {
      label: "峰の原高原スキー場 公式サイト（営業情報・12/31更新）",
      url: "https://minenoharakogen.com/",
    },
    checkedAt: "2026-12-31T17:30",
  },
  {
    resortId: "fujimi-panorama",
    top: 30,
    observedAt: "2027-01-01T07:35",
    source: {
      label: "富士見パノラマリゾート 公式サイト（ゲレンデ状況：山頂付近）",
      url: "https://www.fujimipanorama.com/snow/",
    },
    checkedAt: "2027-01-01T19:54",
  },
  {
    resortId: "ikenotaira",
    depth: 90,
    source: {
      label:
        "池の平温泉アルペンブリックスキー場 公式サイト（本日の営業・12/31表示）",
      url: "https://alpenblick-resort.com/ski",
    },
    checkedAt: "2026-12-31T07:54",
  },
  {
    resortId: "katashina",
    depth: 40,
    source: {
      label: "かたしな高原スキー場 公式サイト（本日の営業状況・1/1）",
      url: "https://www.katashinakogen.co.jp/",
    },
    checkedAt: "2027-01-01T09:26",
  },
  {
    resortId: "chateraise-koumi",
    top: 30,
    base: 30,
    observedAt: "2026-12-31T07:07",
    source: {
      label:
        "シャトレーゼスキーバレー小海 公式サイト（ゲレンデ情報：山頂・山麓）",
      url: "https://koumi.chateraiseski.jp/",
    },
    checkedAt: "2026-12-31T20:50",
  },
  {
    resortId: "nozawa",
    top: 75,
    base: 40,
    observedAt: "2027-01-01T08:09",
    source: {
      label: "野沢温泉スキー場 公式サイト（やまびこ・長坂）",
      url: "https://nozawaski.com/",
    },
    checkedAt: "2027-01-01T09:26",
  },
  {
    resortId: "sanosaka",
    depth: 60,
    observedAt: "2027-01-02T08:51",
    source: {
      label: "White Resort 白馬さのさか 公式サイト",
      url: "https://sanosaka.jp/",
    },
    checkedAt: "2027-01-02T09:26",
  },
  {
    resortId: "blanche",
    depth: 40,
    observedAt: "2026-12-26T07:00",
    source: {
      label: "ブランシュたかやま 公式サイト",
      url: "https://blanche-ski.com/winter/",
    },
    checkedAt: "2026-12-26T08:50",
  },
  {
    resortId: "oze-iwakura",
    top: 60,
    base: 30,
    observedAt: "2027-01-02T07:12",
    source: {
      label:
        "ホワイトワールド尾瀬岩鞍 公式サイト（本日のゲレンデ情報：上部・ベース）",
      url: "https://www.oze-iwakura.co.jp/ski/slopeguide/today/",
    },
    checkedAt: "2027-01-02T09:37",
  },
  {
    resortId: "norikura-hakuba",
    depth: 60,
    observedAt: "2027-01-02T09:08",
    source: {
      label: "白馬乗鞍温泉スキー場 公式サイト（天候／コンディション）",
      url: "https://www.hakunori.com/",
    },
    checkedAt: "2027-01-02T09:37",
  },
  {
    resortId: "akakura-kanko",
    depth: 110,
    source: {
      label: "赤倉観光リゾートスキー場 公式サイト（12/31の情報）",
      url: "https://akr-ski.com/",
    },
    checkedAt: "2026-12-31T09:31",
  },
  {
    resortId: "myoko-runrun",
    depth: 90,
    source: {
      label: "休暇村妙高ルンルンスキー場 公式サイト（1/1の情報）",
      url: "https://www.qkamura.or.jp/myoukou/ski/index.asp",
    },
    checkedAt: "2027-01-01T09:26",
  },
  {
    resortId: "gala",
    depth: 80,
    source: {
      label: "GALA湯沢スキー場 公式サイト（トップの現況・1/1）",
      url: "https://gala.co.jp/winter/",
    },
    checkedAt: "2027-01-01T09:33",
  },
  {
    resortId: "ishiuchi",
    depth: 80,
    observedAt: "2027-01-02T07:00",
    source: {
      label: "石打丸山スキー場 公式サイト（中腹の積雪・1/2 7:00更新）",
      url: "https://ishiuchi.or.jp/winter/",
    },
    checkedAt: "2027-01-02T09:26",
  },
  {
    resortId: "joetsu-kokusai",
    depth: 80,
    observedAt: "2027-01-02T08:00",
    source: {
      label: "上越国際スキー場 公式サイト（1/2 8時現在）",
      url: "https://jkokusai.co.jp/ski/gelande/",
    },
    checkedAt: "2027-01-02T09:36",
  },
  {
    resortId: "muikamachi-hakkaisan",
    top: 100,
    base: 55,
    observedAt: "2027-01-02T07:30",
    source: {
      label: "六日町八海山スキー場 公式サイト（1/2 7:30現在）",
      url: "https://www.princehotels.co.jp/ski/hakkaisan/winter/",
    },
    checkedAt: "2027-01-02T09:26",
  },
  {
    resortId: "suginohara",
    top: 110,
    base: 50,
    observedAt: "2027-01-02T07:30",
    source: {
      label: "妙高杉ノ原スキー場 公式サイト（1/2 7:30現在）",
      url: "https://www.princehotels.co.jp/ski/myoko/winter/",
    },
    checkedAt: "2027-01-02T09:25",
  },
  {
    resortId: "charmant-hiuchi",
    depth: 130,
    observedAt: "2027-01-02T08:18",
    source: {
      label: "シャルマン火打スキー場 公式サイト（1/2 8:18更新）",
      url: "https://charmant-hiuchi.jp/",
    },
    checkedAt: "2027-01-02T09:26",
  },
  {
    resortId: "romance",
    depth: 20,
    observedAt: "2026-12-29T07:32",
    source: {
      label: "スノーリゾートロマンスの神様 公式サイト（12/29 7:32更新）",
      url: "https://kijimadaira-ski.com/",
    },
    checkedAt: "2026-12-30T00:10",
  },
  {
    resortId: "kamui-misaka",
    depth: 30,
    source: {
      label: "カムイみさかスキー場 公式サイト（本日の情報・12/27）",
      url: "https://misaka.kamuisp.com/",
    },
    checkedAt: "2026-12-27T09:13",
  },
  {
    resortId: "kandatsu",
    depth: 60,
    source: {
      label: "神立スノーリゾート 公式サイト（トップの現況・1/2）",
      url: "https://www.kandatsu.com/",
    },
    checkedAt: "2027-01-02T09:36",
  },
  {
    resortId: "mt-t",
    depth: 80,
    observedAt: "2027-01-01T12:56",
    source: {
      label: "Mt.T by 星野リゾート 公式サイト（コンディション・1/1 12:56更新）",
      url: "https://tanigawadake-joch.com/mt-t/conditions/",
    },
    checkedAt: "2027-01-01T18:21",
  },
  {
    resortId: "kurohime",
    top: 60,
    base: 30,
    source: {
      label: "黒姫高原スノーパーク 公式サイト（ゲレンデ情報・1/1表示）",
      url: "https://kurohime-kogen.co.jp/winter/",
    },
    checkedAt: "2027-01-01T17:38",
  },
  {
    resortId: "togari",
    top: 80,
    base: 35,
    observedAt: "2027-01-01T13:03",
    source: {
      label: "戸狩温泉スキー場 公式サイト（1/1 13:03更新）",
      url: "https://togari.jp/winter/",
    },
    checkedAt: "2027-01-02T07:34",
  },
  {
    resortId: "tateshina-tokyu",
    depth: 20,
    source: {
      label: "蓼科東急スキー場 公式サイト（1/1表示）",
      url: "https://www.tateshina-tokyu.com/ski/",
    },
    checkedAt: "2027-01-01T15:02",
  },
  {
    resortId: "akakura-onsen",
    depth: 120,
    observedAt: "2027-01-02T07:30",
    source: {
      label: "赤倉温泉スキー場 公式サイト（1/2 7:30更新）",
      url: "https://akakura-ski.com/gelande/",
    },
    checkedAt: "2027-01-02T09:35",
  },
  {
    resortId: "fujiwara",
    depth: 40,
    observedAt: "2027-01-01T05:00",
    source: {
      label: "水上高原・奥利根温泉 藤原スキー場 公式サイト（1/1 5時現在）",
      url: "https://fujiwaraski.com/",
    },
    checkedAt: "2027-01-01T12:11",
  },
  {
    resortId: "maiko",
    depth: 40,
    observedAt: "2026-12-27T11:00",
    source: {
      label: "舞子スノーリゾート 公式サイト（12/27 11:00時点）",
      url: "https://www.maiko-resort.com/news/202627openinfo.html",
    },
    checkedAt: "2026-12-27T14:08",
  },
  {
    resortId: "yuzawa-kogen",
    depth: 20,
    source: {
      label: "湯沢高原スキー場 公式サイト（12/28 9:00更新）",
      url: "https://www.yuzawakogen.com/",
    },
    checkedAt: "2026-12-28T09:15",
  },
  {
    resortId: "iwappara",
    depth: 45,
    source: {
      label: "岩原スキー場 公式サイト（1/2のゲレンデコンディション）",
      url: "https://iwa-ppara.com/gelandecond/20670102/",
    },
    checkedAt: "2027-01-02T09:36",
  },
  {
    resortId: "muika",
    depth: 60,
    source: {
      label: "ムイカスノーリゾート 公式サイト（6:30時点・1/1に確認）",
      url: "https://www.muikamachi.com/ski/",
    },
    checkedAt: "2027-01-01T11:30",
  },
  {
    resortId: "chateraise-nobeyama",
    top: 40,
    base: 40,
    observedAt: "2027-01-02T06:57",
    source: {
      label: "シャトレーゼスキーバレー野辺山 公式サイト（1/2 6:57更新）",
      url: "https://nobeyama.chateraiseski.jp/",
    },
    checkedAt: "2027-01-02T09:26",
  },
  {
    resortId: "shiga-okushiga",
    depth: 50,
    source: {
      label: "志賀高原索道協会 リフト運行情報（奥志賀高原・2027/01/02更新）",
      url: "https://shigakogen-ski.or.jp/lift/index.php",
    },
    checkedAt: "2027-01-02T09:31",
  },
  {
    resortId: "shiga-maruike",
    depth: 50,
    source: {
      label: "志賀高原索道協会 リフト運行情報（丸池・2027/01/02更新）",
      url: "https://shigakogen-ski.or.jp/lift/index.php",
    },
    checkedAt: "2027-01-02T09:31",
  },
  {
    resortId: "karuizawa-snowpark",
    depth: 25,
    source: {
      label: "軽井沢スノーパーク 公式サイト（12/31 9:27現在）",
      url: "https://karuizawa-snowpark.com/",
    },
    checkedAt: "2026-12-31T09:27",
  },
  {
    resortId: "x-jam",
    depth: 80,
    observedAt: "2027-01-02T08:23",
    source: {
      label: "X-JAM高井富士 公式サイト（1/2 8:23更新）",
      url: "https://x-jam.jp/",
    },
    checkedAt: "2027-01-02T09:26",
  },
  {
    resortId: "yomase",
    depth: 70,
    observedAt: "2027-01-02T08:23",
    source: {
      label: "よませ温泉スキー場 公式サイト（1/2 8:23更新）",
      url: "https://x-jam.jp/",
    },
    checkedAt: "2027-01-02T09:26",
  },
  {
    resortId: "inawashiro",
    depth: 20,
    source: {
      label: "絶景・猪苗代スキー場 公式サイト（ベースエリア・1/1）",
      url: "https://www.inawashiro-ski.com/",
    },
    checkedAt: "2027-01-01T09:26",
  },
  {
    resortId: "chateau-shiozawa",
    depth: 60,
    source: {
      label: "シャトー塩沢スキー場 公式サイト（12/30）",
      url: "https://chateau-shiozawa.jp/winter/",
    },
    checkedAt: "2026-12-30T09:18",
  },
  {
    resortId: "naspa",
    depth: 30,
    observedAt: "2026-12-31T09:54",
    source: {
      label: "NASPAスキーガーデン 公式サイト（12/31 9:54更新）",
      url: "https://www.naspa.co.jp/ski/",
    },
    checkedAt: "2026-12-31T11:30",
  },
  {
    resortId: "listel",
    depth: 25,
    source: {
      label: "リステルスキーファンタジア 公式サイト（1/1付）",
      url: "https://www.listel-inawashiro.jp/snow_season/",
    },
    checkedAt: "2027-01-01T09:26",
  },
  {
    resortId: "shiga-hoppo-bunadaira",
    depth: 20,
    source: {
      label: "志賀高原索道協会 リフト運行情報（発哺ブナ平・2027/01/02更新）",
      url: "https://shigakogen-ski.or.jp/lift/index.php",
    },
    checkedAt: "2027-01-02T09:31",
  },
  {
    resortId: "houdaigi",
    depth: 50,
    observedAt: "2026-12-30T05:02",
    source: {
      label: "群馬みなかみほうだいぎスキー場 公式サイト（トップの積雪）",
      url: "https://hodaigi.jp/",
    },
    checkedAt: "2026-12-30T12:46",
  },
  {
    resortId: "royal-hill",
    depth: 30,
    observedAt: "2026-12-31T08:00",
    source: {
      label: "白樺湖ロイヤルヒルスキー場 公式サイト（トップの積雪）",
      url: "https://royalhill.co.jp/",
    },
    checkedAt: "2026-12-31T09:26",
  },
  {
    resortId: "tangram",
    depth: 52,
    observedAt: "2026-12-31T07:54",
    source: {
      label: "タングラムスキーサーカス 公式サイト（トップの積雪）",
      url: "https://www.tangram.jp/ski/",
    },
    checkedAt: "2026-12-31T08:16",
  },
  {
    resortId: "iizuna",
    depth: 50,
    source: {
      label: "いいづなリゾートスキー場 公式サイト（本日のゲレンデ情報・12/31）",
      url: "https://iizunaresort.com/",
    },
    checkedAt: "2026-12-31T09:31",
  },
  {
    resortId: "shiga-nishitateyama",
    depth: 20,
    source: {
      label: "志賀高原索道協会 リフト運行情報（西館山・2027/01/02更新）",
      url: "https://shigakogen-ski.or.jp/lift/index.php",
    },
    checkedAt: "2027-01-02T09:31",
  },
  {
    resortId: "shiga-ichinose-diamond",
    depth: 70,
    source: {
      label:
        "志賀高原索道協会 リフト運行情報（一の瀬ダイヤモンド・2027/01/02更新）",
      url: "https://shigakogen-ski.or.jp/lift/index.php",
    },
    checkedAt: "2027-01-02T09:31",
  },
  {
    resortId: "shiga-ichinose-yamanokami",
    depth: 70,
    source: {
      label: "志賀高原索道協会 リフト運行情報（一の瀬山の神・2027/01/02更新）",
      url: "https://shigakogen-ski.or.jp/lift/index.php",
    },
    checkedAt: "2027-01-02T09:31",
  },
  {
    resortId: "shiga-sunvalley",
    depth: 50,
    source: {
      label: "志賀高原索道協会 リフト運行情報（サンバレー・2027/01/02更新）",
      url: "https://shigakogen-ski.or.jp/lift/index.php",
    },
    checkedAt: "2027-01-02T09:31",
  },
  {
    resortId: "okutone",
    depth: 40,
    observedAt: "2027-01-01T12:00",
    source: {
      label: "奥利根スノーパーク 公式サイト（1/1 12:00更新）",
      url: "https://okutone.jp/gelande/",
    },
    checkedAt: "2027-01-01T23:31",
  },
  {
    resortId: "edelweiss",
    depth: 40,
    source: {
      label: "エーデルワイススキーリゾート 公式サイト（1/2の情報）",
      url: "https://edelsnow.com/",
    },
    checkedAt: "2027-01-02T09:26",
  },
  {
    resortId: "kashimayari",
    depth: 86,
    source: {
      label: "HAKUBA VALLEY 鹿島槍スキー場 公式サイト（1/2の情報）",
      url: "https://www.kashimayari.net/snow/fields/",
    },
    checkedAt: "2027-01-02T09:38",
  },
  {
    resortId: "shiga-terakoya",
    depth: 40,
    source: {
      label: "志賀高原索道協会 リフト運行情報（寺小屋・2027/01/02更新）",
      url: "https://shigakogen-ski.or.jp/lift/index.php",
    },
    checkedAt: "2027-01-02T09:31",
  },
  {
    resortId: "shiga-shibutoge",
    depth: 25,
    source: {
      label: "志賀高原索道協会 リフト運行情報（渋峠・2027/01/02更新）",
      url: "https://shigakogen-ski.or.jp/lift/index.php",
    },
    checkedAt: "2027-01-02T09:31",
  },
  {
    resortId: "shiga-hasuike",
    depth: 50,
    source: {
      label: "志賀高原索道協会 リフト運行情報（蓮池・2027/01/02更新）",
      url: "https://shigakogen-ski.or.jp/lift/index.php",
    },
    checkedAt: "2027-01-02T09:31",
  },
  {
    resortId: "daikura",
    depth: 30,
    source: {
      label: "会津高原だいくらスキー場 公式サイト（トップの現況・1/2）",
      url: "https://daikura.net/",
    },
    checkedAt: "2027-01-02T09:33",
  },
  {
    resortId: "nango",
    top: 40,
    base: 30,
    source: {
      label:
        "会津高原南郷スキー場 公式サイト（ゲレンデコンディション・2027年1月2日）",
      url: "https://www.nango-ski.com/",
    },
    checkedAt: "2027-01-02T09:34",
  },
  {
    resortId: "takatsue",
    depth: 60,
    source: {
      label: "北日光たかつえスキー場 公式サイト（スペーシア前・1/2）",
      url: "https://takatsue.jp/",
    },
    checkedAt: "2027-01-02T09:33",
  },
  {
    resortId: "oguna-hotaka",
    depth: 40,
    observedAt: "2027-01-02T06:33",
    source: {
      label: "オグナほたかスキー場 公式サイト（1/2 6:33更新）",
      url: "https://k-hotaka.jp/ogna/slope-guide/",
    },
    checkedAt: "2027-01-02T09:34",
  },
  {
    resortId: "hakkaisan-sanroku",
    depth: 50,
    observedAt: "2027-01-02T07:50",
    source: {
      label: "八海山麓スキー場 公式サイト（1/2 7:50更新）",
      url: "https://hakkai36.com/",
    },
    checkedAt: "2027-01-02T09:26",
  },
];
