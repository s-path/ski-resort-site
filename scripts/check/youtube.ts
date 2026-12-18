/**
 * ライブカメラの YouTube 配信の点検：data/livecams.ts の動画が、いまもライブ配信中かを確かめる。
 *   使い方: pnpm check:youtube
 * 配信を立て直すと動画IDが変わり、古いIDは「配信終了」になる。終わっていたら公式ページで新しいIDを確かめて直す。
 * 再生リスト・チャンネル指定の配信は、YouTube 側で新しい配信に切り替わるので点検しない。
 */
import { LIVE_CAMS } from "../../data/livecams";

const results: string[] = [];
for (const cam of LIVE_CAMS) {
  for (const s of cam.streams ?? []) {
    if (!s.videoId) continue;
    const url = `https://www.youtube.com/watch?v=${s.videoId}`;
    try {
      const html = await fetch(url, {
        headers: { "accept-language": "ja", "user-agent": "Mozilla/5.0" },
        signal: AbortSignal.timeout(15000),
      }).then((r) => r.text());
      const live = /"isLiveNow":true/.test(html);
      const gone = /"status":"(ERROR|UNPLAYABLE|LOGIN_REQUIRED)"/.test(html);
      if (!live)
        results.push(
          `- ${cam.resortId}「${s.label}」：${gone ? "再生できない" : "配信中ではない"} ${url}`,
        );
    } catch (e) {
      results.push(
        `- ${cam.resortId}「${s.label}」：開けない（${(e as Error).message}）`,
      );
    }
  }
}
console.log(
  results.length
    ? `配信中でない動画（${results.length}件）\n${results.join("\n")}`
    : "すべて配信中",
);
