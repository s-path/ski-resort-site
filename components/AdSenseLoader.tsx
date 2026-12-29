"use client";

import { useEffect } from "react";

/**
 * Google AdSense のスクリプトを、ページの読み込み（load）が終わってから入れる。
 * head に async で置くと、CSS の読み込みと重なったときにページ全体のレイアウトのずれ（CLS）として
 * 数えられ、最初の表示も遅くなるため。先に置かれた広告の枠（AdSlot の push）は、読み込まれた時点でまとめて処理される
 */
export function AdSenseLoader({ client }: { client: string }) {
  useEffect(() => {
    const src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${client}`;
    const add = () => {
      if (document.querySelector(`script[src="${src}"]`)) return;
      const s = document.createElement("script");
      s.async = true;
      s.src = src;
      s.crossOrigin = "anonymous";
      document.head.appendChild(s);
    };
    if (document.readyState === "complete") {
      add();
      return;
    }
    window.addEventListener("load", add, { once: true });
    return () => window.removeEventListener("load", add);
  }, [client]);
  return null;
}
