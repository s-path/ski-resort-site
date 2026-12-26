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
    // とおみゲレンデは公式で「滑走可能」、上部は「滑走不可」のため一部可とした（12/26 16:19 更新）。いいもりはすべて「滑走不可」（17:07 更新）
    // アルプス平は公式がコース単位の表示で、一覧のゲレンデ名と対応づけられないため入れない
    courses: {
      とおみゲレンデ: "partial",
      いいもりゲレンデ: "closed",
    },
    source: {
      label: "エイブル白馬五竜 公式サイト（ゲレンデ状況）",
      url: "https://www.hakubagoryu.jp/ski/gelande/slope-conditions/",
    },
    observedAt: "2026-12-26T16:19",
    checkedAt: "2026-12-26T18:08",
  },
  {
    resortId: "norikura-hakuba",
    // 公式トップの「オープン状況」で○はファミリーだけ（12/26 17:08 の表示）。ほかは△（未定）のため入れない
    courses: {
      はくのりファミリーコース: "open",
    },
    source: {
      label: "白馬乗鞍温泉スキー場 公式サイト（オープン状況）",
      url: "https://www.hakunori.com/",
    },
    observedAt: "2026-12-26T17:08",
    checkedAt: "2026-12-26T18:08",
  },
  {
    resortId: "grandeco",
    // 公式のコース状況（Last Update 2026-12-26 12:32）
    courses: {
      "The Rock": "closed",
      View: "closed",
      Powder: "closed",
      Tree: "open",
      "Main Street": "open",
      Freeride: "closed",
      Alpen: "closed",
      Forest: "closed",
      "Fall Line": "closed",
    },
    source: {
      label: "EN RESORT Grandeco 公式サイト（コース・リフト状況）",
      url: "https://grandecoresort.co.jp/snow/course/",
    },
    observedAt: "2026-12-26T12:32",
    checkedAt: "2026-12-26T18:08",
  },
  {
    resortId: "nekoma",
    // 公式のリフト・コース情報（最終更新 12/26 16:55）。北エリアのマップの色分けから取った
    // 南エリアは積雪不足でクローズ。コース名と対応づけた表示がないため入れない
    courses: {
      デビル1: "open",
      デビル2: "open",
      デビル3: "open",
      フォレスト1: "open",
      フォレスト3: "open",
      フレンドリーゲレンデ: "open",
      エキサイト1: "open",
      ディープ1: "open",
      ディープ2: "open",
      フォレスト2: "closed",
      エキサイト2: "closed",
    },
    source: {
      label: "星野リゾート ネコマ マウンテン 公式サイト（リフト・コース情報）",
      url: "https://www.nekoma.co.jp/liftguide/",
    },
    observedAt: "2026-12-26T16:55",
    checkedAt: "2026-12-26T18:08",
  },
  {
    resortId: "shiga-yokoteyama",
    // 志賀高原索道協会の「ゲレンデ(コース)別滑走状況」（12/26 更新・時刻の表示なし）。海和ゲレンデはAコース「閉鎖中」・Cコース「一部滑走可」のため一部可とした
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
    checkedAt: "2026-12-26T18:08",
  },
  {
    resortId: "shiga-takamagahara",
    // 志賀高原索道協会の表示：上部「閉鎖中」・下部「一部滑走可」（12/26 更新・時刻の表示なし）
    courses: {
      高天ヶ原マンモスゲレンデ: "partial",
    },
    source: {
      label: "志賀高原索道協会（高天ヶ原マンモススキー場 ゲレンデ別滑走状況）",
      url: "https://shigakogen-ski.or.jp/lift/takamagahara/",
    },
    checkedAt: "2026-12-26T18:08",
  },
  {
    resortId: "shiga-ichinose-family",
    // 志賀高原索道協会の表示：正面ゲレンデは上部「閉鎖中」・下部「一部滑走可」（12/26 更新・時刻の表示なし）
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
    checkedAt: "2026-12-26T18:08",
  },
  {
    resortId: "hunter",
    // 公式の運行情報「コース情報」（2026/12/26 表示）。OPEN を滑走可、準備中を滑走不可とした
    courses: {
      ブロードウェイ: "open",
      "セサミ・ストリート": "open",
      "セブンス・アベニュー": "closed",
      "ファッション・アベニュー": "closed",
      "フォーティーセカンド・ストリート": "closed",
      "ウェストサイド・ストリート": "open",
      "ウォール・ストリート": "open",
      "マディソン・アベニュー": "open",
      "ニュー・マディソン": "closed",
      "エフ・ディー・アール": "closed",
      "レキシントン・アベニュー": "closed",
      "パーク・アベニュー": "closed",
    },
    source: {
      label: "ハンターマウンテン塩原 公式サイト（運行情報）",
      url: "https://www.hunter.co.jp/winter/gelande/",
    },
    checkedAt: "2026-12-26T18:08",
  },
  {
    resortId: "tambara",
    // 公式の運行情報「コース・パーク状況」（2026/12/26 表示）。センターコースは上部・下部とも「滑走可」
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
    checkedAt: "2026-12-26T18:08",
  },
  {
    resortId: "oze-iwakura",
    // 公式の「本日のゲレンデ情報」の「本日」の欄（12/26 12:37 更新）
    courses: {
      ファミリーコース: "open",
      ロマンスコース: "closed",
      チャンピオンAコース: "closed",
      "チャンピオンBコース（非圧雪）": "closed",
      "エキスパートコース上（非圧雪）": "closed",
      エキスパートコース下: "closed",
      "リーゼンコース（非圧雪）": "closed",
      "国体女子コース（西山）": "closed",
      "国体女子コース（沢）": "closed",
      "国体男子コース（非圧雪）": "closed",
      ミルキーウェイ: "closed",
      しらかばコース: "closed",
      ななかまどコース: "closed",
      "ぶなの木コース（非圧雪）": "closed",
      "みずならコース（非圧雪）": "closed",
      "とちの木コース（非圧雪）": "closed",
    },
    source: {
      label: "尾瀬岩鞍 公式サイト（本日のゲレンデ情報）",
      url: "https://www.oze-iwakura.co.jp/ski/slopeguide/today/",
    },
    observedAt: "2026-12-26T12:37",
    checkedAt: "2026-12-26T18:08",
  },
  {
    resortId: "edelweiss",
    // 公式の「今日の滑走可能コース＆運転リフト」（2026.12.26・時刻の表示なし）。「調整中」を滑走不可とした
    courses: {
      ファミリーゲレンデ: "closed",
      センターコース: "closed",
      スマイルコース: "closed",
      スクランブルA: "closed",
      プロムナードコース: "open",
      テクニカルコース: "closed",
      スクランブルB: "closed",
      ロマンスコース: "closed",
      ダイナミックコース: "closed",
      チャレンジコース: "closed",
    },
    source: {
      label: "エーデルワイススキーリゾート 公式サイト（今日の滑走可能コース）",
      url: "https://edelsnow.com/",
    },
    checkedAt: "2026-12-26T18:08",
  },
  {
    resortId: "nozawa",
    // 公式の「滑走可能コース」（12/26 12:43 更新）
    courses: {
      やまびこゲレンデAコース: "closed",
      やまびこゲレンデBコース: "closed",
      やまびこゲレンデCコース: "open",
      やまびこゲレンデDコース: "open",
      やまびこゲレンデEコース: "open",
      小毛無ゲレンデA: "open",
      小毛無ゲレンデB: "open",
      上ノ平ゲレンデ: "open",
      上ノ平ゲレンデファミリーレーン: "closed",
      パラダイスゲレンデ: "closed",
      湯の峰ゲレンデ: "closed",
      水無ゲレンデA: "closed",
      水無ゲレンデB: "closed",
      ブナ林コース: "closed",
      シュナイダーコース: "closed",
      チャレンジコース: "closed",
      チャレンジ39度のカベ: "closed",
      ユートピアA: "closed",
      ユートピアB: "closed",
      林間コース: "closed",
      牛首コース: "closed",
      黒鞍コース: "closed",
      カンダハー西コース: "closed",
      カンダハー東コース: "closed",
      スカイラインコース: "closed",
      グランプリコース: "closed",
      ジャンピングコース: "closed",
      日影ゲレンデA: "closed",
      日影ゲレンデB: "closed",
      日影の壁: "closed",
      伊勢宮ゲレンデ: "closed",
      長坂ゲレンデ: "closed",
      向林: "closed",
      柄沢ゲレンデ: "closed",
      はちまん: "closed",
      林間ショートカット: "closed",
      長坂連絡: "closed",
      クマタカコース: "closed",
      キツネコース: "closed",
      柄沢連絡: "closed",
      カモシカコース: "closed",
      タヌキコース: "closed",
      ウサギコース: "closed",
    },
    source: {
      label: "野沢温泉スキー場 公式サイト（コース・滑走可能コース）",
      url: "https://nozawaski.com/winter/course/",
    },
    observedAt: "2026-12-26T12:43",
    checkedAt: "2026-12-26T18:08",
  },
  {
    resortId: "ryuo",
    // 公式のゲレンデ情報（12/26 表示）
    courses: {
      Baseゲレンデ: "open",
      Redゲレンデ: "closed",
      Midゲレンデ: "open",
      Greenゲレンデ: "closed",
      Blueゲレンデ: "closed",
      Aコース: "open",
      Bコース: "closed",
      Cコース: "closed",
      Crystalコース: "open",
      "木落しBowl a": "closed",
      "木落しBowl b": "closed",
      木落しBowlツリーラン: "closed",
      山頂ツリーラン: "closed",
    },
    source: {
      label: "竜王スキーパーク 公式サイト（ゲレンデ情報）",
      url: "https://ryuoo.com/winter/gelande/",
    },
    checkedAt: "2026-12-26T18:08",
  },
  {
    resortId: "akakura-kanko",
    // 公式の「コース状況」。更新時刻の表示はない。12/26 12時オープンの案内（ホテルA・ホテルCを開放）と同じ内容
    courses: {
      ホテルビギナーコース: "closed",
      ホテルメインスロープ: "closed",
      ホテルBコース: "closed",
      ホテルCコース: "open",
      チャンピオンCコース: "closed",
      女子国体コース: "closed",
      ホテルAコース: "open",
      チャンピオンAコース: "closed",
      チャンピオンBコース: "closed",
    },
    source: {
      label: "赤倉観光リゾートスキー場 公式サイト（コース状況）",
      url: "https://akr-ski.com/slope/",
    },
    checkedAt: "2026-12-26T18:08",
  },
  {
    resortId: "myoko-runrun",
    // 公式の「リフト＆コース運行状況」（2026年12月26日更新）。公式の表示名は「初心者コース」（コースは1本だけ）
    courses: {
      "ファミリー向けゲレンデ（初級者コース）": "open",
    },
    source: {
      label: "休暇村妙高 公式サイト（リフト＆コース運行状況）",
      url: "https://www.qkamura.or.jp/myoukou/ski/index.asp",
    },
    checkedAt: "2026-12-26T18:08",
  },
  {
    resortId: "tangram",
    // 公式の運行状況（12/26 10:00 に第3クワッドの運行を始めた後の表示・更新時刻の表示なし）。レイクビューラインは公式の表に載っていないため入れない
    courses: {
      スカイラブライン: "closed",
      プライマリーライン: "closed",
      "ジャックダウンヒル（非圧雪）": "closed",
      "キングスラローム（非圧雪）": "closed",
      ファミリーライン: "closed",
      マルチプレーライン: "closed",
      ハートランドライン: "open",
      クイーンズダウンヒル: "closed",
      フォレストライン: "closed",
      ジグザグライン: "closed",
      "ビレッジライン（非圧雪）": "closed",
    },
    source: {
      label: "タングラムスキーサーカス 公式サイト（運行状況）",
      url: "https://www.tangram.jp/ski/ski/lift.php",
    },
    checkedAt: "2026-12-26T18:08",
  },
  {
    resortId: "togakushi",
    // 公式のコース情報（トップの表示は 2026.12.26「一部オープン」・時刻の表示なし）。「27日オープン」のコースは今日はまだ滑れないため滑走不可とした
    courses: {
      とがっきーC: "open",
      越水中央バーン: "open",
      お仙水コース: "closed",
      メノウコース: "closed",
      ドリームコース: "closed",
      しゃくなげコース: "closed",
      とがっきーA: "closed",
      とがっきーB: "closed",
      "岩戸コース（ポール専用）": "closed",
      高妻コース: "closed",
      林間コース: "closed",
      しらかばコース: "closed",
      パノラマコース: "closed",
      アドベンチャーコース: "closed",
      チャレンジコース: "closed",
      チャンピオンコース: "closed",
      シルバーコース: "closed",
      スイートコース: "closed",
      パラダイスコース: "closed",
      フレッシュコース: "closed",
      グランドコース: "closed",
      中社中央バーン: "closed",
    },
    source: {
      label: "戸隠スキー場 公式サイト（コース案内）",
      url: "https://www.togakusi.com/ski/course/",
    },
    checkedAt: "2026-12-26T18:08",
  },
  {
    resortId: "kazawa",
    // 公式のゲレンデ情報（12/26 6:30）の表。ファーストゲレンデは大会で貸切（一般の人は滑れない）のため入れない
    courses: {
      センターゲレンデ: "closed",
      ライトAゲレンデ: "closed",
      ライトBゲレンデ: "closed",
      ショートゲレンデ: "closed",
      エースゲレンデ: "closed",
      ホームゲレンデ: "open",
      セカンドゲレンデ: "closed",
      リリーフAゲレンデ: "open",
      リリーフBゲレンデ: "closed",
    },
    source: {
      label: "鹿沢スノーエリア 公式サイト（ゲレンデ情報）",
      url: "http://www.kazawa.com/snow/",
    },
    observedAt: "2026-12-26T06:30",
    checkedAt: "2026-12-26T18:08",
  },
  {
    resortId: "kusatsu",
    // 公式の「本日のゲレンデ情報」（2026年12月26日 7:00）「一部滑走可能：ファミリーゲレンデ・天狗かもしかコース」
    // 「天狗かもしかコース」は一覧のコース名と対応づけられないため入れない
    courses: {
      ファミリーゲレンデ: "open",
    },
    source: {
      label: "草津温泉スキー場 公式サイト（本日のゲレンデ情報）",
      url: "https://www.932-onsen.com/winter/news/339.php",
    },
    observedAt: "2026-12-26T07:00",
    checkedAt: "2026-12-26T18:08",
  },
  {
    resortId: "norn",
    // 公式の運行状況（2026/12/26 07:15 更新）。Eコースは○だが、滑れるのは下部約400mだけのため一部可とした。ベースエリアは表示がないため入れない
    courses: {
      Eコース: "partial",
      Aコース: "closed",
      Bコース: "closed",
      Cコース: "closed",
      Dコース: "closed",
    },
    source: {
      label: "ノルンみなかみスキー場 公式サイト（運行状況）",
      url: "https://norn.co.jp/winter/gerande/",
    },
    observedAt: "2026-12-26T07:15",
    checkedAt: "2026-12-26T18:08",
  },
  {
    resortId: "kurumayama",
    // 公式の「今日の車山」（12/26 8:00）で○はファミリーだけ。ほかは「ー」で滑走不可の表示ではないため入れない
    courses: {
      ファミリー: "open",
    },
    source: {
      label: "車山高原SKYPARKスキー場 公式サイト（今日の車山）",
      url: "https://winter.kurumayama-skypark.com/today",
    },
    observedAt: "2026-12-26T08:00",
    checkedAt: "2026-12-26T18:08",
  },
  {
    resortId: "shirakaba-kokusai",
    // 公式のコース状況（12/26 オープン・時刻の表示なし）。メインコースは「下部のみOPEN」
    courses: {
      メインコース: "partial",
      ラビットコース: "closed",
      サラブレッドコース: "closed",
      ホワイトホースコース: "closed",
      "クロカン&チャレンジコース": "closed",
      林間コース: "closed",
    },
    source: {
      label: "白樺高原国際スキー場 公式サイト（コース状況）",
      url: "https://whitebirch.co.jp/winter-season/kokusai/",
    },
    checkedAt: "2026-12-26T18:08",
  },
  {
    resortId: "royal-hill",
    // 公式の「コースオープン状況」（2026/12/26 12:30 更新）
    courses: {
      ファミリーコース: "closed",
      パノラマＣコース: "closed",
      アルペンコース: "open",
      雷鳥コース: "closed",
      パノラマＢコース: "closed",
      パノラマＡコース: "closed",
      ジャイアントコース: "closed",
    },
    source: {
      label: "白樺湖ロイヤルヒル 公式サイト（コースオープン状況）",
      url: "https://royalhill.co.jp/gelande/",
    },
    observedAt: "2026-12-26T12:30",
    checkedAt: "2026-12-26T18:08",
  },
  {
    resortId: "blanche",
    // 公式の「本日のリフト・コース営業状況」（2026年12月26日・時刻の表示なし）
    courses: {
      モミの木樹氷コース: "closed",
      キッズファンコース: "closed",
      フェアリーコース: "closed",
      ジャイアントコース: "closed",
      ロマンチックコース: "open",
      ファンタジーコース: "open",
      パノラマコース: "closed",
      スラロームコース: "closed",
      エキスパートコース: "closed",
    },
    source: {
      label: "ブランシュたかやまスキーリゾート 公式サイト（本日の営業状況）",
      url: "https://blanche-ski.com/winter/today/",
    },
    checkedAt: "2026-12-26T18:08",
  },
  {
    resortId: "yachiho",
    // 公式の「施設OPEN状況」（時刻の表示なし。同じページの積雪情報は 12/26 更新）。「OPEN準備中」の第3コースは滑走不可とした
    // 公式の「ファミリーゲレンデ（200m）」は、長さが同じファミリーコースのこと
    courses: {
      第4コース: "open",
      ファミリーコース: "open",
      "第1コース（バンプス8）": "closed",
      第2コース: "closed",
      アゼリアコース: "closed",
      "アニカコース（8パーク）": "closed",
      トライアルコース: "closed",
      第3コース: "closed",
    },
    source: {
      label: "八千穂高原スキー場 公式サイト（施設OPEN状況）",
      url: "https://yachiho-kogen.com/ski/",
    },
    checkedAt: "2026-12-26T18:08",
  },
  {
    resortId: "fujimi-panorama",
    // 公式の「マップ・運行情報」（2026年12月26日 08:18 更新）
    courses: {
      コナシゲレンデ: "open",
      アルパインゲレンデ: "partial",
      ラーチゲレンデ: "closed",
      リンデンゲレンデ: "closed",
      シーダーゲレンデ: "closed",
      センターゲレンデ: "closed",
      ファミリーゲレンデ: "closed",
    },
    source: {
      label: "富士見パノラマリゾート 公式サイト（マップ・運行情報）",
      url: "https://www.fujimipanorama.com/snow/course/",
    },
    observedAt: "2026-12-26T08:18",
    checkedAt: "2026-12-26T18:08",
  },
  {
    resortId: "fujiten",
    // 公式の「本日のゲレンデ情報」（12/26 17:56）のコメント「スラロームコース1本で営業中」。コースの欄は営業終了後の表示のため、ほかのコースは入れない
    courses: {
      スラロームコース: "open",
    },
    source: {
      label: "ふじてんスノーリゾート 公式サイト（本日のゲレンデ情報）",
      url: "https://www.fujiten.net/slopeguide/condition/",
    },
    observedAt: "2026-12-26T17:56",
    checkedAt: "2026-12-26T18:08",
  },
  {
    resortId: "adatara",
    // 公式の表示：ペガサス「△」、ジェミニは右だけ「△」。ほかは「－」で滑走不可の表示ではないため入れない（12/26 更新・時刻の表示なし）
    courses: {
      ペガサス: "partial",
      ジェミニ: "partial",
    },
    source: {
      label: "あだたら高原スキー場 公式サイト",
      url: "https://www.adatara-resort.com/ski/",
    },
    checkedAt: "2026-12-26T18:08",
  },
  {
    resortId: "yeti",
    // 公式の案内（12/26 15:00）。Aゲレンデと「Bゲレンデ上部」が滑走可（Aは16〜17時に整備）。ほかのゲレンデは表示がないため入れない
    courses: {
      Aゲレンデ: "open",
      Bゲレンデ: "partial",
    },
    source: {
      label: "スノーパーク イエティ 公式サイト",
      url: "https://www.yeti-resort.com/",
    },
    observedAt: "2026-12-26T15:00",
    checkedAt: "2026-12-26T18:08",
  },
  {
    resortId: "shirakaba-2in1",
    // 運営会社のコース状況（更新時刻の表示なし。12/26からの滑走可能コースの案内と同じ内容）。スノートレイルは表に載っていないため入れない
    courses: {
      ホリデーコース: "open",
      プレジャーコース: "open",
      スクールマスターコース: "closed",
      ヘブンリーコース: "closed",
      ピクニック: "closed",
      ファンファン: "closed",
      タイムチャレンジバーン: "closed",
      "ラン＆ラーン": "closed",
      パラダイス: "closed",
      ヒルトップ: "closed",
      パッション: "closed",
      キャニオン: "closed",
      "ラッツ・ラッツ": "closed",
    },
    source: {
      label: "しらかば高原株式会社 公式サイト（しらかば2in1 コース状況）",
      url: "https://whitebirch.co.jp/winter-season/shirakaba2in1/",
    },
    checkedAt: "2026-12-26T18:22",
  },
  {
    resortId: "madarao",
    // 公式の「滑走可能コース」（12/27 6:53 発表）。チャンピオン・ジャイアントは下部だけのため一部可とした。公式の「ポールA」はポールバーンAのこと
    // ツリーラン・パークは公式で13か所すべてクローズ。ボード初心者専用エリアは一覧にない。どちらの欄にも名前がないコースは入れない
    courses: {
      パラダイス: "open",
      初心者Aコース: "open",
      初心者Bコース: "open",
      ユートピア: "open",
      白樺コース: "open",
      カービング: "open",
      ポールバーンA: "open",
      チャンピオン: "partial",
      ジャイアント: "partial",
      ラビットコース: "closed",
      パウダーシアター: "closed",
      カモシカコース: "closed",
      パウダーウェーブ2: "closed",
      リバーライン: "closed",
      ベアーコース: "closed",
      クリスタルボウル: "closed",
      NINJA: "closed",
      SAWA: "closed",
      "SAWA II": "closed",
      "SAWA III": "closed",
    },
    source: {
      label: "斑尾高原スキー場 公式サイト（本日のゲレンデコンディション）",
      url: "https://www.madarao.jp/ski/conditions",
    },
    observedAt: "2026-12-27T06:53",
    checkedAt: "2026-12-27T07:53",
  },
];
