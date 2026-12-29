// 気象庁の天気予報（府県天気予報）。発表された文をそのまま出す（自分で予報を作らない）
// 予報は「新潟県中越」のような地域ごと。スキー場がある市町村の地域を選ぶ

import type { Resort } from "./resort-types";

const BASE = "https://www.jma.go.jp/bosai/forecast/data/forecast";
/** 1時間ごとに取り直す（発表は1日3回：5時・11時・17時） */
const REVALIDATE = 3600;
const TIMEOUT_MS = 8000;
/** 発表からこれより経った予報は出さない（取得が止まったとき、古い予報を残さないため） */
const MAX_AGE_HOURS = 24;

/** 気象庁の予報の地域。office は府県、area は「北部」などの細かい地域の番号 */
export type ForecastArea = { office: string; area: string; label: string };

// 番号と市町村の分け方は、気象庁「特別警報・警報・注意報や天気予報の発表区域」（2026年12月に確認）
const A = {
  gunmaNorth: { office: "100000", area: "100020", label: "群馬県北部" },
  tochigiNorth: { office: "090000", area: "090020", label: "栃木県北部" },
  chuetsu: { office: "150000", area: "150020", label: "新潟県中越" },
  joetsu: { office: "150000", area: "150030", label: "新潟県上越" },
  naganoNorth: { office: "200000", area: "200010", label: "長野県北部" },
  naganoMid: { office: "200000", area: "200020", label: "長野県中部" },
  yamanashiWest: {
    office: "190000",
    area: "190010",
    label: "山梨県中・西部",
  },
  yamanashiEast: {
    office: "190000",
    area: "190020",
    label: "山梨県東部・富士五湖",
  },
  aizu: { office: "070000", area: "070030", label: "福島県会津" },
  nakadori: { office: "070000", area: "070010", label: "福島県中通り" },
  shizuokaEast: { office: "220000", area: "220030", label: "静岡県東部" },
} satisfies Record<string, ForecastArea>;

/** 「県/エリア」→ 予報の地域。屋内の狭山は出さない */
const BY_AREA: Record<string, ForecastArea> = {
  "群馬/minakami": A.gunmaNorth,
  "群馬/kusatsu": A.gunmaNorth,
  "栃木/nasu": A.tochigiNorth,
  "新潟/yuzawa": A.chuetsu,
  "新潟/myoko": A.joetsu,
  "長野/karuizawa": A.naganoMid,
  "長野/saku": A.naganoMid,
  "長野/sugadaira": A.naganoMid,
  "長野/yatsu": A.naganoMid,
  "長野/hakuba": A.naganoNorth,
  "長野/shiga": A.naganoNorth,
  "長野/madarao": A.naganoNorth,
  "長野/togakushi": A.naganoNorth,
  "山梨/kiyosato": A.yamanashiWest,
  "山梨/fuji": A.yamanashiEast,
  "福島/bandai": A.aizu,
  "福島/minamiaizu": A.aizu,
  "福島/okuaizu": A.aizu,
  "福島/nakadori": A.nakadori,
  "静岡/fuji": A.shizuokaEast,
};

/** 同じエリアの中で、市町村の地域が違うスキー場 */
const BY_RESORT: Record<string, ForecastArea> = {
  // 須坂市
  minenohara: A.naganoNorth,
  // 笛吹市
  "kamui-misaka": A.yamanashiWest,
};

export function forecastAreaFor(
  r: Pick<Resort, "id" | "prefecture" | "areaKey">,
): ForecastArea | undefined {
  return BY_RESORT[r.id] ?? BY_AREA[`${r.prefecture}/${r.areaKey}`];
}

export type ForecastDay = {
  /** 予報の日（YYYY-MM-DD、日本時間） */
  date: string;
  /** 17時の発表で、その日の夜だけの予報になっている */
  tonight: boolean;
  weather: string;
  wind?: string;
  /** 6時間ごとの降水確率 */
  pops: { from: number; to: number; pop: number }[];
};

