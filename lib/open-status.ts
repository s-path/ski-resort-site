import { isLowPriority } from "@/data/resorts";
import {
  AREA_GROUPS,
  formatShortDate,
  openingSortKey,
  type Resort,
} from "./resorts";

// オープン状況の表（トップページ・/open-status）で使う、画面に依存しない処理

export type Tab = { key: string; label: string; prefs: string[] | null };

export const TABS: Tab[] = [
  { key: "all", label: "すべて", prefs: null },
  { key: "gunma", label: "群馬", prefs: ["群馬"] },
  { key: "niigata", label: "新潟", prefs: ["新潟"] },
  { key: "nagano", label: "長野", prefs: ["長野"] },
  { key: "fukushima", label: "福島", prefs: ["福島"] },
  // スキー場の少ない県はまとめて1つのタブにする（タブを切り替えても表の高さが大きく変わらないように）
  {
    key: "other",
    label: "栃木・山梨ほか",
    prefs: ["栃木", "山梨", "埼玉", "静岡"],
  },
];

/** 自動切り替えで回すタブ（「すべて」は長いので外す） */
export const ROTATION = TABS.filter((t) => t.prefs).map((t) => t.key);

/** エリアのチップにする最少件数。これより少ないエリアは「その他」にまとめる */
const MIN_AREA = 3;

/** チップ用の短いエリア名。合わせて1つのチップにするエリアは同じ group にする */
const CHIP: Record<string, { group: string; label: string }> = {
  minakami: { group: "minakami", label: "水上・尾瀬" },
  kusatsu: { group: "kusatsu", label: "草津・万座" },
  yuzawa: { group: "yuzawa", label: "湯沢・魚沼" },
  myoko: { group: "myoko", label: "妙高" },
  // 軽井沢は1か所だけなので、となりの佐久・小諸とまとめる
  karuizawa: { group: "karuizawa", label: "軽井沢・佐久" },
  saku: { group: "karuizawa", label: "軽井沢・佐久" },
  sugadaira: { group: "sugadaira", label: "菅平" },
  yatsu: { group: "yatsu", label: "白樺湖・蓼科" },
  hakuba: { group: "hakuba", label: "白馬" },
  shiga: { group: "shiga", label: "志賀高原・野沢" },
  madarao: { group: "madarao", label: "斑尾・飯山" },
  togakushi: { group: "togakushi", label: "戸隠・黒姫" },
  bandai: { group: "bandai", label: "猪苗代・磐梯" },
  nakadori: { group: "nakadori", label: "安達太良" },
  minamiaizu: { group: "minamiaizu", label: "南会津" },
  okuaizu: { group: "okuaizu", label: "只見・喜多方" },
};

/** AREA_GROUPS の並び順 */
const AREA_ORDER = AREA_GROUPS.flatMap((g) =>
  g.areas.map((a) => a.key as string),
);

export type AreaChip = {
  key: string;
  label: string;
  keys: string[];
  count: number;
};

/** 県のタブ内のスキー場を、エリアごとのチップに分ける */
export function areaChips(rows: Resort[]): AreaChip[] {
  const groups = new Map<string, AreaChip>();
  for (const key of AREA_ORDER) {
    const n = rows.filter((r) => r.areaKey === key).length;
    if (n === 0) continue;
    const c = CHIP[key] ?? { group: key, label: key };
    const g = groups.get(c.group) ?? {
      key: c.group,
      label: c.label,
      keys: [],
      count: 0,
    };
    g.keys.push(key);
    g.count += n;
    groups.set(c.group, g);
  }
  // スキー場の多いエリアから順に並べる（同数ならエリアの並び順のまま）。「その他」は最後
  const big = [...groups.values()]
    .filter((g) => g.count >= MIN_AREA)
    .sort((a, b) => b.count - a.count);
  const small = [...groups.values()].filter((g) => g.count < MIN_AREA);
  if (small.length > 0 && big.length > 0) {
    big.push({
      key: "rest",
      label: "その他",
      keys: small.flatMap((g) => g.keys),
      count: small.reduce((n, g) => n + g.count, 0),
    });
  }
  // 1つしかないなら分ける意味がないので出さない
  return big.length > 1 ? big : [];
}

const STATUS_ORDER = {
  open: 0,
  paused: 1,
  planned: 2,
  unknown: 3,
  closed: 4,
} as const;

/**
 * 営業中 → 一時休業 → オープン予定（日付順） → 確認中 → 今季休業 の順に並べる。
 * 同じ状況の中では、山梨・静岡・埼玉を後ろにする
 */
export function sortByStatus(resorts: Resort[]): Resort[] {
  return [...resorts].sort(
    (a, b) =>
      STATUS_ORDER[a.status] - STATUS_ORDER[b.status] ||
      Number(isLowPriority(a)) - Number(isLowPriority(b)) ||
      openingSortKey(a).localeCompare(openingSortKey(b)),
  );
}

export function rowsForPrefs(sorted: Resort[], prefs: string[] | null) {
  return sorted.filter((r) => !prefs || prefs.includes(r.prefecture));
}

/**
 * スマホ表示用に、チップを2段に分ける（前半を上段、後半を下段）。
 * チップが少ない（4つ以下）ときは1段のまま
 */
export function splitInTwo<T>(items: T[]): T[][] {
  const half = items.length <= 4 ? items.length : Math.ceil(items.length / 2);
  return [items.slice(0, half), items.slice(half)].filter((r) => r.length > 0);
}

/** 表の「営業開始」欄の文字 */
export function openingDateCell(r: Resort): string {
  // 一時休業中はオープン日ではなく、休業の期限（なければ再開未定）を出す
  if (r.closure)
    return r.closure.until
      ? `${formatShortDate(r.closure.until)}まで休業`
      : "再開日は未定";
  return r.openingDate
    ? formatShortDate(r.openingDate)
    : (r.openingLabel ?? "—");
}
