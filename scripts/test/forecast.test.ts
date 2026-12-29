/**
 * 天気予報のまとめ方のテスト（気象庁の JSON と同じ形の見本を使う。値は見本用）。
 *   使い方: pnpm test
 */
import assert from "node:assert/strict";
import { test } from "node:test";
import { buildForecast, forecastAreaFor } from "../../lib/forecast";
import { resorts } from "../../lib/resorts";

const CHUETSU = { office: "150000", area: "150020", label: "新潟県中越" };
const area = (code: string, rest: object) => ({
  area: { name: code, code },
  ...rest,
});
/** 11時の発表の見本 */
const SAMPLE = [
  {
    publishingOffice: "新潟地方気象台",
    reportDatetime: "2026-12-29T11:00:00+09:00",
    timeSeries: [
      {
        timeDefines: [
          "2026-12-29T11:00:00+09:00",
          "2026-12-30T00:00:00+09:00",
          "2026-12-31T00:00:00+09:00",
        ],
        areas: [
          area("150010", { weathers: ["晴れ", "晴れ", "晴れ"] }),
          area("150020", {
            weathers: [
              "雪　か　雨　所により　雷を伴う",
              "くもり　時々　雪",
              "雪",
            ],
            winds: ["北西の風　やや強く", "西の風", ""],
          }),
        ],
      },
      {
        timeDefines: [
          "2026-12-29T12:00:00+09:00",
          "2026-12-29T18:00:00+09:00",
          "2026-12-30T00:00:00+09:00",
          "2026-12-30T06:00:00+09:00",
        ],
        areas: [area("150020", { pops: ["70", "80", "", "50"] })],
      },
    ],
  },
];
const at = (iso: string) => new Date(iso);

test("スキー場の地域の予報だけを、言葉を変えずに取り出す", () => {
  const f = buildForecast(SAMPLE, CHUETSU, at("2026-12-29T13:00:00+09:00"));
  assert.equal(f?.days.length, 3);
  assert.equal(f?.days[0].weather, "雪 か 雨 所により 雷を伴う");
  assert.equal(f?.days[0].wind, "北西の風 やや強く");
  assert.equal(f?.days[2].wind, undefined);
  assert.deepEqual(f?.days[0].pops, [
    { from: 12, to: 18, pop: 70 },
    { from: 18, to: 24, pop: 80 },
  ]);
  // 空の値は 0% にしない
  assert.deepEqual(f?.days[1].pops, [{ from: 6, to: 12, pop: 50 }]);
});

test("日付が変わったら、過ぎた日は出さない", () => {
  const f = buildForecast(SAMPLE, CHUETSU, at("2026-12-30T00:30:00+09:00"));
  assert.deepEqual(
    f?.days.map((d) => d.date),
    ["2026-12-30", "2026-12-31"],
  );
});

test("古い発表、形の違うデータ、ない地域では何も出さない", () => {
  const now = at("2026-12-29T13:00:00+09:00");
  assert.equal(
    buildForecast(SAMPLE, CHUETSU, at("2026-12-30T12:00:00+09:00")),
    null,
  );
  for (const bad of [null, {}, [], [{}], [{ timeSeries: [] }]])
    assert.equal(buildForecast(bad, CHUETSU, now), null);
  assert.equal(
    buildForecast(SAMPLE, { ...CHUETSU, area: "999999" }, now),
    null,
  );
});

test("屋内の狭山のほかは、すべてのスキー場に予報の地域がある", () => {
  const none = resorts.filter((r) => !forecastAreaFor(r)).map((r) => r.id);
  assert.deepEqual(none, ["sayama"]);
  const label = (id: string) => {
    const r = resorts.find((x) => x.id === id);
    return r && forecastAreaFor(r)?.label;
  };
  assert.equal(label("minenohara"), "長野県北部");
  assert.equal(label("kamui-misaka"), "山梨県中・西部");
  assert.equal(label("naeba"), "新潟県中越");
});
