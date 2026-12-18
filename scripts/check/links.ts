/**
 * リンク切れの点検：公式URL・お知らせ一覧・一時休業の出典・ライブカメラのページを開き、
 * 開けない（404・500番台・タイムアウト）ものを一覧にする。
 *   使い方: pnpm check:links
 * サーバーがボットを拒むサイトもあるので、「開けない」と出たものはブラウザで確かめてから直す。
 */
import { CLOSURES } from "../../data/closures";
import { LIVE_CAMS } from "../../data/livecams";
import { RESORT_DATA } from "../../data/resorts";

type Link = { where: string; url: string };
const links: Link[] = [];
for (const r of RESORT_DATA) {
  if (r.url) links.push({ where: `${r.id} の公式URL`, url: r.url });
  if (r.newsUrl)
    links.push({ where: `${r.id} のお知らせ一覧`, url: r.newsUrl });
}
for (const c of CLOSURES)
  links.push({ where: `${c.resortId} の休業の出典`, url: c.source.url });
for (const c of LIVE_CAMS)
  links.push({ where: `${c.resortId} のライブカメラ`, url: c.url });

async function status(url: string): Promise<string> {
  try {
    const res = await fetch(url, {
      redirect: "follow",
      signal: AbortSignal.timeout(15000),
      headers: { "user-agent": "Mozilla/5.0 (link check)" },
    });
    return res.ok ? "ok" : `HTTP ${res.status}`;
  } catch (e) {
    return (e as Error).message;
  }
}

const bad: string[] = [];
const queue = [...links];
async function worker() {
  for (let l = queue.shift(); l; l = queue.shift()) {
    const s = await status(l.url);
    if (s !== "ok") bad.push(`- ${l.where}：${s} ${l.url}`);
  }
}
await Promise.all(Array.from({ length: 6 }, worker));
console.log(
  bad.length
    ? `開けないリンク（${bad.length}件 / ${links.length}件）\n${bad.sort().join("\n")}`
    : `すべて開けた（${links.length}件）`,
);
