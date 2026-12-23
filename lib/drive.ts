import {
  DESTINATIONS,
  type Destination,
  HIGHWAYS,
  type LatLng,
  ORIGIN_STATIONS,
  SHIGA,
  STATIONS,
  type Station,
} from "@/data/drive";
import type { Resort } from "./resort-types";

// 主要駅からスキー場まで、車で行くときの目安（所要時間・距離・高速料金）を計算する。
// data/drive.ts の概算データから出した値なので、表示するときは必ず「目安」と書く。

/** ICの名前（出口の表示用） */
const IC_NAMES: Record<string, string> = {
  tokorozawa: "関越道 所沢IC",
  numata: "関越道 沼田IC",
  tsukiyono: "関越道 月夜野IC",
  minakami: "関越道 水上IC",
  shibukawa: "関越道 渋川伊香保IC",
  yuzawa: "関越道 湯沢IC",
  "shiozawa-ishiuchi": "関越道 塩沢石打IC",
  muikamachi: "関越道 六日町IC",
  koide: "関越道 小出IC",
  usui: "上信越道 碓氷軽井沢IC",
  saku: "上信越道 佐久IC",
  komoro: "上信越道 小諸IC",
  "tobu-yunomaru": "上信越道 東部湯の丸IC",
  ueda: "上信越道 上田菅平IC",
  nagano: "上信越道 長野IC",
  suzaka: "上信越道 須坂長野東IC",
  "shinshu-nakano": "上信越道 信州中野IC",
  "toyota-iiyama": "上信越道 豊田飯山IC",
  shinanomachi: "上信越道 信濃町IC",
  "myoko-kogen": "上信越道 妙高高原IC",
  nakago: "上信越道 中郷IC",
  nou: "北陸道 能生IC",
  "saku-minami": "中部横断道 佐久南IC",
  yachiho: "中部横断道 八千穂高原IC",
  ichinomiya: "中央道 一宮御坂IC",
  sudama: "中央道 須玉IC",
  nagasaka: "中央道 長坂IC",
  "suwa-minami": "中央道 諏訪南IC",
  suwa: "中央道 諏訪IC",
  kawaguchiko: "中央道 河口湖IC",
  azumino: "長野道 安曇野IC",
  gotemba: "東名 御殿場IC",
  nishinasuno: "東北道 西那須野塩原IC",
  imaichi: "日光宇都宮道路 今市IC",
  kiyotaki: "日光宇都宮道路 清滝IC",
  shirakawa: "東北道 白河IC",
  nihonmatsu: "東北道 二本松IC",
  "koriyama-jct": "郡山JCT",
  "inawashiro-bandai": "磐越道 猪苗代磐梯高原IC",
  "bandai-kawahigashi": "磐越道 磐梯河東IC",
  "aizu-wakamatsu": "磐越道 会津若松IC",
  aizubange: "磐越道 会津坂下IC",
};

/** 日光宇都宮道路など、距離×単価で見積もる一般有料道路の単価（円/km、普通車の概算） */
const FLAT_YEN_PER_KM = 30;
/** NEXCOの普通車の料金（円/km）とターミナルチャージ（円） */
const NEXCO_YEN_PER_KM = 24.6;
const NEXCO_TERMINAL = 150;
/** ICの出入り・合流などで足す時間（分） */
const IC_MARGIN = 5;

type Edge = {
  to: string;
  km: number;
  minutes: number;
  toll: "nexco" | "free" | "flat";
  urban: boolean;
};

function buildGraph() {
  const g = new Map<string, Edge[]>();
  const add = (from: string, e: Edge) => {
    const list = g.get(from) ?? [];
    list.push(e);
    g.set(from, list);
  };
  for (const line of HIGHWAYS) {
    for (let i = 1; i < line.stops.length; i++) {
      const [a, ka, ua] = line.stops[i - 1];
      const [b, kb, ub] = line.stops[i];
      const km = Math.abs(kb - ka);
      const base = {
        km,
        minutes: (km / line.speed) * 60,
        toll: line.toll,
        urban: Boolean(ua && ub),
      };
      add(a, { ...base, to: b });
      add(b, { ...base, to: a });
    }
  }
  return g;
}

