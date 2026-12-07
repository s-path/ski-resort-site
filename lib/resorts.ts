import { AREA_GROUPS } from "@/data/areas";
import { RESORT_DATA } from "@/data/resorts";
import { RESORT_DETAILS } from "./resort-details";
import type { Resort, ResortStatus } from "./resort-types";
import { todayInTokyo } from "./site";

// スキー場データ（data/resorts/）を読み込んで、表示用に整える処理。
// データの追加・修正は data/resorts/ のファイルで行う。

export type {
  AreaKey,
  Prefecture,
  Resort,
  ResortDetail,
  ResortStatus,
  Stat,
} from "./resort-types";
export { NO_VALUE } from "./resort-types";
export { AREA_GROUPS };

/** 詳しい情報（lib/resort-details.ts）を、まだ detail のないスキー場に付ける */
function attachDetail(r: Resort): void {
  const d = RESORT_DETAILS[r.id];
  if (d && !r.detail) r.detail = d;
}

/**
 * オープン予定日を過ぎたスキー場は「営業中」として扱う。
 * 日付は読むたびに判定する（ページは1〜6時間ごとに作り直すので、手で更新しなくても切り替わる）。
 * r.status をそのまま使えるよう、ゲッターに置き換える。
 */
function autoOpenAfterOpeningDate(r: Resort): void {
  const planned: ResortStatus = r.status;
  Object.defineProperty(r, "status", {
    enumerable: true,
    get(): ResortStatus {
      const opened =
        planned === "planned" &&
        r.openingDate !== undefined &&
        r.openingDate <= todayInTokyo();
      return opened ? "open" : planned;
    },
  });
}

export const resorts: Resort[] = RESORT_DATA;
for (const r of resorts) {
  attachDetail(r);
  autoOpenAfterOpeningDate(r);
}

export function getResort(id: string): Resort | undefined {
  return resorts.find((r) => r.id === id);
}

const shortDate = new Intl.DateTimeFormat("ja-JP", {
  timeZone: "Asia/Tokyo",
  month: "numeric",
  day: "numeric",
});

/** "2026-11-28" → "11/28" */
export function formatShortDate(iso: string): string {
  return shortDate.format(new Date(`${iso}T00:00:00+09:00`));
}

const LABEL_DAY: Record<string, string> = {
  上旬: "05",
  中旬: "15",
  下旬: "25",
};

/**
 * オープンが早い順に並べるためのキー。
 * 日付があればその日、「12月中旬」のような目安なら月の中ほどの日、どちらもなければ最後。
 */
export function openingSortKey(r: Resort): string {
  if (r.openingDate) return r.openingDate;
  const m = r.openingLabel?.match(/(\d{1,2})月(上旬|中旬|下旬)/);
  if (m) {
    const month = Number(m[1]);
    const year = month >= 7 ? 2026 : 2027;
    return `${year}-${String(month).padStart(2, "0")}-${LABEL_DAY[m[2]]}`;
  }
  return "9999-12-31";
}

export function statusLabel(r: Resort): string {
  if (r.status === "open") return "営業中";
  if (r.status === "closed") return "今季休業";
  if (r.status === "planned" && r.openingDate)
    return `${formatShortDate(r.openingDate)} オープン予定`;
  if (r.status === "planned" && r.openingLabel)
    return `${r.openingLabel} オープン予定`;
  return "営業状況 確認中";
}
