import type { DataSeason } from "@/lib/season";

/**
 * スノーパーク（キッカー・ジブなどのアイテムがあるエリア）とハーフパイプ。
 * 各スキー場の公式サイトのパーク・コース紹介で確かめたものだけ入れる（キッズパーク・雪遊びエリアは入れない）。
 * アイテムは公式の書き方を短くしたもの。シーズン中に変わるので、細かいサイズは入れすぎない
 */
export type SnowPark = {
  resortId: string;
  /** パークの名前（公式の表記） */
  parks: string[];
  /** 公式の紹介にあるアイテム・特徴（1文） */
  features: string;
  /** ハーフパイプ（公式に書かれているときだけ。例：「ガンホーモンスターパイプ（高さ6.7m・長さ170m）」） */
  halfpipe?: string;
  /** 初心者・初級者向けのパークやエリアがあると公式に書かれている（その名前や書き方） */
  beginner?: string;
  /** 利用の決まり（ヘルメット・使用料・レンタル不可など、公式に書かれているもの） */
  rules?: string;
  /** 春だけ作るパーク（冬の間は使えない） */
  springOnly?: string;
  /**
   * current：今季（2026-27）の営業期間・情報と同じページで確かめた /
   * previous：昨季のアイテム配置しか載っていない / unverified：年の書かれていない紹介ページ
   */
  season: DataSeason;
  source: { label: string; url: string };
  /** 公式サイトで確かめた日（YYYY-MM-DD） */
  checkedAt: string;
  /**
   * 今季のパークの滑走開始（公式のお知らせ・パークのブログで発表されたときだけ）。
   * from は発表された日（YYYY-MM-DD）。その日のアイテムごとの営業は変わりやすいので入れない
   */
  opening?: {
    from: string;
    /** 発表の中身を短く（例：「グリーンコースのオープンとともにボックス・レールが滑走可能」） */
    note?: string;
    source: { label: string; url: string };
    checkedAt: string;
  };
};

