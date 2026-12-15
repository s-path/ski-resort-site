import { SEASON_END, type SeasonEnd } from "@/data/season-end";
import { resorts } from "./resorts";

/** データにないスキー場の id を書いていたら、build のときに止める */
(function assertIds() {
  const ids = new Set(resorts.map((r) => r.id));
  const bad = SEASON_END.filter((s) => !ids.has(s.resortId)).map(
    (s) => s.resortId,
  );
  if (bad.length > 0) {
    throw new Error(
      `data/season-end.ts の誤り：知らないスキー場 ${bad.join(", ")}`,
    );
  }
  const noEnd = SEASON_END.filter((s) => !s.endDate && !s.endLabel);
  if (noEnd.length > 0) {
    throw new Error(
      `data/season-end.ts の誤り：終了日がない ${noEnd.map((s) => s.resortId).join(", ")}`,
    );
  }
})();

export function seasonEndFor(resortId: string): SeasonEnd | undefined {
  return SEASON_END.find((s) => s.resortId === resortId);
}

/** 「5月5日」のような月日の表記 */
export function monthDay(date: string): string {
  const [, m, d] = date.split("-").map(Number);
  return `${m}月${d}日`;
}

/** 「〜5月5日（予定）」「ゴールデンウィークまで（予定）」 */
export function endText(s: SeasonEnd): string {
  return s.endDate
    ? `${monthDay(s.endDate)}まで（予定）`
    : `${s.endLabel}（予定）`;
}

export type EndGroup = { id: string; heading: string; items: SeasonEnd[] };

/** 終わる時期ごとに分ける（日付が遅い順） */
export function seasonEndGroups(): EndGroup[] {
  const sorted = [...SEASON_END].sort((a, b) =>
    (b.endDate ?? "2027-05-05").localeCompare(a.endDate ?? "2027-05-05"),
  );
  const month = (s: SeasonEnd) =>
    s.endDate ? Number(s.endDate.slice(5, 7)) : 5;
  return [
    {
      id: "may",
      heading: "ゴールデンウィーク（5月）まで営業するスキー場",
      items: sorted.filter((s) => month(s) >= 5),
    },
    {
      id: "april",
      heading: "4月まで営業するスキー場",
      items: sorted.filter((s) => month(s) === 4),
    },
    {
      id: "march",
      heading: "3月に営業を終えるスキー場",
      items: sorted.filter((s) => month(s) <= 3),
    },
  ].filter((g) => g.items.length > 0);
}

export type { SeasonEnd };
export { SEASON_END };
