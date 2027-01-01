import type { GelandeSnow } from "@/lib/resort-types";

// ゲレンデの積雪（公式発表）。毎朝の確認で、公式サイト・公式SNS・索道協会のページから取る。
// 予報やお天気ウィジェットの値は入れない。値が書かれていても時刻のないものは observedAt を空にする。
// checkedAt から SNOW_MAX_AGE_DAYS 日を過ぎたものは表示しない（古い積雪を出さないため）。

export const GELANDE_SNOW: GelandeSnow[] = [
  {
    resortId: "goryu",
    top: 130,
    base: 60,
    source: {
      label:
        "エイブル白馬五竜 公式サイト（マウンテンレポート：アルプス平・とおみ）",
      url: "https://www.hakubagoryu.jp/mountain-report-and-forecast/",
    },
    checkedAt: "2027-01-01T09:26",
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
    observedAt: "2027-01-01T08:00",
    source: {
      label:
        "軽井沢プリンスホテルスキー場 公式サイト（トップの積雪情報・人工雪）",
      url: "https://www.princehotels.co.jp/ski/karuizawa/winter/",
    },
    checkedAt: "2027-01-01T09:30",
  },
  {
    resortId: "shiga-yakebitaiyama",
    depth: 60,
    source: {
      label: "志賀高原索道協会 リフト運行情報（焼額山・2027/01/01更新）",
      url: "https://shigakogen-ski.or.jp/lift/index.php",
    },
    checkedAt: "2027-01-01T09:33",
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
      label: "志賀高原索道協会 リフト運行情報（横手山・2027/01/01更新）",
      url: "https://shigakogen-ski.or.jp/lift/index.php",
    },
    checkedAt: "2027-01-01T09:33",
  },
  {
    resortId: "shiga-takamagahara",
    depth: 60,
    source: {
      label:
        "志賀高原索道協会 リフト運行情報（高天ヶ原マンモス・2027/01/01更新）",
      url: "https://shigakogen-ski.or.jp/lift/index.php",
    },
    checkedAt: "2027-01-01T09:33",
  },
  {
    resortId: "shiga-ichinose-family",
    depth: 50,
    source: {
      label:
        "志賀高原索道協会 リフト運行情報（一の瀬ファミリー・2027/01/01更新）",
      url: "https://shigakogen-ski.or.jp/lift/index.php",
    },
    checkedAt: "2027-01-01T09:33",
  },
  {
    resortId: "shiga-kumanoyu",
    depth: 50,
    source: {
      label: "志賀高原索道協会 リフト運行情報（熊の湯・2027/01/01更新）",
      url: "https://shigakogen-ski.or.jp/lift/index.php",
    },
    checkedAt: "2027-01-01T09:33",
  },
  {
    resortId: "happo",
    depth: 153,
    observedAt: "2027-01-01T06:51",
    source: {
      label: "白馬八方尾根スキー場 公式サイト（積雪：兎平 1,400m）",
      url: "https://www.happo-one.jp/",
    },
    checkedAt: "2027-01-01T09:26",
  },
  {
    resortId: "nekoma",
    top: 110,
    base: 77,
    observedAt: "2027-01-01T07:05",
    source: {
      label: "星野リゾート ネコマ マウンテン 公式サイト（トップの積雪）",
      url: "https://www.nekoma.co.jp/",
    },
    checkedAt: "2027-01-01T09:26",
  },
  {
    resortId: "grandeco",
    depth: 90,
    observedAt: "2027-01-01T07:54",
    source: {
      label: "グランデコスノーリゾート 公式サイト（ゲレンデ情報）",
      url: "https://grandecoresort.co.jp/snow/course/",
    },
    checkedAt: "2027-01-01T09:26",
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
    depth: 110,
    observedAt: "2027-01-01T07:00",
    source: {
      label: "戸隠スキー場 公式サイト（トップの積雪・7:00更新）",
      url: "https://www.togakusi.com/ski/",
    },
    checkedAt: "2027-01-01T09:26",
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
    top: 40,
    base: 40,
    observedAt: "2027-01-01T07:00",
    source: {
      label: "万座温泉スキー場 公式サイト（積雪情報：山頂・山麓）",
      url: "https://www.princehotels.co.jp/ski/manza/winter/",
    },
    checkedAt: "2027-01-01T09:30",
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
    depth: 70,
    source: {
      label: "たんばらスキーパーク 公式サイト（ゲレンデ情報・2027/01/01表示）",
      url: "https://www.tambara.co.jp/winter/gelande/",
    },
    checkedAt: "2027-01-01T09:26",
  },
  {
    resortId: "ryuo",
    depth: 70,
    source: {
      label: "竜王スキーパーク 公式サイト（TODAY'S RYUOO・1/1表示）",
      url: "https://ryuoo.com/winter/",
    },
    checkedAt: "2027-01-01T09:35",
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
    top: 90,
    base: 50,
    observedAt: "2027-01-01T07:00",
    source: {
      label: "かぐらスキー場 公式サイト（積雪情報）",
      url: "https://www.princehotels.co.jp/ski/kagura/winter/",
    },
    checkedAt: "2027-01-01T09:30",
  },
  {
    resortId: "naeba",
    top: 60,
    base: 30,
    observedAt: "2027-01-01T08:00",
    source: {
      label: "苗場スキー場 公式サイト（積雪情報）",
      url: "https://www.princehotels.co.jp/ski/naeba/winter/",
    },
    checkedAt: "2027-01-01T09:30",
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
    observedAt: "2026-12-30T08:00",
    source: {
      label: "車山高原SKYPARKスキー場 公式サイト（今日の車山）",
      url: "https://winter.kurumayama-skypark.com/today",
    },
    checkedAt: "2026-12-30T19:11",
  },
  {
    resortId: "norn",
    depth: 30,
    observedAt: "2026-12-31T07:10",
    source: {
      label: "ノルンみなかみスキー場 公式サイト（本日のノルン）",
      url: "https://norn.co.jp/winter/gerande/",
    },
    checkedAt: "2026-12-31T09:26",
  },
  {
    resortId: "adatara",
    depth: 35,
    source: {
      label: "あだたら高原スキー場 公式サイト（2026/12/31更新）",
      url: "https://www.adatara-resort.com/ski/",
    },
    checkedAt: "2026-12-31T09:26",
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
      label: "イナワシロ箕輪スキー場 公式サイト（1/1の情報）",
      url: "https://www.inawashiro-minowa.com/",
    },
    checkedAt: "2027-01-01T07:45",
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
    observedAt: "2026-12-31T07:24",
    source: {
      label: "富士見パノラマリゾート 公式サイト（ゲレンデ状況：山頂付近）",
      url: "https://www.fujimipanorama.com/snow/",
    },
    checkedAt: "2026-12-31T09:31",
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
    observedAt: "2027-01-01T08:50",
    source: {
      label: "White Resort 白馬さのさか 公式サイト",
      url: "https://sanosaka.jp/",
    },
    checkedAt: "2027-01-01T09:26",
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
    top: 35,
    base: 25,
    observedAt: "2027-01-01T07:38",
    source: {
      label:
        "ホワイトワールド尾瀬岩鞍 公式サイト（本日のゲレンデ情報：上部・ベース）",
      url: "https://www.oze-iwakura.co.jp/ski/slopeguide/today/",
    },
    checkedAt: "2027-01-01T09:26",
  },
  {
    resortId: "norikura-hakuba",
    depth: 60,
    observedAt: "2027-01-01T09:08",
    source: {
      label: "白馬乗鞍温泉スキー場 公式サイト（天候／コンディション）",
      url: "https://www.hakunori.com/",
    },
    checkedAt: "2027-01-01T09:35",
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
    observedAt: "2026-12-30T07:00",
    source: {
      label: "石打丸山スキー場 公式サイト（中腹の積雪・12/30 7:00更新）",
      url: "https://ishiuchi.or.jp/winter/",
    },
    checkedAt: "2026-12-30T09:31",
  },
  {
    resortId: "joetsu-kokusai",
    depth: 60,
    observedAt: "2027-01-01T08:00",
    source: {
      label: "上越国際スキー場 公式サイト（1/1 8時現在）",
      url: "https://jkokusai.co.jp/ski/gelande/",
    },
    checkedAt: "2027-01-01T09:30",
  },
  {
    resortId: "muikamachi-hakkaisan",
    top: 100,
    base: 55,
    observedAt: "2026-12-31T07:30",
    source: {
      label: "六日町八海山スキー場 公式サイト（12/31 7:30現在）",
      url: "https://www.princehotels.co.jp/ski/hakkaisan/winter/",
    },
    checkedAt: "2026-12-31T09:26",
  },
  {
    resortId: "suginohara",
    top: 80,
    base: 35,
    observedAt: "2027-01-01T07:30",
    source: {
      label: "妙高杉ノ原スキー場 公式サイト（1/1 7:30現在）",
      url: "https://www.princehotels.co.jp/ski/myoko/winter/",
    },
    checkedAt: "2027-01-01T09:30",
  },
  {
    resortId: "charmant-hiuchi",
    depth: 120,
    observedAt: "2026-12-30T08:02",
    source: {
      label: "シャルマン火打スキー場 公式サイト（12/30 8:02更新）",
      url: "https://charmant-hiuchi.jp/",
    },
    checkedAt: "2026-12-31T07:35",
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
    depth: 55,
    source: {
      label: "神立スノーリゾート 公式サイト（トップの現況・1/1）",
      url: "https://www.kandatsu.com/",
    },
    checkedAt: "2027-01-01T09:34",
  },
  {
    resortId: "mt-t",
    depth: 45,
    observedAt: "2026-12-29T12:15",
    source: {
      label:
        "Mt.T by 星野リゾート 公式サイト（コンディション・12/29 12:15更新）",
      url: "https://tanigawadake-joch.com/mt-t/conditions/",
    },
    checkedAt: "2026-12-29T12:22",
  },
  {
    resortId: "kurohime",
    top: 50,
    base: 20,
    source: {
      label: "黒姫高原スノーパーク 公式サイト（ゲレンデ情報・12/29表示）",
      url: "https://kurohime-kogen.co.jp/winter/",
    },
    checkedAt: "2026-12-29T10:33",
  },
  {
    resortId: "togari",
    top: 80,
    base: 35,
    source: {
      label: "戸狩温泉スキー場 公式サイト（12/31表示）",
      url: "https://togari.jp/winter/",
    },
    checkedAt: "2026-12-31T09:36",
  },
  {
    resortId: "tateshina-tokyu",
    depth: 20,
    source: {
      label: "蓼科東急スキー場 公式サイト（12/30表示）",
      url: "https://www.tateshina-tokyu.com/ski/",
    },
    checkedAt: "2026-12-30T07:33",
  },
  {
    resortId: "akakura-onsen",
    depth: 90,
    observedAt: "2027-01-01T07:30",
    source: {
      label: "赤倉温泉スキー場 公式サイト（1/1 7:30更新）",
      url: "https://akakura-ski.com/gelande/",
    },
    checkedAt: "2027-01-01T09:26",
  },
  {
    resortId: "fujiwara",
    depth: 30,
    observedAt: "2026-12-29T05:00",
    source: {
      label: "水上高原・奥利根温泉 藤原スキー場 公式サイト（12/29 5時現在）",
      url: "https://fujiwaraski.com/",
    },
    checkedAt: "2026-12-30T09:26",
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
    depth: 35,
    source: {
      label: "岩原スキー場 公式サイト（1/1のゲレンデコンディション）",
      url: "https://iwa-ppara.com/gelandecond/20270101/",
    },
    checkedAt: "2027-01-01T09:34",
  },
  {
    resortId: "muika",
    depth: 60,
    source: {
      label: "ムイカスノーリゾート 公式サイト（6:30時点・12/30に確認）",
      url: "https://www.muikamachi.com/ski/",
    },
    checkedAt: "2026-12-30T20:47",
  },
  {
    resortId: "chateraise-nobeyama",
    top: 40,
    base: 40,
    observedAt: "2026-12-29T06:47",
    source: {
      label: "シャトレーゼスキーバレー野辺山 公式サイト（12/29 6:47更新）",
      url: "https://nobeyama.chateraiseski.jp/",
    },
    checkedAt: "2026-12-29T13:36",
  },
  {
    resortId: "shiga-okushiga",
    depth: 50,
    source: {
      label: "志賀高原索道協会 リフト運行情報（奥志賀高原・2027/01/01更新）",
      url: "https://shigakogen-ski.or.jp/lift/index.php",
    },
    checkedAt: "2027-01-01T09:33",
  },
  {
    resortId: "shiga-maruike",
    depth: 30,
    source: {
      label: "志賀高原索道協会 リフト運行情報（丸池・2027/01/01更新）",
      url: "https://shigakogen-ski.or.jp/lift/index.php",
    },
    checkedAt: "2027-01-01T09:33",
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
    depth: 40,
    observedAt: "2027-01-01T07:39",
    source: {
      label: "X-JAM高井富士 公式サイト（1/1 7:39更新）",
      url: "https://x-jam.jp/",
    },
    checkedAt: "2027-01-01T09:31",
  },
  {
    resortId: "yomase",
    depth: 40,
    observedAt: "2027-01-01T07:39",
    source: {
      label: "よませ温泉スキー場 公式サイト（1/1 7:39更新）",
      url: "https://x-jam.jp/",
    },
    checkedAt: "2027-01-01T09:31",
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
      label: "志賀高原索道協会 リフト運行情報（発哺ブナ平・2027/01/01更新）",
      url: "https://shigakogen-ski.or.jp/lift/index.php",
    },
    checkedAt: "2027-01-01T09:33",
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
      label: "志賀高原索道協会 リフト運行情報（西館山・2027/01/01更新）",
      url: "https://shigakogen-ski.or.jp/lift/index.php",
    },
    checkedAt: "2027-01-01T09:33",
  },
  {
    resortId: "shiga-ichinose-diamond",
    depth: 30,
    source: {
      label:
        "志賀高原索道協会 リフト運行情報（一の瀬ダイヤモンド・2027/01/01更新）",
      url: "https://shigakogen-ski.or.jp/lift/index.php",
    },
    checkedAt: "2027-01-01T09:33",
  },
  {
    resortId: "shiga-ichinose-yamanokami",
    depth: 30,
    source: {
      label: "志賀高原索道協会 リフト運行情報（一の瀬山の神・2027/01/01更新）",
      url: "https://shigakogen-ski.or.jp/lift/index.php",
    },
    checkedAt: "2027-01-01T09:33",
  },
  {
    resortId: "shiga-sunvalley",
    depth: 30,
    source: {
      label: "志賀高原索道協会 リフト運行情報（サンバレー・2027/01/01更新）",
      url: "https://shigakogen-ski.or.jp/lift/index.php",
    },
    checkedAt: "2027-01-01T09:33",
  },
  {
    resortId: "okutone",
    depth: 40,
    source: {
      label: "奥利根スノーパーク 公式サイト（12/31 7:30更新）",
      url: "https://okutone.jp/gelande/",
    },
    checkedAt: "2026-12-31T09:32",
  },
  {
    resortId: "edelweiss",
    depth: 30,
    source: {
      label: "エーデルワイススキーリゾート 公式サイト（1/1の情報）",
      url: "https://edelsnow.com/",
    },
    checkedAt: "2027-01-01T09:26",
  },
  {
    resortId: "kashimayari",
    depth: 62,
    source: {
      label: "HAKUBA VALLEY 鹿島槍スキー場 公式サイト（1/1の情報）",
      url: "https://www.kashimayari.net/snow/fields/",
    },
    checkedAt: "2027-01-01T09:26",
  },
  {
    resortId: "shiga-terakoya",
    depth: 20,
    source: {
      label: "志賀高原索道協会 リフト運行情報（寺小屋・2027/01/01更新）",
      url: "https://shigakogen-ski.or.jp/lift/index.php",
    },
    checkedAt: "2027-01-01T09:33",
  },
  {
    resortId: "shiga-shibutoge",
    depth: 25,
    source: {
      label: "志賀高原索道協会 リフト運行情報（渋峠・2027/01/01更新）",
      url: "https://shigakogen-ski.or.jp/lift/index.php",
    },
    checkedAt: "2027-01-01T09:33",
  },
];
