import { TEST_RIDES_CHECKED_AT } from "@/data/test-rides";
import { GEAR_CHECKED_AT } from "./gear";
import { ONSEN_CHECKED_AT } from "./onsen";
import { openCoursesFor, openCoursesUpdatedAt } from "./open-courses";
import { RENTAL_CHECKED_AT } from "./rentals";
import { courseStatusFor } from "./resort-courses";
import { type Resort, resorts } from "./resorts";
import { SEASON_PASSES_CHECKED_AT } from "./season-passes";
import { SHOPS_CHECKED_AT } from "./shops";
import { todayInTokyo } from "./site";
import { SNS_CHECKED_AT } from "./sns";
import { TICKETS_CHECKED_AT } from "./tickets";
import { TRICKS_CHECKED_AT } from "./tricks";

/**
 * ページごとの更新日（YYYY-MM-DD）。sitemap の lastmod・ページに出す更新日・構造化データの dateModified に使う。
 * サイト全体の更新日を全ページに付けるのではなく、そのページの中身が実際に変わった日を返す
 */

const latest = (...dates: (string | undefined)[]) =>
  dates
    .filter((d): d is string => Boolean(d))
    .sort()
    .at(-1) as string;

/**
 * スキー場の詳細ページ：料金・レンタル・SNS の確認日、個別に直した日、オープン予定日（その日に「営業中」に変わる）、
 * ページに出しているゲレンデ積雪・一時休業・今日のコース滑走状況・滑れるコースの本数を確かめた日のうち最も新しい日
 */
export function resortUpdatedAt(r: Resort, today = todayInTokyo()) {
  const opened =
    r.openingDate && r.openingDate <= today ? r.openingDate : undefined;
  return latest(
    TICKETS_CHECKED_AT,
    RENTAL_CHECKED_AT,
    SNS_CHECKED_AT,
    r.updatedAt,
    r.detail?.checkedAt,
    opened,
    r.snow?.checkedAt.slice(0, 10),
    r.closure?.checkedAt.slice(0, 10),
    courseStatusFor(r.id, today)?.checkedAt.slice(0, 10),
    openCoursesFor(r, today)?.checkedAt.slice(0, 10),
  );
}

/** スキー場の一覧を載せるページ：載せているスキー場の更新日のうち最も新しい日 */
export function resortsUpdatedAt(
  list: Resort[] = resorts,
  today = todayInTokyo(),
) {
  return latest(...list.map((r) => resortUpdatedAt(r, today)));
}

/** 独自のデータを持つ特集ページ。ここにないページはスキー場一覧の更新日を使う */
const PAGE_UPDATED: Record<string, string> = {
  "/open-courses": openCoursesUpdatedAt(),
  "/early-bird": TICKETS_CHECKED_AT,
  "/season-pass": SEASON_PASSES_CHECKED_AT,
  "/rental": RENTAL_CHECKED_AT,
  "/onsen": ONSEN_CHECKED_AT,
  "/shops": SHOPS_CHECKED_AT,
  "/gear": GEAR_CHECKED_AT,
  "/test-ride": TEST_RIDES_CHECKED_AT,
  "/tricks": TRICKS_CHECKED_AT,
  "/privacy": "2026-12-06",
};

export function pageUpdatedAt(path: string, today = todayInTokyo()) {
  return PAGE_UPDATED[path] ?? resortsUpdatedAt(resorts, today);
}

/** 動画まとめの一覧：最新の動画の公開日 */
export function videosUpdatedAt(dates: string[]) {
  return latest(...dates);
}
