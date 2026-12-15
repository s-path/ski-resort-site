"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ShortVideoCard } from "@/components/ShortVideoCard";
import type { ShortVideo } from "@/lib/videos";

/** 次の動画へ進むまでの時間（ミリ秒） */
const INTERVAL = 5000;

/**
 * トップの動画まとめ。新しい順に横に並べ、5秒ごとに次の動画へスクロールする。
 * いま選ばれている動画は少し拡大し、サムネイルをゆっくりズームさせる。
 * 触っている間（ホバー・フォーカス・タッチ）、ポップアップで再生中、画面外、
 * 「視差効果を減らす」設定のときは自動で進めない
 */
export function VideoCarousel({ videos }: { videos: ShortVideo[] }) {
  const listRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(false);
  // 自動スクロール中は、スクロール位置から active を計算し直さない
  const autoScrolling = useRef(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // 画面に見えている間だけ進める
  useEffect(() => {
    const el = listRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), {
      threshold: 0.4,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const scrollToIndex = useCallback((i: number) => {
    const list = listRef.current;
    const item = list?.children[i] as HTMLElement | undefined;
    if (!list || !item) return;
    autoScrolling.current = true;
    list.scrollTo({
      left:
        item.offsetLeft -
        list.offsetLeft -
        parseFloat(getComputedStyle(list).paddingLeft),
      behavior: "smooth",
    });
    window.setTimeout(() => {
      autoScrolling.current = false;
    }, 800);
  }, []);

  useEffect(() => {
    if (paused || !visible || reduced || videos.length < 2) return;
    const id = window.setTimeout(() => {
      // ポップアップで再生しているときは進めない
      if (document.querySelector("dialog[open]")) return;
      const next = (active + 1) % videos.length;
      setActive(next);
      scrollToIndex(next);
    }, INTERVAL);
    return () => window.clearTimeout(id);
  }, [active, paused, visible, reduced, videos.length, scrollToIndex]);

  // 手でスクロールしたら、左端にいちばん近い動画を選ぶ
  const onScroll = () => {
    if (autoScrolling.current) return;
    const list = listRef.current;
    if (!list) return;
    const start = list.scrollLeft;
    let best = 0;
    let bestDist = Number.POSITIVE_INFINITY;
    Array.from(list.children).forEach((c, i) => {
      const d = Math.abs(
        (c as HTMLElement).offsetLeft -
          list.offsetLeft -
          parseFloat(getComputedStyle(list).paddingLeft) -
          start,
      );
      if (d < bestDist) {
        bestDist = d;
        best = i;
      }
    });
    if (best !== active) setActive(best);
  };

  return (
    <ul
      ref={listRef}
      onScroll={onScroll}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => setPaused(false)}
      aria-label="新しい順の動画（5秒ごとに次へ進みます）"
      className="no-scrollbar -mx-4 flex max-w-[100vw] snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 py-3 sm:mx-0 sm:max-w-none sm:scroll-px-0 sm:gap-5 sm:px-0"
    >
      {videos.map((v, i) => (
        <li
          key={v.id}
          data-active={i === active}
          className="video-slide w-[42vw] max-w-[200px] shrink-0 snap-start sm:w-[calc((100%-4*20px)/4.6)] sm:max-w-none"
        >
          <ShortVideoCard video={v} />
        </li>
      ))}
    </ul>
  );
}
