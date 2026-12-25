import { SNOW_PARKS, type SnowPark } from "@/data/parks";
import { driveFrom } from "./drive";
import { type Resort, resorts } from "./resorts";

export type { SnowPark };

// 知らないスキー場の id があれば build を止める（書き間違いを本番に出さないため）
const ids = new Set(resorts.map((r) => r.id));
const bad = SNOW_PARKS.filter((p) => !ids.has(p.resortId)).map(
  (p) => p.resortId,
);
if (bad.length)
  throw new Error(`data/parks.ts の誤り：知らないスキー場 ${bad.join(", ")}`);

export type ParkRow = {
  resort: Resort;
  park: SnowPark;
  /** 東京駅から車の所要時間（分） */
  minutes: number;
  exit?: string;
};

/** パークのあるスキー場を、東京駅から車で近い順に（今季営業しないスキー場は除く） */
export function parkRows(): ParkRow[] {
  return SNOW_PARKS.flatMap((park) => {
    const resort = resorts.find((r) => r.id === park.resortId);
    if (!resort || resort.status === "closed") return [];
    const d = driveFrom(resort, "tokyo");
    if (!d) return [];
    return [
      {
        resort,
        park,
        minutes: d.minutes,
        exit: d.estimate.highway?.exit,
      },
    ];
  }).sort(
    (a, b) =>
      a.minutes - b.minutes || a.resort.name.localeCompare(b.resort.name, "ja"),
  );
}

/** いちばん新しい確認日 */
export const PARKS_CHECKED_AT =
  SNOW_PARKS.map((p) => p.checkedAt)
    .sort()
    .at(-1) ?? "";

/** そのスキー場のパーク（公式で確かめたもの。なければ undefined） */
export function parkFor(resortId: string): SnowPark | undefined {
  return SNOW_PARKS.find((p) => p.resortId === resortId);
}

/**
 * 今季の滑走開始の表示。開始日より前なら「12/26から滑走できる予定」、当日以降は「12/26から滑走できる」。
 * 発表がなければ空にする
 */
export function parkOpeningText(p: SnowPark, today: string): string {
  if (!p.opening) return "";
  const [, m, d] = p.opening.from.split("-").map(Number);
  return today < p.opening.from
    ? `${m}/${d}から滑走できる予定`
    : `${m}/${d}から滑走できる`;
}
