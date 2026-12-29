/**
 * lib/resorts.ts・lib/opening-labels.ts の判定のテスト。
 *   使い方: pnpm test
 */
import assert from "node:assert/strict";
import { mock, test } from "node:test";
import {
  checking,
  OPENING_CHECKING,
  POSTPONED_TBD,
  postponed,
  sightseeingOnly,
} from "../../lib/opening-labels";
import type { Resort } from "../../lib/resort-types";
import {
  isPostponed,
  openingSortKey,
  openingSummary,
  openThisWeekend,
  statusLabel,
  statusOn,
  unconfirmedOpening,
} from "../../lib/resorts";

function resort(o: Partial<Resort>): Resort {
  return {
    id: "test",
    name: "テストスキー場",
    prefecture: "群馬",
    areaKey: "minakami",
    areaLabel: "水上",
    status: "planned",
    stats: [],
    tags: [],
    ...o,
  };
}

test("オープン予定日を過ぎても、その日以降に確かめていなければ未確認", () => {
  const r = resort({ openingDate: "2026-12-18", updatedAt: "2026-12-17" });
  assert.equal(unconfirmedOpening(r, "2026-12-18"), true);
  assert.equal(
    unconfirmedOpening({ ...r, updatedAt: "2026-12-18" }, "2026-12-18"),
    false,
  );
  // 予定日より前は対象外
  assert.equal(unconfirmedOpening(r, "2026-12-17"), false);
  // 7日を過ぎたら、以前に確かめたものとして扱う
  assert.equal(unconfirmedOpening(r, "2026-12-26"), false);
});

test("予定日を過ぎて未確認の所は、明日や週末の営業予定にも入れない", () => {
  // 2026-12-29（火）の昼（日本時間）。週末は 1/2・1/3
  mock.timers.enable({ apis: ["Date"], now: Date.parse("2026-12-29T03:00Z") });
  try {
    const today = "2026-12-29";
    const unchecked = resort({
      id: "unchecked",
      openingDate: "2026-12-29",
      updatedAt: "2026-12-28",
    });
    const checked = { ...unchecked, id: "checked", updatedAt: "2026-12-29" };
    // これから開く所は、まだ確かめようがないので発表どおりに数える
    const upcoming = resort({
      id: "upcoming",
      openingDate: "2026-12-31",
      updatedAt: "2026-12-28",
    });
    assert.equal(statusOn(unchecked, today), "unknown");
    assert.equal(statusOn(unchecked, "2026-12-30"), "unknown");
    assert.equal(statusOn(checked, "2026-12-30"), "open");
    assert.equal(statusOn(upcoming, "2026-12-30"), "planned");
    assert.equal(statusOn(upcoming, "2026-12-31"), "open");
    assert.deepEqual(
      openThisWeekend([unchecked, checked, upcoming], today).map((r) => r.id),
      ["checked", "upcoming"],
    );
  } finally {
    mock.timers.reset();
  }
});

test("延期の判定と表示", () => {
  const r = resort({ openingLabel: POSTPONED_TBD });
  assert.equal(isPostponed(r), true);
  assert.equal(statusLabel(r), "オープン延期（日程未定）");
  assert.equal(postponed("12/23前後を予定"), "オープン延期（12/23前後を予定）");
});

test("観光営業のみは短いバッジ", () => {
  const r = resort({ openingLabel: sightseeingOnly("12/18") });
  assert.equal(statusLabel(r), "観光営業のみ（スキーは未定）");
  assert.equal(
    openingSummary(r),
    "スキー営業開始は未定（12/18から観光営業のみ）",
  );
});

test("確認中には「オープン予定」を付けない", () => {
  const r = resort({ status: "unknown", openingLabel: OPENING_CHECKING });
  assert.equal(openingSummary(r), "オープン日は確認中");
  assert.equal(
    openingSummary(
      resort({ status: "unknown", openingLabel: checking("運行なし") }),
    ),
    "オープン日は確認中（運行なし）",
  );
});

test("オープン日の並び：日付 → 上旬・中旬・下旬 → なし", () => {
  assert.equal(
    openingSortKey(resort({ openingDate: "2026-12-19" })),
    "2026-12-19",
  );
  assert.equal(
    openingSortKey(resort({ openingLabel: "12月下旬" })),
    "2026-12-25",
  );
  assert.equal(
    openingSortKey(resort({ openingLabel: POSTPONED_TBD })),
    "9999-12-31",
  );
});
