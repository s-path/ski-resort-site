// 動画の描画の共通部品（色・動き・文字・雪だるま・背景・場面の切り替え）
const { createCanvas, GlobalFonts, Path2D } = require("@napi-rs/canvas");
const path = require("node:path");
const FD = path.dirname(
  require.resolve("@expo-google-fonts/line-seed-jp/package.json"),
);
GlobalFonts.registerFromPath(
  `${FD}/800ExtraBold/LINESeedJP_800ExtraBold.ttf`,
  "SeedX",
);
GlobalFonts.registerFromPath(`${FD}/700Bold/LINESeedJP_700Bold.ttf`, "SeedB");
const W = 1080,
  H = 1920;
const C = {
  ink: "#14294B",
  line: "#2A5B96",
  blue: "#0A74DA",
  sky: "#2E93F5",
  lemon: "#FFE500",
  white: "#fff",
  snow: "#F6FAFF",
  shade: "#D3E6F8",
  grey: "#8FA3BA",
  pale: "#E8F3FE",
  pink: "#FF5C7A",
  night: "#0E2348",
};
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a, b, k) => a + (b - a) * k;
const prog = (t, a, d) => clamp((t - a) / d);
const eo = (k) => 1 - (1 - k) ** 3;
const eo5 = (k) => 1 - (1 - k) ** 5;
const eio = (k) => (k < 0.5 ? 4 * k * k * k : 1 - (-2 * k + 2) ** 3 / 2);
const ei = (k) => k * k * k;
// ばね（0→1、少し行き過ぎて戻る）
const spring = (t, a, f = 2.6, z = 5.5) => {
  const x = t - a;
  return x <= 0 ? 0 : 1 - Math.exp(-z * x) * Math.cos(2 * Math.PI * f * x);
};
const rng = (seed) => {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
};
const PC = new Map();
/** SVG のパス。同じ文字列は使い回す */
const P = (d) => {
  if (!PC.has(d)) PC.set(d, new Path2D(d));
  return PC.get(d);
};
function shape(x, d, fill, lw = 9, stroke = C.line) {
  const p = typeof d === "string" ? P(d) : d;
  if (fill) {
    x.fillStyle = fill;
    x.fill(p);
  }
  if (lw) {
    x.strokeStyle = stroke;
    x.lineWidth = lw;
    x.lineJoin = x.lineCap = "round";
    x.stroke(p);
  }
}
const poly = (pts, close = true) => {
  const p = new Path2D();
  for (const [i, [a, b]] of pts.entries())
    if (i) p.lineTo(a, b);
    else p.moveTo(a, b);
  if (close) p.closePath();
  return p;
};
const rr = (a, b, w, h, r) => {
  const p = new Path2D();
  p.roundRect(a, b, w, h, r);
  return p;
};
const circ = (a, b, r, ry = r) => {
  const p = new Path2D();
  p.ellipse(a, b, r, ry, 0, 0, 7);
  return p;
};
const at = (x, tx, ty, fn, s = 1, rot = 0, sy = s) => {
  x.save();
  x.translate(tx, ty);
  if (rot) x.rotate(rot);
  x.scale(s, sy);
  fn();
  x.restore();
};
const grad = (x, y0, y1, ...cs) => {
  const g = x.createLinearGradient(0, y0, 0, y1);
  for (const [i, c] of cs.entries()) g.addColorStop(i / (cs.length - 1), c);
  return g;
};
const font = (x, s, f = "SeedX") => (x.font = `${s}px ${f}`);
function text(x, s, px, py, size, fill, o = {}) {
  font(x, size, o.font || "SeedX");
  x.textAlign = o.align || "center";
  x.textBaseline = o.base || "alphabetic";
  if (o.max) {
    const w = x.measureText(s).width;
    if (w > o.max) {
      size *= o.max / w;
      font(x, size, o.font || "SeedX");
    }
  }
  if (o.stroke) {
    x.strokeStyle = o.stroke;
    x.lineWidth = o.sw || 18;
    x.lineJoin = "round";
    x.strokeText(s, px, py);
  }
  x.fillStyle = fill;
  x.fillText(s, px, py);
  return size;
}
const width = (x, s, size, f = "SeedX") => {
  font(x, size, f);
  return x.measureText(s).width;
};

