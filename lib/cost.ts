import { driveFrom } from "./drive";
import { resortsByAdultPrice } from "./guides";
import { fullSetPrice, getRental } from "./rentals";
import type { Resort } from "./resorts";
import type { TicketInfo } from "./tickets";

/**
 * 特集「1日の費用」（/cost）：リフト券（大人1日の最安）と、東京駅から車で行くときの高速代（土日祝・往復）を
 * 足した「1日に最低かかる額」で比べる。どちらもサイトにある公式の料金・高速料金の目安から計算する。
 * レンタル（セット＋ウェア）は料金がわかるスキー場だけ足して見せる（わからないスキー場は合計に入れない）
 */
export type CostRow = {
  resort: Resort;
  tickets: TicketInfo;
  /** リフト券（大人1日の最安） */
  lift: number;
  /** 東京駅から車1台・土日祝の高速代（往復）。一般道だけで行く目安なら 0 */
  toll: number;
  /** 東京駅からの所要時間（分） */
  minutes: number;
  /** リフト券＋高速代 */
  total: number;
  /** セット＋ウェアを借りたときのレンタル料金（わかるときだけ） */
  rental?: number;
  /** 一般道だけで行く目安（高速代なし） */
  localOnly: boolean;
};

export function costRows(): CostRow[] {
  return resortsByAdultPrice()
    .flatMap(({ resort, tickets }) => {
      const d = driveFrom(resort, "tokyo");
      if (!d) return [];
      const h = d.estimate.highway;
      const toll = h ? h.tollWeekend * 2 : 0;
      const r = getRental(resort.id);
      return [
        {
          resort,
          tickets,
          lift: tickets.adultMin,
          toll,
          minutes: d.minutes,
          total: tickets.adultMin + toll,
          rental: r ? fullSetPrice(r) : undefined,
          localOnly: !h,
        },
      ];
    })
    .sort(
      (a, b) =>
        a.total - b.total || a.resort.name.localeCompare(b.resort.name, "ja"),
    );
}

/** 中央値（小さい順に並べた真ん中。偶数個なら真ん中2つの平均を100円単位に丸める） */
export function median(values: number[]): number | undefined {
  if (values.length === 0) return undefined;
  const s = [...values].sort((a, b) => a - b);
  const mid = Math.floor(s.length / 2);
  if (s.length % 2 === 1) return s[mid];
  return Math.round((s[mid - 1] + s[mid]) / 2 / 100) * 100;
}
