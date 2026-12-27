import { SHUTTLES } from "@/data/shuttles";
import { STATIONS, TRAIN_ACCESS, type TrainStation } from "@/data/trains";
import type { Faq } from "./resort-faq";
import type { Shuttle } from "./resort-types";
import { getResort, type Resort } from "./resorts";
import { formatTrainMinutes, type TrainRoute, trainRoutesFor } from "./trains";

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

/**
 * その駅から乗れるか。乗り場の書き方（「JR越後湯沢駅 東口」など）にその駅の名前があるもの。
 * 温泉街を回るバスは、乗り場がその駅で始まるもの（越後湯沢の4社共通シャトルバス）だけ
 */
const stopsAt = (s: Shuttle, st: TrainStation) =>
  (s.kind === "station" && s.from.includes(st.name)) ||
  (s.kind === "town" && s.from.startsWith(st.name));

const fromStation = (s: Shuttle, st: TrainStation) =>
  !s.guestsOnly && stopsAt(s, st);

/** 所要時間。別の駅からの時間（「沼田駅から約50分」など）なら出さない */
export function durationFrom(s: Shuttle, st: TrainStation): string | undefined {
  if (!s.duration) return undefined;
  const from = s.duration.match(/^(.+駅)から(.+)$/);
  if (!from) return s.duration;
  return from[1] === st.name ? from[2] : undefined;
}

/** 駅からスキー場までの行き方の短い書き方（例：「無料バスで約7分」「駅直結」） */
export function legText(r: Pick<TrainRoute, "kind" | "time">): string {
  if (r.kind === "直結" || r.kind === "徒歩") return r.time;
  return `${r.kind}で${r.time}`;
}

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

/** 早見表の1行（行き方1つ） */
export type StationRow = {
  key: string;
  resort: Resort;
  way: string;
  fare?: string;
  reservation?: string;
  schedule?: string;
  /** 乗り場。駅名だけのときは入れない（出口や「土日祝だけ」などの条件がわかるもの） */
  from?: string;
  /** 今季の情報か確かめられていない */
  unverified?: boolean;
  /** バスに乗らない（駅直結・徒歩） */
  walk?: boolean;
  source: { label: string; url: string };
  checkedAt: string;
};

export function stationRows(st: TrainStation): StationRow[] {
  return stationResorts(st).flatMap(({ resort, route, shuttles }) => {
    const rows: StationRow[] = [];
    // スキー場のバスは、運行期間まで入っているシャトルのデータがあればそちらを使う
    const isShuttle = route?.kind === "無料バス" || route?.kind === "有料バス";
    if (route && !(isShuttle && shuttles.length > 0)) {
      rows.push({
        key: `${resort.id}-route`,
        resort,
        way: legText(route),
        fare: route.fare ?? (route.kind === "無料バス" ? "無料" : undefined),
        reservation: route.reservation,
        schedule: route.schedule,
        walk: route.kind === "直結" || route.kind === "徒歩",
        source: route.source,
        checkedAt: route.checkedAt,
      });
    }
    shuttles.forEach((s, i) => {
      // シャトルのデータに時間がなければ、同じバスの行き方のデータの時間を使う
      const t =
        durationFrom(s, st) ??
        (isShuttle && shuttles.length === 1 ? route?.time : undefined);
      rows.push({
        key: `${resort.id}-${i}`,
        resort,
        way: `${s.kind === "town" ? "4社共通シャトルバス" : "シャトルバス"}${t ? `で${t}` : ""}`,
        fare: s.fare,
        reservation: s.reservation,
        schedule: s.schedule,
        from: s.from.replace(/^JR/, "") === st.name ? undefined : s.from,
        unverified: s.season === "unverified",
        source: s.source,
        checkedAt: s.checkedAt,
      });
    });
    return rows;
  });
}

/** 宿泊者だけが乗れる送迎があるスキー場（日帰りでは使えないことの案内用） */
export function guestShuttleResorts(st: TrainStation): Resort[] {
  const ids = new Set(
    SHUTTLES.filter((s) => s.guestsOnly && stopsAt(s, st)).map(
      (s) => s.resortId,
    ),
  );
  return [...ids].flatMap((id) => getResort(id) ?? []);
}

