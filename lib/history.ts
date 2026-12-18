import { HISTORY, type HistoryEntry } from "@/data/history";
import { RESORT_DATA } from "@/data/resorts";

export type { HistoryEntry };

// 知らないスキー場の id があれば build を止める
const ids = new Set(RESORT_DATA.map((r) => r.id));
const bad = HISTORY.filter((h) => !ids.has(h.resortId)).map((h) => h.resortId);
if (bad.length)
  throw new Error(`data/history.ts の誤り：知らない ${bad.join(", ")}`);

/** このスキー場の変更の記録（新しい順） */
export function historyFor(resortId: string): HistoryEntry[] {
  return HISTORY.filter((h) => h.resortId === resortId).sort((a, b) =>
    b.date.localeCompare(a.date),
  );
}

/** 日付ごとにまとめた全体の記録（新しい日から） */
export function historyByDate(): { date: string; entries: HistoryEntry[] }[] {
  const m = new Map<string, HistoryEntry[]>();
  for (const h of HISTORY) m.set(h.date, [...(m.get(h.date) ?? []), h]);
  return [...m]
    .sort((a, b) => b[0].localeCompare(a[0]))
    .map(([date, entries]) => ({ date, entries }));
}
