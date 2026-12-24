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
    // とおみゲレンデは公式で「滑走可能」、上部は「滑走不可」のため一部可とした（12/24 07:25 更新）。いいもりはすべて「滑走不可」（08:07 更新）
    // アルプス平は公式がコース単位の表示で、一覧のゲレンデ名と対応づけられないため入れない
    courses: {
      とおみゲレンデ: "partial",
      いいもりゲレンデ: "closed",
    },
    source: {
      label: "エイブル白馬五竜 公式サイト（ゲレンデ状況）",
      url: "https://www.hakubagoryu.jp/ski/gelande/slope-conditions/",
    },
    observedAt: "2026-12-24T07:25",
    checkedAt: "2026-12-24T09:20",
  },
  {
    resortId: "grandeco",
    // 公式のコース状況（Last Update 2026-12-24 07:45）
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
    observedAt: "2026-12-24T07:45",
    checkedAt: "2026-12-24T09:20",
  },
  {
    resortId: "kawaba",
    // 公式の「本日のコースコンディション」（2026.12.24）で滑走可能とあるのは桜川コースだけ。ほかのコースは載っていないため入れない
    courses: {
      桜川コース: "open",
    },
    source: {
      label: "川場スキー場 公式サイト（本日のコースコンディション）",
      url: "https://www.kawaba.co.jp/topics/475/",
    },
    checkedAt: "2026-12-24T09:20",
  },
  {
    resortId: "nekoma",
    // 公式のリフト・コース情報（最終更新 12/24 04:46）。北エリアのみ営業（コース7本）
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
    observedAt: "2026-12-24T04:46",
    checkedAt: "2026-12-24T09:20",
  },
  {
    resortId: "karuizawa-prince",
    // 公式の「コースオープン・リフト運行状況」。更新時刻の表示はない
    courses: {
      くりの木コース: "open",
      プリンスゲレンデ: "open",
      もみの木コース: "open",
      うさぎ山コース: "open",
      トップクルーズ: "closed",
      ファミリーコース: "closed",
      フリーバレー: "closed",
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
    checkedAt: "2026-12-24T09:20",
  },
  {
    resortId: "kagura",
    // 公式の「コースオープン・リフト運行状況」（コース1/29）。更新時刻の表示はない
    courses: {
      かぐらメインゲレンデ: "open",
      ジャイアントコース: "closed",
      テクニカルコース: "closed",
      "かぐら第5ロマンスリフト～かぐらメインコース": "closed",
      林間エキスパートコース: "closed",
      かぐらメインゲレンデ迂回: "closed",
      かぐら連絡コース: "closed",
      パノラマコース: "closed",
      "かぐら第1高速リフト～田代第1高速リフト連絡コース": "closed",
      ゴンドラコース: "closed",
      "下山コース（みつまた）": "closed",
      大会バーン: "closed",
      サンシャインコース: "closed",
      ファミリーコース: "closed",
      ゴンドララインコース: "closed",
      チャレンジバーン: "closed",
      田代第1ゲレンデB: "closed",
      田代第1ゲレンデA: "closed",
      こぶこぶコース: "closed",
      ダイナミックコース: "closed",
      かもしかコース: "closed",
      らくらくコース: "closed",
      田代レディースコース: "closed",
      スカイラインコース: "closed",
      ゴンドライーストコース: "closed",
      田代アリエスカコース: "closed",
      田代第1高速リフト連絡コース: "closed",
      親切コース: "closed",
      田代湖コース: "closed",
    },
    source: {
      label: "かぐらスキー場 公式サイト（コースオープン・リフト運行状況）",
      url: "https://www.princehotels.co.jp/ski/kagura/winter/coursemap/",
    },
    checkedAt: "2026-12-24T09:20",
  },
  {
    resortId: "naeba",
    // 公式の「コースオープン・リフト運行状況」。更新時刻の表示はない
    courses: {
      筍平ゲレンデ: "open",
      第4高速リフト南側: "closed",
      第5ゲレンデ: "closed",
      第8高速リフト北側: "closed",
      第8高速リフト南側: "closed",
      ワールドカップモーグルバーン: "closed",
      第3ゲレンデ: "closed",
      第4ゲレンデ南側: "closed",
      第4ゲレンデ北側: "closed",
      ドラゴンドラ連絡コース: "closed",
      第2ゲレンデ: "closed",
      火打ゲレンデ: "closed",
      火打第1ロマンスリフトゲレンデ: "closed",
      "大斜面～一般コース": "closed",
      スプラッシュボウル: "closed",
      わくわくコース: "closed",
      男子リーゼン: "closed",
      女子リーゼン: "closed",
      男子スラローム: "closed",
      チャレンジ: "closed",
      ジグザグコース: "closed",
      筍平連絡コース: "closed",
      筍山スカイライン: "closed",
      筍山ゲレンデ: "closed",
    },
    source: {
      label: "苗場スキー場 公式サイト（コースオープン・リフト運行状況）",
      url: "https://www.princehotels.co.jp/ski/naeba/winter/coursemap/",
    },
    checkedAt: "2026-12-24T09:20",
  },
  {
    resortId: "manza",
    // 公式の「コースオープン・リフト運行状況」。更新時刻の表示はない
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
    checkedAt: "2026-12-24T09:20",
  },
  {
    resortId: "shiga-yakebitaiyama",
    // 公式の「コースオープン・リフト運行状況」。更新時刻の表示はない
    courses: {
      サウスコース: "open",
      ミドル連絡コース: "closed",
      イースト連絡コース: "closed",
      ジャイアントスラロームコース: "closed",
      ゴンドラ連絡コース: "closed",
      ゴンドラ迂回コース: "closed",
      パノラマコース: "closed",
      パノラマインコース: "closed",
      唐松コース: "closed",
      白樺コース: "closed",
      ブナコース: "closed",
      イーストコース: "closed",
      奥志賀連絡コース: "closed",
      オリンピックコース: "closed",
      "YAKEBI WALL": "closed",
      スーパージャイアントスラロームコース: "closed",
      "YAKEBI VALLEY": "closed",
      ミドルコース: "closed",
      "YAKEBI COAST": "closed",
    },
    source: {
      label:
        "志賀高原 焼額山スキー場 公式サイト（コースオープン・リフト運行状況）",
      url: "https://www.princehotels.co.jp/ski/shiga/winter/coursemap/",
    },
    checkedAt: "2026-12-24T09:20",
  },
  {
    resortId: "shiga-yokoteyama",
    // 志賀高原索道協会の「ゲレンデ(コース)別滑走状況」（12/24 更新・時刻の表示なし）。海和ゲレンデはAコース「閉鎖中」・Cコース「一部滑走可」のため一部可とした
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
    checkedAt: "2026-12-24T09:20",
  },
  {
    resortId: "shiga-takamagahara",
    // 志賀高原索道協会の表示：上部「閉鎖中」・下部「一部滑走可」（12/24 更新・時刻の表示なし）
    courses: {
      高天ヶ原マンモスゲレンデ: "partial",
    },
    source: {
      label: "志賀高原索道協会（高天ヶ原マンモススキー場 ゲレンデ別滑走状況）",
      url: "https://shigakogen-ski.or.jp/lift/takamagahara/",
    },
    checkedAt: "2026-12-24T09:20",
  },
  {
    resortId: "shiga-ichinose-family",
    // 志賀高原索道協会の表示：正面ゲレンデは一部滑走可（12/24 更新・時刻の表示なし）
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
    checkedAt: "2026-12-24T09:20",
  },
  {
    resortId: "hunter",
    // 公式の運行情報「コース情報」（2026/12/24 表示）。OPEN を滑走可、準備中を滑走不可とした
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
    checkedAt: "2026-12-24T09:20",
  },
  {
    resortId: "tambara",
    // 公式の運行情報「コース・パーク状況」（2026/12/24 表示）。センターコースは上部・下部とも「滑走可」
    courses: {
      センターコース: "open",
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
    checkedAt: "2026-12-24T09:20",
  },
  {
    resortId: "ryuo",
    // 公式のゲレンデ情報（12/24 表示）
    courses: {
      Midゲレンデ: "open",
      Aコース: "open",
      Crystalコース: "open",
      Baseゲレンデ: "closed",
      Redゲレンデ: "closed",
      Greenゲレンデ: "closed",
      Blueゲレンデ: "closed",
      Bコース: "closed",
      Cコース: "closed",
      "木落しBowl a": "closed",
      "木落しBowl b": "closed",
      木落しBowlツリーラン: "closed",
      山頂ツリーラン: "closed",
    },
    source: {
      label: "竜王スキーパーク 公式サイト（ゲレンデ情報）",
      url: "https://ryuoo.com/winter/gelande/",
    },
    checkedAt: "2026-12-24T09:20",
  },
  {
    resortId: "kazawa",
    // 公式のゲレンデ情報（12/24 7:00）の表
    courses: {
      ホームゲレンデ: "open",
      ファーストゲレンデ: "open",
      リリーフAゲレンデ: "open",
      センターゲレンデ: "closed",
      ライトAゲレンデ: "closed",
      ライトBゲレンデ: "closed",
      ショートゲレンデ: "closed",
      エースゲレンデ: "closed",
      セカンドゲレンデ: "closed",
      リリーフBゲレンデ: "closed",
    },
    source: {
      label: "鹿沢スノーエリア 公式サイト（ゲレンデ情報）",
      url: "http://www.kazawa.com/snow/",
    },
    observedAt: "2026-12-24T07:00",
    checkedAt: "2026-12-24T09:20",
  },
  {
    resortId: "kurumayama",
    // 公式の「今日の車山」（12/24 8:00）で○はファミリーだけ。ほかは「ー」で滑走不可の表示ではないため入れない
    courses: {
      ファミリー: "open",
    },
    source: {
      label: "車山高原SKYPARKスキー場 公式サイト（今日の車山）",
      url: "https://winter.kurumayama-skypark.com/today",
    },
    observedAt: "2026-12-24T08:00",
    checkedAt: "2026-12-24T09:20",
  },
  {
    resortId: "togakushi",
    // 公式のコース案内で○は越水中央バーン（非圧雪）だけ。ほかは空欄のため入れない
    courses: {
      越水中央バーン: "open",
    },
    source: {
      label: "戸隠スキー場 公式サイト（コース案内）",
      url: "https://www.togakusi.com/ski/course/",
    },
    checkedAt: "2026-12-24T09:20",
  },
  {
    resortId: "fujiten",
    // 公式の「本日のゲレンデ情報」（12/24 08:14）
    courses: {
      スラロームコース: "open",
      ファミリーコース: "closed",
      ウェーブ: "closed",
      ダイナミックコース: "closed",
      中級モーグルコース: "closed",
      ダウンヒルEAST: "closed",
      ダウンヒルWEST: "closed",
      "スノーパーク・ロマンスコース": "closed",
    },
    source: {
      label: "ふじてんスノーリゾート 公式サイト（本日のゲレンデ情報）",
      url: "https://www.fujiten.net/slopeguide/condition/",
    },
    observedAt: "2026-12-24T08:14",
    checkedAt: "2026-12-24T09:20",
  },
  {
    resortId: "adatara",
    // 公式の表示：ペガサス「△」。ほかは「－」で滑走不可の表示ではないため入れない（12/24 更新・時刻の表示なし）
    courses: {
      ペガサス: "partial",
    },
    source: {
      label: "あだたら高原スキー場 公式サイト",
      url: "https://www.adatara-resort.com/ski/",
    },
    checkedAt: "2026-12-24T09:20",
  },
  {
    resortId: "yeti",
    // 公式の案内（12/24 8:00）「Ａゲレンデのみ滑走可」。ほかのゲレンデは個別の表示がないため入れない
    courses: {
      Aゲレンデ: "open",
    },
    source: {
      label: "スノーパーク イエティ 公式サイト",
      url: "https://www.yeti-resort.com/",
    },
    observedAt: "2026-12-24T08:00",
    checkedAt: "2026-12-24T09:20",
  },
  {
    resortId: "norn",
    // 公式の運行状況（2026/12/24 07:15 更新）。ベースエリアは表示がないため入れない
    courses: {
      Eコース: "open",
      Aコース: "closed",
      Bコース: "closed",
      Cコース: "closed",
      Dコース: "closed",
    },
    source: {
      label: "ノルンみなかみスキー場 公式サイト（運行状況）",
      url: "https://norn.co.jp/winter/gerande/",
    },
    observedAt: "2026-12-24T07:15",
    checkedAt: "2026-12-24T09:30",
  },
  {
    resortId: "kusatsu",
    // 公式の「本日のゲレンデ情報」（2026年12月24日 8:00 現在）「一部滑走可能：ファミリーゲレンデ」。ほかのコースは載っていないため入れない
    courses: {
      ファミリーゲレンデ: "open",
    },
    source: {
      label: "草津温泉スキー場 公式サイト（本日のゲレンデ情報）",
      url: "https://www.932-onsen.com/winter/news/339.php",
    },
    observedAt: "2026-12-24T08:00",
    checkedAt: "2026-12-24T09:32",
  },
];
