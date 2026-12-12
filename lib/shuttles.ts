import { SHUTTLES } from "@/data/shuttles";
import type { Shuttle, ShuttleKind } from "./resort-types";

export type { Shuttle, ShuttleKind } from "./resort-types";

/** 種類ごとの見出し・短いラベル（表示の順もこの順） */
export const SHUTTLE_KIND: Record<
  ShuttleKind,
  { label: string; heading: string }
> = {
  direct: { label: "東京などから直行", heading: "東京・関東から直行するバス" },
  station: { label: "駅から", heading: "駅から乗れるシャトルバス" },
  town: {
    label: "温泉街・宿から",
    heading: "温泉街・宿泊地を回るシャトルバス",
  },
  parking: { label: "駐車場から", heading: "駐車場からのシャトルバス" },
};

export const SHUTTLE_KIND_ORDER = Object.keys(SHUTTLE_KIND) as ShuttleKind[];

/** そのスキー場のシャトルバス（種類の順） */
export function shuttlesFor(resortId: string): Shuttle[] {
  return SHUTTLES.filter((s) => s.resortId === resortId).sort(
    (a, b) =>
      SHUTTLE_KIND_ORDER.indexOf(a.kind) - SHUTTLE_KIND_ORDER.indexOf(b.kind),
  );
}

/** 日帰り客も乗れるシャトルがあるか（宿泊者専用だけのスキー場は含めない） */
export function hasPublicShuttle(resortId: string): boolean {
  return SHUTTLES.some((s) => s.resortId === resortId && !s.guestsOnly);
}

/** 種類ごとに、日帰り客も乗れるシャトルをまとめる（宿泊者専用は別にする） */
export function shuttlesByKind(): {
  kind: ShuttleKind;
  items: Shuttle[];
}[] {
  return SHUTTLE_KIND_ORDER.map((kind) => ({
    kind,
    items: SHUTTLES.filter((s) => s.kind === kind && !s.guestsOnly),
  })).filter((g) => g.items.length > 0);
}

/** 宿泊者専用の送迎 */
export function guestOnlyShuttles(): Shuttle[] {
  return SHUTTLES.filter((s) => s.guestsOnly);
}

/** 一覧の1行に出す短い説明（乗り場・運賃・所要時間） */
export function shuttleSummary(s: Shuttle): string {
  return [s.from, s.fare, s.duration].filter(Boolean).join("／");
}
