/**
 * 滑れるコースの本数（data/open-courses.ts）の出し方のテスト。
 *   使い方: pnpm test
 */
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  isFresh,
  openCoursesProblems,
  openCoursesRows,
} from "../../lib/open-courses";
import type { OpenCourses } from "../../lib/open-courses-types";
import type { Resort } from "../../lib/resort-types";

function resort(id: string, status: Resort["status"] = "open"): Resort {
  return {
    id,
    name: id,
    prefecture: "群馬",
    areaKey: "minakami",
    areaLabel: "水上",
    status,
    stats: [],
    tags: [],
  };
}

function courses(resortId: string, o: Partial<OpenCourses> = {}): OpenCourses {
  return {
    resortId,
    open: 5,
    total: 10,
    asOf: "2026-12-28T07:00",
    source: { label: "公式サイト", url: "https://example.com/" },
    checkedAt: "2026-12-28T09:30",
    ...o,
  };
}

test("当日と前日の値だけ出す。それより古い値と未来の日付は出さない", () => {
  assert.equal(isFresh("2026-12-28T07:00", "2026-12-28"), true);
  assert.equal(isFresh("2026-12-28", "2026-12-29"), true);
  assert.equal(isFresh("2026-12-28T19:39", "2026-12-30"), false);
  assert.equal(isFresh("2026-12-29", "2026-12-28"), false);
  assert.equal(isFresh("2026-12-31", "2027-01-01"), true, "年をまたいでも前日");
});

test("滑れる本数が多い順、同じ本数なら開いている割合が高い順。営業中でなければ出さない", () => {
  const rows = openCoursesRows(
    "2026-12-28",
    [
      courses("wide", { open: 5, total: 50 }),
      courses("small", { open: 5, total: 6 }),
      courses("top", { open: 9, total: 30 }),
      courses("paused", { open: 20, total: 20 }),
      courses("old", { open: 20, total: 20, asOf: "2026-12-26" }),
    ],
    [
      resort("wide"),
      resort("small"),
      resort("top"),
      resort("paused", "paused"),
      resort("old"),
    ],
  );
  assert.deepEqual(
    rows.map((r) => r.resort.id),
    ["top", "small", "wide"],
  );
});

test("データの誤りを見つける", () => {
  const known = new Set(["a"]);
  assert.deepEqual(openCoursesProblems([courses("a")], known), []);
  const bad: [Partial<OpenCourses>, RegExp][] = [
    [{ open: 11 }, /全コース数より多い/],
    [{ open: 0 }, /1以上/],
    [{ partial: 6 }, /一部だけ/],
    [{ liftsOpen: 4, liftsTotal: 3 }, /リフト/],
    [{ asOf: "12/28" }, /書き方/],
    [{ asOf: "2026-12-29" }, /確かめた日より後/],
  ];
  for (const [o, re] of bad)
    assert.match(openCoursesProblems([courses("a", o)], known).join(), re);
  assert.match(openCoursesProblems([courses("x")], known).join(), /一覧にない/);
  assert.match(
    openCoursesProblems([courses("a"), courses("a")], known).join(),
    /2回/,
  );
});
