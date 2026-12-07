// スキー場データの型

export type Prefecture =
  | "群馬"
  | "栃木"
  | "新潟"
  | "長野"
  | "山梨"
  | "静岡"
  | "埼玉";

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
  | "sayama";

/**
 * open: 営業中 / planned: オープン予定日が出ている / unknown: まだ確認できていない /
 * closed: 今季は営業しないと公式に発表済み
 */
export type ResortStatus = "open" | "planned" | "unknown" | "closed";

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
  /** 今シーズンの営業開始（予定）日 */
  openingDate?: string;
  /** 日付が出ていないときの目安（例：「12月中旬」） */
  openingLabel?: string;
  /** カードに出す4つの数字（積雪を含む） */
  stats: Stat[];
  tags: string[];
  /** 公式サイト。確認できたものだけ */
  url?: string;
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
