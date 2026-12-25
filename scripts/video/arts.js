// スポットの絵。c = { t 全体の秒, u この場面の秒, a 2行目が出る秒, b 最後の行が出る秒, d 長さ, spot 台本, main・big 2行目の数字 }
const {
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
  cloud,
  house,
  snowfall,
  ground,
  P,
} = require("./kit");
const {
  G,
  PAL,
  pulse,
  slope,
  flag,
  station,
  sky,
  bus,
  gondola,
  stars,
  steam,
  hotel,
  skiers,
  car,
} = require("./props");

const step = (t) => Math.abs(Math.sin(t * 13)) * 16;
const cheer = (t) => ({
  eyes: "happy",
  mouth: "open",
  armL: 34 + pulse(t, 22, 12),
  armR: -112 + pulse(t, 22, 12),
});
/** 下の文字の場所を白くぼかす（地面がない絵で使う） */
const fadeFoot = (x, a = 1) => {
  x.save();
  x.globalAlpha *= a;
  x.fillStyle = grad(
    x,
    1210,
    1390,
    "rgba(255,255,255,0)",
    "rgba(250,253,255,.97)",
  );
  x.fillRect(0, 1210, W, H);
  x.restore();
};
const dots = (x, x0, x1) => {
  if (x1 <= x0) return;
  x.save();
  x.strokeStyle = C.blue;
  x.lineWidth = 16;
  x.setLineDash([2, 34]);
  x.beginPath();
  x.moveTo(x0, G + 84);
  x.lineTo(x1, G + 84);
  x.stroke();
  x.restore();
};
const daySky = (x, t, cam = 0) => {
  sky(x, "#4AAEFF", "#A3D8FF", "#EAF6FF");
  cloud(x, 260 - cam * 0.06 + t * 5, 690, 1);
  cloud(x, 1000 - cam * 0.09 + t * 7, 560, 0.8);
  mountains(x, G, 90 + cam * 0.12, 31, 480, 430, "#93C6F2", "#fff");
};
const arrive = (c) => Math.max(1.5, c.b - c.a + 0.15); // 移動にかける秒（最後の行が出るころに着く）

/** 駅などから、道を進んでゲレンデへ着く。who が進むものを描く */
function road(x, c, o) {
  const { t, u, a } = c,
    len = arrive(c),
    go = eio(prog(u, a, len)),
    px = lerp(o.from, 2560, go);
  let cam = lerp(120, 2180, eio(prog(u, a + 0.05, len)));
  if (u < a) cam = 120 - (1 - eo(prog(u, 0, 0.5))) * 90;
  daySky(x, t, cam);
  x.save();
  x.translate(-cam * 0.6, 0);
  for (let i = 0; i < 16; i++)
    tree(x, 60 + i * 175 + (i % 3) * 30, G + 4, 200 + ((i * 53) % 90));
  x.restore();
  x.save();
  x.translate(-cam, 0);
  const s = slope(x, 2660, G, t, { w: 1000, h: 580 });
  skiers(x, s, t, 3);
  flag(x, 2700, G + 4, t, C.pink);
  if (o.start) o.start();
  house(x, 1120, G, 210, "#FFD9C2", "#E4685C");
  tree(x, 1430, G + 6, 260);
  house(x, 1560, G, 240, "#FFF0B8", "#3A6CA8");
  tree(x, 1900, G + 6, 300);
  tree(x, 2060, G + 6, 230);
  x.restore();
  ground(x, G, C.snow, cam);
  x.save();
  x.translate(-cam, 0);
  dots(x, o.from - 120, px - (o.gap || 60));
  o.who(px, go, u > a + len);
  x.restore();
  snowfall(x, t, { n: 46, wind: 40 });
}
const walk = (x, c) =>
  road(x, c, {
    from: 830,
    start: () => station(x, 200, G, c.spot.place || "駅"),
    who: (px, go, done) => {
      const mv = go > 0 && go < 1,
        q = c.u * 13;
      mascot(
        x,
        px,
        G + 40 - (mv ? step(c.u) : done ? Math.abs(Math.sin(c.u * 7)) * 60 : 0),
        {
          h: 330,
          ...(done
            ? cheer(c.t)
            : {
                foot: mv ? q : 0,
                rot: mv ? Math.sin(q) * 0.06 : 0,
                look: mv ? 0.8 : 0.2,
                armL: mv ? Math.sin(q) * 26 - 30 : 20 + pulse(c.t, 12, 14),
                armR: mv ? -Math.sin(q) * 26 : 0,
                wind: mv ? 0.35 : 0,
              }),
        },
      );
    },
  });
const ride = (x, c, label) =>
  road(x, c, {
    from: 640,
    gap: 340,
    start: () => station(x, 200, G, c.spot.place || "駅"),
    who: (px, go) =>
      bus(
        x,
        px,
        G + 62 - (go > 0 && go < 1 ? Math.abs(Math.sin(c.t * 19)) * 6 : 0),
        px,
        label,
      ),
  });
const carArt = (x, c) =>
  road(x, c, {
    from: 560,
    gap: 300,
    start: () => {
      house(x, 60, G, 300, "#D5EBD9", "#3B8E86");
      tree(x, 470, G + 6, 240);
    },
    who: (px, go, done) =>
      car(
        x,
        px,
        G + 74 - (go > 0 && go < 1 ? Math.abs(Math.sin(c.t * 21)) * 6 : 0),
        done ? 0 : c.t * clamp(go * 40),
        { s: 0.94, eyes: "happy", mouth: "open" },
      ),
  });

