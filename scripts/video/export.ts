/**
 * 動画づくりの下準備：content/videos/<id>.json を読み、スキー場の名前・県・エリアを足した
 * JSON を書き出す（make.py はこの JSON だけを見て動画を作る）。
 *   使い方: pnpm video <id>
 */
import { readFileSync, writeFileSync } from "node:fs";
import { getResort } from "../../lib/resorts";
import type { VideoSpec } from "../../lib/videos";

const id = process.argv[2];
if (!id)
  throw new Error(
    "動画の id を指定してください（例: pnpm video 2026-11-30-open-week）",
  );
const spec: VideoSpec = JSON.parse(
  readFileSync(`content/videos/${id}.json`, "utf8"),
);
const sections = spec.sections.map((s) => ({
  ...s,
  items: s.items.map((item) => {
    if (!item.resortId) {
      if (!item.name) throw new Error("resortId か name のどちらかが必要です");
      return { ...item, name: item.name, pref: null, area: item.sub ?? "" };
    }
    const r = getResort(item.resortId);
    if (!r) throw new Error(`スキー場が見つかりません: ${item.resortId}`);
    // 説明（note）がない行は、スキー場の特徴タグを代わりに出す
    return {
      ...item,
      name: r.name,
      pref: r.prefecture,
      area: r.areaLabel,
      tags: item.tags ?? r.tags.slice(0, 4),
    };
  }),
}));
const out = `/tmp/video-${id}.json`;
writeFileSync(out, JSON.stringify({ ...spec, sections }, null, 2));
console.log(out);