// ---- 雪だるま（assets/mascot の原画を、動かせる部品に分けたもの）
const SNOWG = (x, cx, cy, r) => {
  const g = x.createRadialGradient(
    cx - r * 0.2,
    cy - r * 0.4,
    0,
    cx,
    cy,
    r * 1.25,
  );
  g.addColorStop(0, "#fff");
  g.addColorStop(0.62, "#fff");
  g.addColorStop(1, "#CFE6FA");
  return g;
};
const HATG = (x, a, b) => grad(x, a, b, "#2E93F5", "#0A74DA");
function mitt(x, tx, ty, r, sx) {
  at(
    x,
    tx,
    ty,
    () => {
      x.scale(sx, 1);
      shape(
        x,
        "M-34 26 L-36 -14 Q-36 -58 2 -58 Q36 -58 36 -18 L34 26Z",
        HATG(x, -58, 26),
        11,
      );
      shape(x, "M32 -10 Q62 -34 66 -8 Q66 14 34 18", "#0A74DA", 11);
      shape(x, rr(-44, 18, 88, 28, 14), "#fff", 11);
    },
    1,
    (r * Math.PI) / 180,
  );
}
function arm(x, d) {
  x.lineCap = "round";
  const p = P(d);
  x.strokeStyle = C.line;
  x.lineWidth = 72;
  x.stroke(p);
  x.strokeStyle = "#F1F8FF";
  x.lineWidth = 50;
  x.stroke(p);
}
/** o: h 高さ, armL/armR 角度, foot 歩きの位相, look 顔の向き(-1..1), eyes open|happy|wide|close, goggles bool(かける), mouth cat|open|o, board, rot, sq つぶれ, flip */
function mascot(x, px, py, o = {}) {
  const s = (o.h || 400) / 745,
    sq = o.sq || 1;
  x.save();
  x.translate(px, py);
  x.rotate(o.rot || 0);
  x.scale((o.flip ? -1 : 1) * s * (2 - sq), s * sq);
  x.translate(-400, -(o.board ? 868 : 838));
  if (o.shadow !== false && !o.board) {
    x.fillStyle = "rgba(42,91,150,.18)";
    x.fill(circ(400, 838, 220, 20));
  }
  const SC = o.scarf || C.lemon,
    HT = o.hat || null,
    HG = (y0, y1) => (HT ? HT : HATG(x, y0, y1));
  const f = o.foot || 0,
    fl = o.foot === undefined ? 0 : 1,
    L = (o.look || 0) * 26;
  // 左手（奥）
  const aL = ((o.armL || 0) * Math.PI) / 180,
    aR = ((o.armR || 0) * Math.PI) / 180;
  x.save();
  x.translate(262, 612);
  x.rotate(aL);
  x.translate(-262, -612);
  arm(x, "M256 612 Q214 594 194 566");
  mitt(x, 170, 532, -34, -1);
  x.restore();
  x.save();
  x.translate(546, 618);
  x.rotate(aR);
  x.translate(-546, -618);
  arm(x, "M546 618 Q584 632 602 658");
  mitt(x, 624, 692, 148, -1);
  x.restore();
  if (o.board) {
    shape(
      x,
      "M92 812 Q104 788 150 806 Q400 850 650 806 Q696 788 708 812 Q712 836 664 850 Q400 890 136 850 Q88 836 92 812Z",
      C.blue,
      11,
    );
    shape(x, "M176 834 Q400 872 624 834", null, 13, C.lemon);
  }
  const boot = o.board ? C.lemon : C.blue;
  if (!o.board) {
    shape(
      x,
      circ(318, 808 - Math.max(0, Math.sin(f)) * 34 * fl, 66, 30),
      boot,
      11,
    );
    shape(
      x,
      circ(482, 808 - Math.max(0, -Math.sin(f)) * 34 * fl, 66, 30),
      boot,
      11,
    );
  }
  shape(x, circ(400, 655, 184, 166), SNOWG(x, 400, 655, 180), 11);
  x.fillStyle = C.blue;
  x.fill(circ(400 + L, 650, 15));
  x.fill(circ(400 + L, 712, 15));
  x.fillStyle = "#fff";
  x.fill(circ(395 + L, 645, 4));
  x.fill(circ(395 + L, 707, 4));
  if (o.board) {
    shape(x, circ(318, 798, 66, 30), boot, 11);
    shape(x, circ(482, 798, 66, 30), boot, 11);
  }
  // マフラー
  const sw = o.wind || 0;
  x.save();
  x.translate(500, 560);
  x.rotate(-sw * 1.35);
  x.translate(-500, -560);
  x.translate(-15, 0);
  shape(
    x,
    "M486 552 L554 540 Q578 610 566 690 L494 694 Q506 620 486 552Z",
    SC,
    11,
  );
  shape(x, "M503 636 L570 630 M503 662 L569 657", null, 13, C.blue);
  x.restore();
  x.save();
  x.translate(400, 0);
  x.scale(0.855, 1);
  x.translate(-400, 0);
  shape(
    x,
    "M232 494 Q400 582 568 494 Q592 520 574 556 Q400 640 226 556 Q208 520 232 494Z",
    SC,
    11,
  );
  x.globalAlpha *= 0.75;
  shape(x, "M262 548 Q400 606 538 548", null, 9, "#fff");
  x.restore();
  // 頭
  x.save();
  x.translate(400, 520);
  x.rotate(o.head || 0);
  x.translate(-400, -520);
  shape(x, circ(400, 345, 212, 182), SNOWG(x, 400, 345, 200), 11);
  const g = o.goggles;
  x.save();
  x.translate(L, 16);
  x.save();
  x.globalAlpha *= 0.75;
  x.fillStyle = "#FF9DB0";
  x.fill(circ(282, g ? 436 : 422, 31, 19));
  x.fill(circ(518, g ? 436 : 422, 31, 19));
  x.restore();
  if (!g) {
    const e = o.eyes || "open";
    if (e === "happy")
      shape(
        x,
        "M294 388 Q318 356 342 388 M458 388 Q482 356 506 388",
        null,
        11,
        "#1E293B",
      );
    else if (e === "close")
      shape(x, "M296 384 L340 384 M460 384 L504 384", null, 11, "#1E293B");
    else {
      const k = e === "wide" ? 1.35 : 1;
      for (const c of [318, 482]) {
        x.fillStyle = e === "wide" ? "#fff" : "#1E293B";
        if (e === "wide") {
          shape(x, circ(c, 380, 30, 34), "#fff", 9, "#1E293B");
          x.fillStyle = "#1E293B";
          x.fill(circ(c, 382, 10, 13));
        } else {
          x.fill(circ(c, 383, 19 * k, 25 * k));
          x.fillStyle = "#fff";
          x.fill(circ(c + 6, 373, 8));
          x.fill(circ(c - 6, 393, 4));
        }
      }
    }
  }
  shape(x, circ(400, 405, 19, 14), "#FF9A3D", 5, "#D9731A");
  const m = o.mouth || "cat";
  if (m === "cat")
    shape(x, "M366 432 Q383 452 400 434 Q417 452 434 432", null, 9, "#1E293B");
  else if (m === "o") shape(x, circ(400, 450, 20, 22), "#B63A55", 9, "#1E293B");
  else {
    shape(
      x,
      "M362 430 Q400 440 438 430 Q434 476 400 476 Q366 476 362 430Z",
      "#B63A55",
      9,
      "#1E293B",
    );
    x.fillStyle = "#FF9DB0";
    x.fill(P("M378 464 Q400 448 422 464 Q412 472 400 472 Q388 472 378 464Z"));
  }
  x.restore();
  if (g) {
    shape(
      x,
      "M201 268 C201 178 288 106 400 106 C512 106 599 178 599 268 Q400 212 201 268Z",
      HG(106, 268),
      11,
    );
    shape(
      x,
      "M330 140 L300 205 M400 128 L400 190 M470 140 L500 205",
      null,
      7,
      "#0A5DB2",
    );
    shape(
      x,
      "M207 230 Q400 166 593 230 Q599 232 599 239 L601 294 Q400 230 199 294 L201 239 Q201 232 207 230Z",
      HT || C.blue,
      11,
    );
  } else {
    shape(
      x,
      "M200 268 Q196 118 400 114 Q604 118 600 268 Q400 212 200 268Z",
      HG(114, 268),
      11,
    );
    shape(
      x,
      "M330 140 L300 205 M400 128 L400 190 M470 140 L500 205",
      null,
      7,
      "#0A5DB2",
    );
  }
  x.save();
  x.translate(400 + L * 0.7, g ? 314.5 : 242.5);
  x.scale(1.6, 1.88);
  x.translate(-400, -246);
  shape(
    x,
    "M288.5 219 Q400 177 511.5 219 Q531.5 226.5 532.5 246 L536 276 Q535 302 507 304 L462 307 Q438 308 426 291 Q400 262 374 291 Q362 308 338 307 L293 304 Q265 302 264 276 L267.5 246 Q268.5 226.5 288.5 219Z",
    "#fff",
    6.3,
  );
  const lg = x.createLinearGradient(283, 215, 517, 290);
  lg.addColorStop(0, "#BDEBFF");
  lg.addColorStop(0.55, "#5CC4F5");
  lg.addColorStop(1, "#2E93F5");
  x.fillStyle = lg;
  x.fill(
    P(
      "M301 235 Q400 195 499 235 Q513 240.7 514 253 L517 271 Q515 287 498 288 L460 290 Q446 290 438 279 Q400 240 362 279 Q354 290 340 290 L302 288 Q285 287 283 271 L286 253 Q287 240.7 301 235Z",
    ),
  );
  x.save();
  x.globalAlpha *= 0.85;
  shape(x, "M304 266 L328 238 M326 274 L358 234", null, 9, "#fff");
  x.restore();
  x.restore();
  x.restore();
  x.restore();
}

