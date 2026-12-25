/**
 * ナイターの状態の分け方のテスト（スキー場の営業状況は日々変わるので、日付だけで決まるものを確かめる）。
 *   使い方: pnpm test
 */
import assert from "node:assert/strict";
import { test } from "node:test";
import { NIGHT } from "../../lib/night";
import { nightRows } from "../../lib/night-status";

const count = (g: ReturnType<typeof nightRows>) =>
  Object.values(g).reduce((n, rows) => n + rows.length, 0);

test("どの日でも、すべてのスキー場がどれか1つに入る", () => {
  for (const day of ["2026-10-01", "2026-12-25", "2027-02-01", "2027-05-01"])
    assert.equal(count(nightRows(day)), NIGHT.length);
});

test("最終日を過ぎたら終了、初日より前は営業中にしない", () => {
  const ended = nightRows("2027-05-01").ended.map((x) => x.n.id);
  assert.ok(ended.includes("yeti"));
  assert.deepEqual(nightRows("2026-10-01").now, []);
});

test("これから始まるものは日付順、期間は初日 <= 最終日", () => {
  const starts = nightRows("2026-10-01").soon.map((x) => x.n.start ?? "");
  assert.deepEqual(starts, [...starts].sort());
  for (const n of NIGHT)
    if (n.start && n.end) assert.ok(n.start <= n.end, n.id);
});
