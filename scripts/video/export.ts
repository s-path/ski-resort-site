/**
 * 動画づくりの下準備：content/videos/<id>.json を読み、スキー場の名前・県・エリアを足した
 * JSON を書き出す（render.js はこの JSON だけを見て動画を作る）。
 *   使い方: pnpm video <id>
 */
import { readFileSync, writeFileSync } from "node:fs";
import { getResort } from "../../lib/resorts";
import type { VideoSpec } from "../../lib/videos";

type StorySpot = { resortId?: string; name?: string; sub?: string };

const id = process.argv[2];
if (!id)
  throw new Error(
    "動画の id を指定してください（例: pnpm video 2026-11-30-open-week）",
  );
const spec: VideoSpec = JSON.parse(
  readFileSync(`content/videos/${id}.json`, "utf8"),
);
// 台本（video.story）のスポットに、スキー場の名前と「県・エリア」を足す
const story = spec.video.story as { spots?: StorySpot[] } | undefined;
const spots = story?.spots?.map((spot) => {
  if (!spot.resortId) return { ...spot, sub: spot.sub ?? "" };
  const r = getResort(spot.resortId);
  if (!r) throw new Error(`スキー場が見つかりません: ${spot.resortId}`);
  const sub = spot.sub ?? `${r.prefecture}・${r.areaLabel}`;
  return { ...spot, name: r.name, sub };
});
const video = { ...spec.video, story: story && { ...story, spots } };
const out = `/tmp/video-${id}.json`;
writeFileSync(out, JSON.stringify({ ...spec, video }, null, 2));
console.log(out);
