import {
  OPEN_COURSES,
  OPEN_COURSES_SKIPPED,
  SHIGA_TOTAL,
} from "@/data/open-courses";
import type {
  OpenCourses,
  OpenCoursesSkipReason,
  OpenCoursesTotal,
} from "./open-courses-types";
import { formatShortDate, type Resort, resorts } from "./resorts";

/** 何日前の値まで出すか。1＝当日と前日だけ（朝の確認が済むまでは前日の値を日付つきで出す） */
export const OPEN_COURSES_MAX_AGE_DAYS = 1;

/** 順位に入れられなかった理由の見出し（表示する順） */
export const SKIP_REASONS: Record<OpenCoursesSkipReason, string> = {
  unpublished: "コースの本数の発表がない、または画像だけ",
  zero: "公式の本数が0本のまま",
  old: "見られた表が前の日の分",
  undated: "表に日付がなく、その日の値と言えない",
  "after-hours": "営業終了後で、全コース閉鎖の表示",
  tomorrow: "次の日の予定だけ",
  unreadable: "公式のページを読めなかった",
};

const DATE = /^\d{4}-\d{2}-\d{2}$/;
const DATE_OR_TIME = /^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2})?$/;

/** データの誤り（知らないスキー場・重複・本数や日付のつじつま）を並べる。なければ空 */
export function openCoursesProblems(
  list: OpenCourses[],
  known: ReadonlySet<string>,
): string[] {
  const problems: string[] = [];
  const seen = new Set<string>();
  for (const c of list) {
    const bad = (why: string) => problems.push(`${c.resortId}: ${why}`);
    if (!known.has(c.resortId)) bad("スキー場の一覧にない");
    if (seen.has(c.resortId)) bad("2回書かれている");
    seen.add(c.resortId);
    if (!Number.isInteger(c.open) || c.open < 1)
      bad("滑れる本数は1以上の整数にする");
    if (!Number.isInteger(c.total) || c.open > c.total)
      bad("滑れる本数が全コース数より多い");
    if (c.partial !== undefined && c.partial > c.open)
      bad("一部だけの本数が滑れる本数より多い");
    if (
      c.liftsOpen !== undefined &&
      c.liftsTotal !== undefined &&
      c.liftsOpen > c.liftsTotal
    )
      bad("動いているリフトが全数より多い");
    if (!DATE_OR_TIME.test(c.asOf) || !DATE_OR_TIME.test(c.checkedAt))
      bad("日時の書き方が違う");
    // 公式の更新より前に確かめることはできない（日付の書き間違いで「新しい値」に見えるのを防ぐ）
    if (c.asOf.slice(0, 10) > c.checkedAt.slice(0, 10))
      bad("公式の更新日が、確かめた日より後");
  }
  return problems;
}

const known = new Set(resorts.map((r) => r.id));
const problems = [
  ...openCoursesProblems(OPEN_COURSES, known),
  ...OPEN_COURSES_SKIPPED.flatMap((s) => [
    ...(known.has(s.resortId) ? [] : [`${s.resortId}: スキー場の一覧にない`]),
    ...(DATE.test(s.checkedAt)
      ? []
      : [`${s.resortId}: 日付の書き方が違う（YYYY-MM-DD）`]),
  ]),
];
// 誤りがあれば build を止める（書き間違いを本番に出さないため）
if (problems.length > 0)
  throw new Error(`data/open-courses.ts の誤り\n${problems.join("\n")}`);

/** 出してよい新しさか（当日か前日の値。未来の日付は出さない） */
export function isFresh(asOf: string, today: string): boolean {
  const day = asOf.slice(0, 10);
  const oldest = new Date(`${today}T00:00:00Z`);
  oldest.setUTCDate(oldest.getUTCDate() - OPEN_COURSES_MAX_AGE_DAYS);
  return day <= today && day >= oldest.toISOString().slice(0, 10);
}

/** そのスキー場の、滑れるコースの本数（営業中で、当日か前日の値があるときだけ） */
export function openCoursesFor(
  r: Pick<Resort, "id" | "status">,
  today: string,
  list: OpenCourses[] = OPEN_COURSES,
): OpenCourses | undefined {
  if (r.status !== "open") return undefined;
  const c = list.find((x) => x.resortId === r.id);
  return c && isFresh(c.asOf, today) ? c : undefined;
}