/** 電車が着いて、扉が開くとゲレンデ */
function train(x, c) {
  const { t, u, a, b } = c,
    open = a + 0.15,
    wide = Math.max(b - 0.1, a + 0.9),
    zo = eo5(prog(u, wide, 0.55)),
    z = lerp(1.6, 1, zo);
  daySky(x, t);
  x.save();
  x.translate(540, G - 200);
  x.scale(z, z);
  x.translate(-lerp(262, 640, zo), -(G - lerp(150, 200, zo)));
  for (let i = 0; i < 3; i++) tree(x, 40 + i * 130, G - 6, 330 - i * 30);
  const s = slope(x, 640, G, t, { w: 700, h: 600, lift: 330 });
  flag(x, 690, G + 2, t, C.pink);
  skiers(x, s, t, 3);
  ground(x, G + 2, C.snow, 0);
  shape(x, rr(-500, G - 26, 1010, 66, 6), "#C9D8E8", 9);
  x.fillStyle = C.lemon;
  x.fillRect(-500, G - 14, 1004, 11);
  x.save();
  x.translate(lerp(-900, 0, eo(prog(u, 0.05, 0.8))), 0);
  const body = rr(-900, G - 430, 1350, 392, 34),
    door = rr(142, G - 382, 212, 344, 12);
  shape(x, body, "#fff", 11);
  x.save();
  x.clip(body);
  x.fillStyle = "#12B5A6";
  x.fillRect(-900, G - 150, 1400, 60);
  x.fillStyle = C.lemon;
  x.fillRect(-900, G - 90, 1400, 22);
  x.restore();
  for (const w of [-60, 30])
    shape(x, rr(w, G - 372, 80, 130, 14), "#CDEBFF", 8);
  shape(x, rr(372, G - 372, 60, 130, 14), "#CDEBFF", 8);
  const op = eio(prog(u, open, 0.35)) * 104;
  shape(x, door, "#22426F", 9);
  x.save();
  x.clip(door);
  if (u < wide + 0.25)
    mascot(x, 248, G - 40, {
      h: 270,
      eyes: u > open + 0.3 ? "wide" : "open",
      mouth: u > open + 0.3 ? "o" : "cat",
      look: 0.5,
      shadow: false,
    });
  for (const q of [-1, 1]) {
    const dx = q < 0 ? 142 - op : 248 + op;
    shape(x, rr(dx, G - 382, 106, 344, 6), "#E9F2FB", 8);
    shape(x, rr(dx + 24, G - 344, 58, 120, 12), "#9FD8FF", 7);
  }
  x.restore();
  shape(x, door, null, 9);
  shape(x, body, null, 11);
  x.restore();
  if (u >= wide + 0.25) {
    const v = u - wide - 0.25,
      hop = Math.abs(Math.sin(v * 7.2)) * 86 * Math.max(0.55, 1 - v * 0.12);
    mascot(x, lerp(300, 640, eo(prog(v, 0, 0.4))), G + 66 - hop, {
      h: 310,
      ...cheer(t),
      sq: hop < 14 ? 0.93 : 1.03,
    });
  }
  x.restore();
  snowfall(x, t, { n: 50, wind: 40 });
}
/** ゴンドラで山の上へ */
function gondolaArt(x, c) {
  const { t, u } = c,
    k = eio(prog(u, 0.3, c.d - 0.3)),
    up = k * 900;
  sky(x, "#2B8FF2", "#83C8FF", "#E6F5FF");
  mountains(
    x,
    G + 260 + up * 0.25,
    120 + up * 0.1,
    51,
    760,
    560,
    "#86C0F1",
    "#fff",
  );
  for (const [px, py, s, v] of [
    [180, 640, 1, 0.5],
    [900, 540, 0.8, 0.4],
    [760, 1000, 1.2, 0.7],
    [120, 1120, 0.9, 0.8],
  ])
    cloud(x, px - up * 0.12, ((py + up * v - 300) % 1200) + 300, s, 0.85);
  x.save();
  x.translate(-up * 0.6, up * 0.62);
  for (let i = 0; i < 14; i++) {
    const px = -100 + i * 150 + (i % 2) * 50;
    tree(x, px, G + 330 - px * 0.55 + (i % 3) * 40, 230 + (i % 3) * 50);
  }
  x.restore();
  const y = (px) => 775 - (px - 500) * 0.55;
  x.strokeStyle = C.line;
  x.lineWidth = 10;
  x.beginPath();
  x.moveTo(-60, y(-60));
  x.lineTo(W + 60, y(W + 60));
  x.stroke();
  for (let i = 0; i < 2; i++) {
    const px = ((i * 760 + 1500 - t * 210) % 1520) - 220;
    at(
      x,
      px,
      y(px) - 14 + 150,
      () =>
        gondola(x, 0, 0, t, (gx, gy) =>
          mascot(x, gx, gy + 24, {
            h: 200,
            goggles: true,
            shadow: false,
            ...PAL[i],
          }),
        ),
      0.6,
    );
  }
  at(
    x,
    500,
    y(500) + 350 + pulse(t, 2.4, 8),
    () =>
      gondola(x, 0, 0, t, (gx, gy) =>
        mascot(x, gx, gy + 24, {
          h: 232,
          eyes: "happy",
          mouth: "open",
          shadow: false,
          armL: 20,
          look: Math.sin(t * 2),
        }),
      ),
    1.4,
    pulse(t, 2, 0.025),
  );
  fadeFoot(x);
  snowfall(x, t, { n: 60, wind: 80 });
}
/** 斜面の上を、カメラが並んで下る。deg は絵の傾き */
function downhill(x, c, deg, pose) {
  const { t, u } = c,
    sp = u * (pose ? 620 : 1150),
    rad = (deg * Math.PI) / 180,
    loop = (v, n) => ((v % n) + n) % n;
  daySky(x, t, sp * 0.3);
  x.save();
  x.translate(480, 1160);
  x.rotate(rad);
  x.fillStyle = grad(x, 0, 900, "#fff", "#DCEBFA");
  x.fillRect(-1600, 0, 3400, 2200);
  for (let i = 0; i < 8; i++)
    tree(x, loop(i * 330 - sp * 0.8, 2640) - 1300, 6, 230 + (i % 3) * 70);
  shape(x, "M-1600 0 L1800 0", null, 10);
  x.strokeStyle = "#C6DDF3";
  x.lineWidth = 9;
  const r = rng(3);
  for (let i = 0; i < 26; i++) {
    const px = loop(r() * 2600 - sp * 1.2, 2600) - 1300,
      py = 70 + r() * 700;
    x.beginPath();
    x.moveTo(px, py);
    x.lineTo(px + 60 + r() * 120, py);
    x.stroke();
  }
  for (let i = 0; i < 3; i++)
    flag(
      x,
      loop(i * 900 - sp, 2700) - 1300,
      34,
      t,
      [C.pink, C.lemon, "#12B5A6"][i],
    );
  const enter = eo(prog(u, 0.1, 0.8)),
    px = lerp(-1000, 0, enter) + pulse(t, 2.1, 40);
  const p = pose?.(u) ?? {};
  if (p.up) {
    x.fillStyle = "rgba(42,91,150,.16)";
    x.fill(circ(px, 48, 190 - p.up * 0.35, 16));
  }
  const g = rng(8);
  x.fillStyle = "#fff";
  for (let i = 0; i < (p.up ? 0 : 22); i++) {
    const k = (t * (1.5 + g()) + g()) % 1;
    x.globalAlpha = 1 - k;
    x.fill(circ(px - 150 - k * 380, 40 - k * 150 * g(), 12 + g() * 34));
  }
  x.globalAlpha = 1;
  const body = {
    h: pose ? 390 : 350,
    board: true,
    goggles: true,
    mouth: "open",
    armL: 30 + pulse(t, 5, 8),
    armR: -60 + pulse(t, 5, 8),
    wind: pose ? 0.6 : 1.1,
    rot: pulse(t, 2.1, 0.05),
  };
  if (pose) {
    // 板のうしろ（テール）を軸に傾け、跳んでいる間は上へ持ち上げる
    const tail = -150;
    at(
      x,
      px + tail,
      46 - (p.up ?? 0),
      () =>
        at(
          x,
          -tail,
          0,
          () => mascot(x, 0, 0, { ...body, ...p.body, rot: 0 }),
          p.turn ?? 1,
          0,
          1,
        ),
      1,
      p.rot ?? 0,
    );
  } else mascot(x, px, 46 + pulse(t, 9, 5), body);
  x.restore();
  fadeFoot(x);
  snowfall(x, t, { n: 60, wind: pose ? 200 : 500 });
}
const run = (x, c) => downhill(x, c, 13);
/** 1.75秒ごとの「しゃがむ → 跳ぶ → 着地」。k = 跳んでいる間の 0〜1 */
const hop = (u) => {
  const q = ((u + 0.75) % 1.75) / 1.75;
  return { q, k: clamp((q - 0.3) / 0.42) };
};
/** オーリー：テールを踏んで前を上げ、しなりで跳ぶ */
const ollie = (x, c) =>
  downhill(x, c, 5, (u) => {
    const { q, k } = hop(u),
      load = Math.sin(clamp(q / 0.3) * Math.PI);
    return {
      up: Math.sin(k * Math.PI) * 110,
      rot:
        q < 0.3
          ? -0.3 * eio(clamp(q / 0.26))
          : -0.3 * (1 - eio(clamp(k * 1.6))),
      body: {
        sq: q < 0.3 ? 1 - load * 0.08 : 1,
        armL: 30 + Math.sin(k * Math.PI) * 40,
        armR: -60 - Math.sin(k * Math.PI) * 60,
      },
    };
  });
