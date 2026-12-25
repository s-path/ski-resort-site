/**
 * 動画を書き出す：node render.js <id>
 *   /tmp/video-<id>.json（export.ts が作る）→ public/videos/<id>.mp4 と <id>.jpg（サムネイル）
 *   確認用の静止画だけ：node render.js <id> stills [guide]
 */
const { spawn } = require("node:child_process");
const fs = require("node:fs");
const path = require("node:path");
const os = require("node:os");
const { createCanvas, W, H } = require("./kit");
const { build } = require("./scenes");
const { check } = require("./story");

const FPS = 30;
const SUB = 8; // 1コマを8回に分けて描き、混ぜて動きのぶれを付ける
const SHUTTER = 0.4;
const [id, mode, ...rest] = process.argv.slice(2);
const spec = JSON.parse(fs.readFileSync(`/tmp/video-${id}.json`, "utf8"));
const errors = check(spec.video.story);
if (errors.length) {
  console.error(`${id} の台本を直してください:\n- ${errors.join("\n- ")}`);
  process.exit(1);
}
const { draw, T } = build(spec);
const frames = Math.round(T.total * FPS);

function run(cmd, args, stdin = "ignore") {
  const p = spawn(cmd, args, { stdio: [stdin, "inherit", "inherit"] });
  const done = new Promise((ok, ng) => {
    p.on("error", ng);
    p.on("close", (code) =>
      code ? ng(new Error(`${cmd} が失敗しました（${code}）`)) : ok(),
    );
  });
  return { p, done };
}
const ffmpeg = (...args) => run("ffmpeg", ["-v", "error", "-y", ...args]).done;

/** a〜b コマ目を1本の中間ファイルにする（並行して動かす） */
async function part(a, b, out) {
  const { p, done } = run(
    "ffmpeg",
    [
      ...["-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgba"],
      ...["-s", `${W}x${H}`, "-r", String(FPS * SUB), "-i", "-", "-vf"],
      `tmix=frames=${SUB},select='eq(mod(n\\,${SUB})\\,${SUB - 1})',setpts=N/${FPS}/TB,format=yuv444p`,
      ...["-r", String(FPS), "-c:v", "libx264", "-preset", "veryfast"],
      ...["-crf", "6", out],
    ],
    "pipe",
  );
  const canvas = createCanvas(W, H);
  const x = canvas.getContext("2d");
  for (let i = a; i < b; i++) {
    for (let s = 0; s < SUB; s++) {
      x.save();
      draw(x, i / FPS + (s / SUB) * (SHUTTER / FPS));
      x.restore();
      const data = Buffer.from(x.getImageData(0, 0, W, H).data.buffer);
      if (!p.stdin.write(data))
        await new Promise((ok) => p.stdin.once("drain", ok));
    }
  }
  p.stdin.end();
  await done;
}

async function video() {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), `video-${id}-`));
  const n = Math.max(1, Math.min(8, os.availableParallelism()));
  const cut = (i) => String(Math.round((frames * i) / n));
  const parts = Array.from({ length: n }, (_, i) => `${tmp}/${i}.mp4`);
  await Promise.all(
    parts.map(
      (f, i) =>
        run(process.execPath, [__filename, id, "part", cut(i), cut(i + 1), f])
          .done,
    ),
  );
  fs.writeFileSync(
    `${tmp}/list.txt`,
    parts.map((f) => `file '${f}'`).join("\n"),
  );
  const out = path.join(__dirname, "../../public/videos", id);
  const bt709 = ["-colorspace", "-color_primaries", "-color_trc"].flatMap(
    (k) => [k, "bt709"],
  );
  await ffmpeg(
    ...["-f", "concat", "-safe", "0", "-i", `${tmp}/list.txt`, "-vf"],
    "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p",
    ...["-c:v", "libx264", "-preset", "slow", "-crf", "27"],
    ...["-profile:v", "high", ...bt709, "-movflags", "+faststart"],
    `${tmp}/out.mp4`,
  );
  // サムネイルはタイトルの文字が出そろったところ
  await ffmpeg(
    ...["-ss", String(T.title + 1.9), "-i", `${tmp}/out.mp4`],
    ...["-frames:v", "1", "-vf", "scale=540:960", "-q:v", "4", `${out}.jpg`],
  );
  fs.copyFileSync(`${tmp}/out.mp4`, `${out}.mp4`);
  fs.rmSync(tmp, { recursive: true });
  console.log(`${path.relative(process.cwd(), out)}.mp4 ${T.total}秒`);
  if (Math.round(T.total) !== spec.duration)
    console.log(`JSON の duration を ${Math.round(T.total)} にしてください`);
}

/** 場面ごとの静止画を1枚に並べる。guide = SNSのボタン等で隠れる範囲を赤く塗る */
function stills() {
  const times = [0.9, 1.9, T.title + 1.9];
  for (const { start, end } of T.spots) {
    const step = (end - start) / 5;
    for (let i = 0; i < 5; i++) times.push(start + step * (i + 0.85));
  }
  times.push(T.recap + 2.2, T.end + 0.12, T.end + 2.4);
  const cols = 7;
  const w = 270;
  const h = 480;
  const sheet = createCanvas(cols * w, Math.ceil(times.length / cols) * h);
  const s = sheet.getContext("2d");
  const canvas = createCanvas(W, H);
  const x = canvas.getContext("2d");
  for (const [i, t] of times.entries()) {
    x.save();
    draw(x, t);
    x.restore();
    x.setTransform(1, 0, 0, 1, 0, 0);
    if (rest.includes("guide")) {
      x.fillStyle = "rgba(255,0,0,.22)";
      x.fillRect(0, 1536, W, 384);
      x.fillRect(W - 150, 0, 150, 1536);
    }
    s.drawImage(canvas, (i % cols) * w, Math.floor(i / cols) * h, w - 4, h - 4);
  }
  const out = `/tmp/video-${id}-stills.png`;
  fs.writeFileSync(out, sheet.toBuffer("image/png"));
  console.log(out);
}

if (mode === "part") part(Number(rest[0]), Number(rest[1]), rest[2]);
else if (mode === "stills") stills();
else video();
