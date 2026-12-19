"use client";

import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Icon } from "@/components/Icons";
import { ShortVideoCard } from "@/components/ShortVideoCard";
import type { ShortVideo } from "@/lib/videos";

/** 次の動画へ進むまでの時間（ミリ秒） */
const INTERVAL = 5000;
/** スムーズスクロールが終わるまでの目安（ミリ秒） */
const SCROLL_MS = 700;

/**
 * トップの動画まとめ。新しい順に横に並べ、5秒ごとに次の動画へスクロールする。
 * 右へ進んだら、左端から外れた動画を列の最後に回して、途切れずにループする。
 * いま選ばれている動画は少し拡大し、サムネイルをゆっくりズームさせる。
 * 止めるボタンのほか、触っている間（ホバー・フォーカス・タッチ）、ポップアップで再生中、
 * 画面外、「視差効果を減らす」設定のときも自動では進めない
 */
export function VideoCarousel({ videos }: { videos: ShortVideo[] }) {
  const listRef = useRef<HTMLUListElement>(null);
  const [order, setOrder] = useState(videos);
  const [activeId, setActiveId] = useState(videos[0]?.id);
  const [stopped, setStopped] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(false);
  // 先頭から回した直後は、スクロール位置を左端に戻す
  const resetScroll = useRef(false);
  const moving = useRef(false);
  const rotateTimer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(rotateTimer.current), []);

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

  /** リストの左端から i 番目の動画までの距離 */
  const offsetOf = (i: number) => {
    const list = listRef.current;
    const item = list?.children[i] as HTMLElement | undefined;
    if (!list || !item) return 0;
    const pad = Number.parseFloat(getComputedStyle(list).paddingLeft);
    return item.offsetLeft - list.offsetLeft - pad;
  };

  /** いま左端にいちばん近い動画の位置 */
  const nearestIndex = () => {
    const list = listRef.current;
    if (!list) return 0;
    let best = 0;
    let bestDist = Number.POSITIVE_INFINITY;
    for (let i = 0; i < list.children.length; i++) {
      const d = Math.abs(offsetOf(i) - list.scrollLeft);
      if (d < bestDist) {
        bestDist = d;
        best = i;
      }
    }
    return best;
  };

  // 回したあとの並びで、左端の動画（＝選ばれている動画）に位置を合わせる
  // biome-ignore lint/correctness/useExhaustiveDependencies: 並びが変わったときだけ動かす
  useLayoutEffect(() => {
    if (!resetScroll.current) return;
    const list = listRef.current;
    if (list) list.scrollLeft = 0;
    resetScroll.current = false;
  }, [order]);

  const paused = stopped || hovering || !visible || reduced;

  // biome-ignore lint/correctness/useExhaustiveDependencies: 並び・選択が変わるたびにタイマーを張り直す
  useEffect(() => {
    if (paused || order.length < 2) return;
    const id = window.setTimeout(() => {
      const list = listRef.current;
      // ポップアップで再生しているときは進めない
      if (!list || document.querySelector("dialog[open]")) return;
      const target = nearestIndex() + 1;
      const next = order[target];
      if (!next) return;
      moving.current = true;
      setActiveId(next.id);
      list.scrollTo({ left: offsetOf(target), behavior: "smooth" });
      // 選択の切り替えでこの effect が張り直されても止まらないよう、ref に持つ
      rotateTimer.current = window.setTimeout(() => {
        // 左端より前に出た動画を、列の最後に回す
        resetScroll.current = true;
        moving.current = false;
        setOrder((o) => [...o.slice(target), ...o.slice(0, target)]);
      }, SCROLL_MS);
    }, INTERVAL);
    return () => window.clearTimeout(id);
  }, [paused, order, activeId]);

  // 手でスクロールしたら、左端にいちばん近い動画を選ぶ
  const onScroll = () => {
    if (moving.current || resetScroll.current) return;
    const id = order[nearestIndex()]?.id;
    if (id && id !== activeId) setActiveId(id);
  };

  /** 自動で進められる状態か（止めるボタン以外の一時停止も含む） */
  const running = !paused && order.length > 1;

  /** 見出しの説明文の下：次へ進むまでの残り時間と止めるボタン */
  const controls = (
    // 幅は動画1本分（下のカードと同じ指定）にそろえる
    <div className="flex w-[42vw] max-w-[200px] shrink-0 items-center gap-2 sm:w-[calc((100%-4*20px)/4.6)] sm:max-w-none">
      <div
        className="h-1 flex-1 overflow-hidden rounded-full bg-line"
        role="presentation"
      >
        {running && (
          <div
            key={`${activeId}-${order[0]?.id}`}
            className="meter h-full origin-left rounded-full bg-navy-700"
            style={{ animationDuration: `${INTERVAL}ms` }}
          />
        )}
      </div>
      <button
        type="button"
        onClick={() => setStopped((s) => !s)}
        aria-pressed={stopped}
        aria-label={stopped ? "自動で次の動画へ進める" : "自動で進むのを止める"}
        className="chip hit inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-line bg-white text-navy-700"
      >
        <Icon name={stopped ? "playCircle" : "pause"} size={12} />
      </button>
    </div>
  );

  return (
    <div className="-mt-2 flex flex-col gap-1 sm:-mt-3">
      {/* スマホは「すべて見る」をメーターの行の右に置き、説明文のすぐ下にメーターが来るようにする */}
      <div className="flex items-center gap-4">
        {!reduced && order.length > 1 && controls}
        <Link
          href="/videos"
          className="tlink hit ml-auto shrink-0 text-sm font-semibold text-navy-700 sm:hidden"
        >
          すべて見る →
        </Link>
      </div>
      <ul
        ref={listRef}
        onScroll={onScroll}
        onPointerEnter={() => setHovering(true)}
        onPointerLeave={() => setHovering(false)}
        onFocus={() => setHovering(true)}
        onBlur={() => setHovering(false)}
        onTouchStart={() => setHovering(true)}
        onTouchEnd={() => setHovering(false)}
        aria-label="新しい順の動画"
        className="fade-right no-scrollbar -mx-4 flex max-w-[100vw] sm:snap-x sm:snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 py-3 sm:mx-0 sm:max-w-none sm:scroll-px-0 sm:gap-5 sm:px-0"
      >
        {order.map((v) => {
          const active = v.id === activeId;
          return (
            <li
              key={v.id}
              data-active={active}
              className="video-slide w-[42vw] max-w-[200px] shrink-0 sm:snap-start sm:w-[calc((100%-4*20px)/4.6)] sm:max-w-none"
            >
              <ShortVideoCard video={v} />
            </li>
          );
        })}
      </ul>
    </div>
  );
}
