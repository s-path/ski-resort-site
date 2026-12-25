// つかみの絵（最初の2秒）。文字は scenes.js が上に重ねる
const {
  W,
  H,
  C,
  clamp,
  lerp,
  prog,
  eo,
  eio,
  spring,
  rng,
  shape,
  poly,
  rr,
  circ,
  at,
  grad,
  text,
  mascot,
  mountains,
  tree,
  snowfall,
  P,
} = require("./kit");
const { G, pulse, stars, car } = require("./props");
const NAVY = "#0A1D3F";

/** 夜の雪道でスリップ */
function drive(x, t) {
  x.fillStyle = grad(x, 0, H, "#081733", "#16356B", "#2A5590");
  x.fillRect(0, 0, W, H);
  mountains(x, G + 10, 60 + t * 40, 5, 420, 330, "#1B3E78", "#33609F");
  const sp = t * 900,
    loop = (v, n) => ((v % n) + n) % n;
  for (let i = 0; i < 9; i++)
    at(x, loop(i * 330 - sp * 0.55, 2970) - 500, G + 6, () =>
      tree(x, 0, 0, 250 + (i % 3) * 70, "#12305F", "#17407A"),
    );
  x.fillStyle = grad(x, G, H, "#5F86BC", "#89ABD6");
  x.fillRect(0, G, W, H);
  x.fillStyle = "#33517F";
  x.fillRect(0, G + 70, W, 250);
  x.fillStyle = "#A9C4E6";
  for (let i = 0; i < 6; i++)
    x.fill(rr(loop(i * 300 - sp, 1800) - 300, G + 188, 150, 14, 7));
  const s = prog(t, 0.95, 0.45),
    slipping = t > 0.95,
    rot =
      Math.sin(s * Math.PI) * 0.16 +
      (slipping
        ? Math.sin((t - 0.95) * 26) * 0.035 * Math.exp(-(t - 0.95) * 1.6)
        : 0);
  const cx = 480 + pulse(t, 5, 8) + eo(s) * 60,
    cy = G + 236 - Math.abs(Math.sin(t * 21)) * 7;
  x.save();
  x.globalAlpha = 0.5;
  const g = x.createLinearGradient(cx + 230, 0, cx + 760, 0);
  g.addColorStop(0, "rgba(255,240,140,.95)");
  g.addColorStop(1, "rgba(255,240,140,0)");
  x.fillStyle = g;
  x.fill(
    poly([
      [cx + 236, cy - 120],
      [cx + 800, cy - 260 + rot * 300],
      [cx + 800, cy + 60 + rot * 300],
      [cx + 236, cy - 80],
    ]),
  );
  x.restore();
  car(x, cx, cy, t, { scared: slipping, rot });
  if (slipping)
    at(
      x,
      cx + 20,
      cy - 440,
      () => {
        shape(x, "M-16 -70 L16 -70 L9 14 L-9 14Z", C.lemon, 0);
        x.fillStyle = C.lemon;
        x.fill(circ(0, 40, 13));
      },
      spring(t, 0.95, 3, 8),
      0.12,
    );
  snowfall(x, t + 3, {
    n: 120,
    wind: 1500,
    speed: 2.2,
    max: 7,
    seed: 9,
    alpha: 0.85,
  });
}
/** 早朝の目ざまし */
function alarm(x, t) {
  x.fillStyle = grad(x, 0, H, "#0B1A3C", "#1B356B", "#24457F");
  x.fillRect(0, 0, W, H);
  // 窓と月
  shape(x, rr(600, 690, 300, 330, 20), "#0A1633", 14, "#4C6FA8");
  x.save();
  x.clip(rr(600, 690, 300, 330, 20));
  stars(x, t, 26, 5, 1, 1100);
  x.fillStyle = "#FFF3A0";
  x.fill(circ(815, 775, 40));
  x.fillStyle = "#0A1633";
  x.fill(circ(797, 763, 36));
  x.restore();
  shape(x, "M750 690 L750 1020 M600 855 L900 855", null, 10, "#4C6FA8");
  x.fillStyle = "#16305F";
  x.fillRect(0, 1420, W, 500);
  shape(x, "M0 1420 L1080 1420", null, 9, "#4C6FA8");
  const ring = t < 1.55,
    sh = ring ? Math.sin(t * 95) : 0;
  // ベッド
  shape(x, rr(60, 930, 600, 470, 40), "#8A5A3C", 11, "#0A1D3F");
  shape(x, rr(118, 1010, 484, 190, 60), "#fff", 11, "#0A1D3F");
  const hide = eio(prog(t, 1.0, 0.3)); // 音がうるさくて、もぐる
  x.save();
  x.beginPath();
  x.rect(0, 0, 1080, 1470);
  x.clip();
  mascot(x, 360, 1500 + hide * 60, {
    h: 520,
    eyes: t < 0.55 ? "close" : "wide",
    mouth: t < 0.55 ? "cat" : "o",
    shadow: false,
    head: ring ? Math.sin(t * 60) * 0.012 : 0,
  });
  x.restore();
  const by = lerp(1240, 1045, hide) + sh * 3;
  shape(
    x,
    P(
      `M40 1480 L40 ${(by + 40) | 0} Q60 ${by | 0} 130 ${(by + 6) | 0} Q360 ${(by - 34) | 0} 590 ${(by + 6) | 0} Q670 ${by | 0} 690 ${(by + 40) | 0} L690 1480Z`,
    ),
    C.sky,
    11,
    "#0A1D3F",
  );
  x.save();
  x.clip(
    P(
      `M40 1480 L40 ${(by + 40) | 0} Q60 ${by | 0} 130 ${(by + 6) | 0} Q360 ${(by - 34) | 0} 590 ${(by + 6) | 0} Q670 ${by | 0} 690 ${(by + 40) | 0} L690 1480Z`,
    ),
  );
  x.fillStyle = C.lemon;
  x.fillRect(40, by + 74, 660, 20);
  x.fillStyle = "rgba(255,255,255,.35)";
  for (let i = 0; i < 12; i++)
    x.fill(
      circ(
        100 + (i % 6) * 110 + (i > 5 ? 50 : 0),
        by + 160 + (i > 5 ? 110 : 0),
        13,
      ),
    );
  x.restore();
  // 目ざまし時計
  shape(x, rr(716, 1290, 240, 210, 14), "#A87350", 11, "#0A1D3F");
  at(
    x,
    830,
    1190,
    () => {
      for (const s of [-1, 1]) {
        shape(x, `M${s * 60} 80 L${s * 84} 106`, null, 18, "#0A1D3F");
        at(
          x,
          s * 66,
          -92,
          () =>
            shape(
              x,
              "M-46 18 Q-40 -34 0 -34 Q40 -34 46 18Z",
              C.lemon,
              10,
              "#0A1D3F",
            ),
          1,
          s * 0.6,
        );
      }
      shape(x, circ(0, 0, 112), C.pink, 11, "#0A1D3F");
      shape(x, circ(0, 0, 84), "#fff", 9, "#0A1D3F");
      shape(x, "M0 0 L26 44", null, 13, C.ink);
      shape(x, "M0 0 L0 -62", null, 9, C.ink);
      x.fillStyle = C.pink;
      x.fill(circ(0, 0, 9));
      x.fillStyle = C.ink;
      for (let i = 0; i < 12; i++)
        x.fill(
          circ(
            Math.sin(i * 0.5236) * 71,
            -Math.cos(i * 0.5236) * 71,
            i % 3 ? 3 : 6,
          ),
        );
    },
    1.0 + (ring ? 0.03 * Math.abs(sh) : 0),
    sh * 0.09,
  );
  if (ring)
    for (let i = 0; i < 3; i++) {
      const k = (t * 2.6 + i / 3) % 1;
      x.save();
      x.globalAlpha = 1 - k;
      x.strokeStyle = C.lemon;
      x.lineWidth = 11;
      for (const s of [-1, 1]) {
        x.beginPath();
        x.arc(830, 1180, 150 + k * 80, s < 0 ? 3.7 : 5.2, s < 0 ? 4.25 : 5.75);
        x.stroke();
      }
      x.restore();
    }
}
/** 財布からお金が飛んでいく */
function wallet(x, t) {
  x.fillStyle = grad(x, 0, H, "#123B2F", "#1C6A50", "#2C8C68");
  x.fillRect(0, 0, W, H);
  x.save();
  x.translate(500, 1050);
  for (let i = 0; i < 14; i++) {
    x.rotate(Math.PI / 7);
    x.fillStyle = i % 2 ? "rgba(255,255,255,.05)" : "rgba(255,255,255,0)";
    x.fill(
      poly([
        [0, 0],
        [-240, -1700],
        [240, -1700],
      ]),
    );
  }
  x.restore();
  const cry = t > 0.7;
  mascot(x, 500, 1480, {
    h: 600,
    eyes: cry ? "wide" : "open",
    mouth: cry ? "o" : "cat",
    armL: 60 + (cry ? pulse(t, 30, 8) : 0),
    armR: -110 + (cry ? pulse(t, 30, 8) : 0),
    head: cry ? pulse(t, 26, 0.02) : 0,
    shadow: false,
  });
  const r = rng(21); // 羽の生えたお札とコイン
  for (let i = 0; i < 13; i++) {
    const s0 = 0.25 + r() * 1.3,
      k = clamp((t - s0) / 0.9),
      a = -Math.PI / 2 + (r() - 0.5) * 2.1,
      coin = r() > 0.45;
    if (k <= 0 || k >= 1) continue;
    const d = eo(k) * 900,
      px = 500 + Math.cos(a) * d,
      py = 1330 + Math.sin(a) * d;
    x.save();
    x.globalAlpha = Math.min(1, (1 - k) * 4);
    at(
      x,
      px,
      py,
      () => {
        const f = Math.sin(t * 34 + i) * 0.5;
        for (const q of [-1, 1])
          at(
            x,
            q * (coin ? 40 : 86),
            -8,
            () =>
              shape(
                x,
                "M0 0 Q26 -58 82 -50 Q74 -20 58 -10 Q40 14 0 14Z",
                "#fff",
                7,
                NAVY,
              ),
            q > 0 ? 1 : -1,
            q * f,
            1,
          );
        if (coin) {
          shape(x, circ(0, 0, 44), C.lemon, 9, NAVY);
          text(x, "¥", 0, 21, 58, NAVY);
        } else {
          shape(x, rr(-88, -46, 176, 92, 10), "#D7F2DF", 9, NAVY);
          shape(x, circ(0, 0, 28), "#9FDDB4", 6, NAVY);
        }
      },
      1,
      Math.sin(t * 6 + i) * 0.25,
    );
    x.restore();
  }
  shape(
    x,
    "M330 1330 Q500 1290 670 1330 L690 1500 Q500 1540 310 1500Z",
    "#8A5A3C",
    12,
    NAVY,
  );
  shape(x, "M318 1390 Q500 1350 682 1390", null, 9, NAVY);
  shape(x, rr(590, 1400, 130, 62, 24), "#A87350", 10, NAVY);
  shape(x, circ(630, 1431, 12), C.lemon, 6, NAVY);
}
/** どこにしよう？と考える */
function think(x, t) {
  x.fillStyle = grad(x, 0, H, "#1B2F78", "#3A5FC4", "#6C93E8");
  x.fillRect(0, 0, W, H);
  stars(x, t, 40, 8, 0.5, 1100);
  const r = rng(13);
  for (let i = 0; i < 9; i++) {
    const px = 90 + ((i * 397) % 900),
      py = 700 + r() * 760;
    if (Math.abs(px - 500) < 250) continue;
    at(
      x,
      px,
      py + Math.sin(t * 2 + i) * 18,
      () => text(x, "？", 0, 0, 120 + r() * 90, "rgba(255,255,255,.35)"),
      spring(t, 0.1 + i * 0.06, 2, 7),
      (r() - 0.5) * 0.6,
    );
  }
  mascot(x, 500, 1500, {
    h: 600,
    eyes: t % 1.3 > 1.16 ? "close" : "open",
    mouth: "cat",
    look: Math.sin(t * 3.2),
    head: Math.sin(t * 3.2) * 0.09,
    armL: 6,
    armR: -118,
    shadow: false,
  });
  const k = spring(t, 0.5, 2.2, 7); // 分かれ道の標識
  for (const [px, q] of [
    [150, -1],
    [850, 1],
  ])
    at(
      x,
      px,
      1500,
      () => {
        shape(x, rr(-13, -330, 26, 330, 8), "#8A5A3C", 10, NAVY);
        shape(
          x,
          poly([
            [-110 * q, -330],
            [70 * q, -330],
            [130 * q, -280],
            [70 * q, -230],
            [-110 * q, -230],
          ]),
          C.lemon,
          10,
          NAVY,
        );
        text(x, "？", -10 * q, -246, 88, NAVY);
      },
      k,
    );
}
/** 吹雪でこごえる */
function blizzard(x, t) {
  x.fillStyle = grad(x, 0, H, "#28496F", "#5B84B4", "#A9C8E8");
  x.fillRect(0, 0, W, H);
  mountains(x, G + 40, 100 + t * 10, 9, 460, 420, "#6E97C6", "#D9E9F8");
  for (let i = 0; i < 5; i++)
    at(
      x,
      60 + i * 240,
      G + 60,
      () => tree(x, 0, 0, 260 + (i % 2) * 90, "#2F6486", "#3D7A99"),
      1,
      0.05 + Math.sin(t * 9 + i) * 0.03,
    );
  x.fillStyle = grad(x, G + 50, H, "#fff", "#D3E6F8");
  x.fillRect(0, G + 50, W, H);
  shape(
    x,
    `M-20 ${G + 50} Q300 ${G + 10} 560 ${G + 54} T1100 ${G + 44}`,
    null,
    9,
  );
  const sh = Math.sin(t * 70) * 7;
  mascot(x, 480 + sh, 1490, {
    h: 560,
    eyes: t % 0.9 > 0.7 ? "close" : "wide",
    mouth: "o",
    armL: -22,
    armR: 18,
    wind: 1.1 + Math.sin(t * 20) * 0.1,
    rot: -0.05,
  });
  snowfall(x, t, { n: 210, wind: 1900, speed: 2.4, max: 9, seed: 4 });
}
module.exports = { drive, alarm, wallet, think, blizzard };
