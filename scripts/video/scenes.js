/** 台本（video.story）と秒数から、時刻 t の1コマを描く */
const {
  W,
  H,
  C,
  clamp,
  lerp,
  prog,
  eo,
  spring,
  shape,
  poly,
  rr,
  at,
  grad,
  text,
  mascot,
  mountains,
  tree,
  cloud,
  snowfall,
  ground,
  caption,
  stamp,
  sign,
  snowIris,
} = require("./kit");
const {
  G,
  PAL,
  pulse,
  slope,
  skiers,
  bus,
  gondola,
  car,
  bigNumber,
} = require("./props");
const hooks = require("./hooks");
const arts = require("./arts");
const { ARTS, SEC, lineOf, parseBig, segments, timeline } = require("./story");

const IRIS = 0.62,
  LEAD = 0.1; // 切り替えの長さと、切り替えの秒より先に始める分

function hook(x, t, story) {
  hooks[story.hook.art](x, t);
  const [l1, l2] = story.hook.lines,
    shake = t < 0.4 ? Math.sin(t * 80) * 4 : 0;
  at(
    x,
    500 + shake,
    380,
    () =>
      text(x, l1, 0, 0, 128, "#fff", { stroke: "#0B1E42", sw: 26, max: 850 }),
    lerp(1.1, 1, eo(prog(t, 0, 0.28))),
  );
  if (t > 0.35)
    at(
      x,
      500,
      566,
      () =>
        text(x, l2, 0, 0, 148, C.lemon, {
          stroke: "#0B1E42",
          sw: 28,
          max: 850,
        }),
      lerp(0.7, 1, spring(t, 0.35, 2.6, 8)),
    );
}
function title(x, t, story, t0) {
  const u = t - t0;
  x.fillStyle = grad(x, 0, G, "#1E86EE", "#7CC4FF", "#E3F3FF");
  x.fillRect(0, 0, W, H);
  cloud(x, 180 + u * 12, 740, 1);
  cloud(x, 930 + u * 16, 820, 0.8);
  mountains(x, G, 90, 23, 470, 430, "#8EC3F2", "#fff");
  const s = slope(x, 300, G, t, { w: 980, h: 440, lift: 270 });
  for (const [px, h] of [
    [60, 280],
    [190, 220],
  ])
    tree(x, px, G + 4, h);
  skiers(x, s, t, 3, 0.42);
  ground(x, G + 20, C.snow, 0);
  const k = eo(prog(u, 0.1, 0.75)),
    hop = u > 0.85 ? Math.abs(Math.sin((u - 0.85) * 6.2)) * 90 : 0;
  mascot(x, lerp(-300, 500, k), 1450 - hop, {
    h: 440,
    board: true,
    eyes: "happy",
    mouth: "open",
    armL: 30 + pulse(t, 15, 14),
    armR: -100 + pulse(t, 15, 14),
    rot: (1 - k) * 0.16,
    wind: 1 - k * 0.8,
    sq: u > 0.85 && hop < 12 ? 0.94 : 1.01,
  });
  snowfall(x, t, { n: 50, wind: 60 });
  const [l1, l2] = story.title.lines;
  if (u > 0.3)
    at(
      x,
      500,
      410,
      () =>
        text(x, l1, 0, 0, 128, "#fff", { stroke: C.blue, sw: 30, max: 850 }),
      lerp(0.7, 1, spring(u, 0.3, 2.4, 8)),
    );
  if (u > 0.6)
    at(
      x,
      500,
      604,
      () =>
        text(x, l2, 0, 0, 138, C.lemon, { stroke: C.ink, sw: 30, max: 850 }),
      lerp(0.7, 1, spring(u, 0.6, 2.4, 8)),
    );
  if (story.title.stamp)
    stamp(
      x,
      t,
      t0 + 0.95,
      story.title.stamp,
      500,
      210,
      58,
      -0.03,
      C.white,
      C.blue,
    );
}
function spotScene(x, t, spot, i, { start, end }) {
  const u = t - start,
    d = end - start,
    n = spot.lines.length,
    a = SEC.first,
    each = (d - a) / (n - 1),
    b = a + each * (n - 2),
    art = ARTS[spot.art],
    lines = spot.lines.map(lineOf),
    main = lines[1].big;
  arts[spot.art](x, {
    t,
    u,
    a,
    b,
    d,
    spot,
    main,
    big: main ? parseBig(main) : null,
  });
  // 数字とはんこは、書かれた行の字幕と同じ間だけ出す（ほかの行の話と混ざらない）
  lines.forEach((l, j) => {
    const from = a + each * (j - 1);
    const to = j === n - 1 ? 99 : from + each;
    if (l.big && !(art.ownBig && j === 1))
      bigNumber(x, u, from, to, parseBig(l.big), {
        dark: art.dark,
        ...art.bigAt,
        count: Math.min(1, each * 0.55),
      });
    if (l.stamp) {
      const [px, py] = art.stampAt ?? [500, 590];
      stamp(x, u, from + 0.15, l.stamp, px, py, 84, -0.05, C.pink, "#fff", to);
    }
  });
  sign(x, t, start + 0.12, end + 0.25, i + 1, spot.name, spot.sub);
  const o = art.dark ? { dark: true, stroke: C.night } : { stroke: "#fff" };
  lines.forEach((l, j) => {
    caption(
      x,
      u,
      j ? a + each * (j - 1) : 0.2,
      j === n - 1 ? d + 0.3 : j ? a + each * j : a,
      segments(l.text),
      o,
    );
  });
}
/** まとめの行の左に出す小さな絵 */
const ICONS = {
  bus: (x, t) => bus(x, 0, 62, t * 60, "", 0.32),
  car: (x, t) => car(x, 0, 60, t, { s: 0.4, eyes: "happy", mouth: "open" }),
  gondola: (x, t) =>
    at(
      x,
      0,
      62,
      () =>
        gondola(x, 0, 0, t, (a, b) =>
          mascot(x, a, b + 24, { h: 200, eyes: "happy", shadow: false }),
        ),
      0.62,
    ),
};
function recap(x, t, story, t0, t1) {
  x.fillStyle = grad(x, 0, H, "#F7FBFF", "#E2F0FD");
  x.fillRect(0, 0, W, H);
  mountains(x, 1960, 80, 61, 520, 560, "#D6E8F9", "#fff");
  snowfall(x, t, { n: 40, color: "#CFE3F6" });
  at(
    x,
    500,
    268,
    () => text(x, story.recapTitle, 0, 0, 84, C.ink, { max: 850 }),
    lerp(0.8, 1, spring(t, t0 + 0.1, 2.4, 9)),
  );
  story.spots.forEach((s, i) => {
    const b = t0 + 0.28 + i * 0.26,
      k = spring(t, b, 2, 8),
      y = 352 + i * 286;
    if (t < b) return;
    x.save();
    x.globalAlpha = clamp((t - b) / 0.08);
    x.translate((1 - k) * 120, 0);
    const card = rr(66, y, 868, 246, 60);
    x.fillStyle = "rgba(20,41,75,.10)";
    x.fill(rr(70, y + 12, 860, 246, 60));
    shape(x, card, "#fff", 9);
    x.save();
    x.clip(card);
    x.fillStyle = [C.sky, "#FF8A5C", "#7C6BE8"][i];
    x.fillRect(66, y, 236, 246);
    x.restore();
    shape(x, `M302 ${y} L302 ${y + 246}`, null, 9);
    shape(x, card, null, 9);
    at(x, 184, y + 134, () =>
      ICONS[s.art]
        ? ICONS[s.art](x, t)
        : mascot(x, 0, 74, {
            h: 156,
            board: i !== 1,
            goggles: i === 0,
            eyes: "happy",
            mouth: "open",
            armL: 30,
            armR: -90 + pulse(t, 12, 12),
            shadow: false,
            ...(i ? PAL[i] : {}),
          }),
    );
    text(x, s.short || s.name, 332, y + 68, 44, "#5B7390", {
      align: "left",
      max: 560,
    });
    text(x, s.recap.value, 332, y + 146, 68, C.blue, {
      align: "left",
      max: 560,
    });
    text(x, s.recap.note, 332, y + 206, 38, C.ink, {
      align: "left",
      font: "SeedB",
      max: 560,
    });
    x.restore();
  });
  caption(x, t, t0 + 1.15, t1 + 0.3, segments(story.ask), {
    y: 1390,
    size: 108,
  });
}
/** しめ。サイトの記事ページにも同じ動画が載るので、「プロフィールのリンクから」とは書かない */
function ending(x, t, story, t0, note) {
  const u = t - t0;
  x.fillStyle = grad(x, 0, H, "#0A74DA", "#2E93F5");
  x.fillRect(0, 0, W, H);
  x.save();
  x.globalAlpha = 0.16;
  mountains(x, 1960, 60, 33, 560, 900, "#fff", "#fff");
  x.restore();
  snowfall(x, t, { n: 60, alpha: 0.8 });
  const k = spring(u, 0.4, 1, 7.5);
  // スマホ：営業状況（スキー場の名前は入れない見本）
  at(
    x,
    340,
    lerp(1500, 512, k),
    () => {
      x.fillStyle = "rgba(8,35,80,.28)";
      x.fill(rr(-224, 22, 470, 760, 62));
      shape(x, rr(-235, 0, 470, 760, 62), "#14294B", 0);
      shape(x, rr(-213, 22, 426, 716, 44), "#F2F8FF", 0);
      x.fillStyle = C.blue;
      x.fill(rr(-213, 22, 426, 112, [44, 44, 0, 0]));
      shape(x, rr(-184, 52, 56, 56, 14), "#fff", 0);
      shape(
        x,
        poly([
          [-176, 98],
          [-158, 68],
          [-148, 82],
          [-142, 74],
          [-134, 98],
        ]),
        C.blue,
        0,
      );
      text(x, "SNOWLINE", -112, 96, 42, "#fff", { align: "left" });
      text(x, "営業状況", -184, 188, 34, C.ink, { align: "left" });
      [
        [190, "営業中", "#19B870"],
        [140, "営業中", "#19B870"],
        [170, "お休み", "#8FA3BA"],
        [120, "営業中", "#19B870"],
      ].forEach(([w, s, c], i) => {
        const q = eo(prog(u, 0.75 + i * 0.13, 0.25)),
          y = 212 + i * 126;
        x.save();
        x.globalAlpha *= q;
        x.translate((1 - q) * 50, 0);
        shape(x, rr(-190, y, 380, 108, 22), "#fff", 5, "#D5E4F3");
        x.fillStyle = "#C5D6E8";
        x.fill(rr(-164, y + 28, w, 20, 10));
        x.fillStyle = "#E0EAF4";
        x.fill(rr(-164, y + 62, w * 0.6, 16, 8));
        x.fillStyle = c;
        x.fill(rr(44, y + 28, 128, 52, 26));
        text(x, s, 108, y + 65, 32, "#fff");
        x.restore();
      });
    },
    1,
    lerp(0.12, -0.035, k),
  );
  const [l1, l2] = story.end;
  at(
    x,
    500,
    282,
    () => text(x, l1, 0, 0, 92, "#fff", { max: 860 }),
    lerp(0.7, 1, spring(u, 0.12, 2.4, 9)),
  );
  if (u > 0.3)
    at(
      x,
      500,
      430,
      () => text(x, l2, 0, 0, 112, C.lemon, { max: 860 }),
      lerp(0.7, 1, spring(u, 0.38, 2.4, 9)),
    );
  mascot(x, 742, 1262, {
    h: lerp(200, 520, spring(u, 0.6, 1.8, 7)),
    eyes: u % 1.6 > 1.48 ? "close" : "open",
    mouth: "open",
    armL: 34 + Math.sin(t * 11) * 22,
    armR: 0,
    head: Math.sin(t * 3) * 0.03,
    look: -0.3,
  });
  if (u > 0.95)
    at(
      x,
      500,
      1366,
      () => {
        x.fillStyle = "rgba(8,35,80,.25)";
        x.fill(rr(-400, -62, 806, 146, 73));
        shape(x, rr(-403, -74, 806, 146, 73), C.lemon, 0);
        text(x, "スキー場さがしは SNOWLINE", 0, 22, 64, C.ink, { max: 710 });
      },
      spring(u, 0.95, 2.4, 8) * (1 + Math.sin(u * 6) * 0.012),
    );
  if (u > 1.2) {
    x.globalAlpha = 0.9 * prog(u, 1.2, 0.3);
    text(x, note, 500, 1484, 33, "#fff", { font: "SeedB" });
    x.globalAlpha = 1;
  }
}

