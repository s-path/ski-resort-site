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
    // とおみゲレンデは公式の表示「とおみゲレンデ：滑走可能」（2026/12/21 06:49 更新）
    // いいもりは公式のコース14本すべて「滑走不可」（2026/12/21 07:07 更新）
    // アルプス平は公式がコース単位（パノラマ・グランプリなど）の表示で、一覧のゲレンデ名と対応づけられないため入れない
    courses: {
      とおみゲレンデ: "open",
      いいもりゲレンデ: "closed",
    },
    source: {
      label: "エイブル白馬五竜 公式サイト（ゲレンデ状況）",
      url: "https://www.hakubagoryu.jp/ski/gelande/slope-conditions/",
    },
    observedAt: "2026-12-21T06:49",
    checkedAt: "2026-12-21T08:19",
  },
  {
    resortId: "nekoma",
    // 公式のリフト・コース情報（最終更新 12/21 08:01）。北エリアのみ営業（コース7本）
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
    observedAt: "2026-12-21T08:01",
    checkedAt: "2026-12-21T08:19",
  },
  {
    resortId: "grandeco",
    // 公式のコース状況（Last Update 2026-12-21 07:44）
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
    observedAt: "2026-12-21T07:44",
    checkedAt: "2026-12-21T08:19",
  },
  {
    resortId: "karuizawa-prince",
    // 公式の「コースオープン・リフト運行状況」。更新時刻の表示はない
    // 同じページの案内「営業コース：3コース（くりの木・プリンスゲレンデ・もみの木）」と合っている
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
    checkedAt: "2026-12-21T08:19",
  },
  {
    resortId: "manza",
    // 公式の「コースオープン・リフト運行状況」（コース1/14）。更新時刻の表示はない
    courses: {
      プリンスゲレンデL: "partial",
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
    checkedAt: "2026-12-21T08:19",
  },
  {
    resortId: "shiga-yakebitaiyama",
    // 志賀高原索道協会の「ゲレンデ(コース)別滑走状況」。時刻の表示はない（ページの日付は閲覧日が出る作り）
    // YAKEBI WALL・YAKEBI VALLEY・YAKEBI COAST は名前の対応を確かめきれなかったため入れない
    courses: {
      サウスコース: "open",
      パノラマコース: "closed",
      白樺コース: "closed",
      ブナコース: "closed",
      パノラマインコース: "closed",
      唐松コース: "closed",
      スーパージャイアントスラロームコース: "closed",
      イーストコース: "closed",
      オリンピックコース: "closed",
      ジャイアントスラロームコース: "closed",
      奥志賀連絡コース: "closed",
      ミドルコース: "closed",
      ミドル連絡コース: "closed",
      ゴンドラ迂回コース: "closed",
      ゴンドラ連絡コース: "closed",
      イースト連絡コース: "closed",
    },
    source: {
      label: "志賀高原索道協会（焼額山スキー場 ゲレンデ別滑走状況）",
      url: "https://shigakogen-ski.or.jp/lift/yakebitaiyama/",
    },
    checkedAt: "2026-12-21T08:19",
  },
  {
    resortId: "shiga-yokoteyama",
    // 志賀高原索道協会の「ゲレンデ(コース)別滑走状況」。時刻の表示はない
    // 海和ゲレンデは Aコース「閉鎖中」・Cコース「一部滑走可」のため一部可とした。第2ゲレンデは3区分とも「閉鎖中」
    // クイーンコース・ジャンボコースは公式の区分と名前が対応づけられないため入れない
    courses: {
      海和ゲレンデ: "partial",
      第1ゲレンデ: "closed",
      第2ゲレンデ: "closed",
    },
    source: {
      label: "志賀高原索道協会（横手山・渋峠スキー場 ゲレンデ別滑走状況）",
      url: "https://shigakogen-ski.or.jp/lift/yokoteyama-shibutoge/",
    },
    checkedAt: "2026-12-21T08:19",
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
    checkedAt: "2026-12-21T08:19",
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
    checkedAt: "2026-12-21T08:19",
  },
  {
    resortId: "hunter",
    // 公式の運行情報「コース情報」。OPEN を滑走可、COMING_SOON（準備中）・CLOSED（閉鎖中）を滑走不可とした。更新時刻の表示はない
    // エフ・ディー・アールは公式の「FDR上部」「FDR下部」がどちらも準備中
    courses: {
      ブロードウェイ: "open",
      "セサミ・ストリート": "open",
      "ウェストサイド・ストリート": "open",
      "ウォール・ストリート": "open",
      "セブンス・アベニュー": "closed",
      "ファッション・アベニュー": "closed",
      "フォーティーセカンド・ストリート": "closed",
      "マディソン・アベニュー": "closed",
      "ニュー・マディソン": "closed",
      "エフ・ディー・アール": "closed",
      "レキシントン・アベニュー": "closed",
      "パーク・アベニュー": "closed",
    },
    source: {
      label: "ハンターマウンテン塩原 公式サイト（運行情報）",
      url: "https://www.hunter.co.jp/winter/gelande/",
    },
    checkedAt: "2026-12-21T08:19",
  },
  {
    resortId: "tambara",
    // 公式の運行情報「コース・パーク状況」。センターコースは上部「滑走不可」・下部「滑走可」のため一部可とした
    // 同じページの「12月21日~25日の営業内容」（オープンコース：センターコース下部）と合っている。更新時刻の表示はない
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
    checkedAt: "2026-12-21T08:19",
  },
  {
    resortId: "kamui-misaka",
    // 公式トップのコース状況（「毎日7:00更新」と表示。日付の表示はない）
    courses: {
      レインボーコース: "open",
      センターコース: "closed",
      ナイアガラコース: "closed",
      スターコース: "closed",
      ファミリーコース: "closed",
    },
    source: {
      label: "カムイみさかスキー場 公式サイト（コース状況）",
      url: "https://misaka.kamuisp.com/",
    },
    checkedAt: "2026-12-21T08:19",
  },
  {
    resortId: "yeti",
    // 公式トップ《12/21 8:00現在》「スキー/スノーボードはAゲレンデのみ滑走可」（Aゲレンデは一部に貸切区域あり）
    courses: {
      Aゲレンデ: "open",
      Bゲレンデ: "closed",
      Cゲレンデ: "closed",
      Dゲレンデ: "closed",
    },
    source: {
      label: "スノーパーク イエティ 公式サイト（本日の営業案内）",
      url: "https://www.yeti-resort.com/",
    },
    observedAt: "2026-12-21T08:00",
    checkedAt: "2026-12-21T08:19",
  },
];
