import { LIVE_CAMS, type LiveCam, type LiveStream } from "@/data/livecams";
import { resorts } from "./resorts";

/**
 * データにないスキー場の id を書いていたら、build のときに止める（書き間違いを本番に出さないため）
 */
function assertLiveCamIds(list: LiveCam[]) {
  const ids = new Set(resorts.map((r) => r.id));
  const unknown = list
    .filter((c) => !ids.has(c.resortId))
    .map((c) => c.resortId);
  if (unknown.length > 0) {
    throw new Error(
      `data/livecams.ts の誤り：知らないスキー場 ${unknown.join(", ")}`,
    );
  }
}
assertLiveCamIds(LIVE_CAMS);

/** YouTube の配信は「動画ID（11文字）・再生リストID・チャンネルIDのどれか1つ」を入れる */
function assertStreams(list: LiveCam[]) {
  for (const c of list) {
    for (const s of c.streams ?? []) {
      const given = [s.videoId, s.playlistId, s.channelId].filter(Boolean);
      const ok =
        given.length === 1 &&
        (s.videoId
          ? /^[\w-]{11}$/.test(s.videoId)
          : s.channelId
            ? /^UC[\w-]{22}$/.test(s.channelId)
            : /^[\w-]+$/.test(s.playlistId ?? ""));
      if (!ok) {
        throw new Error(
          `data/livecams.ts の誤り：${c.resortId} の「${s.label}」の動画ID・再生リストID`,
        );
      }
    }
  }
}
assertStreams(LIVE_CAMS);

/** YouTube の配信があるカメラ（公式） */
export const STREAM_CAMS = LIVE_CAMS.filter(
  (c) => (c.streams?.length ?? 0) > 0,
);

/** 配信の数（全スキー場の合計） */
export const STREAM_COUNT = STREAM_CAMS.reduce(
  (n, c) => n + (c.streams?.length ?? 0),
  0,
);

/** 埋め込みのURL（プライバシー強化モード。押したときだけ読み込む） */
export function streamEmbedUrl(s: LiveStream): string {
  // enablejsapi=1：再生できないときのエラーを受け取るため（components/LiveStreamCard.tsx）
  const q = "autoplay=1&mute=1&playsinline=1&rel=0&enablejsapi=1";
  if (s.videoId)
    return `https://www.youtube-nocookie.com/embed/${s.videoId}?${q}`;
  if (s.channelId)
    return `https://www.youtube-nocookie.com/embed/live_stream?channel=${s.channelId}&${q}`;
  return `https://www.youtube-nocookie.com/embed/videoseries?list=${s.playlistId}&${q}`;
}

/** YouTube で開くURL */
export function streamWatchUrl(s: LiveStream): string {
  if (s.videoId) return `https://www.youtube.com/watch?v=${s.videoId}`;
  if (s.channelId) return `https://www.youtube.com/channel/${s.channelId}/live`;
  return `https://www.youtube.com/playlist?list=${s.playlistId}`;
}

/** そのスキー場のライブカメラ（公式） */
export function liveCamsFor(resortId: string): LiveCam[] {
  return LIVE_CAMS.filter((c) => c.resortId === resortId);
}

export type { LiveCam, LiveStream };
export { LIVE_CAMS };
