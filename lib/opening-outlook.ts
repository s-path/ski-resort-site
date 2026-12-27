import {
  OPENING_OUTLOOK,
  type OpeningOutlook,
  type OutlookSource,
} from "@/data/opening-outlook";
import type { Resort } from "./resort-types";
import { isPostponed, resorts } from "./resorts";
import { todayInTokyo } from "./site";

export type { OpeningOutlook, OutlookSource };

/** データにないスキー場の id や、日付の書き間違いがあれば build のときに止める */
(function assertOutlook() {
  const ids = new Set(resorts.map((r) => r.id));
  const date = /^\d{4}-\d{2}-\d{2}$/;
  const bad = OPENING_OUTLOOK.filter(
    (o) =>
      !ids.has(o.resortId) ||
      (o.meanwhile?.resortId && !ids.has(o.meanwhile.resortId)) ||
      ![
        o.by,
        o.checkedAt,
        o.lastSeasonStart ?? o.by,
        o.meanwhile?.until ?? o.by,
      ].every((d) => date.test(d)),
  ).map((o) => o.resortId);
  if (bad.length > 0)
    throw new Error(`data/opening-outlook.ts の誤り：${bad.join(", ")}`);
})();

/** 延期中で、公式の「〇日までに始められるよう準備中」の期日がまだ来ていないときだけ返す */
export function outlookFor(
  r: Resort,
  today = todayInTokyo(),
): OpeningOutlook | undefined {
  if (!isPostponed(r)) return undefined;
  const o = OPENING_OUTLOOK.find((x) => x.resortId === r.id);
  return o && today <= o.by ? o : undefined;
}

/** オープンまでの間の案内（期限が過ぎたら出さない） */
export function meanwhileOf(
  o: OpeningOutlook | undefined,
  today = todayInTokyo(),
): OpeningOutlook["meanwhile"] {
  return o?.meanwhile && today <= o.meanwhile.until ? o.meanwhile : undefined;
}
