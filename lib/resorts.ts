import { AREA_GROUPS } from "@/data/areas";
import { CLOSURES } from "@/data/closures";
import { OPENING_OUTLOOK } from "@/data/opening-outlook";
import { RESORT_DATA } from "@/data/resorts";
import { GELANDE_SNOW } from "@/data/snow";
import {
  isCheckingLabel,
  isSightseeingOnlyLabel,
  postponed,
} from "./opening-labels";
import { RESORT_DETAILS } from "./resort-details";
import {
  type Closure,
  type GelandeSnow,
  NO_VALUE,
  type Resort,
  type ResortStatus,
  type Stat,
} from "./resort-types";
import { hasPublicShuttle } from "./shuttles";
import { todayInTokyo } from "./site";

// スキー場データ（data/resorts/）を読み込んで、表示用に整える処理。
// データの追加・修正は data/resorts/ のファイルで行う。

export type {
  AreaKey,
  Closure,
  GelandeSnow,
  Prefecture,
  Resort,
  ResortDetail,
  ResortStatus,
  Stat,
} from "./resort-types";
export { NO_VALUE } from "./resort-types";
export { AREA_GROUPS };

/** 日帰り客も乗れるシャトルバスがあれば、タグ「シャトルバスあり」を付ける（バス・シャトルのタグがすでにあれば付けない） */
function attachShuttleTag(r: Resort): void {
  if (!hasPublicShuttle(r.id)) return;
  if (r.tags.some((t) => /バス|シャトル/.test(t))) return;
  r.tags = [...r.tags, "シャトルバスあり"];
}

/** 詳しい情報（lib/resort-details.ts）を、まだ detail のないスキー場に付ける */
function attachDetail(r: Resort): void {
  const d = RESORT_DETAILS[r.id];
  if (d && !r.detail) r.detail = d;
}

/** 今日が休業期間に入っている一時休業 */
export function activeClosure(id: string, today: string): Closure | undefined {
  return CLOSURES.find(
    (c) =>
      c.resortId === id && c.from <= today && (!c.until || today <= c.until),
  );
}

/** 公式のゲレンデ積雪を表示する期間（確認した日から数えて何日まで出すか） */
export const SNOW_MAX_AGE_DAYS = 3;

/** "2026-12-12" の n 日前の日付 */
function daysBefore(iso: string, n: number): string {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() - n);
  return d.toISOString().slice(0, 10);
}

/** 表示してよい（古すぎない）公式のゲレンデ積雪 */
export function currentSnow(
  id: string,
  today: string,
): GelandeSnow | undefined {
  const oldest = daysBefore(today, SNOW_MAX_AGE_DAYS);
  return GELANDE_SNOW.find(
    (s) => s.resortId === id && s.checkedAt.slice(0, 10) >= oldest,
  );
}

/** 積雪の数字の短い表示。山頂・山麓があれば「30〜55 cm」、1つなら「30 cm」 */
export function snowValue(s: GelandeSnow): string {
  const values = [s.base, s.top, s.depth].filter(
    (v): v is number => v !== undefined,
  );
  if (values.length === 0) return `${NO_VALUE} cm`;
  const lo = Math.min(...values);
  const hi = Math.max(...values);
  return lo === hi ? `${lo} cm` : `${lo}〜${hi} cm`;
}

/** カードに出す数字。公式のゲレンデ積雪があれば「積雪」の欄をその値にする */
export function cardStats(r: Resort): Stat[] {
  const snow = r.snow;
  if (!snow) return r.stats;
  return r.stats.map((s) =>
    s.label === "積雪" ? { label: "ゲレンデ積雪", value: snowValue(snow) } : s,
  );
}

/**
 * 日付で変わる状態を、読むたびに判定する（ページは1〜6時間ごとに作り直すので、手で更新しなくても切り替わる）。
 * - オープン予定日を過ぎたら「営業中」
 * - 営業中でも、一時休業の期間中なら「一時休業」（data/closures.ts）
 * - 公式のゲレンデ積雪は、確認から SNOW_MAX_AGE_DAYS 日以内のものだけ（data/snow.ts）
 * r.status・r.closure・r.snow をそのまま使えるよう、ゲッターに置き換える。
 */
/** データに書いた状態（日付で変わる前の status） */
const BASE_STATUS = new WeakMap<Resort, ResortStatus>();

