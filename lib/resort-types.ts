// スキー場データの型

export type Prefecture =
  | "群馬"
  | "栃木"
  | "新潟"
  | "長野"
  | "山梨"
  | "静岡"
  | "埼玉"
  | "福島";

export type AreaKey =
  | "minakami"
  | "kusatsu"
  | "nasu"
  | "yuzawa"
  | "myoko"
  | "karuizawa"
  | "yatsu"
  | "sugadaira"
  | "saku"
  | "hakuba"
  | "shiga"
  | "madarao"
  | "togakushi"
  | "kiyosato"
  | "fuji"
  | "sayama"
  | "bandai"
  | "nakadori"
  | "minamiaizu"
  | "okuaizu";

/**
 * open: 営業中 / paused: 雨・雪不足などで一時休業中（公式に発表済み） /
 * planned: オープン予定日が出ている / unknown: まだ確認できていない /
 * closed: 今季は営業しないと公式に発表済み
 */
export type ResortStatus = "open" | "paused" | "planned" | "unknown" | "closed";

/**
 * ゲレンデの積雪（公式サイト・公式SNS・索道協会などの公式発表）。
 * 山頂・山麓が分かれていれば top / base、分かれていなければ depth に入れる。推測した値は入れない
 */
export type GelandeSnow = {
  resortId: string;
  /** 山頂（上部）の積雪（cm） */
  top?: number;
  /** 山麓（下部）の積雪（cm） */
  base?: number;
  /** 山頂・山麓の区別がない積雪（cm） */
  depth?: number;
  /** 公式が示している観測・更新の時刻（YYYY-MM-DDTHH:mm）。書かれていなければ入れない */
  observedAt?: string;
  source: { label: string; url: string };
  /** 公式サイトで確かめた日時（YYYY-MM-DDTHH:mm、日本時間） */
  checkedAt: string;
};

/** シャトルバスの種類（駅から／温泉街・宿・駐車場から／東京などから直行） */
export type ShuttleKind = "station" | "town" | "parking" | "direct";

/**
 * スキー場のシャトルバス（公式サイト・公式SNSで確かめたものだけ）。
 * 運行会社の通常の路線バスや、旅行会社のツアーは入れない
 */
export type Shuttle = {
  resortId: string;
  kind: ShuttleKind;
  /** 乗り場（例：「JR越後湯沢駅 東口」） */
  from: string;
  /** 運賃（公式の書き方どおり。例：「無料」「片道500円」）。書かれていない・食い違うときは入れない */
  fare?: string;
  /** 運行期間・運行日（例：「2026/12/19〜2027/3/22 毎日」） */
  schedule?: string;
  /** 所要時間（例：「約15分」） */
  duration?: string;
  reservation?: "要予約" | "予約不要";
  /** 宿泊者だけが乗れる送迎 */
  guestsOnly?: boolean;
  /** 補足（乗り継ぎ・対象者など） */
  note?: string;
  /** 今季（2026-27）の情報か。年の書かれていないものは unverified */
  season: "current" | "unverified";
  source: { label: string; url: string };
  /** 公式サイトで確かめた日（YYYY-MM-DD） */
  checkedAt: string;
};

/** 一時休業（雨・雪不足など）。公式サイトで確かめたものだけ入れる */
export type Closure = {
  resortId: string;
  /** 休業の初日（YYYY-MM-DD） */
  from: string;
  /** 休業の最終日。再開日が未定なら入れない */
  until?: string;
  /** 休業の理由（公式の発表のとおりに短く） */
  reason: string;
  /** 再開するかどうかを公式が判断・発表する予定（例：「12/19 10時ごろ判断」）。公式に書かれているときだけ */
  decision?: string;
  source: { label: string; url: string };
  /** 公式サイトで確かめた日時（YYYY-MM-DDTHH:mm、日本時間） */
  checkedAt: string;
};

export type Stat = { label: string; value: string };

export type ResortDetail = {
  description?: string;
  specs?: Stat[];
  levels?: { beginner: number; intermediate: number; advanced: number };
  lifts?: { label: string; count: number }[];
  facilities?: { label: string; available: boolean }[];
  access?: Stat[];
  /** ゲレンデのデータ・アクセスの出典 */
  source?: { label: string; url: string };
  /** 出典で確かめた日（YYYY-MM-DD） */
  checkedAt?: string;
};

export type Resort = {
  id: string;
  name: string;
  prefecture: Prefecture;
  areaKey: AreaKey;
  /** カードに表示する細かいエリア名 */
  areaLabel: string;
  status: ResortStatus;
  /** 一時休業中なら、その内容（lib/resorts.ts で data/closures.ts から付ける） */
  closure?: Closure;
  /** 公式発表のゲレンデ積雪（lib/resorts.ts で data/snow.ts から付ける。古いものは付けない） */
  snow?: GelandeSnow;
  /** 今シーズンの営業開始（予定）日 */
  openingDate?: string;
  /** 日付が出ていないときの目安（例：「12月中旬」） */
  openingLabel?: string;
  /** カードに出す4つの数字（積雪を含む） */
  stats: Stat[];
  tags: string[];
  /** 公式サイト。確認できたものだけ */
  url?: string;
  /** 公式サイトのお知らせ一覧（オープン・延期・休業の発表が載るページ）。確認作業でトップを経由せずに見るため */
  newsUrl?: string;
  /** 何シーズンも休業が続いている（「今季休業」ではなく「休業中」と出す） */
  longClosed?: boolean;
  /** 公式サイト以外の便利なリンク（ゲレンデマップ・リフト運行状況など） */
  links?: { label: string; url: string }[];
  /** Googleマップの検索語（名前だけで場所が定まらないときに指定） */
  mapQuery?: string;
  /** 共通リフト券などでつながるスキー場のまとまり（例：「志賀高原」） */
  group?: string;
  detail?: ResortDetail;
  /** このスキー場の情報（オープン日・営業状況など）を最後に確かめて直した日。ページの更新日に使う */
  updatedAt?: string;
};

export const NO_VALUE = "—";
