import { type OnsenKind, RESORT_ONSEN, type ResortOnsen } from "@/data/onsen";
import { driveFrom } from "./drive";
import { type Resort, resorts } from "./resorts";

export type { OnsenKind, ResortOnsen };

// 知らないスキー場の id や重複があれば build を止める（書き間違いを本番に出さないため）
{
  const ids = new Set(resorts.map((r) => r.id));
  const bad = RESORT_ONSEN.filter((o) => !ids.has(o.resortId)).map(
    (o) => o.resortId,
  );
  if (bad.length)
    throw new Error(`data/onsen.ts の誤り：知らないスキー場 ${bad.join(", ")}`);
  const seen = new Set<string>();
  for (const o of RESORT_ONSEN) {
    if (seen.has(o.resortId))
      throw new Error(`data/onsen.ts の誤り：${o.resortId} が2回あります`);
    seen.add(o.resortId);
    if (o.sources.length === 0)
      throw new Error(`data/onsen.ts の誤り：${o.resortId} に出典がありません`);
  }
}

export type OnsenRow = {
  resort: Resort;
  onsen: ResortOnsen;
  /** 東京駅から車の所要時間の目安（分）。出せないときは undefined */
  minutes?: number;
};

/** 温泉のあるスキー場を、東京駅から車で近い順に（今季営業しないスキー場は除く） */
export function onsenRows(kind?: OnsenKind): OnsenRow[] {
  return RESORT_ONSEN.filter((o) => !kind || o.kind === kind)
    .flatMap((onsen) => {
      const resort = resorts.find((r) => r.id === onsen.resortId);
      if (!resort || resort.status === "closed") return [];
      return [{ resort, onsen, minutes: driveFrom(resort, "tokyo")?.minutes }];
    })
    .sort(
      (a, b) =>
        (a.minutes ?? Number.POSITIVE_INFINITY) -
          (b.minutes ?? Number.POSITIVE_INFINITY) ||
        a.resort.name.localeCompare(b.resort.name, "ja"),
    );
}

/** いちばん新しい確認日 */
export const ONSEN_CHECKED_AT =
  RESORT_ONSEN.map((o) => o.checkedAt)
    .sort()
    .at(-1) ?? "";
