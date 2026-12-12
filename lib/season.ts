/** 料金・営業時間などのデータが、今季のものか（current）・昨季のものか（previous）・今季分か未確認か（unverified） */
export type DataSeason = "current" | "previous" | "unverified";

/**
 * 今季のデータでないときに添える言葉。ページごとに書き分けず、ここから引く。
 * - short：表の中など狭い場所（例：「昨季」）
 * - info：カードや説明文の中（例：「昨季の情報」）
 */
export const SEASON_LABEL: Record<
  DataSeason,
  { short: string | null; info: string | null }
> = {
  current: { short: null, info: null },
  previous: { short: "昨季", info: "昨季の情報" },
  unverified: { short: "未確認", info: "今季分か未確認" },
};

/** 文の後ろに付ける形。今季のデータなら空文字（例：「（昨季の情報）」） */
export function seasonSuffix(season: DataSeason): string {
  const info = SEASON_LABEL[season].info;
  return info ? `（${info}）` : "";
}