const uniqueNames = (rows: StationRow[]) => [
  ...new Set(rows.map((r) => r.resort.name)),
];

/** 無料のバスで行けるスキー場の名前 */
export const freeNames = (rows: StationRow[]) =>
  uniqueNames(rows.filter((r) => r.fare === "無料"));

/** 予約なしで乗れるバスがあるスキー場の名前（公式に「予約不要」とあるものだけ） */
export const noReservationNames = (rows: StationRow[]) =>
  uniqueNames(rows.filter((r) => r.reservation === "予約不要"));

/** 行き方の種類（例：「シャトルバス・特急バス・徒歩」） */
export function stationWays(rows: StationRow[]): string {
  const has = (x: string) => rows.some((r) => r.way.includes(x));
  return [
    has("シャトルバス") || has("無料バス") || has("有料バス")
      ? "シャトルバス"
      : undefined,
    ...["特急バス", "急行バス", "路線バス"].filter((x) =>
      rows.some((r) => r.way.startsWith(x)),
    ),
    rows.some((r) => r.walk) ? "徒歩" : undefined,
  ]
    .filter(Boolean)
    .join("・");
}

/** 運行期間が2つに分かれている書き方（例：「2026/12/12〜12/23、2027/3/23〜5/5」） */
const SPLIT_PERIOD = /^\d{4}\/[\d/]+〜[\d/]+、\d{4}\//;

/** 名前の並び。多いときは先頭だけ出して「ほか○か所」にする */
const joinNames = (names: string[], max = 8) =>
  names.length > max
    ? `${names.slice(0, max).join("、")}、ほか${names.length - max}か所`
    : names.join("、");

/** 駅別ページの「よくある質問」。ページに載せている公式のデータだけから作る */
export function stationFaqs(st: TrainStation): Faq[] {
  const list = stationResorts(st);
  const rows = stationRows(st);
  const faqs: Faq[] = [];
  const near = list.find((x) => x.route);
  if (near?.route) {
    faqs.push({
      q: `${st.name}からいちばん近いスキー場は？`,
      a: `所要時間がわかる中では${near.resort.name}で、駅から${legText(near.route)}です。`,
    });
  }
  const free = freeNames(rows).map((name) => {
    // 無料の期間が途中で切れるバス（GALA湯沢など）は、期間も書く
    const s = rows.find((r) => r.resort.name === name && r.fare === "無料");
    return s?.schedule?.match(SPLIT_PERIOD) ? `${name}（${s.schedule}）` : name;
  });
  const guests = guestShuttleResorts(st).map((r) => r.name);
  const guestText =
    guests.length > 0
      ? `${joinNames(guests)}の送迎バスは宿泊者専用で、日帰りでは乗れません。`
      : "";
  if (free.length > 0) {
    const reserve = uniqueNames(
      rows.filter((r) => r.fare === "無料" && r.reservation === "要予約"),
    );
    const reserveText =
      reserve.length > 0
        ? `${free.length === 1 ? "この" : `${joinNames(reserve)}の`}バスは予約が必要です。`
        : "";
    faqs.push({
      q: `${st.name}から無料のシャトルバスで行けるスキー場は？`,
      a: `${joinNames(free)}です。${reserveText}${guestText}`,
    });
  } else if (guestText) {
    faqs.push({
      q: `${st.name}からスキー場への無料シャトルバスはある？`,
      a: `日帰りで乗れる無料のシャトルバスは、公式サイトでは見つかっていません。${stationWays(rows)}を使います。${guestText}`,
    });
  }
  const easy = noReservationNames(rows);
  if (easy.length > 0) {
    faqs.push({
      q: "予約なしで乗れるバスはある？",
      a: `公式サイトに「予約不要」とあるのは${joinNames(easy)}へのバスです。`,
    });
  }
  if (st.fromTokyo !== undefined) {
    faqs.push({
      q: `東京駅から${st.name}までの時間は？`,
      a: `${st.line}のいちばん早い列車で${formatTrainMinutes(st.fromTokyo)}です（土曜休日ダイヤ）。`,
    });
  }
  return faqs;
}
