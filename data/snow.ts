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
    depth: 40,
    source: {
      label: "志賀高原索道協会 リフト運行情報（焼額山・2026/12/29更新）",
      url: "https://shigakogen-ski.or.jp/lift/index.php",
    },
    checkedAt: "2026-12-29T08:50",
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
    depth: 20,
    source: {
      label: "志賀高原索道協会 リフト運行情報（横手山・2026/12/29更新）",
      url: "https://shigakogen-ski.or.jp/lift/index.php",
    },
    checkedAt: "2026-12-29T08:50",
  },
  {
    resortId: "shiga-takamagahara",
    depth: 50,
    source: {
      label:
        "志賀高原索道協会 リフト運行情報（高天ヶ原マンモス・2026/12/29更新）",
      url: "https://shigakogen-ski.or.jp/lift/index.php",
    },
    checkedAt: "2026-12-29T08:50",
  },
  {
    resortId: "shiga-ichinose-family",
    depth: 50,
    source: {
      label:
        "志賀高原索道協会 リフト運行情報（一の瀬ファミリー・2026/12/29更新）",
      url: "https://shigakogen-ski.or.jp/lift/index.php",
    },
    checkedAt: "2026-12-29T08:50",
  },
  {
    resortId: "shiga-kumanoyu",
    depth: 40,
    source: {
      label: "志賀高原索道協会 リフト運行情報（熊の湯・2026/12/29更新）",
      url: "https://shigakogen-ski.or.jp/lift/index.php",
    },
    checkedAt: "2026-12-29T08:50",
  },
  {
    resortId: "happo",
    // 兎平（1,400m）の値
    depth: 144,
    observedAt: "2026-12-29T07:32",
    source: {
      label: "白馬八方尾根スキー場 公式サイト（積雪：兎平 1,400m）",
      url: "https://www.happo-one.jp/",
    },
    checkedAt: "2026-12-29T09:03",
  },
  {
    resortId: "nekoma",
    top: 73,
    base: 38,
    observedAt: "2026-12-29T07:44",
    source: {
      label: "星野リゾート ネコマ マウンテン 公式サイト（トップの積雪）",
      url: "https://www.nekoma.co.jp/",
    },
    checkedAt: "2026-12-29T08:49",
  },
  {
    resortId: "grandeco",
    depth: 70,
    observedAt: "2026-12-28T07:48",
    source: {
      label: "グランデコスノーリゾート 公式サイト（ゲレンデ情報）",
      url: "https://grandecoresort.co.jp/snow/course/",
    },
    checkedAt: "2026-12-28T23:41",
  },
  {
    resortId: "fujiten",
    depth: 30,
    observedAt: "2026-12-29T07:26",
    source: {
      label: "ふじてんスノーリゾート 公式サイト（本日のゲレンデ情報）",
      url: "https://www.fujiten.net/slopeguide/condition/",
    },
    checkedAt: "2026-12-29T07:46",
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
        "八千穂高原スキー場 公式サイト（TODAY'S YACHIHO・2026年12月28日更新）",
      url: "https://yachiho-kogen.com/ski/manage25-26/index5_1-2.shtml",
    },
    checkedAt: "2026-12-28T21:26",
  },
  {
    resortId: "manza",
    top: 40,
    base: 40,
    source: {
      label: "万座温泉スキー場 公式サイト（積雪情報：山頂・山麓）",
      url: "https://www.princehotels.co.jp/ski/manza/winter/coursemap/",
    },
    checkedAt: "2026-12-29T07:15",
  },
  {
    resortId: "hunter",
    depth: 50,
    source: {
      label: "ハンターマウンテン塩原 公式サイト（トップの運行情報・12/29表示）",
      url: "https://www.hunter.co.jp/",
    },
    checkedAt: "2026-12-29T13:45",
  },
  {
    resortId: "tambara",
    depth: 60,
    source: {
      label:
        "たんばらスキーパーク 公式サイト（トップの運行情報・2026/12/29表示）",
      url: "https://www.tambara.co.jp/",
    },
    checkedAt: "2026-12-29T13:45",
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
    observedAt: "2026-12-28T07:05",
    source: {
      label: "ノルンみなかみスキー場 公式サイト（本日のノルン）",
      url: "https://norn.co.jp/winter/gerande/",
    },
    checkedAt: "2026-12-29T04:44",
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
    observedAt: "2026-12-29T06:24",
    source: {
      label: "草津温泉スキー場 公式サイト（本日のゲレンデ情報）",
      url: "https://www.932-onsen.com/winter/news/339.php",
    },
    checkedAt: "2026-12-29T13:46",
  },
  {
    resortId: "minowa",
    depth: 40,
    source: {
      label: "イナワシロ箕輪スキー場 公式サイト（12/29の情報）",
      url: "https://www.inawashiro-minowa.com/",
    },
    checkedAt: "2026-12-29T07:43",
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
    observedAt: "2026-12-29T08:10",
    source: {
      label: "富士見パノラマリゾート 公式サイト（ゲレンデ状況：山頂付近）",
      url: "https://www.fujimipanorama.com/snow/",
    },
    checkedAt: "2026-12-29T08:51",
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
    top: 70,
    base: 40,
    observedAt: "2026-12-29T07:57",
    source: {
      label: "野沢温泉スキー場 公式サイト（やまびこD・長坂）",
      url: "https://nozawaski.com/",
    },
    checkedAt: "2026-12-29T08:03",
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
    top: 25,
    base: 15,
    observedAt: "2026-12-29T07:02",
    source: {
      label:
        "ホワイトワールド尾瀬岩鞍 公式サイト（本日のゲレンデ情報：上部・ベース）",
      url: "https://www.oze-iwakura.co.jp/ski/slopeguide/today/",
    },
    checkedAt: "2026-12-29T07:19",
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
      label: "GALA湯沢スキー場 公式サイト（トップの現況・12/27）",
      url: "https://gala.co.jp/winter/",
    },
    checkedAt: "2026-12-27T09:11",
  },
  {
    resortId: "ishiuchi",
    depth: 50,
    observedAt: "2026-12-27T07:30",
    source: {
      label: "石打丸山スキー場 公式サイト（中腹の積雪・12/27 7:30更新）",
      url: "https://ishiuchi.or.jp/winter/",
    },
    checkedAt: "2026-12-27T09:12",
  },
  {
    resortId: "joetsu-kokusai",
    depth: 60,
    observedAt: "2026-12-27T08:00",
    source: {
      label: "上越国際スキー場 公式サイト（ゲレンデ情報・12/27 8時現在）",
      url: "https://jkokusai.co.jp/ski/gelande/",
    },
    checkedAt: "2026-12-27T09:11",
  },
  {
    resortId: "muikamachi-hakkaisan",
    top: 50,
    base: 20,
    observedAt: "2026-12-27T07:30",
    source: {
      label: "六日町八海山スキー場 公式サイト（12/27 7:30現在）",
      url: "https://www.princehotels.co.jp/ski/hakkaisan/winter/",
    },
    checkedAt: "2026-12-27T09:12",
  },
  {
    resortId: "suginohara",
    top: 60,
    base: 30,
    observedAt: "2026-12-27T07:30",
    source: {
      label: "妙高杉ノ原スキー場 公式サイト（12/27 7:30現在）",
      url: "https://www.princehotels.co.jp/ski/myoko/winter/",
    },
    checkedAt: "2026-12-27T09:14",
  },
  {
    resortId: "charmant-hiuchi",
    depth: 70,
    observedAt: "2026-12-27T08:01",
    source: {
      label: "シャルマン火打スキー場 公式サイト（12/27 8:01更新）",
      url: "https://charmant-hiuchi.jp/",
    },
    checkedAt: "2026-12-27T09:12",
  },
  {
    resortId: "romance",
    depth: 40,
    observedAt: "2026-12-27T07:43",
    source: {
      label: "スノーリゾートロマンスの神様 公式サイト（12/27 7:43更新）",
      url: "https://kijimadaira-ski.com/",
    },
    checkedAt: "2026-12-27T09:12",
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
      label: "神立スノーリゾート 公式サイト（トップの現況・12/27更新）",
      url: "https://www.kandatsu.com/",
    },
    checkedAt: "2026-12-27T09:17",
  },
  {
    resortId: "mt-t",
    depth: 55,
    observedAt: "2026-12-27T13:38",
    source: {
      label:
        "Mt.T by 星野リゾート 公式サイト（コンディション・12/27 13:38更新）",
      url: "https://tanigawadake-joch.com/mt-t/conditions/",
    },
    checkedAt: "2026-12-27T14:08",
  },
  {
    resortId: "kurohime",
    top: 30,
    base: 20,
    source: {
      label: "黒姫高原スノーパーク 公式サイト（ゲレンデ情報・12/27表示）",
      url: "https://kurohime-kogen.co.jp/winter/",
    },
    checkedAt: "2026-12-27T14:08",
  },
  {
    resortId: "togari",
    top: 40,
    base: 20,
    source: {
      label: "戸狩温泉スキー場 公式サイト（12/27表示）",
      url: "https://togari.jp/winter/",
    },
    checkedAt: "2026-12-27T14:08",
  },
  {
    resortId: "tateshina-tokyu",
    depth: 20,
    source: {
      label: "蓼科東急スキー場 公式サイト（TODAY’S CONDITION・12/27）",
      url: "https://www.tateshina-tokyu.com/ski/",
    },
    checkedAt: "2026-12-27T14:08",
  },
  {
    resortId: "akakura-onsen",
    depth: 60,
    observedAt: "2026-12-27T13:40",
    source: {
      label: "赤倉温泉スキー場 公式サイト（12/27 13:40更新）",
      url: "https://akakura-ski.com/gelande/",
    },
    checkedAt: "2026-12-27T14:08",
  },
  {
    resortId: "fujiwara",
    depth: 40,
    source: {
      label: "藤原スキー場 公式サイト（本日のゲレンデ状況・12/27）",
      url: "https://fujiwaraski.com/",
    },
    checkedAt: "2026-12-27T14:08",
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
    depth: 20,
    source: {
      label: "岩原スキー場 公式サイト（12/28のゲレンデコンディション）",
      url: "https://iwa-ppara.com/gelandecond/20261228/",
    },
    checkedAt: "2026-12-28T09:15",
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
    source: {
      label: "シャトレーゼスキーバレー野辺山 公式サイト（12/28 6:53更新）",
      url: "https://nobeyama.chateraiseski.jp/",
    },
    checkedAt: "2026-12-28T09:15",
  },
  {
    resortId: "shiga-okushiga",
    depth: 20,
    source: {
      label: "志賀高原索道協会 リフト運行情報（奥志賀高原・2026/12/29更新）",
      url: "https://shigakogen-ski.or.jp/lift/index.php",
    },
    checkedAt: "2026-12-29T08:50",
  },
  {
    resortId: "shiga-maruike",
    depth: 20,
    source: {
      label: "志賀高原索道協会 リフト運行情報（丸池・2026/12/29更新）",
      url: "https://shigakogen-ski.or.jp/lift/index.php",
    },
    checkedAt: "2026-12-29T08:50",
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
    depth: 10,
    source: {
      label: "X-JAM高井富士 公式サイト（12/28 7:44更新）",
      url: "https://x-jam.jp/",
    },
    checkedAt: "2026-12-28T20:30",
  },
  {
    resortId: "yomase",
    depth: 15,
    source: {
      label: "よませ温泉スキー場 公式サイト（12/28 7:44更新）",
      url: "https://x-jam.jp/",
    },
    checkedAt: "2026-12-28T20:30",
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
      label: "志賀高原索道協会 リフト運行情報（発哺ブナ平・2026/12/29更新）",
      url: "https://shigakogen-ski.or.jp/lift/index.php",
    },
    checkedAt: "2026-12-29T08:50",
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
];
