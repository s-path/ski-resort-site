import { sendGAEvent } from "@next/third-parties/google";

/**
 * GA4 に操作のイベントを送る。計測しない端末（?notrack=1）や GA を読み込む前は何もしない。
 * 送るイベント（GA の管理画面で「キーイベント」に設定するもの）：
 * - official_click … スキー場の公式サイトへのリンク
 * - affiliate_click … 楽天トラベル（A8.net 経由）・Amazon へのリンク
 * - map_click … Google マップの道のり
 * - livecam_play … ライブカメラの再生
 * - livecam_error … ライブカメラが再生できなかった（stream_id で配信が分かる。動画IDの直しどき）
 * - favorite_add … お気に入りに追加
 */
export function track(
  name: string,
  params: Record<string, string | number> = {},
): void {
  if (typeof window === "undefined" || !("dataLayer" in window)) return;
  try {
    sendGAEvent("event", name, params);
  } catch {
    // 計測に失敗してもページの動きは止めない
  }
}

/** クリックされたリンクの行き先から、送るイベントを決める（当てはまらなければ null） */
export function classifyLink(
  href: string,
  officialHosts: ReadonlySet<string>,
): { name: string; params: Record<string, string> } | null {
  let url: URL;
  try {
    url = new URL(href, window.location.href);
  } catch {
    return null;
  }
  if (url.host === window.location.host || !/^https?:$/.test(url.protocol))
    return null;
  const host = url.host.replace(/^www\./, "");
  const link_url = url.href.slice(0, 200);
  if (officialHosts.has(host))
    return { name: "official_click", params: { link_url, link_domain: host } };
  if (/(rakuten\.co\.jp|a8\.net)$/.test(host))
    return {
      name: "affiliate_click",
      params: { link_url, service: "rakuten" },
    };
  if (/(amazon\.co\.jp|amazon\.com|amzn\.to)$/.test(host))
    return { name: "affiliate_click", params: { link_url, service: "amazon" } };
  if (/google\.[a-z.]+$/.test(host) && url.pathname.startsWith("/maps"))
    return { name: "map_click", params: { link_url } };
  return null;
}