type Path = {
  minutes: number;
  km: number;
  nexcoUrbanKm: number;
  nexcoRuralKm: number;
  flatKm: number;
};

/** 出発ICから全IC への最短（時間）経路 */
function shortestFrom(g: Map<string, Edge[]>, start: string) {
  const best = new Map<string, Path>();
  best.set(start, {
    minutes: 0,
    km: 0,
    nexcoUrbanKm: 0,
    nexcoRuralKm: 0,
    flatKm: 0,
  });
  const done = new Set<string>();
  while (true) {
    let cur: string | undefined;
    for (const [id, p] of best) {
      if (done.has(id)) continue;
      if (!cur || p.minutes < (best.get(cur)?.minutes ?? Infinity)) cur = id;
    }
    if (!cur) break;
    done.add(cur);
    const p = best.get(cur) as Path;
    for (const e of g.get(cur) ?? []) {
      const next: Path = {
        minutes: p.minutes + e.minutes,
        km: p.km + e.km,
        nexcoUrbanKm:
          p.nexcoUrbanKm + (e.toll === "nexco" && e.urban ? e.km : 0),
        nexcoRuralKm:
          p.nexcoRuralKm + (e.toll === "nexco" && !e.urban ? e.km : 0),
        flatKm: p.flatKm + (e.toll === "flat" ? e.km : 0),
      };
      const old = best.get(e.to);
      if (!old || next.minutes < old.minutes) best.set(e.to, next);
    }
  }
  return best;
}

const round10 = (n: number) => Math.round(n / 10) * 10;

/** NEXCOの距離制料金（ETC・普通車、長距離逓減込み） */
export function nexcoToll(km: number) {
  if (km <= 0) return 0;
  const charged =
    Math.min(km, 100) +
    Math.max(0, Math.min(km, 200) - 100) * 0.75 +
    Math.max(0, km - 200) * 0.7;
  return round10((NEXCO_TERMINAL + charged * NEXCO_YEN_PER_KM) * 1.1);
}

/** 土日祝のETC休日割引（地方部の区間が3割引）を当てた NEXCO の料金 */
export function nexcoTollWeekend(urbanKm: number, ruralKm: number) {
  const km = urbanKm + ruralKm;
  if (km <= 0) return 0;
  return round10((nexcoToll(km) * (urbanKm + ruralKm * 0.7)) / km);
}

function haversineKm([lat1, lng1]: LatLng, [lat2, lng2]: LatLng) {
  const rad = Math.PI / 180;
  const dLat = (lat2 - lat1) * rad;
  const dLng = (lng2 - lng1) * rad;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1 * rad) * Math.cos(lat2 * rad) * Math.sin(dLng / 2) ** 2;
  return 6371 * 2 * Math.asin(Math.sqrt(a));
}

/** 一般道だけで行く場合の目安（直線距離から見積もる） */
function localOnly(s: Station, dest: Destination) {
  const km = haversineKm(s.at, dest.at) * 1.28 + (dest.mountain ? 8 : 0);
  // 最初の40kmは信号の多い道として遅め、その先は国道・バイパス中心
  const minutes =
    (Math.min(km, 40) / 32) * 60 +
    (Math.max(0, km - 40) / 46) * 60 +
    s.cityMinutes +
    (dest.mountain ? 10 : 0);
  return { km, minutes };
}

export type DriveEstimate = {
  station: { id: string; name: string };
  /** 高速を使う場合。一般道だけのほうが早いなら undefined */
  highway?: {
    minutes: number;
    km: number;
    /** 降りるIC */
    exit: string;
    /** 降りたICからスキー場までの一般道の目安（分・km） */
    exitMinutes: number;
    exitKm: number;
    /** ETC・普通車・平日 */
    toll: number;
    /** ETC・普通車・土日祝（休日割引） */
    tollWeekend: number;
  };
  local: { minutes: number; km: number };
};

const roundMinutes = (m: number) => Math.max(5, Math.round(m / 5) * 5);
const roundKm = (k: number) => (k < 20 ? Math.round(k) : Math.round(k / 5) * 5);

let graph: Map<string, Edge[]> | undefined;
const fromCache = new Map<string, Map<string, Path>>();

