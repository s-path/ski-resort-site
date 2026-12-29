/**
 * 選んだ日の大人1日券の料金とリフトの時間のテスト。
 *   使い方: pnpm test
 */
import assert from "node:assert/strict";
import { test } from "node:test";
import { hoursOn, liftHoursFor } from "../../lib/lift-hours";
import { adultPriceOn } from "../../lib/tickets";

test("平日と土日祝で料金が変わる", () => {
  assert.equal(adultPriceOn("hunter", "2026-12-25"), 6000);
  assert.equal(adultPriceOn("hunter", "2026-12-26"), 6500);
  assert.equal(adultPriceOn("hunter", "2027-01-11"), 6500); // 成人の日（月）
  assert.equal(adultPriceOn("kandatsu", "2026-12-26"), 6800); // 土曜だけ高い
  assert.equal(adultPriceOn("kandatsu", "2027-01-17"), 5800); // 日曜
});

test("期間で料金が変わる", () => {
  assert.equal(adultPriceOn("kusatsu", "2026-12-25"), 3500);
  assert.equal(adultPriceOn("kusatsu", "2026-12-26"), 6000);
  assert.equal(adultPriceOn("kandatsu", "2026-12-27"), 4000); // オープンからの特別料金
  assert.equal(adultPriceOn("kandatsu", "2026-12-30"), 5800);
  assert.equal(adultPriceOn("happo", "2027-03-22"), 9800);
  assert.equal(adultPriceOn("happo", "2027-03-23"), 6400);
  assert.equal(adultPriceOn("shiga-yokoteyama", "2026-12-25"), 9500);
  assert.equal(adultPriceOn("shiga-yokoteyama", "2027-04-01"), 7500);
  assert.equal(adultPriceOn("mt-t", "2027-01-08"), 9000);
  assert.equal(adultPriceOn("mt-t", "2027-01-09"), 14000);
  assert.equal(adultPriceOn("yachiho", "2026-12-30"), 4800); // 12/29〜1/3 は土日祝の料金
  assert.equal(adultPriceOn("yachiho", "2027-01-04"), 4300);
  assert.equal(adultPriceOn("adatara", "2026-12-30"), 4500); // 年末年始は土日祝の料金
});

test("区別がない所はいつも同じ料金、データがなければ undefined", () => {
  assert.equal(adultPriceOn("norn", "2026-12-26"), 6300);
  assert.equal(adultPriceOn("muikamachi-hakkaisan", "2026-12-26"), undefined);
});

test("リフトの時間も選んだ日に合わせる", () => {
  const h = liftHoursFor("hunter");
  assert.ok(h);
  assert.equal(hoursOn(h, "2026-12-25"), "8:30-16:00");
  assert.equal(hoursOn(h, "2026-12-26"), "8:00-16:00");
});
