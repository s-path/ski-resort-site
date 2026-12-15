import { PARKING, type Parking, type ParkingKind } from "@/data/parking";
import { resorts } from "./resorts";

/** データにないスキー場の id を書いていたら、build のときに止める */
function assertParkingIds() {
  const ids = new Set(resorts.map((r) => r.id));
  const bad = PARKING.filter((p) => !ids.has(p.resortId)).map(
    (p) => p.resortId,
  );
  if (bad.length > 0) {
    throw new Error(
      `data/parking.ts の誤り：知らないスキー場 ${bad.join(", ")}`,
    );
  }
}
assertParkingIds();

export const PARKING_KIND: Record<
  ParkingKind,
  { label: string; heading: string }
> = {
  free: { label: "全日無料", heading: "駐車場が全日無料のスキー場" },
  "weekday-free": {
    label: "平日無料",
    heading: "平日は無料・土日祝は有料のスキー場",
  },
  paid: { label: "有料", heading: "平日も駐車場が有料のスキー場" },
};

export function parkingFor(resortId: string): Parking | undefined {
  return PARKING.find((p) => p.resortId === resortId);
}

export function parkingByKind(kind: ParkingKind): Parking[] {
  return PARKING.filter((p) => p.kind === kind);
}

export type { Parking, ParkingKind };
export { PARKING };