function pathsFrom(ic: string) {
  graph ??= buildGraph();
  let p = fromCache.get(ic);
  if (!p) {
    p = shortestFrom(graph, ic);
    fromCache.set(ic, p);
  }
  return p;
}

export function destinationFor(r: Resort): Destination | undefined {
  if (r.group === "志賀高原") return SHIGA;
  return DESTINATIONS[r.id];
}

function estimate(s: Station, dest: Destination): DriveEstimate {
  type Best = NonNullable<DriveEstimate["highway"]> & {
    /** 一般道を高速に沿って走るときの目安（分）。峠を越えられない駅で使う */
    alongMinutes: number;
  };
  let best: Best | undefined;
  for (const entry of s.entries) {
    const paths = pathsFrom(entry.ic);
    for (const exit of dest.exits) {
      const p = paths.get(exit.ic);
      // 入口と出口が同じIC（高速を使わない）は候補にしない
      if (!p || p.km < 1) continue;
      const minutes = entry.minutes + p.minutes + exit.minutes + IC_MARGIN;
      if (best && best.minutes <= minutes) continue;
      const nexcoKm = p.nexcoUrbanKm + p.nexcoRuralKm;
      const flat = round10(p.flatKm * FLAT_YEN_PER_KM);
      const extra = (entry.toll ?? 0) + flat;
      best = {
        minutes,
        alongMinutes: entry.minutes + (p.km / 45) * 60 + exit.minutes,
        km: entry.km + p.km + exit.km,
        exit: IC_NAMES[exit.ic] ?? exit.ic,
        exitMinutes: exit.minutes,
        exitKm: exit.km,
        toll: nexcoToll(nexcoKm) + extra,
        tollWeekend: nexcoTollWeekend(p.nexcoUrbanKm, p.nexcoRuralKm) + extra,
      };
    }
  }
  const local =
    best && dest.detour?.includes(s.id)
      ? { km: best.km, minutes: best.alongMinutes }
      : localOnly(s, dest);
  // 高速を使っても15分以上早くならないなら、一般道だけを案内する
  const useHighway = best && best.minutes + 15 <= local.minutes;
  return {
    station: { id: s.id, name: s.name },
    highway:
      useHighway && best
        ? {
            minutes: roundMinutes(best.minutes),
            km: roundKm(best.km),
            exit: best.exit,
            exitMinutes: best.exitMinutes,
            exitKm: best.exitKm,
            toll: best.toll,
            tollWeekend: best.tollWeekend,
          }
        : undefined,
    local: {
      // 一般道だけの時間は、高速を使う時間より短くしない
      minutes: roundMinutes(Math.max(local.minutes, best?.minutes ?? 0)),
      km: roundKm(local.km),
    },
  };
}

/** 主要駅（data/drive.ts の順）から、このスキー場までの目安。位置のデータがなければ undefined */
export function driveEstimates(r: Resort): DriveEstimate[] | undefined {
  const dest = destinationFor(r);
  if (!dest) return undefined;
  return STATIONS.map((s) => estimate(s, dest));
}

/** 「1時間30分」のような表記 */
export function formatMinutes(m: number) {
  const h = Math.floor(m / 60);
  const min = m % 60;
  if (h === 0) return `${min}分`;
  return min === 0 ? `${h}時間` : `${h}時間${min}分`;
}

export const yen = (n: number) => `${n.toLocaleString("ja-JP")}円`;

/** 計算に使った前提（ページの注記用） */
export const DRIVE_MADE_AT = "2026-12-10";

/** ある駅からの目安（高速を使うならその時間、使わないなら一般道の時間）。位置のデータがなければ undefined */
export function driveFrom(r: Resort, stationId: string) {
  const dest = destinationFor(r);
  // 主要駅のほか、特集ページ用の出発地（ORIGIN_STATIONS）も使える
  const station = [...STATIONS, ...ORIGIN_STATIONS].find(
    (x) => x.id === stationId,
  );
  if (!dest || !station) return undefined;
  const e = estimate(station, dest);
  return {
    estimate: e,
    minutes: e.highway?.minutes ?? e.local.minutes,
  };
}