/** 動画の最後に出す「いつの情報か」 */
function sourceNote(spec) {
  const [y, m, d] = (spec.asOf ?? spec.date).split("-").map(Number),
    day = `${y}年${m}月${d}日`;
  return spec.video.story.spots.every((s) => s.resortId)
    ? `${day}に各公式サイトで確認`
    : `${day}時点の情報`;
}
/** spec → { draw(x, t), T }。場面の境目では、雪玉が丸く開いて次の場面が見える */
function build(spec) {
  const story = spec.video.story,
    T = timeline(story),
    note = sourceNote(spec);
  const plan = [
    [0, (x, t) => hook(x, t, story)],
    [T.title, (x, t) => title(x, t, story, T.title)],
    ...story.spots.map((s, i) => [
      T.spots[i].start,
      (x, t) => spotScene(x, t, s, i, T.spots[i]),
    ]),
    [T.recap, (x, t) => recap(x, t, story, T.recap, T.end)],
    [T.end, (x, t) => ending(x, t, story, T.end, note)],
  ];
  const from = [
    [500, 1200],
    [500, 1200],
    [500, 1080],
    [560, 1080],
    [500, 1000],
    [500, 1000],
  ]; // 雪玉が開き始める位置
  return {
    T,
    draw(x, t) {
      x.setTransform(1, 0, 0, 1, 0, 0);
      x.globalAlpha = 1;
      x.setLineDash([]);
      x.lineCap = x.lineJoin = "round";
      for (let i = 1; i < plan.length; i++) {
        const k = (t - (plan[i][0] - LEAD)) / IRIS;
        if (k <= 0 || k >= 1) continue;
        x.save();
        plan[i - 1][1](x, t);
        x.restore();
        x.save();
        snowIris(x, k, ...from[i - 1], () => plan[i][1](x, t));
        x.restore();
        return;
      }
      plan.findLast(([s]) => t >= s)[1](x, t);
    },
  };
}
module.exports = { build };