export const SNOW_PARKS: SnowPark[] = [
  {
    resortId: "marunuma",
    parks: ["スノーパーク"],
    features:
      "今季はグリーンコースのボックスと4m丸ダブルレールから始め、アイテムを増やしていく予定。トップシーズンは第8リフト横に設置予定",
    rules: "原則上級者向け。こどもだけでは入らず、保護者と一緒に",
    season: "current",
    source: {
      label: "丸沼高原 公式サイト（スノーパーク・2026-2027レイアウト予定）",
      url: "https://www.marunuma.jp/winter/snow-park/",
    },
    checkedAt: "2026-12-25",
    opening: {
      from: "2026-12-26",
      note: "12/25にボックスと4mダブルレールを設置。グリーンコースのオープンとともに滑走できる",
      source: {
        label: "丸沼高原 公式サイト（2026.12.25 スノーパーク情報）",
        url: "https://www.marunuma.jp/winter/14634/",
      },
      checkedAt: "2026-12-25",
    },
  },
  {
    resortId: "fujiten",
    parks: ["メインパーク", "チャレンジパーク", "コソ練パーク"],
    features:
      "メインパークにキッカー・レール・ボックスなど。ジブが多めで、シーズン中盤にはキッカーも6か所ほど設置",
    beginner:
      "初心者用アイテムがそろった練習用のチャレンジパーク・コソ練パーク",
    rules:
      "レンタル用具は使えない。メインパークはスノーボードとツインチップのスキーだけ",
    season: "unverified",
    source: {
      label: "ふじてんスノーリゾート 公式サイト（スノーパーク）",
      url: "https://www.fujiten.net/slopeguide/snowpark/",
    },
    checkedAt: "2026-12-21",
  },
  {
    resortId: "sunmeadows",
    parks: ["FANTASY PARK（ファンタジーパーク）"],
    features: "ウェーブやバンク、小さなキッカーに挑戦できるパーク",
    season: "unverified",
    source: {
      label: "サンメドウズ清里 公式サイト（パークガイド）",
      url: "https://www.sunmeadows.co.jp/winter/parkguide/",
    },
    checkedAt: "2026-12-21",
  },
  {
    resortId: "oguna-hotaka",
    parks: ["オグちゃんスノーパーク"],
    features:
      "キッカー（3m・5m）、レール、塩ビなどのジブアイテム（レイアウトは予定）",
    season: "unverified",
    source: {
      label: "オグナほたかスキー場 公式サイト（スノーパーク）",
      url: "https://k-hotaka.jp/ogna/park/",
    },
    checkedAt: "2026-12-21",
  },
  {
    resortId: "houdaigi",
    parks: ["ぐんまちゃんパーク", "メインパーク", "ミニパーク"],
    features:
      "最大3つのパークに、キッカー（5m・8m）、レール、ボックス、塩ビパイプなど。積雪やコースの状況で、開くパークやアイテムは変わる",
    beginner: "パーク初心者から楽しめるアイテムもある",
    rules: "ヘルメットなどの防護具の着用を推奨",
    season: "unverified",
    source: {
      label: "群馬みなかみほうだいぎスキー場 公式サイト（ゲレンデガイド）",
      url: "https://hodaigi.jp/gelande-guide/",
    },
    checkedAt: "2026-12-29",
  },
  {
    resortId: "ishiuchi",
    parks: ["メインパーク", "ビギナーパーク"],
    features:
      "メインパークは7〜10m前後のジャンプとジブアイテムで、中上級者の練習向け",
    halfpipe: "ガンホーモンスターパイプ（高さ6.7m・幅22m・長さ170m）",
    beginner: "1〜5mのキッカーやワイドボックスのビギナーパーク",
    rules: "一部はヘルメット着用・事前の申し込み・別途の使用料が必要",
    season: "current",
    source: {
      label: "石打丸山スキー場 公式サイト（パーク）",
      url: "https://ishiuchi.or.jp/winter/ski/park/",
    },
    checkedAt: "2026-12-21",
  },
  {
    resortId: "oze-tokura",
    parks: ["スノーパーク"],
    features:
      "自然地形を活かしたパークで、アイテムはトライしやすいサイズから上級セクションまで",
    season: "current",
    source: {
      label: "スノーパーク尾瀬戸倉 公式サイト",
      url: "https://ozetokura.co.jp/",
    },
    checkedAt: "2026-12-21",
  },
  {
    resortId: "yachiho",
    parks: ["8パーク", "ファンライドパーク"],
    features:
      "8パークは自然地形とアイテム・キッカーを流して滑れるパーク。ファンライドパークにはバンクとエア台",
    beginner: "比較的イージーなファンライドパーク",
    season: "unverified",
    source: {
      label: "八千穂高原スキー場 公式サイト（アトラクション）",
      url: "https://yachiho-kogen.com/ski/attractions.html",
    },
    checkedAt: "2026-12-21",
  },
  {
    resortId: "ryuo",
    parks: ["Base Park", "Wavy Lines"],
    features: "Wavy Lines はウェーブ・バンク・ウォールなどの地形系",
    beginner: "イージーアイテム中心で初級者でもトライしやすい Base Park",
    season: "unverified",
    source: {
      label: "竜王スキーパーク 公式サイト（ゲレンデ）",
      url: "https://ryuoo.com/winter/gelande/",
    },
    checkedAt: "2026-12-21",
  },
  {
    resortId: "x-jam",
    parks: ["スノーパーク"],
    features: "公式の紹介では47アイテム（アイテムの配置は公式のレイアウト図）",
    season: "unverified",
    source: {
      label: "X-JAM高井富士 公式サイト（コース）",
      url: "https://x-jam.jp/trail/",
    },
    checkedAt: "2026-12-21",
  },
  {
    resortId: "takatsue",
    parks: ["わいわいパーク", "スノーパーク"],
    features: "スロープスタイルとハーフパイプを打ち出しているスキー場",
    halfpipe: "ハーフパイプ（長く幅が広く、高さは4mほど）",
    season: "unverified",
    source: {
      label: "北日光たかつえスキー場 公式サイト",
      url: "https://takatsue.jp/",
    },
    checkedAt: "2026-12-21",
  },
  {
    resortId: "nango",
    parks: ["フリーパークエリア", "ぴょんぴょんパーク"],
    features: "キッカー（3〜8m）、ダウンレール、ワイドボックスなど",
    halfpipe: "メインハーフパイプ（長さ110m・深さ4.5〜5m・幅18m）",
    beginner: "パークデビュー向けの初級者用ハイクアップスノーパーク",
    season: "previous",
    source: {
      label: "会津高原南郷スキー場 公式サイト（フリーパーク）",
      url: "https://www.nango-ski.com/gelande/freepark/",
    },
    checkedAt: "2026-12-21",
  },
  {
    resortId: "numajiri",
    parks: ["ぬまパーク"],
    features: "初心者から上級者まで使えるパーク。アイテムの内容は随時変わる",
    rules: "リフト券が必要。ヘルメット・プロテクターの着用を強く推奨",
    season: "current",
    source: {
      label: "沼尻スキー場 公式サイト（ぬまパーク）",
      url: "https://www.numajiri-ski.jp/park/index.html",
    },
    checkedAt: "2026-12-21",
  },
  {
    resortId: "suginohara",
    parks: ["Sugi Park 1st", "Sugi Park 2nd", "Sugi Park 3rd"],
    features:
      "キッカー（テーブルトップ6m・4mなど）、スパイン、バンク、レール・ボックスなどジブ系25アイテム",
    beginner: "上級・中級・初級に分かれた3つのパーク",
    season: "current",
    source: {
      label: "妙高杉ノ原スキー場 公式サイト（コースマップ・パーク）",
      url: "https://www.princehotels.co.jp/ski/myoko/winter/coursemap?tab=park",
    },
    checkedAt: "2026-12-21",
  },
  {
    resortId: "iwatake",
    parks: ["IWATAKE SNOW PARK"],
    features: "キッカー・ウェーブ・レール・ボックスなどのアイテム",
    rules: "パーク内のハイクアップは禁止。ヘルメット・プロテクターの着用を推奨",
    season: "unverified",
    source: {
      label: "白馬岩岳 公式サイト（IWATAKE SNOW PARK）",
      url: "https://iwatake-mountain-resort.com/winter/dcpark",
    },
    checkedAt: "2026-12-21",
  },
  {
    resortId: "shiga-shibutoge",
    parks: ["渋峠スノーパーク"],
    features: "ボックス・ポコジャン・ウェーブ・ヒップなど、初級〜上級に対応",
    springOnly: "2027年4月オープン予定",
    rules: "ヘルメットや各種プロテクターの着用を強く推奨",
    season: "current",
    source: {
      label: "横手山・渋峠スキー場 公式サイト（渋峠スノーパーク）",
      url: "https://yokoteyama2307.com/snow_park/",
    },
    checkedAt: "2026-12-21",
  },
];
