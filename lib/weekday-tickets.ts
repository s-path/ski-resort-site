import { TICKET_DAYS, type TicketDays } from "@/data/ticket-days";
import { getResort, type Resort } from "./resorts";
import type { DataSeason } from "./season";
import { activeDeals, type Deal, TICKETS_CHECKED_AT, tickets } from "./tickets";

// 特集 /weekday（平日が安いスキー場）のデータ。
// data/ticket-days.ts（大人1日券・窓口の「その日の料金」）のうち、平日と土日祝（または土曜）で料金が分かれているものを、差額の大きい順に並べる。
// - 今日より前に終わった期間は使わない（期間が切り替わると自動で次の期間の料金になる）
// - 料金表の出典が公式サイトでないスキー場は出さない（CLAUDE.md「出典は公式だけ」）

export type WeekdayTicket = {
  resort: Resort;
  weekday: number;
  /** 土日祝（土曜だけ高いスキー場は土曜）の料金 */
  holiday: number;
  saving: number;
  /** 土曜だけ高い（日曜・祝日は平日と同じ料金） */
  saturdayOnly: boolean;
  /** この料金の期間の終わり（YYYY-MM-DD） */
  until?: string;
  /** 平日でも土日祝の料金になる期間 */
  holidayPeriod?: TicketDays["holidayPeriod"];
  season: DataSeason;
  source: { label: string; url: string };
  checkedAt: string;
};

const isOfficial = (label: string) => label.startsWith("公式");

export function weekdayTickets(today: string): WeekdayTicket[] {
  return Object.entries(TICKET_DAYS)
    .flatMap(([id, days]) => {
      const t = tickets[id];
      const resort = getResort(id);
      if (!t || !resort || !isOfficial(t.source.label)) return [];
      // 特別料金の1日だけの期間などは飛ばし、平日と土日祝が分かれている期間を使う
      const d = days.find(
        (x) =>
          (!x.until || x.until >= today) &&
          (x.holiday !== undefined || x.saturday !== undefined),
      );
      if (!d) return [];
      const holiday = d.saturday ?? d.holiday ?? d.weekday;
      if (holiday <= d.weekday) return [];
      return [
        {
          resort,
          weekday: d.weekday,
          holiday,
          saving: holiday - d.weekday,
          saturdayOnly: d.saturday !== undefined && d.holiday === undefined,
          until: d.until,
          // 終わった年末年始の期間は出さない
          holidayPeriod:
            d.holidayPeriod && d.holidayPeriod.until >= today
              ? d.holidayPeriod
              : undefined,
          season: t.season,
          source: t.source,
          checkedAt: t.checkedAt ?? TICKETS_CHECKED_AT,
        },
      ];
    })
    .sort((a, b) => b.saving - a.saving || a.weekday - b.weekday);
}

export type WeekdayDeal = {
  resort: Resort;
  deal: Deal;
  season: DataSeason;
  source: { label: string; url: string };
};

/** 料金表のお得情報のうち、平日に使えるもの（平日無料・平日の Web 券・平日シーズン券など） */
export function weekdayDeals(today: string): WeekdayDeal[] {
  return Object.entries(tickets).flatMap(([id, t]) => {
    const resort = getResort(id);
    if (!resort || !isOfficial(t.source.label)) return [];
    return activeDeals(t, today)
      .filter((d) => /平日/.test(`${d.title}${d.detail}`))
      .map((deal) => ({ resort, deal, season: t.season, source: t.source }));
  });
}
