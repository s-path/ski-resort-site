import type { GelandeSnow } from "@/lib/resort-types";

// ゲレンデの積雪（公式発表）。毎朝の確認で、公式サイト・公式SNS・索道協会のページから取る。
// 予報やお天気ウィジェットの値は入れない。値が書かれていても時刻のないものは observedAt を空にする。
// checkedAt から SNOW_MAX_AGE_DAYS 日を過ぎたものは表示しない（古い積雪を出さないため）。

export const GELANDE_SNOW: GelandeSnow[] = [
  {
    resortId: "goryu",
    top: 100,
    base: 40,
    source: {
      label:
        "エイブル白馬五竜 公式サイト（マウンテンレポート：アルプス平・とおみ）",
      url: "https://www.hakubagoryu.jp/mountain-report-and-forecast/",
    },
    checkedAt: "2026-12-29T13:45",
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
    observedAt: "2026-12-30T08:00",
    source: {
      label:
        "軽井沢プリンスホテルスキー場 公式サイト（トップの積雪情報・人工雪）",
      url: "https://www.princehotels.co.jp/ski/karuizawa/winter/",
    },
    checkedAt: "2026-12-30T09:26",
  },
  {
    resortId: "shiga-yakebitaiyama",
    depth: 58,
    source: {
      label: "志賀高原索道協会 リフト運行情報（焼額山・2026/12/30更新）",
      url: "https://shigakogen-ski.or.jp/lift/index.php",
    },
    checkedAt: "2026-12-30T09:26",
  },
  {
    resortId: "sugadaira",
    depth: 60,
    observedAt: "2026-12-28T06:00",
    source: {
      label: "菅平高原スノーリゾート 公式サイト",
      url: "https://sugadaira-snowresort.com/",
    },
    checkedAt: "2026-12-28T21:39",
  },
  {
    resortId: "shiga-yokoteyama",
    depth: 25,
    source: {
      label: "志賀高原索道協会 リフト運行情報（横手山・2026/12/30更新）",
      url: "https://shigakogen-ski.or.jp/lift/index.php",
    },
    checkedAt: "2026-12-30T09:26",
  },
  {
    resortId: "shiga-takamagahara",
    depth: 60,
    source: {
      label:
        "志賀高原索道協会 リフト運行情報（高天ヶ原マンモス・2026/12/30更新）",
      url: "https://shigakogen-ski.or.jp/lift/index.php",
    },
    checkedAt: "2026-12-30T09:26",
  },
  {
    resortId: "shiga-ichinose-family",
    depth: 50,
    source: {
      label:
        "志賀高原索道協会 リフト運行情報（一の瀬ファミリー・2026/12/30更新）",
      url: "https://shigakogen-ski.or.jp/lift/index.php",
    },
    checkedAt: "2026-12-30T09:26",
  },
  {
    resortId: "shiga-kumanoyu",
    depth: 50,
    source: {
      label: "志賀高原索道協会 リフト運行情報（熊の湯・2026/12/30更新）",
      url: "https://shigakogen-ski.or.jp/lift/index.php",
    },
    checkedAt: "2026-12-30T09:26",
  },
  {
    resortId: "happo",
    depth: 165,
    observedAt: "2026-12-30T07:37",
    source: {
      label: "白馬八方尾根スキー場 公式サイト（積雪：兎平 1,400m）",
      url: "https://www.happo-one.jp/",
    },
    checkedAt: "2026-12-30T09:26",
  },
  {
    resortId: "nekoma",
    top: 90,
    base: 64,
    observedAt: "2026-12-29T19:18",
    source: {
      label: "星野リゾート ネコマ マウンテン 公式サイト（トップの積雪）",
      url: "https://www.nekoma.co.jp/",
    },
    checkedAt: "2026-12-30T09:27",
  },
  {
    resortId: "grandeco",
    depth: 95,
    observedAt: "2026-12-30T07:13",
    source: {
      label: "グランデコスノーリゾート 公式サイト（ゲレンデ情報）",
      url: "https://grandecoresort.co.jp/snow/course/",
    },
    checkedAt: "2026-12-30T08:16",
  },
  {
    resortId: "fujiten",
    depth: 40,
    observedAt: "2026-12-30T07:23",
    source: {
      label: "ふじてんスノーリゾート 公式サイト（本日のゲレンデ情報）",
      url: "https://www.fujiten.net/slopeguide/condition/",
    },
    checkedAt: "2026-12-30T08:05",
  },
  {
    resortId: "togakushi",
    depth: 100,
    observedAt: "2026-12-29T07:00",
    source: {
      label: "戸隠スキー場 公式サイト（トップの積雪・7:00更新）",
      url: "https://www.togakusi.com/ski/",
    },
    checkedAt: "2026-12-29T13:45",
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
    resortId: "yachiho",
    depth: 50,
    source: {
      label:
        "八千穂高原スキー場 公式サイト（TODAY'S YACHIHO・2026年12月30日更新）",
      url: "https://yachiho-kogen.com/ski/manage25-26/index5_1-2.shtml",
    },
    checkedAt: "2026-12-30T09:26",
  },
  {
    resortId: "manza",
    top: 40,
    base: 40,
    observedAt: "2026-12-30T08:00",
    source: {
      label: "万座温泉スキー場 公式サイト（積雪情報：山頂・山麓）",
      url: "https://www.princehotels.co.jp/ski/manza/winter/",
    },
    checkedAt: "2026-12-30T09:26",
  },
  {
    resortId: "hunter",
    depth: 50,
    source: {
      label: "ハンターマウンテン塩原 公式サイト（ゲレンデ情報・12/30表示）",
      url: "https://www.hunter.co.jp/winter/gelande/",
    },
    checkedAt: "2026-12-30T07:48",
  },
  {
    resortId: "tambara",
    depth: 70,
    source: {
      label: "たんばらスキーパーク 公式サイト（ゲレンデ情報・2026/12/30表示）",
      url: "https://www.tambara.co.jp/winter/gelande/",
    },
    checkedAt: "2026-12-30T09:26",
  },
  {
    resortId: "ryuo",
    depth: 50,
    source: {
      label: "竜王スキーパーク 公式サイト（TODAY'S RYUOO・12/28表示）",
      url: "https://ryuoo.com/winter/",
    },
    checkedAt: "2026-12-28T23:57",
  },
  {
    resortId: "jigatake",
    depth: 40,
    observedAt: "2026-12-29T07:12",
    source: {
      label: "爺ガ岳スキー場 公式サイト（今日のゲレンデ状況）",
      url: "https://jiigatake.com/",
    },
    checkedAt: "2026-12-29T13:45",
  },
  {
    resortId: "kagura",
    top: 90,
    base: 50,
    observedAt: "2026-12-30T07:00",
    source: {
      label: "かぐらスキー場 公式サイト（積雪情報）",
      url: "https://www.princehotels.co.jp/ski/kagura/winter/",
    },
    checkedAt: "2026-12-30T09:26",
  },
  {
    resortId: "naeba",
    top: 60,
    base: 30,
    observedAt: "2026-12-30T08:00",
    source: {
      label: "苗場スキー場 公式サイト（積雪情報）",
      url: "https://www.princehotels.co.jp/ski/naeba/winter/",
    },
    checkedAt: "2026-12-30T09:26",
  },
  {
    resortId: "okutadami",
    depth: 70,
    observedAt: "2026-12-28T08:00",
    source: {
      label: "奥只見丸山スキー場 公式サイト（ゲレンデ情報）",
      url: "https://www.okutadami.co.jp/ski/",
    },
    checkedAt: "2026-12-28T20:46",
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
    observedAt: "2026-12-29T08:00",
    source: {
      label: "車山高原SKYPARKスキー場 公式サイト（今日の車山）",
      url: "https://winter.kurumayama-skypark.com/today",
    },
    checkedAt: "2026-12-29T13:45",
  },
  {
    resortId: "norn",
    depth: 30,
    observedAt: "2026-12-29T06:50",
    source: {
      label: "ノルンみなかみスキー場 公式サイト（本日のノルン）",
      url: "https://norn.co.jp/winter/gerande/",
    },
    checkedAt: "2026-12-30T09:33",
  },
  {
    resortId: "adatara",
    depth: 30,
    source: {
      label: "あだたら高原スキー場 公式サイト（2026/12/28更新）",
      url: "https://www.adatara-resort.com/ski/",
    },
    checkedAt: "2026-12-28T21:37",
  },
  {
    resortId: "sunmeadows",
    depth: 40,
    observedAt: "2026-12-29T12:00",
    source: {
      label:
        "サンメドウズ清里スキー場 公式サイト（本日の状況・12/29 12:00現在）",
      url: "http://www.sunmeadows.co.jp/",
    },
    checkedAt: "2026-12-29T13:45",
  },
  {
    resortId: "kusatsu",
    depth: 30,
    observedAt: "2026-12-30T06:30",
    source: {
      label: "草津温泉スキー場 公式サイト（本日のゲレンデ情報）",
      url: "https://www.932-onsen.com/winter/news/339.php",
    },
    checkedAt: "2026-12-30T09:26",
  },
  {
    resortId: "minowa",
    depth: 60,
    source: {
      label: "イナワシロ箕輪スキー場 公式サイト（12/30の情報）",
      url: "https://www.inawashiro-minowa.com/",
    },
    checkedAt: "2026-12-30T07:43",
  },
  {
    resortId: "minenohara",
    depth: 40,
    source: {
      label: "峰の原高原スキー場 公式サイト（営業情報）",
      url: "https://minenoharakogen.com/",
    },
    checkedAt: "2026-12-26T08:50",
  },
  {
    resortId: "fujimi-panorama",
    top: 30,
    observedAt: "2026-12-30T07:19",
    source: {
      label: "富士見パノラマリゾート 公式サイト（ゲレンデ状況：山頂付近）",
      url: "https://www.fujimipanorama.com/snow/",
    },
    checkedAt: "2026-12-30T09:26",
  },
  {
    resortId: "ikenotaira",
    depth: 50,
    source: {
      label: "池の平温泉アルペンブリックスキー場 公式サイト（本日の営業）",
      url: "https://alpenblick-resort.com/ski",
    },
    checkedAt: "2026-12-29T07:38",
  },
  {
    resortId: "katashina",
    depth: 20,
    source: {
      label: "かたしな高原スキー場 公式サイト（本日の営業状況・12/29）",
      url: "https://www.katashinakogen.co.jp/",
    },
    checkedAt: "2026-12-29T13:45",
  },
  {
    resortId: "chateraise-koumi",
    top: 30,
    base: 30,
    observedAt: "2026-12-29T07:08",
    source: {
      label:
        "シャトレーゼスキーバレー小海 公式サイト（ゲレンデ情報：山頂・山麓）",
      url: "https://koumi.chateraiseski.jp/",
    },
    checkedAt: "2026-12-29T13:45",
  },
  {
    resortId: "nozawa",
    top: 90,
    base: 45,
    observedAt: "2026-12-30T08:41",
    source: {
      label: "野沢温泉スキー場 公式サイト（やまびこ・長坂）",
      url: "https://nozawaski.com/winter/course/",
    },
    checkedAt: "2026-12-30T09:26",
  },
  {
    resortId: "sanosaka",
    depth: 40,
    observedAt: "2026-12-29T07:33",
    source: {
      label: "White Resort 白馬さのさか 公式サイト",
      url: "https://sanosaka.jp/",
    },
    checkedAt: "2026-12-29T07:33",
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
    observedAt: "2026-12-30T08:13",
    source: {
      label:
        "ホワイトワールド尾瀬岩鞍 公式サイト（本日のゲレンデ情報：上部・ベース）",
      url: "https://www.oze-iwakura.co.jp/ski/slopeguide/today/",
    },
    checkedAt: "2026-12-30T08:17",
  },
  {
    resortId: "norikura-hakuba",
    depth: 50,
    observedAt: "2026-12-29T13:08",
    source: {
      label: "白馬乗鞍温泉スキー場 公式サイト（天候／コンディション）",
      url: "https://www.hakunori.com/",
    },
    checkedAt: "2026-12-29T13:45",
  },
  {
    resortId: "akakura-kanko",
    depth: 70,
    source: {
      label: "赤倉観光リゾートスキー場 公式サイト（12/28の情報）",
      url: "https://akr-ski.com/",
    },
    checkedAt: "2026-12-28T19:48",
  },
  {
    resortId: "myoko-runrun",
    depth: 70,
    source: {
      label: "休暇村妙高ルンルンスキー場 公式サイト（12/29の情報）",
      url: "https://www.qkamura.or.jp/myoukou/ski/index.asp",
    },
    checkedAt: "2026-12-29T13:45",
  },
  {
    resortId: "gala",
    depth: 50,
    source: {
      label: "GALA湯沢スキー場 公式サイト（トップの現況・12/30）",
      url: "https://gala.co.jp/winter/",
    },
    checkedAt: "2026-12-30T09:28",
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
    source: {
      label: "上越国際スキー場 公式サイト（Today's Condition・12/30）",
      url: "https://jkokusai.co.jp/ski/",
    },
    checkedAt: "2026-12-30T09:26",
  },
  {
    resortId: "muikamachi-hakkaisan",
    top: 90,
    base: 55,
    observedAt: "2026-12-30T07:30",
    source: {
      label: "六日町八海山スキー場 公式サイト（12/30 7:30現在）",
      url: "https://www.princehotels.co.jp/ski/hakkaisan/winter/",
    },
    checkedAt: "2026-12-30T09:27",
  },
  {
    resortId: "suginohara",
    top: 65,
    base: 30,
    observedAt: "2026-12-29T07:30",
    source: {
      label: "妙高杉ノ原スキー場 公式サイト（12/29 7:30現在）",
      url: "https://www.princehotels.co.jp/ski/myoko/winter/",
    },
    checkedAt: "2026-12-30T09:34",
  },
  {
    resortId: "charmant-hiuchi",
    depth: 90,
    observedAt: "2026-12-29T11:07",
    source: {
      label: "シャルマン火打スキー場 公式サイト（12/29 11:07更新）",
      url: "https://charmant-hiuchi.jp/",
    },
    checkedAt: "2026-12-30T05:41",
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
    depth: 30,
    source: {
      label: "神立スノーリゾート 公式サイト（トップの現況・12/29更新）",
      url: "https://www.kandatsu.com/",
    },
    checkedAt: "2026-12-29T12:53",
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
      label: "戸狩温泉スキー場 公式サイト（12/30表示）",
      url: "https://togari.jp/winter/",
    },
    checkedAt: "2026-12-30T09:27",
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
    depth: 80,
    observedAt: "2026-12-30T07:05",
    source: {
      label: "赤倉温泉スキー場 公式サイト（12/30 7:05更新）",
      url: "https://akakura-ski.com/gelande/",
    },
    checkedAt: "2026-12-30T07:54",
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
    depth: 40,
    source: {
      label: "岩原スキー場 公式サイト（12/30のゲレンデコンディション）",
      url: "https://iwa-ppara.com/gelandecond/20261230/",
    },
    checkedAt: "2026-12-30T09:28",
  },
  {
    resortId: "muika",
    depth: 30,
    observedAt: "2026-12-28T06:30",
    source: {
      label: "ムイカスノーリゾート 公式サイト（12/28 6:30現在）",
      url: "https://www.muikamachi.com/ski/",
    },
    checkedAt: "2026-12-28T09:15",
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
    depth: 20,
    source: {
      label: "志賀高原索道協会 リフト運行情報（奥志賀高原・2026/12/30更新）",
      url: "https://shigakogen-ski.or.jp/lift/index.php",
    },
    checkedAt: "2026-12-30T09:26",
  },
  {
    resortId: "shiga-maruike",
    depth: 30,
    source: {
      label: "志賀高原索道協会 リフト運行情報（丸池・2026/12/30更新）",
      url: "https://shigakogen-ski.or.jp/lift/index.php",
    },
    checkedAt: "2026-12-30T09:26",
  },
  {
    resortId: "karuizawa-snowpark",
    depth: 25,
    source: {
      label: "軽井沢スノーパーク 公式サイト（12/28 20:29現在）",
      url: "https://karuizawa-snowpark.com/",
    },
    checkedAt: "2026-12-28T20:30",
  },
  {
    resortId: "x-jam",
    depth: 40,
    observedAt: "2026-12-30T09:16",
    source: {
      label: "X-JAM高井富士 公式サイト（12/30 9:16更新）",
      url: "https://x-jam.jp/",
    },
    checkedAt: "2026-12-30T09:26",
  },
  {
    resortId: "yomase",
    depth: 40,
    observedAt: "2026-12-30T09:16",
    source: {
      label: "よませ温泉スキー場 公式サイト（12/30 9:16更新）",
      url: "https://x-jam.jp/",
    },
    checkedAt: "2026-12-30T09:26",
  },
  {
    resortId: "inawashiro",
    depth: 20,
    source: {
      label: "絶景・猪苗代スキー場 公式サイト（ベースエリア・12/30）",
      url: "https://www.inawashiro-ski.com/",
    },
    checkedAt: "2026-12-30T09:18",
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
    depth: 20,
    source: {
      label: "NASPAスキーガーデン 公式サイト（12/29 10:00更新）",
      url: "https://www.naspa.co.jp/ski/",
    },
    checkedAt: "2026-12-29T10:20",
  },
  {
    resortId: "listel",
    depth: 20,
    source: {
      label: "リステルスキーファンタジア 公式サイト（12/29付）",
      url: "https://www.listel-inawashiro.jp/snow_season/",
    },
    checkedAt: "2026-12-29T10:20",
  },
  {
    resortId: "shiga-hoppo-bunadaira",
    depth: 20,
    source: {
      label: "志賀高原索道協会 リフト運行情報（発哺ブナ平・2026/12/30更新）",
      url: "https://shigakogen-ski.or.jp/lift/index.php",
    },
    checkedAt: "2026-12-30T09:26",
  },
  {
    resortId: "houdaigi",
    depth: 40,
    observedAt: "2026-12-29T06:00",
    source: {
      label: "群馬みなかみほうだいぎスキー場 公式サイト（トップの積雪）",
      url: "https://hodaigi.jp/",
    },
    checkedAt: "2026-12-29T07:24",
  },
  {
    resortId: "royal-hill",
    depth: 20,
    observedAt: "2026-12-28T15:15",
    source: {
      label: "白樺湖ロイヤルヒルスキー場 公式サイト（トップの積雪）",
      url: "https://royalhill.co.jp/",
    },
    checkedAt: "2026-12-29T07:45",
  },
  {
    resortId: "tangram",
    depth: 39,
    observedAt: "2026-12-28T07:44",
    source: {
      label: "タングラムスキーサーカス 公式サイト（トップの積雪）",
      url: "https://www.tangram.jp/ski/",
    },
    checkedAt: "2026-12-29T07:11",
  },
  {
    resortId: "iizuna",
    depth: 30,
    source: {
      label: "いいづなリゾートスキー場 公式サイト（本日のゲレンデ情報・12/30）",
      url: "https://iizunaresort.com/",
    },
    checkedAt: "2026-12-30T09:33",
  },
  {
    resortId: "shiga-nishitateyama",
    depth: 20,
    source: {
      label: "志賀高原索道協会 リフト運行情報（西館山・2026/12/30更新）",
      url: "https://shigakogen-ski.or.jp/lift/index.php",
    },
    checkedAt: "2026-12-30T09:26",
  },
  {
    resortId: "shiga-ichinose-diamond",
    depth: 30,
    source: {
      label:
        "志賀高原索道協会 リフト運行情報（一の瀬ダイヤモンド・2026/12/30更新）",
      url: "https://shigakogen-ski.or.jp/lift/index.php",
    },
    checkedAt: "2026-12-30T09:26",
  },
  {
    resortId: "shiga-ichinose-yamanokami",
    depth: 30,
    source: {
      label: "志賀高原索道協会 リフト運行情報（一の瀬山の神・2026/12/30更新）",
      url: "https://shigakogen-ski.or.jp/lift/index.php",
    },
    checkedAt: "2026-12-30T09:26",
  },
];
