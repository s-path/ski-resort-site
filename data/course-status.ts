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
  {
    resortId: "nekoma",
    // 公式のリフト・コース情報（最終更新 12/22 04:38）。北エリアのみ営業（コース7本）
    // 南エリアは積雪不足でクローズ。コース名と対応づけた表示がないため入れない
    courses: {
      デビル1: "open",
      デビル2: "open",
      デビル3: "open",
      フォレスト3: "open",
      フレンドリーゲレンデ: "open",
      ディープ1: "open",
      ディープ2: "open",
      フォレスト1: "closed",
      フォレスト2: "closed",
      エキサイト1: "closed",
      エキサイト2: "closed",
    },
    source: {
      label: "星野リゾート ネコマ マウンテン 公式サイト（リフト・コース情報）",
      url: "https://www.nekoma.co.jp/liftguide/",
    },
    observedAt: "2026-12-22T04:38",
    checkedAt: "2026-12-22T08:12",
  },
  {
    resortId: "karuizawa-prince",
    // 公式の「コースオープン・リフト運行状況」（コース3/14）。更新時刻の表示はない
    // 同じページの案内「営業コース：3コース（くりの木・プリンスゲレンデ・もみの木）」をもとにした
    courses: {
      くりの木コース: "open",
      プリンスゲレンデ: "open",
      もみの木コース: "open",
      トップクルーズ: "closed",
      ファミリーコース: "closed",
      フリーバレー: "closed",
      うさぎ山コース: "closed",
      アリエスカ迂回コース: "closed",
      パラレルコース: "closed",
      パノラマコース: "closed",
      林間コース: "closed",
      スラロームバーン: "closed",
      "アリエスカ Rコース": "closed",
      "アリエスカ Lコース": "closed",
    },
    source: {
      label:
        "軽井沢プリンスホテルスキー場 公式サイト（コースオープン・リフト運行状況）",
      url: "https://www.princehotels.co.jp/ski/karuizawa/winter/coursemap/",
    },
    checkedAt: "2026-12-22T08:11",
  },
  {
    resortId: "manza",
    // 公式の「コースオープン・リフト運行状況」（コース1/14）。更新時刻の表示はない
    courses: {
      プリンスゲレンデL: "open",
      プリンスゲレンデR: "closed",
      どうぶつの森コース: "closed",
      ハイクアップA: "closed",
      パノラマゲレンデR: "closed",
      パノラマゲレンデL: "closed",
      ウェーブコース: "closed",
      しゃくなげコース: "closed",
      ハイクアップB: "closed",
      万座山ゲレンデ: "closed",
      万座山林間コース: "closed",
      エキスパートコース: "closed",
      チャレンジコース: "closed",
      黒湯上級コース: "closed",
    },
    source: {
      label: "万座温泉スキー場 公式サイト（コースオープン・リフト運行状況）",
      url: "https://www.princehotels.co.jp/ski/manza/winter/coursemap/",
    },
    checkedAt: "2026-12-22T08:14",
  },
  {
    resortId: "naeba",
    // 公式トップの案内「12月22日(火)より『J1：筍平ゲレンデ』のみスキー・スノーボード滑走可能」。コースごとの一覧は読み取れていないため、ほかのコースは入れない
    courses: {
      筍平ゲレンデ: "open",
    },
    source: {
      label: "苗場スキー場 公式サイト（12/22のオープン案内）",
      url: "https://www.princehotels.co.jp/ski/naeba/winter/",
    },
    checkedAt: "2026-12-22T08:00",
  },
  {
    resortId: "shiga-yokoteyama",
    // 志賀高原索道協会の「ゲレンデ(コース)別滑走状況」。第1ゲレンデは12/22から営業再開
    // 海和ゲレンデは Aコース「閉鎖中」・Cコース「一部滑走可」のため一部可とした。第2ゲレンデは3区分とも「閉鎖中」
    // クイーンコース・ジャンボコースは公式の区分と名前が対応づけられないため入れない
    courses: {
      第1ゲレンデ: "partial",
      海和ゲレンデ: "partial",
      第2ゲレンデ: "closed",
    },
    source: {
      label: "志賀高原索道協会（横手山・渋峠スキー場 ゲレンデ別滑走状況）",
      url: "https://shigakogen-ski.or.jp/lift/yokoteyama-shibutoge/",
    },
    checkedAt: "2026-12-22T08:10",
  },
  {
    resortId: "shiga-takamagahara",
    // 志賀高原索道協会の表示：上部「閉鎖中」・下部「一部滑走可」。時刻の表示はない
    courses: {
      高天ヶ原マンモスゲレンデ: "partial",
    },
    source: {
      label: "志賀高原索道協会（高天ヶ原マンモススキー場 ゲレンデ別滑走状況）",
      url: "https://shigakogen-ski.or.jp/lift/takamagahara/",
    },
    checkedAt: "2026-12-22T08:13",
  },
  {
    resortId: "shiga-ichinose-family",
    // 志賀高原索道協会の表示：正面ゲレンデは上部「閉鎖中」・下部「一部滑走可」。時刻の表示はない
    courses: {
      一の瀬ファミリー正面ゲレンデ: "partial",
      天狗コース: "closed",
      パノラマコース: "closed",
      パーフェクターコース: "closed",
    },
    source: {
      label: "志賀高原索道協会（一の瀬ファミリースキー場 ゲレンデ別滑走状況）",
      url: "https://shigakogen-ski.or.jp/lift/ichinosefamily/",
    },
    checkedAt: "2026-12-22T08:13",
  },
  {
    resortId: "hunter",
    // 公式の運行情報「コース情報」（2026/12/22 表示）。OPEN を滑走可、COMING_SOON（準備中）を滑走不可とした
    // マディソン・アベニューは12/22からオープン。エフ・ディー・アールは公式の「FDR上部」「FDR下部」がどちらも準備中
    courses: {
      ブロードウェイ: "open",
      "セサミ・ストリート": "open",
      "ウェストサイド・ストリート": "open",
      "ウォール・ストリート": "open",
      "マディソン・アベニュー": "open",
      "セブンス・アベニュー": "closed",
      "ファッション・アベニュー": "closed",
      "フォーティーセカンド・ストリート": "closed",
      "ニュー・マディソン": "closed",
      "エフ・ディー・アール": "closed",
      "レキシントン・アベニュー": "closed",
      "パーク・アベニュー": "closed",
    },
    source: {
      label: "ハンターマウンテン塩原 公式サイト（運行情報）",
      url: "https://www.hunter.co.jp/winter/gelande/",
    },
    checkedAt: "2026-12-22T08:11",
  },
  {
    resortId: "tambara",
    // 公式の運行情報「コース・パーク状況」（2026/12/22 表示）。センターコースは上部「滑走不可」・下部「滑走可」のため一部可とした
    courses: {
      センターコース: "partial",
      トライアルコース: "closed",
      レイクウッドコース: "closed",
      フォレスターコース: "closed",
      ウッディコース: "closed",
      チャレンジコース: "closed",
      ファミリーコース: "closed",
      マルチユースコース: "closed",
    },
    source: {
      label: "たんばらスキーパーク 公式サイト（運行情報）",
      url: "https://www.tambara.co.jp/winter/gelande/",
    },
    checkedAt: "2026-12-22T08:11",
  },
  {
    resortId: "tangram",
    // 公式の運行状況。12/22 からハートランドラインのみオープン。レイクビューラインは公式の一覧にないため入れない
    courses: {
      ハートランドライン: "open",
      スカイラブライン: "closed",
      プライマリーライン: "closed",
      "ジャックダウンヒル（非圧雪）": "closed",
      "キングスラローム（非圧雪）": "closed",
      ファミリーライン: "closed",
      マルチプレーライン: "closed",
      クイーンズダウンヒル: "closed",
      フォレストライン: "closed",
      ジグザグライン: "closed",
      "ビレッジライン（非圧雪）": "closed",
    },
    source: {
      label: "タングラムスキーサーカス 公式サイト（運行状況）",
      url: "https://www.tangram.jp/ski/ski/lift.php",
    },
    checkedAt: "2026-12-22T08:13",
  },
  {
    resortId: "kusatsu",
    // 12/22 からファミリーゲレンデ（初級450m）だけオープン。ほかのコースは公式の表示に日付がないため入れない
    courses: {
      ファミリーゲレンデ: "open",
    },
    source: {
      label:
        "草津温泉スキー場 公式サイト（ファミリーゲレンデ オープンのお知らせ）",
      url: "https://www.932-onsen.com/winter/news/845.php",
    },
    checkedAt: "2026-12-22T09:05",
  },
  {
    resortId: "shiga-yakebitaiyama",
    // 公式の「2026年12月22日 7:45A.M. 現在」の案内「E1サウスコース（970m）で滑走可能」
    courses: {
      サウスコース: "open",
    },
    source: {
      label: "志賀高原 焼額山スキー場 公式サイト",
      url: "https://www.princehotels.co.jp/ski/shiga/winter/",
    },
    observedAt: "2026-12-22T07:45",
    checkedAt: "2026-12-22T08:56",
  },
];