/**
 * ある日の状態（今日以外の日を見るとき用。中身は status のゲッターと同じ判定）。
 * 「予定日を過ぎたのに未確認」の所は、先の日も営業予定に数えない（確かめて updatedAt を直すまで「確認中」）。
 * 予定日が今日より先の所は、まだ確かめようがないので、発表どおりに始まるものとして見る
 */
export function statusOn(r: Resort, day: string): ResortStatus {
  const planned = BASE_STATUS.get(r) ?? r.status;
  const opened =
    planned === "open" ||
    (planned === "planned" &&
      r.openingDate !== undefined &&
      r.openingDate <= day);
  if (!opened) return planned;
  const today = todayInTokyo();
  if (planned === "planned" && unconfirmedOpening(r, day < today ? day : today))
    return "unknown";
  return activeClosure(r.id, day) ? "paused" : "open";
}

function dateDependentStatus(r: Resort): void {
  const planned: ResortStatus = r.status;
  BASE_STATUS.set(r, planned);
  Object.defineProperty(r, "closure", {
    enumerable: true,
    get: (): Closure | undefined => activeClosure(r.id, todayInTokyo()),
  });
  Object.defineProperty(r, "snow", {
    enumerable: true,
    get: (): GelandeSnow | undefined => currentSnow(r.id, todayInTokyo()),
  });
  Object.defineProperty(r, "status", {
    enumerable: true,
    get(): ResortStatus {
      const today = todayInTokyo();
      const opened =
        planned === "open" ||
        (planned === "planned" &&
          r.openingDate !== undefined &&
          r.openingDate <= today);
      if (!opened) return planned;
      if (planned === "planned" && unconfirmedOpening(r, today))
        return "unknown";
      return activeClosure(r.id, today) ? "paused" : "open";
    },
  });
}

/** オープン予定日を過ぎてから何日のあいだ、確認していなければ「確認中」にするか */
export const UNCONFIRMED_OPENING_DAYS = 7;

/**
 * オープン予定日を過ぎたのに、その日以降に公式で確かめていない（updatedAt が予定日より前）。
 * 雪不足で直前に延期されることが多いので、確かめるまでは「営業中」にせず「確認中」にする。
 * 予定日から UNCONFIRMED_OPENING_DAYS 日を過ぎたものは、以前に確かめて営業中になったものとして扱う。
 */
export function unconfirmedOpening(r: Resort, today: string): boolean {
  if (!r.openingDate || r.openingDate > today) return false;
  if (r.openingDate < daysBefore(today, UNCONFIRMED_OPENING_DAYS)) return false;
  return !r.updatedAt || r.updatedAt < r.openingDate;
}

/** 公式の「〇日までに始められるよう準備中」（data/opening-outlook.ts）の期日を過ぎ、確かめ直していないときの表示 */
const OUTLOOK_EXPIRED = postponed("新しい日程は確認中");

/** 期日を過ぎたのに、その日より後に公式で確かめていない */
export function outlookExpired(
  by: string,
  updatedAt: string | undefined,
  today: string,
): boolean {
  return today > by && (!updatedAt || updatedAt <= by);
}

/** 「12/30までの営業開始を目指して準備中」のような目安を、期日を過ぎたまま出し続けないようにする */
function dateDependentLabel(r: Resort): void {
  const by = OPENING_OUTLOOK.find((o) => o.resortId === r.id)?.by;
  const label = r.openingLabel;
  if (!by || !label) return;
  Object.defineProperty(r, "openingLabel", {
    enumerable: true,
    get: (): string =>
      outlookExpired(by, r.updatedAt, todayInTokyo()) ? OUTLOOK_EXPIRED : label,
  });
}

/** data/closures.ts の誤り（知らない id・期間が逆）は build を止める */
function checkClosures(): void {
  const ids = new Set(RESORT_DATA.map((r) => r.id));
  const bad = CLOSURES.filter(
    (c) => !ids.has(c.resortId) || (c.until !== undefined && c.until < c.from),
  ).map((c) => c.resortId);
  if (bad.length) throw new Error(`data/closures.ts の誤り：${bad.join(", ")}`);
}
checkClosures();

export const resorts: Resort[] = RESORT_DATA;
for (const r of resorts) {
  attachDetail(r);
  attachShuttleTag(r);
  dateDependentStatus(r);
  dateDependentLabel(r);
}

export function getResort(id: string): Resort | undefined {
  return resorts.find((r) => r.id === id);
}

const shortDate = new Intl.DateTimeFormat("ja-JP", {
  timeZone: "Asia/Tokyo",
  month: "numeric",
  day: "numeric",
});

