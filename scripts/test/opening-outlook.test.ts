/**
 * 延期中の「〇日までが目標」（data/opening-outlook.ts）のテスト。
 *   使い方: pnpm test
 */
import assert from "node:assert/strict";
import { test } from "node:test";
import { OPENING_OUTLOOK } from "../../data/opening-outlook";
import { postponed } from "../../lib/opening-labels";
import { meanwhileOf, outlookFor } from "../../lib/opening-outlook";
import type { Resort } from "../../lib/resort-types";
import { outlookExpired } from "../../lib/resorts";

function resort(o: Partial<Resort>): Resort {
  return {
    id: "test",
    name: "テストスキー場",
    prefecture: "福島",
    areaKey: "bandai",
    areaLabel: "猪苗代",
    status: "planned",
    openingLabel: postponed("12/30までの営業開始を目指して準備中"),
    stats: [],
    tags: [],
    ...o,
  };
}

test("期日は当日まで出し、過ぎたら出さない。延期中でなければ出さない", () => {
  for (const o of OPENING_OUTLOOK) {
    const r = resort({ id: o.resortId });
    assert.equal(outlookFor(r, o.by), o);
    assert.equal(outlookFor(r, "2099-01-01"), undefined);
    assert.equal(
      outlookFor({ ...r, openingDate: o.by }, o.by),
      undefined,
      "オープン日が決まったら出さない",
    );
    assert.equal(outlookFor({ ...r, status: "open" }, o.by), undefined);
    if (o.meanwhile) {
      assert.equal(meanwhileOf(o, o.meanwhile.until), o.meanwhile);
      assert.equal(meanwhileOf(o, "2099-01-01"), undefined);
    }
  }
  assert.equal(outlookFor(resort({}), "2026-12-27"), undefined);
});

test("期日を過ぎても確かめ直していなければ、古い目安を出さない", () => {
  assert.equal(outlookExpired("2026-12-30", "2026-12-27", "2026-12-30"), false);
  assert.equal(outlookExpired("2026-12-30", "2026-12-27", "2026-12-31"), true);
  assert.equal(outlookExpired("2026-12-30", "2026-12-31", "2026-12-31"), false);
});
