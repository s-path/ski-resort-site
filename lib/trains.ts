import {
  JR_CHECKED,
  JR_TIMETABLE,
  STATIONS,
  TRAIN_ACCESS,
  type TrainAccess,
  type TrainStation,
} from "@/data/trains";
import { resorts } from "./resorts";

/** データにないスキー場・駅の id を書いていたら、build のときに止める */
function assertTrainIds() {
  const resortIds = new Set(resorts.map((r) => r.id));
  const stationIds = new Set(STATIONS.map((s) => s.id));
  const bad = TRAIN_ACCESS.flatMap((t) => [
    ...(resortIds.has(t.resortId) ? [] : [`スキー場 ${t.resortId}`]),
    ...(stationIds.has(t.stationId) ? [] : [`駅 ${t.stationId}`]),
  ]);
  if (bad.length > 0) {
    throw new Error(`data/trains.ts の誤り：知らない ${bad.join(", ")}`);
  }
}
assertTrainIds();

export type TrainRoute = TrainAccess & {
  station: TrainStation;
  /** 東京駅からスキー場までの合計（分）。新幹線の駅でなければ undefined */
  total?: number;
};

function toRoute(t: TrainAccess): TrainRoute {
  const station = STATIONS.find((s) => s.id === t.stationId) as TrainStation;
  const total =
    station.fromTokyo === undefined ? undefined : station.fromTokyo + t.minutes;
  return { ...t, station, total };
}

/** そのスキー場へ電車で行く方法（なければ空） */
export function trainRoutesFor(resortId: string): TrainRoute[] {
  return TRAIN_ACCESS.filter((t) => t.resortId === resortId).map(toRoute);
}

/** 一覧のカード用：東京駅からの合計がいちばん短い行き方 */
export function fastestTrainRoute(resortId: string): TrainRoute | undefined {
  return trainRoutesFor(resortId)
    .filter((r) => r.total !== undefined)
    .sort((a, b) => (a.total ?? 0) - (b.total ?? 0))[0];
}

/** 特集用：全スキー場の行き方（東京駅からの合計が短い順。合計がないものは最後） */
export function allTrainRoutes(): TrainRoute[] {
  return TRAIN_ACCESS.map(toRoute).sort(
    (a, b) => (a.total ?? 9999) - (b.total ?? 9999),
  );
}

/** 「1時間13分」のような表記 */
export function formatTrainMinutes(m: number) {
  const h = Math.floor(m / 60);
  const min = m % 60;
  if (h === 0) return `${min}分`;
  return min === 0 ? `${h}時間` : `${h}時間${min}分`;
}

export { JR_CHECKED, JR_TIMETABLE };
