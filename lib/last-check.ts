import { OPEN_COURSES } from "@/data/open-courses";
import type { Resort } from "./resorts";
import { formatShortDate } from "./resorts";

/**
 * 営業中のスキー場の営業を、公式サイトで最後に確かめた日（YYYY-MM-DD）。
 * 営業状況を直した日・ゲレンデ積雪を確かめた日・滑れるコースの本数を確かめた日のうち、いちばん新しい日。
 * 料金やSNSの確認日は入れない（営業を確かめたことにはならないため）。
 * 記録がないときは undefined（ページには日付を出さない）
 */
export function lastCheckedAt(r: Resort): string | undefined {
  if (r.status !== "open") return undefined;
  const courses = OPEN_COURSES.find((c) => c.resortId === r.id);
  return [
    r.updatedAt,
    r.snow?.checkedAt.slice(0, 10),
    courses?.checkedAt.slice(0, 10),
  ]
    .filter((d): d is string => Boolean(d))
    .sort()
    .at(-1);
}

/** 「12/29に公式サイトで確認」。記録がなければ undefined */
export function lastCheckedText(r: Resort): string | undefined {
  const d = lastCheckedAt(r);
  return d && `${formatShortDate(d)}に公式サイトで確認`;
}
