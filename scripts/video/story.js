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
  park: { bigAt: { at: [500, 625], size: 180 }, stampAt: [310, 580] },
  ollie: {},
  press: {},
  spin: {},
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

/** lines の1行。文だけなら文字列、数字やはんこを付けるなら { text, big } か { text, stamp } */
const lineOf = (l) => (typeof l === "string" ? { text: l } : (l ?? {}));

/** 文に出てくる「数字＋単位」（"約3時間20分" はひとまとめ）→ [["時間", "3時間20分"], ...] */
const amounts = (s) =>
  [
    ...(s ?? "")
      .replaceAll(/[*,]/g, "")
      .matchAll(
        /(\d+時間(?:\d+分)?|\d+分)|(\d+(?:\.\d+)?)(cm|km|m|円|°|度|本|か所)/g,
      ),
  ].map((m) =>
    m[1]
      ? ["時間", m[1]]
      : [m[3].replace("度", "°"), `${m[2]}${m[3]}`.replace("度", "°")],
  );
const TRAVEL = /(車|新幹線|バス)で|歩いて|徒歩|から.*((?<!駐)車|新幹線|バス)/;

/** 1件の中で、字幕・数字・はんこ・まとめが食い違っていないか */
function checkMatch(at, spot) {
  const errors = [];
  const lines = spot.lines.map(lineOf);
  const shown = new Set(); // これまでの行に出た数字
  const labeled = new Set(); // これまでに大きな数字・はんこで出した数字
  for (const [j, l] of lines.entries()) {
    const label = `${at}.lines[${j}]「${l.text}」`;
    const inText = amounts(l.text);
    const inLabel = amounts(l.big ?? l.stamp);
    if (
      TRAVEL.test(l.text.replaceAll("*", "")) &&
      ![...inText, ...inLabel].some(([u]) => u === "時間")
    )
      errors.push(
        `${label} は移動の話なのに、所要時間が一緒に出ません。big に時間を書くか、確かめられないときは言い方を変えてください`,
      );
    for (const [unit, v] of inLabel) {
      const same = inText.filter(([u]) => u === unit);
      if (same.length && !same.some(([, w]) => w === v))
        errors.push(
          `${label} の数字と、一緒に出る「${l.big ?? l.stamp}」が違います`,
        );
      if (labeled.has(v))
        errors.push(
          `${label} と一緒に出る「${l.big ?? l.stamp}」は、前の行で出した数字です。この行の内容に合うものにしてください`,
        );
      labeled.add(v);
    }
    for (const [, v] of [...inText, ...inLabel]) shown.add(v);
  }
  const { value, note } = spot.recap;
  for (const [unit, v] of [
    ...amounts(value),
    ...amounts(note).filter(([u]) => u === "時間"),
  ])
    if (!shown.has(v))
      errors.push(
        `${at}.recap の「${v}」が、紹介の場面（lines）に出てきません（${unit}の数字は先に見せてください）`,
      );
  return errors;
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
    const before = errors.length;
    for (const [j, line] of (Array.isArray(s.lines) ? s.lines : []).entries()) {
      const l = lineOf(line);
      text(`${at}.lines[${j}]`, l.text, 13);
      if (l.big) text(`${at}.lines[${j}].big`, l.big, 9);
      if (l.stamp) text(`${at}.lines[${j}].stamp`, l.stamp, 9);
      if (l.big && l.stamp)
        errors.push(
          `${at}.lines[${j}] は big か stamp のどちらか1つにしてください`,
        );
      if (j === 0 && (l.big || l.stamp))
        errors.push(
          `${at}.lines[0] は名前だけにしてください（big・stamp は2行目から）`,
        );
    }
    if (s.big || s.stamp)
      errors.push(
        `${at} の big・stamp は、一緒に出す行（lines の中）に書いてください`,
      );
    const main = lineOf(s.lines?.[1]).big;
    if (ARTS[s.art]?.ownBig && !main)
      errors.push(`${at}.lines[1].big がありません（${s.art} の絵に出す文字）`);
    if (
      s.art === "steep" &&
      !(main && parseBig(main).n > 0 && parseBig(main).n < 60)
    )
      errors.push(`${at}.lines[1].big に斜度（例: "46°"）を書いてください`);
    if (s.place) text(`${at}.place`, s.place, 10);
    text(`${at}.recap.value`, s.recap?.value, 10);
    text(`${at}.recap.note`, s.recap?.note, 17);
    if (errors.length === before) errors.push(...checkMatch(at, s));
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

module.exports = {
  ARTS,
  HOOKS,
  SEC,
  check,
  lineOf,
  parseBig,
  segments,
  timeline,
};