export type Forecast = {
  area: ForecastArea;
  /** 発表した気象台（例：新潟地方気象台） */
  office: string;
  /** 発表の時刻（ISO 8601、日本時間） */
  reportedAt: string;
  days: ForecastDay[];
};

const isRecord = (v: unknown): v is Record<string, unknown> =>
  typeof v === "object" && v !== null && !Array.isArray(v);
const strings = (v: unknown): string[] =>
  Array.isArray(v) ? v.map((x) => (typeof x === "string" ? x : "")) : [];

/** 気象庁の文は全角の空白で区切られている。言葉は変えず、空白だけ半角1つにする */
const tidy = (s: string) => s.replace(/[\s\u3000]+/g, " ").trim();

const TIME = /^(\d{4}-\d{2}-\d{2})T(\d{2}):\d{2}:\d{2}\+09:00$/;

/** timeSeries の1つから、時刻の並びと、その地域の値を取り出す */
function seriesFor(series: unknown, areaCode: string) {
  if (!isRecord(series) || !Array.isArray(series.areas)) return undefined;
  const area = series.areas.find(
    (a) => isRecord(a) && isRecord(a.area) && a.area.code === areaCode,
  );
  if (!isRecord(area)) return undefined;
  return { times: strings(series.timeDefines), area };
}

/** 予報の JSON から、その地域の今日から先の予報をまとめる（テストしやすいよう取得と分けている） */
export function buildForecast(
  json: unknown,
  area: ForecastArea,
  now: Date,
): Forecast | null {
  if (!Array.isArray(json) || !isRecord(json[0])) return null;
  const { reportDatetime, publishingOffice, timeSeries } = json[0];
  if (typeof reportDatetime !== "string" || !Array.isArray(timeSeries))
    return null;
  const reported = Date.parse(reportDatetime);
  if (
    !TIME.test(reportDatetime) ||
    now.getTime() - reported > MAX_AGE_HOURS * 3600_000
  )
    return null;
  const today = new Date(now.getTime() + 9 * 3600_000)
    .toISOString()
    .slice(0, 10);

  const main = seriesFor(timeSeries[0], area.area);
  if (!main) return null;
  const weathers = strings(main.area.weathers);
  const winds = strings(main.area.winds);

  const popSeries = seriesFor(timeSeries[1], area.area);
  const popValues = strings(popSeries?.area.pops);
  const pops = (popSeries?.times ?? []).flatMap((t, i) => {
    const m = t.match(TIME);
    const raw = popValues[i] ?? "";
    if (!m || !/^\d{1,3}$/.test(raw)) return [];
    const from = Number(m[2]);
    return [{ date: m[1], from, to: from + 6, pop: Number(raw) }];
  });

  const days = main.times.flatMap((t, i): ForecastDay[] => {
    const m = t.match(TIME);
    const weather = tidy(weathers[i] ?? "");
    if (!m || !weather || m[1] < today) return [];
    const wind = tidy(winds[i] ?? "");
    return [
      {
        date: m[1],
        tonight: Number(m[2]) >= 17,
        weather,
        ...(wind && { wind }),
        pops: pops
          .filter((p) => p.date === m[1])
          .map(({ from, to, pop }) => ({ from, to, pop })),
      },
    ];
  });
  if (days.length === 0) return null;
  return {
    area,
    office: typeof publishingOffice === "string" ? publishingOffice : "気象庁",
    reportedAt: reportDatetime,
    days,
  };
}

/** スキー場がある地域の天気予報。取れなければ null（ページは予報なしで表示を続ける） */
export async function getForecast(
  r: Pick<Resort, "id" | "prefecture" | "areaKey">,
): Promise<Forecast | null> {
  const area = forecastAreaFor(r);
  if (!area) return null;
  try {
    const res = await fetch(`${BASE}/${area.office}.json`, {
      next: { revalidate: REVALIDATE },
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!res.ok) return null;
    return buildForecast(await res.json(), area, new Date());
  } catch {
    return null;
  }
}

/** 気象庁の予報ページ（府県ごと） */
export function forecastUrl(area: ForecastArea) {
  return `https://www.jma.go.jp/bosai/forecast/#area_type=offices&area_code=${area.office}`;
}
