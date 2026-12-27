import { getResort, type Resort } from "./resorts";
import type { DataSeason } from "./season";
import { type TicketRow, tickets } from "./tickets";

// 4時間券・半日券・午前券・午後券など、1日券より短い時間のリフト券（特集 /short-ticket 用）。
// lib/tickets.ts の料金表から拾い、同じ料金表の1日券と比べる（金額は書き写さない）。

/** 短時間券とみなす券種名（「1日券（8時間券）」のような1日券は除く） */
const SHORT_RE = /\d+時間券|半日|午前|午後/;
/** 1日券とみなす券種名 */
const DAY_RE = /1日|1day/i;
/** 比べる相手にしない1日券（ナイター付き・共通券・期間限定の料金など。Web割は残し、窓口かWebかが同じでなければ安いほうと比べる） */
const DAY_EXCLUDE_RE =
  /ナイター|2日|共通|マウンテンパス|初滑り|初すべり|オープニング|春|ショート|8時間/;

export type ShortTicketKind = "hours" | "clock";

export type ShortTicket = {
  resort: Resort;
  /** 短時間券の券種名（料金表のとおり） */
  label: string;
  /** 料金表の表記のまま（例：「7,500円（Web 6,000円）」） */
  adultText: string;
  adult: number;
  /** 比べた1日券 */
  dayLabel: string;
  dayText: string;
  day: number;
  /** 1日券との差額（円） */
  saving: number;
  /** hours：○時間券（時間で区切る）/ clock：午前券・午後券・半日券（時刻で区切る） */
  kind: ShortTicketKind;
  season: DataSeason;
  source: { label: string; url: string };
  checkedAt?: string;
};

/** 「7,500円（Web 6,000円）」→ 7500（最初の金額） */
function firstYen(text: string): number | undefined {
  const m = text.match(/([\d,]+)円/);
  return m ? Number(m[1].replaceAll(",", "")) : undefined;
}

/** 券種名のかっこの中の言葉（「3時間券（土日祝・年末年始）」→ 土日祝, 年末年始） */
function qualifiers(label: string): string[] {
  const m = label.match(/（([^）]+)）/);
  return m ? m[1].split("・").filter(Boolean) : [];
}

/** 短時間券と比べる1日券を選ぶ。曜日・年齢・期間などかっこの中が同じものを優先し、それでも複数なら安いほう（差額を大きく見せないため） */
function pickDayRow(short: TicketRow, rows: TicketRow[]) {
  const days = rows.filter(
    (x) =>
      !x.until &&
      DAY_RE.test(x.label) &&
      !DAY_EXCLUDE_RE.test(x.label) &&
      firstYen(x.adult) !== undefined,
  );
  const q = qualifiers(short.label);
  const same = days.filter((x) => q.some((w) => x.label.includes(w)));
  const pool = same.length > 0 ? same : days;
  return [...pool].sort(
    (a, b) => (firstYen(a.adult) ?? 0) - (firstYen(b.adult) ?? 0),
  )[0];
}

export function shortTickets(): ShortTicket[] {
  const list: ShortTicket[] = [];
  for (const [id, t] of Object.entries(tickets)) {
    const resort = getResort(id);
    if (!resort || resort.status === "closed") continue;
    for (const row of t.rows) {
      if (row.until || !SHORT_RE.test(row.label) || DAY_RE.test(row.label))
        continue;
      const adult = firstYen(row.adult);
      const dayRow = pickDayRow(row, t.rows);
      const day = dayRow ? firstYen(dayRow.adult) : undefined;
      if (adult === undefined || !dayRow || day === undefined) continue;
      if (day - adult <= 0) continue;
      list.push({
        resort,
        label: row.label,
        adultText: row.adult,
        adult,
        dayLabel: dayRow.label,
        dayText: dayRow.adult,
        day,
        saving: day - adult,
        kind: /時間券/.test(row.label) ? "hours" : "clock",
        season: t.season,
        source: t.source,
        checkedAt: t.checkedAt,
      });
    }
  }
  return list;
}

/** スキー場ごとに、差額がいちばん大きい短時間券を1つだけ残し、差額の大きい順に並べる */
export function shortTicketsByResort(): ShortTicket[] {
  const best = new Map<string, ShortTicket>();
  for (const x of shortTickets()) {
    const cur = best.get(x.resort.id);
    if (!cur || x.saving > cur.saving) best.set(x.resort.id, x);
  }
  return [...best.values()].sort(
    (a, b) => b.saving - a.saving || a.adult - b.adult,
  );
}
