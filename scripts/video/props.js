// 絵の小道具（斜面・駅・ホテル・バス・ゴンドラ・車など）。どれも実在の建物・車両の絵ではない
const {
  W,
  H,
  C,
  clamp,
  lerp,
  prog,
  spring,
  rng,
  shape,
  poly,
  rr,
  circ,
  at,
  grad,
  text,
  width,
  mascot,
  Path2D,
  P,
} = require("./kit");
const G = 1200; // 地面の高さ
const PAL = [
  { hat: "#FF5C7A", scarf: "#fff" },
  { hat: "#12B5A6", scarf: "#FF8A1F" },
  { hat: "#8B5CF6", scarf: "#FFE500" },
];
const pulse = (t, f, a) => Math.sin(t * f) * a;
// ---------- ゲレンデの斜面（右上へ上がる）
function slope(x, bx, by, t, o = {}) {
  const w = o.w || 1500,
    h = o.h || 620;
  const p = new Path2D();
  p.moveTo(bx, by);
  p.bezierCurveTo(
    bx + w * 0.25,
    by - h * 0.06,
    bx + w * 0.45,
    by - h * 0.55,
    bx + w,
    by - h,
  );
  p.lineTo(bx + w + 1400, by - h - 120);
  p.lineTo(bx + w + 1400, by + 6);
  p.closePath();
  x.fillStyle = grad(x, by - h, by, "#fff", "#E4F1FD");
  x.fill(p);
  x.save();
  x.clip(p);
  x.strokeStyle = "#CFE3F6";
  x.lineWidth = 9;
  for (let i = 0; i < 5; i++) {
    x.beginPath();
    x.moveTo(bx + 120 + i * 90, by + 20);
    x.bezierCurveTo(
      bx + w * 0.3 + i * 80,
      by - h * 0.02,
      bx + w * 0.5 + i * 70,
      by - h * 0.45,
      bx + w + i * 60,
      by - h + 40 + i * 20,
    );
    x.stroke();
  }
  x.restore();
  shape(x, p, null, 10);
  const yAt = (k) => {
      const m = 1 - k;
      return (
        by * m ** 3 +
        3 * (by - h * 0.06) * m * m * k +
        3 * (by - h * 0.55) * m * k * k +
        (by - h) * k ** 3
      );
    },
    xAt = (k) => {
      const m = 1 - k;
      return (
        bx * m ** 3 +
        3 * (bx + w * 0.25) * m * m * k +
        3 * (bx + w * 0.45) * m * k * k +
        (bx + w) * k ** 3
      );
    };
  // リフト
  x.strokeStyle = C.line;
  x.lineWidth = 7;
  const lf = o.lift || 250,
    la = [bx + 60, by - lf],
    lb = [bx + w + 100, by - h - lf - 10];
  x.beginPath();
  x.moveTo(...la);
  x.lineTo(...lb);
  x.stroke();
  for (const k of [0.12, 0.5, 0.88]) {
    const px = lerp(la[0], lb[0], k),
      py = lerp(la[1], lb[1], k);
    shape(
      x,
      rr(
        px - 9,
        py - 16,
        18,
        by - py - (by - yAt(clamp((px - bx) / w))) + 40,
        4,
      ),
      "#8FA9C7",
      7,
    );
    shape(x, rr(px - 44, py - 16, 88, 18, 8), C.lemon, 7);
  }
  for (let i = 0; i < 7; i++) {
    const k = (i / 7 + t * 0.045) % 1,
      px = lerp(la[0], lb[0], k),
      py = lerp(la[1], lb[1], k);
    shape(x, `M${px | 0} ${py | 0} L${px | 0} ${(py + 58) | 0}`, null, 6);
    shape(x, rr(px - 34, py + 58, 68, 14, 6), C.blue, 6);
    if (i % 2)
      mascot(x, px, py + 66, {
        h: 78,
        goggles: true,
        shadow: false,
        ...PAL[i % 3],
      });
  }
  return { xAt, yAt };
}
const flag = (x, px, py, t, c) => {
  shape(x, `M${px} ${py} L${px} ${py - 130}`, null, 9);
  const w = Math.sin(t * 7 + px) * 9;
  shape(
    x,
    poly([
      [px, py - 130],
      [px + 78, py - 108 + w],
      [px, py - 78],
    ]),
    c,
    7,
  );
};
function station(x, px, py, name, o = {}) {
  // 駅舎（実在の建物の絵ではない）
  const w = o.w || 640;
  shape(x, rr(px, py - 330, w, 330, 8), "#FFF9EC", 10);
  x.fillStyle = "#E9D9BC";
  x.fillRect(px + 5, py - 60, w - 10, 56);
  shape(
    x,
    poly([
      [px - 50, py - 326],
      [px + 70, py - 470],
      [px + w - 70, py - 470],
      [px + w + 50, py - 326],
    ]),
    C.blue,
    10,
  );
  shape(
    x,
    poly([
      [px - 6, py - 380],
      [px + 70, py - 474],
      [px + w - 70, py - 474],
      [px + w + 6, py - 380],
      [px + w - 90, py - 402],
      [px + w * 0.55, py - 376],
      [px + w * 0.25, py - 404],
    ]),
    "#fff",
    9,
  );
  for (const k of [0.1, 0.72])
    shape(x, rr(px + w * k, py - 210, w * 0.18, 120, 8), "#BFE3FF", 8);
  shape(x, rr(px + w * 0.36, py - 230, w * 0.28, 230, 8), "#3A6CA8", 9);
  shape(x, `M${px + w * 0.5} ${py - 226} L${px + w * 0.5} ${py - 6}`, null, 7);
  x.fillStyle = "rgba(255,242,168,.85)";
  x.fill(rr(px + w * 0.38, py - 212, w * 0.1, 190, 4));
  x.fill(rr(px + w * 0.52, py - 212, w * 0.1, 190, 4));
  shape(x, rr(px + w * 0.18, py - 316, w * 0.64, 74, 12), "#fff", 8);
  text(x, name, px + w / 2, py - 262, 48, C.ink, { max: w * 0.58 });
}
function sky(x, a, b, c) {
  x.fillStyle = grad(x, 0, G, a, b, c);
  x.fillRect(0, 0, W, H);
}
// 無料バス（雪だるまが乗る）。roll は進んだ距離
function drawBus(x, px, py, roll, label = "無料バス", s = 1) {
  at(
    x,
    px,
    py,
    () => {
      x.fillStyle = "rgba(20,41,75,.16)";
      x.fill(circ(0, 2, 330, 20));
      shape(x, rr(-320, -300, 640, 262, 44), C.white, 11);
      x.save();
      x.clip(rr(-320, -300, 640, 262, 44));
      x.fillStyle = C.sky;
      x.fillRect(-330, -128, 660, 100);
      x.fillStyle = C.lemon;
      x.fillRect(-330, -142, 660, 18);
      x.restore();
      for (const a of [-286, -146, -6]) {
        shape(x, rr(a, -262, 122, 106, 18), "#CDEBFF", 8);
      }
      x.save();
      x.clip(rr(-146, -262, 122, 106, 18));
      mascot(x, -85, -94, {
        h: 196,
        eyes: "happy",
        mouth: "open",
        shadow: false,
        look: 0.6,
      });
      x.restore();
      shape(x, rr(-146, -262, 122, 106, 18), null, 8);
      shape(x, rr(140, -262, 150, 200, 18), "#CDEBFF", 8);
      shape(x, rr(-320, -300, 640, 262, 44), null, 11);
      text(x, label, 0, -66, 50, "#fff", { max: 260 });
      shape(x, rr(296, -108, 26, 34, 8), "#FFF3A0", 6);
      for (const w of [-190, 190]) {
        shape(x, circ(w, -34, 48), "#1E293B", 9);
        at(
          x,
          w,
          -34,
          () => {
            shape(x, circ(0, 0, 21), "#DCE7F2", 6);
            shape(x, "M-15 0 L15 0 M0 -15 L0 15", null, 5);
          },
          1,
          roll / 48,
        );
      }
    },
    s,
  );
}
function gondola(x, px, py, _t, inside) {
  shape(x, `M${px} ${py - 250} L${px} ${py - 200}`, null, 12);
  shape(x, rr(px - 34, py - 262, 68, 22, 10), "#5B7390", 7);
  shape(x, rr(px - 130, py - 204, 260, 220, 54), "#fff", 11);
  x.save();
  x.clip(rr(px - 130, py - 204, 260, 220, 54));
  x.fillStyle = C.blue;
  x.fillRect(px - 140, py - 54, 280, 80);
  x.fillStyle = C.lemon;
  x.fillRect(px - 140, py - 66, 280, 14);
  x.restore();
  shape(x, rr(px - 100, py - 176, 200, 112, 26), "#CDEBFF", 8);
  if (inside) {
    x.save();
    x.clip(rr(px - 100, py - 176, 200, 112, 26));
    inside(px, py);
    x.restore();
    shape(x, rr(px - 100, py - 176, 200, 112, 26), null, 8);
  }
  shape(x, rr(px - 130, py - 204, 260, 220, 54), null, 11);
}
const stars = (x, t, n, seed, a = 1, maxY = 1000) => {
  const r = rng(seed);
  for (let i = 0; i < n; i++) {
    const px = r() * W,
      py = r() * maxY,
      s = 2 + r() * r() * 7,
      ph = r() * 6.28;
    x.globalAlpha = a * (0.45 + 0.55 * Math.abs(Math.sin(t * 1.8 + ph)));
    x.fillStyle = i % 7 === 0 ? "#FFF3A0" : "#fff";
    x.fill(circ(px, py, s));
  }
  x.globalAlpha = 1;
};
const steam = (x, px, py, t, n, spread, a = 0.55, hgt = 320, sz = 1) => {
  const r = rng(17);
  for (let i = 0; i < n; i++) {
    const o = r(),
      dx = (r() - 0.5) * spread,
      k = (t * (0.22 + r() * 0.14) + o) % 1;
    x.save();
    x.globalAlpha *= a * Math.sin(k * Math.PI);
    const cx = px + dx + Math.sin(k * 5 + o * 9) * 34,
      cy = py - k * hgt,
      R = (50 + k * 110) * sz,
      g = x.createRadialGradient(cx, cy, 0, cx, cy, R);
    g.addColorStop(0, "rgba(255,255,255,.95)");
    g.addColorStop(1, "rgba(255,255,255,0)");
    x.fillStyle = g;
    x.fill(circ(cx, cy, R));
    x.restore();
  }
};
function hotel(x, px, py, w, h, o = {}) {
  shape(x, rr(px, py - h, w, h, 10), o.col || "#FFF6E3", 11);
  shape(
    x,
    P(
      `M${px - 26} ${py - h + 8} L${px - 14} ${py - h - 36} Q${px + w * 0.3} ${py - h - 60} ${px + w * 0.5} ${py - h - 40} Q${px + w * 0.8} ${py - h - 66} ${px + w + 14} ${py - h - 36} L${px + w + 26} ${py - h + 8} Q${px + w * 0.75} ${py - h + 34} ${px + w * 0.5} ${py - h + 10} Q${px + w * 0.25} ${py - h + 36} ${px - 26} ${py - h + 8}Z`,
    ),
    "#fff",
    9,
  );
  const c = Math.floor((w - 40) / 104),
    r = Math.floor((h - 260) / 104);
  for (let a = 0; a < r; a++)
    for (let b = 0; b < c; b++)
      shape(
        x,
        rr(px + 32 + b * ((w - 40) / c), py - h + 62 + a * 104, 62, 66, 8),
        (a * 3 + b * 5) % 4 ? "#CDEBFF" : "#FFF2A8",
        7,
      );
  const dx = px + (o.door === undefined ? w * 0.5 : o.door);
  shape(x, rr(dx - 92, py - 218, 184, 218, 10), "#22426F", 9);
  const op = (o.open || 0) * 84;
  x.save();
  x.clip(rr(dx - 92, py - 218, 184, 218, 10));
  if (o.inside) o.inside(dx, py);
  for (const s of [-1, 1]) {
    shape(
      x,
      rr(s < 0 ? dx - 92 - op : dx + op, py - 218, 92, 218, 4),
      "#BFE3FF",
      8,
    );
  }
  x.restore();
  shape(x, rr(dx - 92, py - 218, 184, 218, 10), null, 9);
  shape(x, rr(dx - 130, py - 268, 260, 44, 10), C.blue, 8);
  text(x, o.name || "ホテル", dx, py - 233, 34, "#fff", { max: 236 });
  return dx;
}
const skiers = (x, s, t, n, sp = 0.5) => {
  for (let i = 0; i < n; i++) {
    const k = 1 - ((t * sp + i * 0.37) % 1),
      a = Math.atan2(s.yAt(k) - s.yAt(k + 0.02), s.xAt(k) - s.xAt(k + 0.02));
    at(
      x,
      s.xAt(k),
      s.yAt(k) + 14 + i * 8,
      () =>
        mascot(x, 0, 0, {
          h: 122,
          board: true,
          goggles: i % 2 === 0,
          ...PAL[i % 3],
          eyes: "happy",
          mouth: "open",
          armL: 30,
          armR: -60,
          wind: 1,
        }),
      1,
      a - Math.PI,
    );
  }
};
/** 車（雪だるまが運転する） */
function car(x, cx, cy, t, o = {}) {
  at(
    x,
    cx,
    cy,
    () => {
      x.fillStyle = "rgba(8,23,51,.35)";
      x.fill(circ(0, 0, 290, 22));
      shape(
        x,
        "M-150 -170 Q-128 -300 -60 -304 L70 -304 Q120 -300 168 -170Z",
        "#BFE3FF",
        11,
        "#0A1D3F",
      );
      x.save();
      x.clip(P("M-150 -170 Q-128 -300 -60 -304 L70 -304 Q120 -300 168 -170Z"));
      mascot(x, 14, -62, {
        h: 262,
        eyes: o.scared ? "wide" : o.eyes || "open",
        mouth: o.scared ? "o" : o.mouth || "cat",
        shadow: false,
        look: 0.7,
        head: pulse(t, 23, 0.03),
      });
      x.restore();
      shape(
        x,
        "M-150 -170 Q-128 -300 -60 -304 L70 -304 Q120 -300 168 -170Z",
        null,
        14,
        "#0A1D3F",
      );
      shape(
        x,
        "M-268 -40 L-262 -130 Q-256 -172 -210 -176 L170 -176 Q250 -166 268 -120 L274 -40 Q272 -26 254 -26 L-250 -26 Q-268 -26 -268 -40Z",
        C.pink,
        11,
        "#0A1D3F",
      );
      shape(x, rr(236, -132, 38, 40, 12), "#FFF3A0", 8, "#0A1D3F");
      shape(x, rr(-268, -132, 24, 40, 10), "#FFB3C0", 8, "#0A1D3F");
      shape(x, "M-150 -304 Q-40 -350 90 -306 Z", "#fff", 9, "#0A1D3F");
      shape(x, "M20 -168 L20 -34 M-40 -128 L-8 -128", null, 7, "#0A1D3F");
      for (const w of [-160, 165]) {
        shape(x, circ(w, -26, 54), "#1E293B", 9, "#0A1D3F");
        at(
          x,
          w,
          -26,
          () => {
            shape(x, circ(0, 0, 26), "#C9D6E6", 6, "#0A1D3F");
            shape(x, "M-18 0 L18 0 M0 -18 L0 18", null, 6, "#5B7390");
          },
          1,
          t * 22,
        );
      }
    },
    o.s || 1.12,
    o.rot || 0,
  );
}
/** 大きな数字。big は story.js の parseBig の結果 */
function bigNumber(x, u, a, end, big, o = {}) {
  if (u < a || u > end) return;
  const k = spring(u, a, 2.4, 8),
    ink = o.dark ? "#fff" : C.ink,
    ol = o.dark ? C.night : "#fff",
    hi = o.dark ? C.lemon : C.blue;
  x.save();
  x.globalAlpha = clamp((u - a) / 0.08) * (1 - prog(u, end - 0.12, 0.12));
  if (big.text) {
    at(
      x,
      500,
      720,
      () => text(x, big.text, 0, 0, 170, hi, { stroke: ol, sw: 40, max: 820 }),
      lerp(0.6, 1, k),
    );
    x.restore();
    return;
  }
  const dur = o.count || 0.9,
    e = 1 - (1 - prog(u, a + 0.05, dur)) ** 3,
    fmt = (v) =>
      v.toLocaleString("en-US", {
        minimumFractionDigits: big.digits,
        maximumFractionDigits: big.digits,
      });
  const now = fmt(
      e >= 1
        ? big.n
        : Math.floor(big.n * e * 10 ** big.digits) / 10 ** big.digits,
    ),
    full = fmt(big.n);
  const p = big.pre ? width(x, big.pre, 88) + 16 : 0,
    us = big.unit === "°" ? 220 : 116,
    c = big.unit ? width(x, big.unit, us) + 20 : 0;
  let size = o.size || 280;
  const nw = Math.min(width(x, full, size), 800 - p - c);
  size *= nw / width(x, full, size);
  const bump = u > a + dur ? 1 + 0.1 * Math.exp(-(u - a - dur) * 9) : 1;
  at(
    x,
    ...(o.at || [500, 742]),
    () => {
      let q = -(p + nw + c) / 2;
      if (big.pre)
        text(x, big.pre, q, 0, 88, ink, { align: "left", stroke: ol, sw: 26 });
      q += p;
      text(x, now, q + nw / 2, 0, size, hi, { stroke: ol, sw: 40 });
      q += nw + 20;
      if (big.unit)
        text(x, big.unit, q, 0, us, ink, { align: "left", stroke: ol, sw: 26 });
    },
    lerp(0.6, 1, k) * bump,
  );
  x.restore();
}
module.exports = {
  G,
  PAL,
  pulse,
  slope,
  flag,
  station,
  sky,
  bus: drawBus,
  gondola,
  stars,
  steam,
  hotel,
  skiers,
  car,
  bigNumber,
};
