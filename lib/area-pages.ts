import { AREA_GROUPS } from "@/data/areas";
import { byOpening, PREF_PAGES } from "./guides";
import { liveCamsFor } from "./livecams";
import type { AreaKey } from "./resort-types";
import { type Resort, resorts } from "./resorts";
import { schoolLessonsFor } from "./schools";
import { hasPublicShuttle } from "./shuttles";
import { getTickets } from "./tickets";
import { fastestTrainRoute, trainRoutesFor } from "./trains";

// エリア別ページ（/area/[pref]/[area]）。
// スキー場が3か所以上あるエリアだけページにする（1〜2か所では県のページやスキー場のページと中身が重なるため）

export const AREA_PAGE_MIN = 3;

export type AreaPage = {
  key: AreaKey;
  label: string;
  prefSlug: string;
  prefLabel: string;
};

export function resortsInArea(key: AreaKey): Resort[] {
  return byOpening(resorts.filter((r) => r.areaKey === key));
}

export const AREA_PAGES: AreaPage[] = AREA_GROUPS.flatMap((g) => {
  const pref = PREF_PAGES.find((p) => p.label === g.label);
  if (!pref) return [];
  return g.areas
    .filter((a) => resortsInArea(a.key).length >= AREA_PAGE_MIN)
    .map((a) => ({
      key: a.key,
      label: a.label,
      prefSlug: pref.slug,
      prefLabel: pref.label,
    }));
});

export function areaPage(prefSlug: string, key: string) {
  return AREA_PAGES.find((a) => a.prefSlug === prefSlug && a.key === key);
}

export function areaPagesIn(prefSlug: string) {
  return AREA_PAGES.filter((a) => a.prefSlug === prefSlug);
}

export const areaPath = (a: AreaPage) => `/area/${a.prefSlug}/${a.key}`;

/** そのエリアを載せたページがあればそのパス（スキー場ページからのリンク用） */
export function areaPathFor(key: AreaKey): string | undefined {
  const a = AREA_PAGES.find((x) => x.key === key);
  return a ? areaPath(a) : undefined;
}

export type AreaFacts = {
  total: number;
  open: number;
  /** 大人1日券がいちばん安いスキー場とその料金（今季の料金だけで比べる） */
  cheapest?: { resort: Resort; price: number };
  night: number;
  train: number;
  shuttle: number;
  school: number;
  livecam: number;
};

export function areaFacts(list: Resort[]): AreaFacts {
  let cheapest: AreaFacts["cheapest"];
  for (const r of list) {
    const t = getTickets(r.id);
    if (t?.season !== "current") continue;
    if (!cheapest || t.adultMin < cheapest.price) {
      cheapest = { resort: r, price: t.adultMin };
    }
  }
  return {
    total: list.length,
    open: list.filter((r) => r.status === "open").length,
    cheapest,
    night: list.filter((r) => r.tags.includes("ナイター")).length,
    train: list.filter((r) => trainRoutesFor(r.id).length > 0).length,
    shuttle: list.filter((r) => hasPublicShuttle(r.id)).length,
    school: list.filter((r) => schoolLessonsFor(r.id).length > 0).length,
    livecam: list.filter((r) => liveCamsFor(r.id).length > 0).length,
  };
}

export { fastestTrainRoute };
