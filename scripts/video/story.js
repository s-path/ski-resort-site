/**
 * 動画の台本（content/videos/<id>.json の video.story）を確かめて、秒数を割り当てる。
 * 絵を描く部品（canvas）には触らないので、テストからも読める。
 */
const HOOKS = ["drive", "alarm", "wallet", "think", "blizzard"];
/**
 * スポットの絵。dark = 夜の絵（文字を白にする）、ownBig = 絵の中に big を描く、
 * bigAt・stampAt = 数字やはんこを絵に重ならない場所へずらす
 */
const ARTS = {
  walk: {},
  bus: {},
  train: {},
  car: {},
  gondola: {},
  run: {},
  steep: { bigAt: { at: [700, 660], size: 210 } },
  snow: {},
  ticket: {},
  night: { dark: true },
  onsen: { dark: true },
  hotel: {},
  kids: {},
  park: { stampAt: [310, 580] },
  calendar: { ownBig: true, stampAt: [700, 1080] },
  gear: {},
  shop: {},
  school: {},
};
const SPOTS = 3;
const MAX_SECONDS = 30;
const SEC = {
  hook: 2.1,
  title: 2.4,
  first: 1.2,
  line: 1.75,
  recap: 2.9,
  end: 3.3,
};

/** 全角=1・半角=0.55 として数えた長さ */
const len = (s) =>
  [...s.replaceAll("*", "")].reduce(
    (n, c) => n + (c.charCodeAt(0) < 0x100 ? 0.55 : 1),
    0,
  );

/** "南口から *歩いて行ける*" → ["南口から ", ["歩いて行ける"]]（* で囲んだ所が強調） */
const segments = (line) =>
  line
    .split("*")
    .map((s, i) => (i % 2 ? [s] : s))
    .filter((s) => (Array.isArray(s) ? s[0] : s));

/** "約10分" → { pre: "約", n: 10, digits: 0, unit: "分" }。数字が1つでなければ { text } */
function parseBig(big) {
  const m = /^([^\d]*)(\d[\d,]*(?:\.\d+)?)([^\d]*)$/.exec(big);
  if (!m) return { text: big };
  const num = m[2].replaceAll(",", "");
  return {
    pre: m[1].trim(),
    n: Number(num),
    digits: (num.split(".")[1] ?? "").length,
    unit: m[3].trim(),
  };
}

/** 台本の間違いを、直し方がわかる文で返す（空なら問題なし） */
function check(story) {
  if (!story)
    return ["video.story がありません（書き方は scripts/video/README.md）"];
  const errors = [];
  const text = (label, s, max) => {
    if (typeof s !== "string" || !s.trim())
      errors.push(`${label} がありません`);
    else if (len(s) > max)
      errors.push(`${label}「${s}」が長すぎます（全角${max}文字まで）`);
    else if (s.split("*").length % 2 === 0)
      errors.push(`${label}「${s}」の * が閉じていません`);
  };
  const pair = (label, lines, max) => {
    if (!Array.isArray(lines) || lines.length !== 2)
      errors.push(`${label} は2行にしてください`);
    else
      for (const [i, s] of lines.entries())
        text(`${label} の${i + 1}行目`, s, max[i]);
  };
  if (!HOOKS.includes(story.hook?.art))
    errors.push(`hook.art は ${HOOKS.join("・")} のどれかにしてください`);
  pair("hook.lines", story.hook?.lines, [9, 7]);
  pair("title.lines", story.title?.lines, [8, 8]);
  if (story.title?.stamp) text("title.stamp", story.title.stamp, 12);
  if (story.spots?.length !== SPOTS)
    errors.push(`spots は${SPOTS}件にしてください`);
  for (const [i, s] of (story.spots ?? []).entries()) {
    const at = `spots[${i}]`;
    if (!Object.hasOwn(ARTS, s.art ?? ""))
      errors.push(
        `${at}.art は ${Object.keys(ARTS).join("・")} のどれかにしてください`,
      );
    if (!s.resortId && !s.name)
      errors.push(`${at} に resortId か name が必要です`);
    if (!Array.isArray(s.lines) || s.lines.length < 2 || s.lines.length > 4)
      errors.push(`${at}.lines は2〜4行にしてください`);
    for (const [j, l] of (s.lines ?? []).entries())
      text(`${at}.lines[${j}]`, l, 13);
    if (s.big) text(`${at}.big`, s.big, 9);
    if (ARTS[s.art]?.ownBig && !s.big)
      errors.push(`${at}.big がありません（${s.art} の絵に出す文字）`);
    if (
      s.art === "steep" &&
      !(parseBig(s.big ?? "").n > 0 && parseBig(s.big).n < 60)
    )
      errors.push(`${at}.big に斜度（例: "46°"）を書いてください`);
    if (s.stamp) text(`${at}.stamp`, s.stamp, 9);
    if (s.place) text(`${at}.place`, s.place, 10);
    text(`${at}.recap.value`, s.recap?.value, 10);
    text(`${at}.recap.note`, s.recap?.note, 17);
  }
  text("recapTitle", story.recapTitle, 12);
  text("ask", story.ask, 12);
  pair("end", story.end, [9, 11]);
  if (errors.length) return errors;
  const total = timeline(story).total;
  if (total >= MAX_SECONDS)
    errors.push(
      `動画が${total}秒になります。lines を減らして${MAX_SECONDS}秒未満にしてください`,
    );
  return errors;
}

/** 場面ごとの始まりの秒 */
function timeline(story) {
  const round = (n) => Math.round(n * 30) / 30;
  let t = SEC.hook + SEC.title;
  const spots = story.spots.map((s) => {
    const start = round(t);
    t +=
      SEC.first +
      SEC.line * (s.lines.length - 1) +
      (s.lines.length === 2 ? 1 : 0);
    return { start, end: round(t) };
  });
  const recap = round(t);
  const end = round(recap + SEC.recap);
  return {
    title: SEC.hook,
    spots,
    recap,
    end,
    total: Math.round((end + SEC.end) * 10) / 10,
  };
}

module.exports = { ARTS, HOOKS, SEC, check, parseBig, segments, timeline };
