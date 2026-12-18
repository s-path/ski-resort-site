"use client";

import { GoogleAnalytics } from "@next/third-parties/google";
import { useEffect, useMemo, useState } from "react";
import { classifyLink, track } from "@/lib/analytics";

/** この端末を計測から外す印（localStorage のキー） */
const KEY = "snowline-notrack";

function optedOut() {
  try {
    return localStorage.getItem(KEY) === "1";
  } catch {
    return false;
  }
}

/**
 * アクセス解析（GA4）。
 * 運営者の閲覧を数えないよう、?notrack=1 を一度開いた端末（ブラウザ）では計測しない。?notrack=0 で元に戻す。
 * 印は localStorage に残るので、次からは普通に見ても計測されない
 */
export function SiteAnalytics({
  gaId,
  officialHosts,
}: {
  gaId?: string;
  /** スキー場の公式サイトのホスト名（www. なし）。公式サイトへのクリックを数えるのに使う */
  officialHosts: string[];
}) {
  const hosts = useMemo(() => new Set(officialHosts), [officialHosts]);
  // 外へのリンクのクリック（公式サイト・アフィリエイト・地図）を数える。1か所でまとめて拾う
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]");
      if (!a) return;
      const hit = classifyLink(a.getAttribute("href") ?? "", hosts);
      if (hit)
        track(hit.name, { ...hit.params, page_path: window.location.pathname });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () =>
      document.removeEventListener("click", onClick, { capture: true });
  }, [hosts]);
  // 印を確かめるまでは GA を読み込まない（読み込んでから止めると最初の1回が送られてしまうため）
  const [ready, setReady] = useState(false);
  const [off, setOff] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    const url = new URL(window.location.href);
    const p = url.searchParams.get("notrack");
    if (p === "1" || p === "0") {
      try {
        if (p === "1") localStorage.setItem(KEY, "1");
        else localStorage.removeItem(KEY);
      } catch {}
      setNotice(
        p === "1"
          ? "この端末（ブラウザ）からのアクセスを計測から外しました"
          : "この端末（ブラウザ）からのアクセスを計測に戻しました",
      );
      // URL から ?notrack を消す（ブックマークや共有で広がらないように）
      url.searchParams.delete("notrack");
      window.history.replaceState(
        null,
        "",
        url.pathname + url.search + url.hash,
      );
    }
    setOff(optedOut());
    setReady(true);
  }, []);

  useEffect(() => {
    if (!notice) return;
    const id = window.setTimeout(() => setNotice(null), 4000);
    return () => window.clearTimeout(id);
  }, [notice]);

  return (
    <>
      {ready && !off && gaId && <GoogleAnalytics gaId={gaId} />}
      {notice && (
        <p
          role="status"
          className="fixed inset-x-4 bottom-4 z-50 mx-auto max-w-sm rounded-lg bg-navy-950 px-4 py-3 text-center text-[13px] font-semibold text-white shadow-[0_8px_24px_rgba(15,23,42,0.3)]"
        >
          {notice}
        </p>
      )}
    </>
  );
}
