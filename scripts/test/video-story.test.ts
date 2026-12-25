import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";
import story from "../video/story.js";

const spot = (over = {}) => ({
  resortId: "kawaba",
  art: "walk",
  lines: [
    "1つ目は *川場*",
    { text: "駅から *歩いて行ける*", big: "約10分" },
    { text: "ふらっと *行ける*", stamp: "予約いらず" },
  ],
  recap: { value: "歩いて約10分", note: "予約いらず" },
  ...over,
});
const sample = (over = {}) => ({
  hook: { art: "drive", lines: ["雪道の運転、", "こわくない？"] },
  title: { lines: ["駅から行ける", "スキー場 3つ！"] },
  spots: [spot(), spot({ art: "bus" }), spot({ art: "train" })],
  recapTitle: "駅からゲレンデまで",
  ask: "あなたなら *どこ行く？*",
  end: ["行く前に、", "滑れるかチェック！"],
  ...over,
});

test("正しい台本は、間違いなし・30秒未満", () => {
  assert.deepEqual(story.check(sample()), []);
  const t = story.timeline(sample());
  assert.ok(t.total < 30);
  assert.equal(t.spots[0].end, t.spots[1].start);
  assert.equal(t.spots[2].end, t.recap);
});

test("間違いのある台本は、直す場所がわかる", () => {
  const errors = story.check(
    sample({
      hook: { art: "unknown", lines: ["雪道の運転、"] },
      spots: [
        spot({ art: "toString" }),
        spot({ lines: ["1つ目は *川場", "あ".repeat(14)] }),
        spot({ art: "steep", lines: ["1つ目は", { text: "い", big: "急" }] }),
      ],
    }),
  );
  for (const part of [
    "hook.art",
    "hook.lines",
    "spots[0].art",
    "spots[1].lines[0]",
    "spots[1].lines[1]",
    "spots[2].lines[1].big",
  ])
    assert.ok(
      errors.some((e: string) => e.startsWith(part)),
      part,
    );
  assert.equal(story.check(undefined).length, 1);
  const four = ["1つ目は", "い", "う", "え"];
  const long = story.check(
    sample({
      spots: [1, 2, 3].map(() =>
        spot({ lines: four, recap: { value: "い", note: "う" } }),
      ),
    }),
  );
  assert.match(long[0], /30秒未満/);
});

test("字幕と、一緒に出る数字・はんこ・まとめの食い違いで止まる", () => {
  const recap = { value: "60cm", note: "車で約3時間20分" };
  const errorsOf = (lines: unknown[]) =>
    story.check(sample({ spots: [spot({ lines, recap }), spot(), spot()] }));
  const name = "3つ目は *鹿沢*";
  const depth = { text: "積雪は *60cm*", big: "60cm" };
  assert.deepEqual(
    errorsOf([name, depth, { text: "東京駅から *車で*", big: "約3時間20分" }]),
    [],
  );
  // 実際にあった間違い：車の話なのに積雪のはんこが出て、所要時間はまとめにしかない
  const wrong = errorsOf([
    name,
    depth,
    { text: "東京駅から *車で*", stamp: "こちらも60cm" },
  ]).join();
  assert.match(wrong, /所要時間が一緒に出ません/);
  assert.match(wrong, /前の行で出した数字/);
  assert.match(wrong, /「3時間20分」が、紹介の場面/);
  assert.match(
    errorsOf([name, { text: "積雪は *60cm*", big: "58cm" }]).join(),
    /が違います/,
  );
  assert.match(
    story.check(sample({ spots: [spot({ stamp: "あ" }), spot(), spot()] }))[0],
    /一緒に出す行/,
  );
});

test("数字は、前の言葉・値・単位に分かれる", () => {
  assert.deepEqual(story.parseBig("約10分"), {
    pre: "約",
    n: 10,
    digits: 0,
    unit: "分",
  });
  assert.equal(story.parseBig("3,500円〜").n, 3500);
  assert.equal(story.parseBig("1.5km").digits, 1);
  assert.deepEqual(story.parseBig("約1時間15分"), { text: "約1時間15分" });
});

test("content/videos の新しい作りの動画は、台本に間違いがない", () => {
  for (const f of readdirSync("content/videos")) {
    const spec = JSON.parse(readFileSync(`content/videos/${f}`, "utf8"));
    if (spec.template !== "story") continue;
    assert.deepEqual(story.check(spec.video.story), [], f);
  }
});
