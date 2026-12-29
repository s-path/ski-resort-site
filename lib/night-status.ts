import { type NightInfo, nightOf, nightsByClosing } from "./night";
import {
  formatShortDate,
  getResort,
  isPostponed,
  type Resort,
} from "./resorts";

/**
 * ナイターのいまの状態。
 * - now：スキー場が営業中で、ナイターの期間に入っている
 * - soon：これから始まる（スキー場の延期・休業はない）
 * - waiting：スキー場が延期・休業中、またはナイターの開始を公式で確かめられていない
 * - ended：今季のナイターは終わった
 */
export type NightState = "now" | "soon" | "waiting" | "ended";

export type NightRow = {
  n: NightInfo;
  r: Resort;
  state: NightState;
  /** 状態の短い説明（例：「営業期間中」「12/26から」「オープン延期（日程未定）」） */
  label: string;
};

function stateOf(
  n: NightInfo,
  r: Resort,
  today: string,
): Pick<NightRow, "state" | "label"> {
  const waiting = (label: string) => ({ state: "waiting" as const, label });
  if (n.end && today > n.end) return { state: "ended", label: "今季は終了" };
  if (r.status === "closed") return waiting("今季休業");
  if (r.status === "paused") return waiting("一時休業中");
  if (isPostponed(r)) return waiting(r.openingLabel ?? "オープン延期");
  if (n.hold) return waiting("開始を確認中");
  if (n.season !== "current" || !n.start) return waiting("今季の日程を確認中");
  if (today < n.start)
    return { state: "soon", label: `${formatShortDate(n.start)}から` };
  if (r.status === "open") return { state: "now", label: "営業期間中" };
  return waiting("スキー場のオープンを確認中");
}

/** そのスキー場のナイター（スキー場のページ用）。データがなければ undefined */
export function nightRowFor(r: Resort, today: string): NightRow | undefined {
  const n = nightOf(r.id);
  return n && { n, r, ...stateOf(n, r, today) };
}

/** ナイターのあるスキー場を状態で分ける。営業中・確認中は閉まるのが遅い順、これからは始まる日の順 */
export function nightRows(today: string): Record<NightState, NightRow[]> {
  const rows = nightsByClosing().flatMap((n): NightRow[] => {
    const r = getResort(n.id);
    return r ? [{ n, r, ...stateOf(n, r, today) }] : [];
  });
  const of = (s: NightState) => rows.filter((x) => x.state === s);
  return {
    now: of("now"),
    soon: of("soon").sort((a, b) =>
      (a.n.start ?? "").localeCompare(b.n.start ?? ""),
    ),
    waiting: of("waiting"),
    ended: of("ended"),
  };
}