/** プレス：うしろ足に乗り、前を浮かせたまま滑る */
const press = (x, c) =>
  downhill(x, c, 7, (u) => ({
    rot: -0.34 * eio(prog(u, 0.5, 0.6)) + Math.sin(u * 5) * 0.025,
    body: { armL: 60 + pulse(u, 6, 10), armR: -100 + pulse(u, 6, 10) },
  }));
/** 180：跳んで半回転し、逆向きで着地する */
const spin = (x, c) =>
  downhill(x, c, 5, (u) => {
    const { k } = hop(u),
      from = Math.floor((u + 0.75) / 1.75) % 2 ? -1 : 1,
      turn = Math.cos(eio(k) * Math.PI) * from;
    return {
      up: Math.sin(k * Math.PI) * 120,
      turn: Math.sign(turn || 1) * Math.max(0.55, Math.abs(turn)),
      body: { armL: 30 + Math.sin(k * Math.PI) * 50, armR: -80 },
    };
  });
/** 斜度を、その角度のまま描く */
function steep(x, c) {
  const { t, u, a, big } = c,
    deg = big.n,
    rad = (deg * Math.PI) / 180;
  daySky(x, t);
  const bx = 850,
    by = G + 20,
    h = 520,
    w = h / Math.tan(rad),
    k = eio(prog(u, 0.1, 0.7)),
    top = [bx - Math.min(w, 1400) * 1, by - Math.min(w, 1400) * Math.tan(rad)];
  x.save();
  x.translate(0, (1 - k) * 700);
  shape(
    x,
    poly([[-300, top[1]], top, [bx, by], [-300, by]]),
    grad(x, by - h, by, "#fff", "#DCEBFA"),
    11,
  );
  for (const f of [0.2, 0.42])
    tree(x, lerp(-60, Math.max(top[0], 60), f), top[1] + 4, 170);
  x.restore();
  ground(x, by, C.snow, 0);
  if (u > a) {
    const e = eo(prog(u, a, 0.7));
    x.save();
    x.strokeStyle = C.pink;
    x.lineWidth = 16;
    x.setLineDash([2, 26]);
    x.beginPath();
    x.moveTo(bx, by - 8);
    x.lineTo(bx - 400, by - 8);
    x.stroke();
    x.setLineDash([]);
    x.fillStyle = "rgba(255,92,122,.28)";
    x.beginPath();
    x.moveTo(bx, by);
    x.arc(bx, by, 230, Math.PI, Math.PI + rad * e);
    x.closePath();
    x.fill();
    x.lineWidth = 12;
    x.beginPath();
    x.arc(bx, by, 230, Math.PI, Math.PI + rad * e);
    x.stroke();
    x.restore();
  }
  const q = ei(prog(u, Math.max(c.b, a + 1), 0.9)),
    f = lerp(0.72, 0.16, q),
    px = bx - Math.cos(rad) * f * (h / Math.sin(rad)),
    py = by - Math.sin(rad) * f * (h / Math.sin(rad));
  const scared = q <= 0;
  if (u > 0.5)
    mascot(x, px, py + 14, {
      h: 230,
      board: true,
      goggles: !scared,
      eyes: "wide",
      mouth: scared ? "o" : "open",
      rot: rad + (scared ? pulse(t, 40, 0.015) : 0),
      armL: 40,
      armR: -100,
      wind: q > 0 ? 1.2 : 0,
    });
  snowfall(x, t, { n: 50, wind: 40 });
}
/** 積雪の目盛り。雪が積もっていく（目盛りの数字は入れない） */
function snow(x, c) {
  const { t, u, a } = c,
    k = eio(prog(u, a, 1.3));
  sky(x, "#6FA9DE", "#B4D5F1", "#EDF6FE");
  mountains(x, G, 60, 27, 460, 430, "#A8CDEE", "#fff");
  for (const [px, h] of [
    [70, 330],
    [190, 250],
    [930, 350],
    [820, 240],
  ])
    tree(x, px, G + 10, h);
  const lv = lerp(G + 60, G - 80, k);
  shape(x, rr(596, G - 420, 92, 560, 14), "#fff", 11);
  for (let i = 0; i < 12; i++) {
    x.fillStyle = i % 2 ? C.pink : "#fff";
    x.fillRect(602, G - 414 + i * 46, 80, 46);
  }
  shape(x, rr(596, G - 420, 92, 560, 14), null, 11);
  mascot(x, 380, G + 90, {
    h: 420,
    eyes: k > 0.05 && k < 1 ? "wide" : "happy",
    mouth: k > 0.05 && k < 1 ? "o" : "open",
    armL: 30 + pulse(t, 16, 14),
    armR: -120 + pulse(t, 16, 14),
    shadow: false,
    look: 0.5,
  });
  const p = P(
    `M-30 ${lv | 0} Q200 ${(lv - 34) | 0} 460 ${lv | 0} T1110 ${(lv - 6) | 0} L1110 2000 L-30 2000Z`,
  );
  x.fillStyle = grad(x, lv, H, "#fff", "#DCEBFA");
  x.fill(p);
  shape(x, p, null, 10);
  if (k > 0.2) {
    x.save();
    x.globalAlpha = clamp((k - 0.2) * 4);
    shape(
      x,
      poly([
        [770, lv - 8],
        [712, lv - 40],
        [712, lv + 24],
      ]),
      C.pink,
      8,
      "#fff",
    );
    x.restore();
  }
  snowfall(x, t, { n: 150, speed: 1.7, max: 13 });
}
/** リフト券 */
function ticket(x, c) {
  const { t, u, a } = c;
  daySky(x, t);
  const s = slope(x, 560, G, t, { w: 800, h: 480 });
  skiers(x, s, t, 3);
  ground(x, G, C.snow, 0);
  const k = spring(u, a, 1.6, 5);
  mascot(x, 300, G + 70, {
    h: 400,
    ...(u > a + 0.3 ? cheer(t) : { armL: 20 + pulse(t, 12, 10) }),
  });
  if (u > a)
    at(
      x,
      690,
      880,
      () => {
        x.strokeStyle = C.pink;
        x.lineWidth = 16;
        x.beginPath();
        x.moveTo(-130, -110);
        x.quadraticCurveTo(0, -30, 0, 30);
        x.quadraticCurveTo(0, -30, 130, -110);
        x.stroke();
        x.fillStyle = "rgba(20,41,75,.18)";
        x.fill(rr(-142, 42, 300, 320, 30));
        shape(x, rr(-150, 30, 300, 320, 30), "#fff", 11);
        x.save();
        x.clip(rr(-150, 30, 300, 320, 30));
        x.fillStyle = C.blue;
        x.fillRect(-160, 20, 320, 96);
        x.restore();
        shape(x, rr(-150, 30, 300, 320, 30), null, 11);
        text(x, "リフト券", 0, 92, 54, "#fff");
        shape(
          x,
          poly([
            [-110, 300],
            [-30, 170],
            [14, 230],
            [48, 186],
            [112, 300],
          ]),
          "#9FD8FF",
          9,
        );
        shape(
          x,
          poly([
            [-62, 222],
            [-30, 170],
            [2, 214],
            [-14, 226],
            [-32, 208],
            [-46, 228],
          ]),
          "#fff",
          6,
        );
      },
      lerp(0.4, 1, k),
      Math.sin((u - a) * 5) * 0.16 * Math.exp(-(u - a) * 0.9),
    );
  snowfall(x, t, { n: 46, wind: 40 });
}
/** ナイター */
function night(x, c) {
  const { t, u, a } = c,
    on = clamp(
      prog(u, a - 0.1, 0.12) * (u < a + 0.12 && u > a + 0.05 ? 0.3 : 1),
    );
  x.fillStyle = grad(x, 0, H, "#070F2B", "#17306B", "#3B5FA0");
  x.fillRect(0, 0, W, H);
  stars(x, t, 110, 31, 1, 1000);
  mountains(x, G, 140, 66, 380, 420, "#1E3C7C", "#6F92CC");
  const s = slope(x, 60, G, t, { w: 1100, h: 560, lift: 330 });
  x.save();
  x.globalAlpha = 0.62 - 0.5 * on;
  x.fillStyle = "#0E2348";
  x.beginPath();
  x.rect(0, 420, W, H);
  x.fill();
  x.restore();
  for (const k of [0.2, 0.48, 0.74]) {
    const px = s.xAt(k),
      py = s.yAt(k);
    shape(x, rr(px - 9, py - 330, 18, 340, 5), "#8FA9C7", 7, "#0A1D3F");
    shape(
      x,
      rr(px - 58, py - 360, 116, 44, 12),
      on > 0.5 ? "#FFF6C2" : "#5B7390",
      8,
      "#0A1D3F",
    );
    if (on > 0) {
      x.save();
      x.globalAlpha = 0.5 * on;
      const g = x.createLinearGradient(0, py - 320, 0, py + 60);
      g.addColorStop(0, "rgba(255,245,180,.95)");
      g.addColorStop(1, "rgba(255,245,180,0)");
      x.fillStyle = g;
      x.fill(
        poly([
          [px - 50, py - 318],
          [px + 50, py - 318],
          [px + 230, py + 60],
          [px - 230, py + 60],
        ]),
      );
      x.restore();
    }
  }
  skiers(x, s, t, 3, 0.42);
  x.fillStyle = grad(x, G, H, "#C8DCF5", "#5C7DB5");
  x.fillRect(0, G, W, H);
  shape(x, `M-20 ${G} L1100 ${G}`, null, 9);
  const h2 = on ? Math.abs(Math.sin((u - a) * 6)) * 50 : 0;
  mascot(x, 330, G + 90 - h2, {
    h: 370,
    ...(on > 0.5 ? cheer(t) : { eyes: "open", mouth: "cat" }),
  });
  x.fillStyle = grad(x, 1270, 1400, "rgba(14,35,72,0)", "rgba(14,35,72,.78)");
  x.fillRect(0, 1270, W, H);
  snowfall(x, t, { n: 50, max: 7 });
}
/** 温泉（夜の露天風呂） */
function onsen(x, c) {
  const { t } = c;
  x.fillStyle = grad(x, 0, H, "#070F2B", "#17306B", "#3B5FA0");
  x.fillRect(0, 0, W, H);
  stars(x, t, 110, 31, 0.9, 1050);
  x.save();
  x.translate(0, -70);
  mountains(x, 1130, 140, 66, 330, 420, "#24458A", "#8FB0E0");
  for (const [px, h] of [
    [90, 280],
    [990, 300],
    [880, 210],
  ])
    tree(x, px, 1130, h, "#143A66", "#1B4A7C");
  x.fillStyle = grad(x, 1090, H, "#C8DCF5", "#7C9DCB");
  x.fill(
    P("M-20 1130 Q260 1070 540 1110 Q820 1070 1100 1130 L1100 2040 L-20 2040Z"),
  );
  shape(x, circ(500, 1330, 560, 200), "#5E6F8C", 11);
  const water = grad(x, 1150, 1490, "#D9F3FA", "#A5D8E8"),
    pool = circ(500, 1318, 512, 164),
    bob = pulse(t, 2.4, 7);
  x.fillStyle = water;
  x.fill(pool);
  mascot(x, 500, 1500 + bob, {
    h: 620,
    eyes: "happy",
    mouth: "open",
    shadow: false,
    armL: 14,
    armR: -8,
    head: pulse(t, 1.7, 0.03),
  });
  at(
    x,
    500,
    962 + bob,
    () => {
      shape(x, rr(-92, -44, 184, 62, 22), "#fff", 9);
      x.fillStyle = C.sky;
      x.fillRect(38, -40, 16, 54);
      x.fillRect(62, -40, 8, 54);
    },
    1,
    pulse(t, 1.7, 0.03),
  );
  x.save();
  x.clip(P("M-20 1236 Q500 1290 1100 1236 L1100 1500 L-20 1500Z"));
  x.fillStyle = water;
  x.fill(pool);
  x.restore();
  x.strokeStyle = "#fff";
  x.lineWidth = 8;
  for (let i = 0; i < 3; i++) {
    const k = (t * 0.4 + i / 3) % 1;
    x.save();
    x.globalAlpha = (1 - k) * 0.9;
    x.clip(P("M-20 1262 L1100 1262 L1100 1500 L-20 1500Z"));
    x.stroke(circ(500, 1286, 200 + k * 260, 34 + k * 70));
    x.restore();
  }
  const r = rng(6);
  for (let i = 0; i < 13; i++) {
    const q = 0.12 + (i / 12) * 2.9,
      px = 500 + Math.cos(q) * 545,
      py = 1322 + Math.sin(q) * 186,
      s = 56 + r() * 30;
    shape(
      x,
      circ(px, py, s, s * 0.66),
      ["#7486A6", "#64779A", "#8595B3"][i % 3],
      9,
    );
    x.fillStyle = "#fff";
    x.fill(circ(px - 4, py - s * 0.42, s * 0.66, s * 0.22));
  }
  steam(x, 500, 1250, t, 22, 900, 0.5, 420);
  x.restore();
  x.fillStyle = grad(x, 1290, 1470, "rgba(14,35,72,0)", "rgba(14,35,72,.72)");
  x.fillRect(0, 1290, W, H);
  snowfall(x, t, { n: 34, max: 6, alpha: 0.8 });
}
/** 宿からゲレンデへ */
function hotelArt(x, c) {
  const { t, u, a } = c;
  daySky(x, t);
  const s = slope(x, 560, G, t, { w: 720, h: 560, lift: 320 });
  skiers(x, s, t, 2, 0.4);
  const o = a + 0.2,
    out = o + 0.4;
  hotel(x, -160, G, 640, 600, {
    door: 500,
    open: eio(prog(u, o, 0.3)),
    name: c.spot.place || "ホテル",
    inside: (dx, py) =>
      u < out &&
      mascot(x, dx, py - 4, { h: 206, goggles: true, shadow: false, armL: 20 }),
  });
  ground(x, G, C.snow, 0);
  if (u > out) {
    const k = eo(prog(u, out, 0.45)),
      hop =
        Math.sin(prog(u, out, 0.45) * Math.PI) * 130 +
        (u > out + 0.45 ? Math.abs(Math.sin((u - out - 0.45) * 7)) * 50 : 0);
    mascot(x, lerp(340, 610, k), G + 60 - hop, {
      h: lerp(230, 330, k),
      board: true,
      goggles: true,
      mouth: "open",
      armL: 36,
      armR: -110 + pulse(t, 18, 10),
      rot: -0.06,
      wind: 0.5,
    });
  }
  snowfall(x, t, { n: 46, wind: 40 });
}
/** 子どもたちのそり遊び */
function kids(x, c) {
  const { t, u } = c;
  daySky(x, t);
  for (const [px, h] of [
    [60, 260],
    [180, 200],
  ])
    tree(x, px, G + 4, h);
  const hill = P(
    `M-40 ${G + 10} L-40 ${G - 330} Q240 ${G - 350} 470 ${G - 170} T1120 ${G + 10}Z`,
  );
  shape(x, hill, grad(x, G - 340, G, "#fff", "#E4F1FD"), 10);
  ground(x, G, C.snow, 0);
  const yAt = (px) =>
    px < 470
      ? lerp(G - 340, G - 170, eio(clamp((px + 40) / 510)))
      : lerp(G - 170, G + 6, Math.sin((clamp((px - 470) / 560) * Math.PI) / 2));
  for (let i = 0; i < 3; i++) {
    const k = (u * 0.42 + i * 0.34) % 1,
      px = lerp(-140, 1240, ei(k) * 0.4 + k * 0.6),
      py = yAt(px),
      rot = Math.atan2(yAt(px + 20) - yAt(px - 20), 40);
    at(
      x,
      px,
      py + 8,
      () => {
        shape(
          x,
          rr(-96, -34, 192, 26, 13),
          [C.pink, "#12B5A6", "#8B5CF6"][i],
          8,
        );
        shape(x, "M-86 0 L80 0 Q104 -2 104 -26", null, 9);
        mascot(x, -6, -26, {
          h: 190,
          eyes: "happy",
          mouth: "open",
          armL: 50 + pulse(t + i, 18, 16),
          armR: -128 + pulse(t + i, 18, 16),
          shadow: false,
          wind: 0.8,
          ...PAL[i],
        });
      },
      1,
      rot,
    );
  }
  mascot(x, 230, G + 110, {
    h: 330,
    eyes: "happy",
    mouth: "open",
    armL: 34 + pulse(t, 14, 16),
    armR: 0,
    look: 0.6,
  });
  snowfall(x, t, { n: 46, wind: 40 });
}
/** パークのジャンプ */
function park(x, c) {
  const { t, u } = c;
  daySky(x, t, u * 60);
  ground(x, G, C.snow, 0);
  shape(
    x,
    P(
      `M-40 ${G} L-40 ${G - 90} Q180 ${G - 60} 330 ${G - 270} L372 ${G - 270} L388 ${G}Z`,
    ),
    "#fff",
    11,
  );
  shape(
    x,
    P(`M690 ${G} Q820 ${G - 150} 1140 ${G - 40} L1140 ${G}Z`),
    "#EAF4FE",
    11,
  );
  x.fillStyle = C.blue;
  x.fill(
    poly([
      [318, G - 262],
      [380, G - 262],
      [380, G - 236],
      [300, G - 236],
    ]),
  );
  flag(x, 420, G, t, C.pink);
  flag(x, 650, G, t, C.lemon);
  const T0 = 1.75,
    v = (u + 0.55) % T0,
    no = Math.floor((u + 0.55) / T0),
    k = v / T0,
    up = clamp((k - 0.28) / 0.56);
  let px, py, rot;
  if (k < 0.28) {
    const q = k / 0.28;
    px = lerp(-240, 340, q);
    py = px < 120 ? G - 84 : lerp(G - 84, G - 262, ((px - 120) / 220) ** 1.6);
    rot = px < 120 ? 0 : -0.6 * clamp((px - 120) / 200);
  } else if (k < 0.84) {
    px = lerp(340, 860, up);
    py = lerp(G - 262, G - 110, up) - Math.sin(up * Math.PI) * 70;
    rot = lerp(-0.6, 0.2 + Math.PI * 2 * (no % 2 ? -1 : 1), eio(up));
  } else {
    const q = (k - 0.84) / 0.16;
    px = lerp(860, 1300, q);
    py = G - 96 + q * 40;
    rot = 0.16;
  }
  const h = 260;
  at(
    x,
    px,
    py - h * 0.45,
    () =>
      mascot(x, 0, h * 0.45, {
        h,
        board: true,
        goggles: true,
        mouth: "open",
        armL: 50,
        armR: -120,
        wind: 0.8,
        ...(no % 3 ? PAL[no % 3] : {}),
      }),
    1,
    rot,
  );
  snowfall(x, t, { n: 50, wind: 60 });
}
/** 日めくりカレンダー */
function calendar(x, c) {
  const { t, u, a } = c;
  daySky(x, t);
  for (const [px, h] of [
    [60, 280],
    [960, 300],
  ])
    tree(x, px, G + 4, h);
  ground(x, G, C.snow, 0);
  const day = a + 0.2,
    n = 5,
    flip = clamp((u - 0.35) / (day - 0.35)) * n,
    done = u >= day,
    k = done
      ? 1 + 0.14 * Math.exp(-(u - day) * 7) * Math.cos((u - day) * 18)
      : 1;
  const leaf = (s) => {
    shape(x, rr(-280, -10, 560, 400, 26), "#fff", 11);
    if (s) text(x, s, 0, 250, 170, C.pink, { max: 500 });
    else {
      x.fillStyle = "#D5E4F3";
      for (let i = 0; i < 3; i++) x.fill(rr(-150, 100 + i * 80, 300, 34, 17));
    }
  };
  at(
    x,
    500,
    590,
    () => {
      x.fillStyle = "rgba(20,41,75,.16)";
      x.fill(rr(-272, 20, 568, 400, 26));
      leaf(done || flip > n - 1 ? c.main : "");
      if (!done) {
        const f = flip % 1;
        if (flip < n - 1 || f > 0) {
          x.save();
          x.translate(f * 560, -ei(f) * 320);
          x.rotate(f * 0.7);
          x.globalAlpha = 1 - ei(f);
          leaf("");
          x.restore();
        }
      }
      shape(x, rr(-280, -70, 560, 100, 26), C.blue, 11);
      for (const q of [-150, 150])
        shape(x, rr(q - 14, -104, 28, 76, 14), "#fff", 8);
    },
    k,
  );
  mascot(
    x,
    300,
    G + 110 - (done ? Math.abs(Math.sin((u - day) * 7)) * 60 : 0),
    { h: 350, ...(done ? cheer(t) : { look: 0.5, armL: 10 }) },
  );
  snowfall(x, t, { n: 50, wind: 40 });
}
/** 身支度（更衣室のカーテン） */
function gear(x, c) {
  const { t, u, a } = c,
    top = 440;
  x.fillStyle = grad(x, 0, G, "#FFE3E9", "#FFF0F3");
  x.fillRect(0, 0, W, G);
  x.fillStyle = grad(x, G, H, "#fff", "#F1F6FC");
  x.fillRect(0, G, W, H);
  shape(x, `M-20 ${G} L1100 ${G}`, null, 9);
  for (const q of [0, 1])
    for (let i = 0; i < 2; i++) {
      const lx = q ? 860 + i * 110 : -10 + i * 110;
      shape(x, rr(lx, G - 460, 106, 456, 8), i % 2 ? "#FFC2CE" : "#FFD5DD", 9);
      shape(x, circ(lx + 84, G - 230, 7), C.line, 0);
    }
  const shut = Math.max(0.5, a - 0.45),
    cl = clamp(eio(prog(u, shut, 0.22)) - eio(prog(u, a + 0.05, 0.25))),
    on = u > a,
    v = u - a;
  mascot(x, 500, G + 70 - (on ? Math.abs(Math.sin(v * 6)) * 34 : 0), {
    h: 500,
    goggles: on,
    eyes: "open",
    mouth: on ? "open" : "cat",
    armL: on ? 34 + pulse(t, 18, 10) : 12,
    armR: on ? -110 + pulse(t, 18, 10) : 0,
    wind: on ? 0.2 : 0,
  });
  if (on && v < 0.7) {
    const k = eo(prog(v, 0.05, 0.6));
    x.save();
    x.strokeStyle = C.lemon;
    x.lineWidth = 18;
    x.globalAlpha = 1 - k;
    for (let i = 0; i < 12; i++) {
      const q = (i / 12) * 6.283;
      x.beginPath();
      x.moveTo(
        500 + Math.cos(q) * (300 + k * 60),
        960 + Math.sin(q) * (300 + k * 60),
      );
      x.lineTo(
        500 + Math.cos(q) * (300 + k * 150),
        960 + Math.sin(q) * (300 + k * 150),
      );
      x.stroke();
    }
    x.restore();
  }
  for (const q of [-1, 1]) {
    const w = lerp(34, 300, cl),
      px = q < 0 ? 205 : 795 - w;
    shape(x, rr(px, top + 60, w, G - top - 40, 10), C.sky, 10);
    for (let i = 1; i < 5; i++)
      shape(
        x,
        `M${(px + (w * i) / 5) | 0} ${top + 80} L${(px + (w * i) / 5) | 0} ${G + 4}`,
        null,
        6,
        C.blue,
      );
  }
  shape(x, `M180 ${top + 54} L820 ${top + 54}`, null, 18, "#5B7390");
}
/** お店（実在の店の絵ではない） */
function shop(x, c) {
  const { t, u, a } = c;
  daySky(x, t);
  for (const [px, h] of [
    [20, 300],
    [1000, 320],
  ])
    tree(x, px, G + 4, h);
  shape(x, rr(130, G - 560, 780, 560, 10), "#FFF6E3", 11);
  shape(x, rr(170, G - 545, 700, 110, 18), C.blue, 9);
  text(x, c.spot.place || "SNOW SHOP", 520, G - 466, 66, "#fff", { max: 640 });
  shape(x, rr(180, G - 340, 390, 300, 12), "#CDEBFF", 10);
  const cols = [C.pink, C.lemon, "#12B5A6", "#8B5CF6"];
  for (let i = 0; i < 4; i++)
    at(
      x,
      236 + i * 92,
      G - 190,
      () => {
        shape(x, rr(-27, -122, 54, 244, 27), cols[i], 9);
        x.fillStyle = "rgba(255,255,255,.6)";
        x.fill(rr(-14, -60, 28, 14, 7));
        x.fill(rr(-14, 40, 28, 14, 7));
      },
      1 + (Math.floor(u * 2.4) % 4 === i ? 0.07 : 0),
      0.06,
    );
  const op = eio(prog(u, a, 0.3)) * 92;
  x.save();
  x.clip(rr(630, G - 330, 200, 330, 8));
  x.fillStyle = "#FFF2A8";
  x.fillRect(630, G - 330, 200, 330);
  shape(x, rr(630 - op, G - 330, 100, 330, 4), "#9FD8FF", 9);
  shape(x, rr(730 + op, G - 330, 100, 330, 4), "#9FD8FF", 9);
  x.restore();
  shape(x, rr(630, G - 330, 200, 330, 8), null, 11);
  for (let i = 0; i < 9; i++)
    shape(
      x,
      P(`M${120 + i * 89} ${G - 430} h89 v56 q-44 40 -89 0Z`),
      i % 2 ? "#fff" : C.pink,
      8,
    );
  ground(x, G, C.snow, 0);
  const k = eio(prog(u, 0.25, Math.max(0.6, a - 0.3))),
    mv = k > 0 && k < 1;
  mascot(
    x,
    lerp(120, 700, k),
    G + 90 - (mv ? step(u) : u > a ? Math.abs(Math.sin((u - a) * 6)) * 40 : 0),
    {
      h: 360,
      ...(u > a + 0.2
        ? cheer(t)
        : {
            foot: mv ? u * 13 : 0,
            look: 0.6,
            armL: mv ? Math.sin(u * 13) * 26 : 10,
          }),
    },
  );
  snowfall(x, t, { n: 46, wind: 40 });
}
/** スクール */
function school(x, c) {
  const { t, u } = c;
  daySky(x, t);
  const s = slope(x, 620, G, t, { w: 760, h: 420 });
  skiers(x, s, t, 2, 0.35);
  for (const [px, h] of [
    [50, 280],
    [170, 210],
  ])
    tree(x, px, G + 4, h);
  ground(x, G, C.snow, 0);
  const beat = Math.sin(u * 4.2),
    up = Math.max(0, beat);
  mascot(x, 250, G + 60, {
    h: 380,
    eyes: "happy",
    mouth: beat > 0 ? "open" : "cat",
    hat: "#FF5C7A",
    scarf: "#fff",
    armL: 20 + up * 60,
    armR: -40 - up * 90,
    look: 0.6,
    board: true,
  });
  for (let i = 0; i < 3; i++) {
    const d = Math.max(0, Math.sin((u - 0.18 - i * 0.07) * 4.2));
    mascot(x, 530 + i * 165, G + 96 + i * 8, {
      h: 235,
      board: true,
      eyes: "open",
      mouth: d > 0.3 ? "open" : "cat",
      look: -0.7,
      armL: 20 + d * 60,
      armR: -40 - d * 90,
      rot: Math.sin((u + i) * 5) * 0.05,
      ...PAL[(i + 1) % 3],
    });
  }
  snowfall(x, t, { n: 46, wind: 40 });
}

module.exports = {
  walk,
  bus: (x, c) => ride(x, c, "バス"),
  train,
  car: carArt,
  gondola: gondolaArt,
  run,
  steep,
  snow,
  ticket,
  night,
  onsen,
  hotel: hotelArt,
  kids,
  park,
  ollie,
  press,
  spin,
  calendar,
  gear,
  shop,
  school,
};
