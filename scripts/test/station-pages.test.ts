/**
 * 駅別ページ（/train/[station]）の早見表とよくある質問のテスト。
 *   使い方: pnpm test
 */
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  freeNames,
  noReservationNames,
  STATION_PAGE_MIN,
  STATION_PAGES,
  stationFaqs,
  stationResorts,
  stationRows,
} from "../../lib/station-pages";

test("駅別ページは、行けるスキー場が2か所以上ある駅だけ", () => {
  assert.ok(STATION_PAGES.length > 0);
  for (const st of STATION_PAGES) {
    assert.ok(stationResorts(st).length >= STATION_PAGE_MIN, st.name);
  }
});

test("早見表に、その駅から行けるスキー場がすべて入る", () => {
  for (const st of STATION_PAGES) {
    const inTable = new Set(stationRows(st).map((r) => r.resort.id));
    for (const { resort } of stationResorts(st)) {
      assert.ok(inTable.has(resort.id), `${st.name} ${resort.name}`);
    }
  }
});

test("早見表に、別の駅からの所要時間を出さない", () => {
  for (const st of STATION_PAGES) {
    for (const r of stationRows(st)) {
      assert.doesNotMatch(r.way, /駅から/, `${st.name} ${r.resort.name}`);
    }
  }
});

test("早見表の行に、公式サイトのリンクと確認日がある", () => {
  for (const st of STATION_PAGES) {
    for (const r of stationRows(st)) {
      assert.match(r.source.url, /^https?:\/\//, r.key);
      assert.match(r.checkedAt, /^\d{4}-\d{2}-\d{2}$/, r.key);
    }
  }
});

test("無料・予約不要と書くのは、データにそうあるスキー場だけ", () => {
  for (const st of STATION_PAGES) {
    const rows = stationRows(st);
    for (const name of freeNames(rows)) {
      assert.ok(rows.some((r) => r.resort.name === name && r.fare === "無料"));
    }
    for (const name of noReservationNames(rows)) {
      assert.ok(
        rows.some(
          (r) => r.resort.name === name && r.reservation === "予約不要",
        ),
      );
    }
    assert.ok(stationFaqs(st).length >= 2, st.name);
  }
});

test("曜日の限られる乗り場は、早見表に条件が出る（上毛高原駅のたんばら）", () => {
  const st = STATION_PAGES.find((x) => x.id === "jomo-kogen");
  assert.ok(st);
  const row = stationRows(st).find((r) => r.resort.id === "tambara");
  assert.match(row?.from ?? "", /土日祝/);
});
