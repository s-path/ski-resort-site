import { driveMinutes } from "@/lib/resort-filters";
import { type Resort, resorts } from "@/lib/resorts";

/** ページ内の「近くで今滑れるスキー場」の見出しの id（ヒーローのボタンから飛ぶ先） */
export const OPEN_NEARBY_ID = "open-nearby-heading";

/**
 * まだ滑れないスキー場の近くで、いま営業中のスキー場（最大6か所）。営業中のスキー場には空を返す。
 * 近い順の目安：同じエリア → 同じ県（その中は東京駅から車で近い順）
 */
export function nearbyOpen(r: Resort): Resort[] {
  if (r.status === "open") return [];
  return resorts
    .filter(
      (x) =>
        x.id !== r.id &&
        x.status === "open" &&
        (x.areaKey === r.areaKey || x.prefecture === r.prefecture),
    )
    .sort(
      (a, b) =>
        Number(b.areaKey === r.areaKey) - Number(a.areaKey === r.areaKey) ||
        driveMinutes(a, "tokyo") - driveMinutes(b, "tokyo"),
    )
    .slice(0, 6);
}