/** "2026-12-28T07:00" → "12/28 7:00"、"2026-12-28" → "12/28" */
export function shortDateTime(iso: string): string {
  const [date, time] = iso.split("T");
  if (!time) return formatShortDate(date);
  const [h, min] = time.split(":");
  return `${formatShortDate(date)} ${Number(h)}:${min}`;
}

/** いつの値か。公式の表に日付がないときは、確かめた日として書く */
export function openCoursesAsOf(c: OpenCourses): string {
  return c.undated
    ? `${shortDateTime(c.asOf)}に確認（コース表に日付なし）`
    : `${shortDateTime(c.asOf)}${c.asOf.includes("T") ? " " : ""}の公式発表`;
}

/** 動いているリフトの数（「11/16基」「3基」）。公式に数がなければ undefined */
export function openLiftsText(c: OpenCourses): string | undefined {
  if (c.liftsOpen === undefined) return undefined;
  return c.liftsTotal === undefined
    ? `${c.liftsOpen}基`
    : `${c.liftsOpen}/${c.liftsTotal}基`;
}

export type OpenCoursesRow = { resort: Resort; courses: OpenCourses };

const ratio = (c: OpenCourses) => c.open / c.total;

/** 営業中で、当日か前日の本数があるスキー場を、滑れる本数が多い順（同じなら割合が高い順）に */
export function openCoursesRows(
  today: string,
  list: OpenCourses[] = OPEN_COURSES,
  all: Resort[] = resorts,
): OpenCoursesRow[] {
  const byId = new Map(all.map((r) => [r.id, r]));
  return list
    .flatMap((courses) => {
      const resort = byId.get(courses.resortId);
      return resort?.status === "open" && isFresh(courses.asOf, today)
        ? [{ resort, courses }]
        : [];
    })
    .sort(
      (a, b) =>
        b.courses.open - a.courses.open ||
        ratio(b.courses) - ratio(a.courses) ||
        a.resort.name.localeCompare(b.resort.name, "ja"),
    );
}

/** 志賀高原の全エリアを合わせた本数（古ければ出さない） */
export function shigaTotal(today: string): OpenCoursesTotal | undefined {
  return isFresh(SHIGA_TOTAL.asOf, today) ? SHIGA_TOTAL : undefined;
}

/** 営業中なのに順位に入っていないスキー場を、理由ごとに。理由を確かめた記録がない所は rest に入れる */
export function openCoursesMissing(today: string) {
  const ranked = new Set(openCoursesRows(today).map((r) => r.resort.id));
  const skipped = OPEN_COURSES_SKIPPED.filter((s) =>
    isFresh(s.checkedAt, today),
  );
  const reasonOf = new Map(skipped.map((s) => [s.resortId, s.reason]));
  const missing = resorts.filter(
    (r) => r.status === "open" && !ranked.has(r.id),
  );
  const groups = (Object.keys(SKIP_REASONS) as OpenCoursesSkipReason[])
    .map((reason) => ({
      reason,
      label: SKIP_REASONS[reason],
      items: missing.filter((r) => reasonOf.get(r.id) === reason),
    }))
    .filter((g) => g.items.length > 0);
  return {
    groups,
    rest: missing.filter((r) => !reasonOf.has(r.id)),
    /** 理由を確かめた日（いちばん新しいもの） */
    checkedAt: skipped
      .map((s) => s.checkedAt)
      .sort()
      .at(-1),
  };
}

/** 本数を発表している公式ページ（日付は問わない。新しい値がないときの案内に使う） */
export function openCoursesSources(): OpenCoursesRow[] {
  const byId = new Map(resorts.map((r) => [r.id, r]));
  return OPEN_COURSES.filter((c) => !c.datedSource).flatMap((courses) => {
    const resort = byId.get(courses.resortId);
    return resort?.status === "open" ? [{ resort, courses }] : [];
  });
}

/** 載せている値のうち最も新しい日（更新日・sitemap 用） */
export function openCoursesUpdatedAt(): string {
  return OPEN_COURSES.map((c) => c.asOf.slice(0, 10))
    .sort()
    .at(-1) as string;
}
