import { SHUTTLES } from "@/data/shuttles";
import { STATIONS, TRAIN_ACCESS, type TrainStation } from "@/data/trains";
import type { Shuttle } from "./resort-types";
import { getResort, type Resort } from "./resorts";
import { type TrainRoute, trainRoutesFor } from "./trains";

// 駅別ページ（/train/[station]）。
// data/trains.ts の行き方と、data/shuttles.ts で乗り場がその駅のシャトル（宿泊者専用を除く）をまとめる。
// 行けるスキー場が2か所以上ある駅だけページにする

export const STATION_PAGE_MIN = 2;

export type StationResort = {
  resort: Resort;
  /** data/trains.ts の行き方（所要時間つき） */
  route?: TrainRoute;
  /** その駅から出るシャトル（route がないスキー場の手がかり） */
  shuttles: Shuttle[];
};

/** 乗り場の書き方（「JR越後湯沢駅 東口」など）にその駅の名前があるか */
const fromStation = (s: Shuttle, st: TrainStation) =>
  s.kind === "station" && !s.guestsOnly && s.from.includes(st.name);

export function stationResorts(st: TrainStation): StationResort[] {
  const ids = new Set<string>([
    ...TRAIN_ACCESS.filter((t) => t.stationId === st.id).map((t) => t.resortId),
    ...SHUTTLES.filter((s) => fromStation(s, st)).map((s) => s.resortId),
  ]);
  return [...ids]
    .flatMap((id) => {
      const resort = getResort(id);
      if (!resort) return [];
      const route = trainRoutesFor(id).find((r) => r.stationId === st.id);
      const shuttles = SHUTTLES.filter(
        (s) => s.resortId === id && fromStation(s, st),
      );
      return [{ resort, route, shuttles }];
    })
    .sort(
      (a, b) =>
        (a.route?.minutes ?? 999) - (b.route?.minutes ?? 999) ||
        a.resort.name.localeCompare(b.resort.name, "ja"),
    );
}

export const STATION_PAGES: TrainStation[] = STATIONS.filter(
  (st) => stationResorts(st).length >= STATION_PAGE_MIN,
);

export function stationPage(id: string) {
  return STATION_PAGES.find((s) => s.id === id);
}

export const stationPath = (st: TrainStation) => `/train/${st.id}`;