// ---- 背景の部品
function mountains(x, base, off, seed, hgt, step, fill, cap, lw = 0) {
  const r = rng(seed),
    pts = [];
  const n = Math.ceil((W * 1.6) / step) + 14;
  for (let i = -2; i < n; i++)
    pts.push([
      i * step + (r() - 0.5) * step * 0.4,
      base - hgt * (0.45 + 0.55 * r()),
      r(),
    ]);
  x.save();
  x.translate(-off, 0);
  for (const [px, py, k] of pts) {
    if (px - off < -step * 1.6 || px - off > W * 1.7 + step * 1.6) continue;
    const h = base - py,
      w = step * 1.05;
    shape(
      x,
      poly([
        [px - w, base + 4],
        [px, py],
        [px + w, base + 4],
      ]),
      fill,
      lw,
    );
    const c = 0.34 + k * 0.1,
      q = w * c;
    shape(
      x,
      poly([
        [px - q, py + h * c],
        [px, py],
        [px + q, py + h * c],
        [px + q * 0.52, py + h * c * 0.78],
        [px + q * 0.2, py + h * c * 1.12],
        [px - q * 0.15, py + h * c * 0.76],
        [px - q * 0.55, py + h * c * 1.05],
      ]),
      cap,
      0,
    );
  }
  x.restore();
}
function tree(x, px, py, h, c1 = "#1C7F8C", c2 = "#24A0A6") {
  const w = h * 0.52;
  shape(
    x,
    rr(px - h * 0.045, py - h * 0.14, h * 0.09, h * 0.15, 3),
    "#8A5A3C",
    6,
  );
  for (const [a, b, k] of [
    [0.1, 0.52, 1],
    [0.34, 0.74, 0.8],
    [0.58, 1, 0.58],
  ]) {
    shape(
      x,
      poly([
        [px - (w / 2) * k, py - h * a],
        [px, py - h * b],
        [px + (w / 2) * k, py - h * a],
      ]),
      k === 1 ? c1 : c2,
      7,
    );
    const q = 0.42;
    const ty = py - h * b,
      hh = h * (b - a) * q,
      ww = (w / 2) * k * q;
    shape(
      x,
      poly([
        [px - ww, ty + hh],
        [px, ty],
        [px + ww, ty + hh],
        [px + ww * 0.4, ty + hh * 0.75],
        [px, ty + hh * 1.15],
        [px - ww * 0.45, ty + hh * 0.75],
      ]),
      "#fff",
      0,
    );
  }
}
function cloud(x, px, py, s, a = 0.9) {
  x.save();
  x.globalAlpha *= a;
  x.fillStyle = "#fff";
  at(
    x,
    px,
    py,
    () => {
      const p = new Path2D();
      p.ellipse(0, 0, 90, 34, 0, 0, 7);
      p.ellipse(-34, -26, 42, 38, 0, 0, 7);
      p.ellipse(22, -36, 54, 48, 0, 0, 7);
      x.fill(p, "nonzero");
    },
    s,
  );
  x.restore();
}
function house(x, px, py, w, col, roof) {
  const h = w * 0.62;
  shape(x, rr(px, py - h, w, h, 6), col, 8);
  shape(
    x,
    poly([
      [px - w * 0.12, py - h],
      [px + w / 2, py - h * 1.75],
      [px + w * 1.12, py - h],
    ]),
    roof,
    8,
  );
  shape(
    x,
    poly([
      [px - w * 0.12, py - h - 4],
      [px + w / 2, py - h * 1.75 - 4],
      [px + w * 1.12, py - h - 4],
      [px + w * 0.92, py - h * 1.06],
      [px + w * 0.5, py - h * 1.5],
      [px + w * 0.08, py - h * 1.06],
    ]),
    "#fff",
    7,
  );
  shape(
    x,
    rr(px + w * 0.16, py - h * 0.72, w * 0.24, h * 0.34, 5),
    "#FFF2A8",
    7,
  );
  shape(
    x,
    rr(px + w * 0.58, py - h * 0.62, w * 0.24, h * 0.62, 5),
    "#5F86B5",
    7,
  );
}
function snowfall(x, t, o = {}) {
  const r = rng(o.seed || 7),
    n = o.n || 70,
    wind = o.wind || 0,
    sp = o.speed || 1;
  x.fillStyle = o.color || "#fff";
  for (let i = 0; i < n; i++) {
    const a = r(),
      b = r(),
      z = r(),
      ph = r() * 6.28;
    const rad = (o.min || 3) + z * z * (o.max || 9);
    const py = ((b * 2000 + t * sp * (90 + z * 240)) % 2000) - 40;
    let px = a * 1240 + Math.sin(t * 1.1 + ph) * 22 - t * wind * (0.5 + z);
    px = (((px % 1240) + 1240) % 1240) - 80;
    x.globalAlpha = (o.alpha || 0.9) * (0.45 + 0.55 * z);
    if (wind > 300) {
      x.save();
      x.strokeStyle = x.fillStyle;
      x.lineWidth = rad * 1.3;
      x.lineCap = "round";
      x.beginPath();
      x.moveTo(px, py);
      x.lineTo(px + 46 * (0.4 + z), py - 14 * (0.4 + z));
      x.stroke();
      x.restore();
    } else x.fill(circ(px, py, rad));
  }
  x.globalAlpha = 1;
}
function ground(x, y, col = C.snow, off = 0) {
  x.fillStyle = grad(x, y, H, "#FFFFFF", col, "#DCEBFA");
  x.fillRect(-W, y, W * 4, H - y + 900);
  x.strokeStyle = C.line;
  x.lineWidth = 9;
  x.beginPath();
  x.moveTo(-W, y);
  x.lineTo(W * 3, y);
  x.stroke();
  const r = rng(11);
  x.strokeStyle = "#C6DDF3";
  x.lineWidth = 8;
  x.lineCap = "round";
  for (let i = 0; i < 26; i++) {
    const a = r() * 2400,
      b = y + 60 + r() * 640,
      l = 30 + r() * 90,
      k = 1 + ((b - y) / 700) * 0.7;
    const px = ((((a - off * k) % 2400) + 2400) % 2400) - 500;
    x.beginPath();
    x.moveTo(px, b);
    x.lineTo(px + l, b);
    x.stroke();
  }
}
// ---- 文字
/** 1行の見出し。segs = ["文字", ["強調"], ...]。強調にはレモン色のマーカーが走る */
function caption(x, t, t0, t1, segs, o = {}) {
  if (t < t0 || t >= t1) return;
  const maxw = o.max || 850,
    cx = o.cx || 500,
    y = o.y || 1412;
  let size = o.size || 104;
  const w = (s) => width(x, s, size);
  let tot = segs.reduce((a, s) => a + w(Array.isArray(s) ? s[0] : s), 0);
  if (tot > maxw) {
    size *= maxw / tot;
    tot = maxw;
  }
  const k = spring(t, t0, 2.4, 9),
    out = prog(t, t1 - 0.1, 0.1);
  x.save();
  x.globalAlpha = clamp((t - t0) / 0.09) * (1 - out);
  x.translate(cx, y);
  x.scale(lerp(0.86, 1, k), lerp(0.86, 1, k));
  x.translate(0, (1 - k) * 34 - out * 16);
  let px = -tot / 2;
  for (const s of segs) {
    const key = Array.isArray(s),
      str = key ? s[0] : s,
      sw = width(x, str, size);
    if (key && !o.dark) {
      const m = eo(prog(t, t0 + 0.16, 0.26));
      x.fillStyle = C.lemon;
      x.fill(rr(px - 8, -size * 0.26, (sw + 16) * m, size * 0.42, 10));
    }
    text(
      x,
      str,
      px,
      0,
      size,
      o.dark ? (key ? C.lemon : "#fff") : key ? C.blue : C.ink,
      {
        align: "left",
        ...(o.stroke ? { stroke: o.stroke, sw: size * 0.2 } : {}),
      },
    );
    px += sw;
  }
  x.restore();
}
/** はんこ風のラベル */
function stamp(
  x,
  t,
  t0,
  s,
  px,
  py,
  size,
  rot,
  col = C.pink,
  fg = "#fff",
  t1 = 1e9,
) {
  if (t < t0 || t > t1) return;
  const k = spring(t, t0, 3, 10),
    a = clamp((t - t0) / 0.07) * clamp((t1 - t) / 0.12);
  x.save();
  x.globalAlpha *= a;
  x.translate(px, py);
  x.rotate(rot);
  const z = lerp(1.9, 1, k);
  x.scale(z, z);
  const w = width(x, s, size) + size * 0.9,
    h = size * 1.6;
  x.fillStyle = "rgba(20,41,75,.18)";
  x.fill(rr(-w / 2 + 6, -h / 2 + 10, w, h, h * 0.28));
  shape(x, rr(-w / 2, -h / 2, w, h, h * 0.28), col, 8, "#fff");
  text(x, s, 0, size * 0.36, size, fg);
  x.restore();
}
/** 駅名標の形をした見出し。下の帯が「いま何番目か」の路線図になる */
function sign(x, t, t0, t1, no, name, sub) {
  if (t < t0 || t > t1) return;
  const d = spring(t, t0, 1.5, 5),
    out = ei(prog(t, t1 - 0.22, 0.22));
  const y = lerp(-420, 150, d) - out * 620,
    rot = Math.exp(-(t - t0) * 2.2) * Math.sin((t - t0) * 9) * 0.045;
  x.save();
  x.translate(500, -60);
  x.rotate(rot);
  x.translate(-500, 60);
  shape(x, `M190 -600 L190 40 M810 -600 L810 40`, null, 0);
  x.strokeStyle = C.line;
  x.lineWidth = 14;
  for (const a of [210, 790]) {
    x.beginPath();
    x.moveTo(a, -400);
    x.lineTo(a, y + 10);
    x.stroke();
  }
  x.fillStyle = "rgba(20,41,75,.16)";
  x.fill(rr(70, y + 14, 860, 262, 22));
  shape(x, rr(66, y, 868, 262, 22), "#fff", 9);
  x.save();
  x.clip(rr(66, y, 868, 262, 22));
  x.fillStyle = C.blue;
  x.fillRect(66, y + 186, 868, 80);
  x.restore();
  shape(x, rr(66, y, 868, 262, 22), null, 9);
  shape(x, rr(96, y + 34, 118, 118, 26), C.lemon, 8);
  text(x, String(no), 155, y + 126, 92, C.ink);
  text(x, name, 240, y + 86, 64, C.ink, { align: "left", max: 660 });
  text(x, sub, 242, y + 146, 38, "#5B7390", { align: "left", font: "SeedB" });
  // 路線図
  const ly = y + 224,
    X = [230, 500, 770];
  x.strokeStyle = "rgba(255,255,255,.45)";
  x.lineWidth = 12;
  x.beginPath();
  x.moveTo(110, ly);
  x.lineTo(890, ly);
  x.stroke();
  const from = no === 1 ? 110 : X[no - 2],
    hx = lerp(from, X[no - 1], eio(prog(t, t0 + 0.35, 0.6)));
  x.strokeStyle = C.lemon;
  x.beginPath();
  x.moveTo(110, ly);
  x.lineTo(hx, ly);
  x.stroke();
  X.forEach((p, _i) => {
    const on = hx >= p - 4;
    shape(x, circ(p, ly, 17), on ? C.lemon : "#fff", 7, on ? C.ink : "#7DB6EE");
  });
  if (t > t0 + 0.3)
    at(
      x,
      hx,
      ly,
      () => {
        shape(x, rr(-30, -22, 60, 40, 12), "#fff", 6, C.ink);
        x.fillStyle = C.sky;
        x.fill(rr(-20, -14, 40, 14, 4));
        x.fillStyle = C.pink;
        x.fill(circ(-16, 8, 4));
        x.fill(circ(16, 8, 4));
      },
      1 + 0.06 * Math.sin(t * 18),
    );
  x.restore();
}
/** 雪玉がふくらむように丸く開いて、次の場面が見える。k=0→1 */
function snowIris(x, k, cx, cy, next) {
  if (k <= 0) return;
  const R = 1560 * (0.1 * Math.min(1, k * 5) * (1 - k) + k * k * (3 - 2 * k)),
    z = 1 + 0.16 * (1 - k) ** 2;
  const w = lerp(34, 60, k),
    a = clamp((1 - k) * 5);
  x.fillStyle = `rgba(20,41,75,${0.2 * a})`;
  x.fill(circ(cx, cy + 14, R + w + 16)); // 影
  x.fillStyle = "#fff";
  x.fill(circ(cx, cy, R + w)); // 雪玉のふち
  const r = rng(12);
  for (let i = 0; i < 26; i++) {
    const g = (i / 26) * 6.283 + r() * 0.2,
      d = R + w + (10 + r() * 150) * Math.sin(Math.min(1, k * 1.4) * Math.PI);
    x.fill(circ(cx + Math.cos(g) * d, cy + Math.sin(g) * d, 8 + r() * 20));
  } // 飛び散る雪
  x.save();
  x.clip(circ(cx, cy, Math.max(1, R)));
  x.translate(cx, cy);
  x.scale(z, z);
  x.translate(-cx, -cy);
  next();
  x.restore();
  x.strokeStyle = C.line;
  x.lineWidth = 9;
  x.globalAlpha = a;
  x.stroke(circ(cx, cy, Math.max(1, R)));
  x.globalAlpha = 1;
}
module.exports = {
  createCanvas,
  Path2D,
  W,
  H,
  C,
  clamp,
  lerp,
  prog,
  eo,
  eo5,
  eio,
  ei,
  spring,
  rng,
  P,
  shape,
  poly,
  rr,
  circ,
  at,
  grad,
  font,
  text,
  width,
  mascot,
  mountains,
  tree,
  cloud,
  house,
  snowfall,
  ground,
  caption,
  stamp,
  sign,
  snowIris,
};
