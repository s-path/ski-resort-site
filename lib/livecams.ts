import { LIVE_CAMS, type LiveCam } from "@/data/livecams";
import { resorts } from "./resorts";

/**
 * データにないスキー場の id を書いていたら、build のときに止める（書き間違いを本番に出さないため）
 */
function assertLiveCamIds(list: LiveCam[]) {
  const ids = new Set(resorts.map((r) => r.id));
  const unknown = list
    .filter((c) => !ids.has(c.resortId))
    .map((c) => c.resortId);
  if (unknown.length > 0) {
    throw new Error(
      `data/livecams.ts の誤り：知らないスキー場 ${unknown.join(", ")}`,
    );
  }
}
assertLiveCamIds(LIVE_CAMS);

/** そのスキー場のライブカメラ（公式） */
export function liveCamsFor(resortId: string): LiveCam[] {
  return LIVE_CAMS.filter((c) => c.resortId === resortId);
}

export type { LiveCam };
