import { LOW_PRIORITY_PREFS } from "@/data/resorts";
import { driveFrom } from "./drive";
import {
  AREA_GROUPS,
  type AreaKey,
  openingSortKey,
  type Resort,
} from "./resorts";
import { hasPublicShuttle } from "./shuttles";

// 「スキー場を探す」の絞り込みと並び替え（画面に依存しない処理）

export type FeatureKey =
  | "open"
  | "night"
  | "gondola"
  | "kids"
  | "spring"
  | "shinkansen"
  | "shuttle";

export type SortKey =
  | "recommended"
  | "opening"
  | "name"
  | "prefecture"
  | "drive"
  | `drive-${string}`;

export type Feature = {
  key: FeatureKey;
  label: string;
  /** 一覧の上のボタンに出す短い名前 */
  short?: string;
  test: (r: Resort) => boolean;
};

export const FEATURES: Feature[] = [
  {
    key: "open",
    label: "営業中のみ",
    short: "営業中",
    test: (r) => r.status === "open",
  },
  {
    key: "night",
    label: "ナイター",
    test: (r) => r.tags.some((t) => t.includes("ナイター")),
  },
  {
    key: "gondola",
    label: "ゴンドラ・ロープウェイ",
    short: "ゴンドラ",
    test: (r) => r.tags.some((t) => t === "ゴンドラ" || t === "ロープウェイ"),
  },
  {
    key: "kids",
    label: "キッズパーク",
    test: (r) => r.tags.includes("キッズパーク"),
  },
  {
    key: "spring",
    label: "春スキー",
    test: (r) => r.tags.includes("春スキー"),
  },
  {
    key: "shinkansen",
    label: "新幹線で行ける",
    short: "新幹線",
    test: (r) => r.tags.includes("新幹線で行ける"),
  },
  {
    key: "shuttle",
    label: "シャトルバスあり",
    short: "シャトル",
    test: (r) => hasPublicShuttle(r.id),
  },
];

/** すべてのエリア */
export const ALL_AREA_KEYS: AreaKey[] = AREA_GROUPS.flatMap((g) =>
  g.areas.map((a) => a.key),
);

/** エリアのボタンに出す名前（狭いので short があればそちら） */
export const AREA_NAME = new Map<AreaKey, string>(
  AREA_GROUPS.flatMap((g) => g.areas.map((a) => [a.key, a.short ?? a.label])),
);

/** 県順の並び。山梨・静岡・埼玉は最後 */
const PREF_ORDER = [
  ...AREA_GROUPS.map((g) => g.label).filter(
    (p) => !LOW_PRIORITY_PREFS.includes(p),
  ),
  ...LOW_PRIORITY_PREFS,
];

/** 県・エリアのボタンで選んだ範囲（"all" はすべて） */
export type Scope = { pref: string; area: AreaKey | "all" };

export type Filters = Scope & {
  /** 左の欄のチェックで選んだエリア */
  areas: Set<AreaKey>;
  features: Set<FeatureKey>;
  query: string;
};

export function inScope(r: Resort, { pref, area }: Scope): boolean {
  return (
    (pref === "all" || r.prefecture === pref) &&
    (area === "all" || r.areaKey === area)
  );
}

/** 検索用に揃える：全角英数→半角、カタカナ→ひらがな、大文字→小文字、空白・「・」を除く */
export function normalizeForSearch(s: string): string {
  return s
    .normalize("NFKC")
    .replace(/[\u30a1-\u30f6]/g, (c) =>
      String.fromCharCode(c.charCodeAt(0) - 0x60),
    )
    .toLowerCase()
    .replace(/[\s・･]/g, "");
}

function matchesQuery(r: Resort, query: string): boolean {
  const q = normalizeForSearch(query);
  if (!q) return true;
  return [r.name, r.areaLabel, r.prefecture, r.group ?? ""].some((t) =>
    normalizeForSearch(t).includes(q),
  );
}

export function filterResorts(resorts: Resort[], f: Filters): Resort[] {
  return resorts.filter(
    (r) =>
      f.areas.has(r.areaKey) &&
      inScope(r, f) &&
      FEATURES.every((x) => !f.features.has(x.key) || x.test(r)) &&
      matchesQuery(r, f.query),
  );
}

const COMPARE: Record<
  Exclude<SortKey, "recommended" | `drive-${string}`>,
  (a: Resort, b: Resort) => number
> = {
  opening: (a, b) => openingSortKey(a).localeCompare(openingSortKey(b)),
  name: (a, b) => a.name.localeCompare(b.name, "ja"),
  prefecture: (a, b) =>
    PREF_ORDER.indexOf(a.prefecture) - PREF_ORDER.indexOf(b.prefecture),
  drive: (a, b) => driveMinutes(a, "tokyo") - driveMinutes(b, "tokyo"),
};

/** 並び替えで選べる出発駅（東京駅は "drive"） */
export const DRIVE_SORT_STATIONS = [
  { id: "omiya", label: "大宮駅" },
  { id: "yokohama", label: "横浜駅" },
  { id: "chiba", label: "千葉駅" },
  { id: "takasaki", label: "高崎駅" },
  { id: "utsunomiya", label: "宇都宮駅" },
] as const;

const driveCache = new Map<string, number>();
/** 駅から車で行く時間の目安（分）。位置のデータがなければ最後に並ぶよう Infinity */
export function driveMinutes(r: Resort, stationId: string): number {
  const key = `${stationId}:${r.id}`;
  const cached = driveCache.get(key);
  if (cached !== undefined) return cached;
  const m = driveFrom(r, stationId)?.minutes ?? Number.POSITIVE_INFINITY;
  driveCache.set(key, m);
  return m;
}

/** おすすめ順はデータの並びのまま */
export function sortResorts(list: Resort[], sort: SortKey): Resort[] {
  if (sort === "recommended") return list;
  if (sort.startsWith("drive-")) {
    const station = sort.slice("drive-".length);
    return [...list].sort(
      (a, b) => driveMinutes(a, station) - driveMinutes(b, station),
    );
  }
  return [...list].sort(COMPARE[sort as keyof typeof COMPARE]);
}

/** 値ごとの件数を、多い順に並べる */
export function countByDesc<K>(
  items: Resort[],
  keyOf: (r: Resort) => K,
): { key: K; count: number }[] {
  const m = new Map<K, number>();
  for (const r of items) m.set(keyOf(r), (m.get(keyOf(r)) ?? 0) + 1);
  return [...m]
    .map(([key, count]) => ({ key, count }))
    .sort((a, b) => b.count - a.count);
}