/** "2026-11-28" → "11/28" */
export function formatShortDate(iso: string): string {
  return shortDate.format(new Date(`${iso}T00:00:00+09:00`));
}

const LABEL_DAY: Record<string, string> = {
  上旬: "05",
  中旬: "15",
  下旬: "25",
};

/**
 * オープンが早い順に並べるためのキー。
 * 日付があればその日、「12月中旬」のような目安なら月の中ほどの日、どちらもなければ最後。
 */
export function openingSortKey(r: Resort): string {
  if (r.openingDate) return r.openingDate;
  const m = r.openingLabel?.match(/(\d{1,2})月(上旬|中旬|下旬)/);
  if (m) {
    const month = Number(m[1]);
    const year = month >= 7 ? 2026 : 2027;
    return `${year}-${String(month).padStart(2, "0")}-${LABEL_DAY[m[2]]}`;
  }
  return "9999-12-31";
}

/** オープンが延期され、新しい日がまだ出ていない（openingLabel に「延期」か「未定」と書く） */
export function isPostponed(r: Resort): boolean {
  return (
    r.status === "planned" &&
    !r.openingDate &&
    /延期|未定/.test(r.openingLabel ?? "")
  );
}

/**
 * オープン日を含めた営業状況の文（一覧の「オープン日」欄・OG画像で使う）。
 * 例：「12/3から営業中」「12/19 オープン予定」「一時休業中」
 */
export function openingSummary(r: Resort): string {
  const fixed = r.status === "closed" ? closedText(r) : SUMMARY_TEXT[r.status];
  if (fixed) return fixed;
  if (isPostponed(r)) return r.openingLabel ?? "";
  if (r.status === "open" && r.openingDate)
    return `${formatShortDate(r.openingDate)}から営業中`;
  return plannedText(r) ?? "オープン日 確認中";
}

/** 営業状況のバッジの短い文 */
export function statusLabel(r: Resort): string {
  if (r.status === "planned" && isSightseeingOnlyLabel(r.openingLabel))
    return "観光営業のみ（スキーは未定）";
  if (isPostponed(r)) return r.openingLabel ?? "";
  if (r.status === "closed") return closedText(r);
  const planned = r.status === "planned" ? plannedText(r) : undefined;
  return STATUS_TEXT[r.status] ?? planned ?? "営業状況 確認中";
}

/** オープン日に関係なく決まる文（openingSummary 用） */
const SUMMARY_TEXT: Partial<Record<ResortStatus, string>> = {
  closed: "今季休業",
  paused: "一時休業中",
};

/** 状態だけで決まるバッジの文（statusLabel 用） */
const STATUS_TEXT: Partial<Record<ResortStatus, string>> = {
  open: "営業中",
  paused: "一時休業",
  closed: "今季休業",
};

/** 今季休業の表示。何シーズンも休業が続いているものは「休業中」 */
export function closedText(r: Resort): string {
  return r.longClosed ? "休業中" : "今季休業";
}

/** 「12/19 オープン予定」「12月中旬 オープン予定」。日付も目安もなければ undefined */
function plannedText(r: Resort): string | undefined {
  // 「オープン日は確認中」はそのまま出す（「〜 オープン予定」を付けない）
  if (isCheckingLabel(r.openingLabel)) return r.openingLabel;
  const when = r.openingDate ? formatShortDate(r.openingDate) : r.openingLabel;
  return when ? `${when} オープン予定` : undefined;
}

/** 今日から見て次の土曜日（今日が土曜なら今日、日曜なら今日）と、その翌日 */
export function weekendDays(today: string): [string, string] {
  const d = new Date(`${today}T00:00:00Z`);
  const dow = d.getUTCDay(); // 0=日
  const toSat = dow === 0 ? -1 : 6 - dow;
  const sat = new Date(d);
  sat.setUTCDate(d.getUTCDate() + toSat);
  const sun = new Date(sat);
  sun.setUTCDate(sat.getUTCDate() + 1);
  return [sat.toISOString().slice(0, 10), sun.toISOString().slice(0, 10)];
}

/** 今週末（土・日のどちらか）に営業予定のスキー場 */
export function openThisWeekend(list: Resort[], today: string): Resort[] {
  const [sat, sun] = weekendDays(today);
  return list.filter(
    (r) => statusOn(r, sat) === "open" || statusOn(r, sun) === "open",
  );
}
