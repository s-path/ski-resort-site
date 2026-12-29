/**
 * スキー場ページの営業中の表示（題名・「今日滑れる？」・確認日・滑れるコースの本数）のテスト。
 *   使い方: pnpm test
 */
import assert from "node:assert/strict";
import { mock, test } from "node:test";
import { lastCheckedAt, lastCheckedText } from "../../lib/last-check";
import { openCoursesFor } from "../../lib/open-courses";
import type { OpenCourses } from "../../lib/open-courses-types";
import type { Resort } from "../../lib/resort-types";
import { openingAnswer, resortTitle, todayAnswer } from "../../lib/seo";
import type { TicketInfo } from "../../lib/tickets";

const resort = (o: Partial<Resort> = {}): Resort => ({
  id: "test",
  name: "テストスキー場",
  prefecture: "新潟",
  areaKey: "yuzawa",
  areaLabel: "湯沢",
  status: "open",
  openingDate: "2026-12-22",
  stats: [],
  tags: [],
  ...o,
});

const courses: OpenCourses = {
  resortId: "test",
  open: 20,
  total: 29,
  asOf: "2026-12-29T07:00",
  source: { label: "公式サイト", url: "https://example.com/" },
  checkedAt: "2026-12-29T09:35",
};

test("滑れるコースの本数は、営業中で当日か前日の値だけ出す", () => {
  const r = resort();
  assert.equal(openCoursesFor(r, "2026-12-29", [courses]), courses);
  assert.equal(openCoursesFor(r, "2026-12-30", [courses]), courses);
  assert.equal(openCoursesFor(r, "2026-12-31", [courses]), undefined);
  assert.equal(openCoursesFor(r, "2026-12-28", [courses]), undefined);
  const paused = resort({ status: "paused" });
  assert.equal(openCoursesFor(paused, "2026-12-29", [courses]), undefined);
});

test("確認日は営業中のときだけ。記録がなければ出さない", () => {
  assert.equal(lastCheckedAt(resort()), undefined);
  assert.equal(lastCheckedText(resort()), undefined);
  assert.equal(
    lastCheckedText(resort({ updatedAt: "2026-12-27" })),
    "12/27に公式サイトで確認",
  );
  assert.equal(
    lastCheckedAt(resort({ status: "planned", updatedAt: "2026-12-27" })),
    undefined,
  );
});

test("本数が分からないときは、分からないと書く", () => {
  mock.timers.enable({ apis: ["Date"], now: Date.parse("2026-12-29T03:00Z") });
  try {
    const a = todayAnswer(resort({ updatedAt: "2026-12-27" }));
    assert.match(a, /^営業中です（12\/27に公式サイトで確認）。/);
    assert.match(a, /確かめられていません/);
    assert.match(openingAnswer(resort()), /^12\/22から営業中です。/);
    assert.doesNotMatch(openingAnswer(resort()), /オープン日は積雪/);
  } finally {
    mock.timers.reset();
  }
});

test("題名の料金は、営業中で今季の料金のときだけ金額を出す", () => {
  const t = {
    season: "current",
    adultMin: 8500,
    adultMax: 8500,
    deals: [],
  } as unknown as TicketInfo;
  assert.match(resortTitle(resort(), t), /リフト券8,500円/);
  assert.match(
    resortTitle(resort(), { ...t, season: "previous" }),
    /リフト券料金/,
  );
  assert.match(resortTitle(resort({ status: "planned" }), t), /リフト券料金/);
});
