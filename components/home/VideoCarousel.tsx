"use client";

import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { Icon } from "@/components/Icons";
import { ShortVideoCard } from "@/components/ShortVideoCard";
import type { ShortVideo } from "@/lib/videos";

/** 次の動画へ進むまでの時間（ミリ秒） */
const INTERVAL = 5000;
/** スムーズスクロールが終わるまでの目安（ミリ秒） */
const SCROLL_MS = 700;
/** 手でのスクロールが止まったとみなすまでの時間（ミリ秒） */
const SETTLE_MS = 160;
/** PCで一度に見える本数（4.6本）に、1本ずつ進める分を足した数 */
const AHEAD = 6;

/**
 * トップの動画まとめ。新しい順に横に並べ、5秒ごとに次の動画へスクロールする。
 * 選ばれている動画（左端）の前にも動画を何本か置き、左右どちらへもスクロールできる。
 * スクロールが止まるたびに反対側の端から動画を回して、途切れずにループする。
 * PCは左右の矢印ボタンでも1本ずつ動かせる（ふつうのマウスは横スクロールできないため）。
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
  /** 選ばれている動画の前（左の見えないところ）に置いておく本数 */
  const lead = Math.max(
    0,
    Math.min(Math.floor(videos.length / 3), videos.length - AHEAD),
  );
  // 並びを回した直後に合わせる位置（選ばれている動画の左端からのずれ。px）
  const restore = useRef<number | null>(null);
  /** スムーズスクロール中の行き先（動いていなければ null） */
  const movingTo = useRef<number | null>(null);
  const touching = useRef(false);
  const settleTimer = useRef<number | undefined>(undefined);
  const rotateTimer = useRef<number | undefined>(undefined);
  useEffect(
    () => () => {
      window.clearTimeout(rotateTimer.current);
      window.clearTimeout(settleTimer.current);
    },
    [],
  );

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

  /** target 番目の動画の前に lead 本が来るように、並びを回す（見た目の位置は変えない） */
  const rotateTo = (target: number, shift = 0) => {
    const by = target - lead;
    if (by === 0) return;
    restore.current = shift;
    setOrder((o) => {
      const k = (by + o.length) % o.length;
      return [...o.slice(k), ...o.slice(0, k)];
    });
  };

  // 回したあとの並びで、選ばれている動画に位置を合わせる
  // biome-ignore lint/correctness/useExhaustiveDependencies: 並びが変わったときだけ動かす
  useLayoutEffect(() => {
    if (restore.current === null) return;
    const list = listRef.current;
    if (list) list.scrollLeft = offsetOf(lead) + restore.current;
    restore.current = null;
  }, [order]);

  // 開いた直後：いちばん新しい動画を左端に見せたまま、前にも動画を置く
  // biome-ignore lint/correctness/useExhaustiveDependencies: 最初の1回だけ
  useLayoutEffect(() => rotateTo(0), []);

  // 画面の幅が変わったら、選ばれている動画に位置を合わせ直す
  // biome-ignore lint/correctness/useExhaustiveDependencies: 並び・選択が変わるたびに張り直す
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    let width = list.clientWidth;
    const ro = new ResizeObserver(() => {
      if (list.clientWidth === width) return;
      width = list.clientWidth;
      const i = order.findIndex((v) => v.id === activeId);
      if (i >= 0) list.scrollLeft = offsetOf(i);
    });
    ro.observe(list);
    return () => ro.disconnect();
  }, [order, activeId]);

  /** 動いている途中なら、行き先に着いたことにして並びを回す */
  const finishMove = () => {
    const target = movingTo.current;
    if (target === null) return;
    window.clearTimeout(rotateTimer.current);
    movingTo.current = null;
    rotateTo(target);
  };

  /** 前（-1）・次（1）の動画へ動かす */
  const go = (dir: 1 | -1) => {
    window.clearTimeout(settleTimer.current);
    // 続けて押されたら、前の動きを終わらせてから次へ動かす。
    // 手で動かした直後（並びを回す前）も、先に回して行き先の動画を用意する
    let base = movingTo.current ?? nearestIndex();
    const current = order[base];
    if (base !== lead) {
      flushSync(() => {
        if (movingTo.current !== null) finishMove();
        else rotateTo(base);
      });
      base = lead;
    }
    const list = listRef.current;
    const target = base + dir;
    const at = order.findIndex((v) => v.id === current?.id);
    const next = order[(at + dir + order.length) % order.length];
    if (!list || !next || target < 0) return;
    movingTo.current = target;
    setActiveId(next.id);
    list.scrollTo({
      left: offsetOf(target),
      behavior: reduced ? "auto" : "smooth",
    });
    // 選択の切り替えで再描画されても止まらないよう、ref に持つ
    rotateTimer.current = window.setTimeout(finishMove, SCROLL_MS);
  };

  const paused = stopped || hovering || !visible || reduced;

  // biome-ignore lint/correctness/useExhaustiveDependencies: 並び・選択が変わるたびにタイマーを張り直す
  useEffect(() => {
    if (paused || order.length < 2) return;
    const id = window.setTimeout(() => {
      // ポップアップで再生しているときは進めない
      if (document.querySelector("dialog[open]")) return;
      go(1);
    }, INTERVAL);
    return () => window.clearTimeout(id);
  }, [paused, order, activeId]);

  // 手でスクロールしたら、左端にいちばん近い動画を選ぶ
  const onScroll = () => {
    if (movingTo.current !== null || restore.current !== null) return;
    const id = order[nearestIndex()]?.id;
    if (id && id !== activeId) setActiveId(id);
    settleSoon();
  };

  /** 手でのスクロールが止まったら、左右どちらへも続けて動かせるように並びを回す */
  const settleSoon = () => {
    window.clearTimeout(settleTimer.current);
    settleTimer.current = window.setTimeout(() => {
      const list = listRef.current;
      if (!list || touching.current || movingTo.current !== null) return;
      // Tabキーで選んでいる途中や再生中に並びを変えると、選んでいる場所を見失うため回さない
      if (list.querySelector(":focus-visible, dialog[open]")) return;
      const i = nearestIndex();
      rotateTo(i, list.scrollLeft - offsetOf(i));
    }, SETTLE_MS);
  };

  const endTouch = () => {
    touching.current = false;
    setHovering(false);
    settleSoon();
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

  const arrow = (dir: 1 | -1) => (
    <button
      type="button"
      onClick={() => go(dir)}
      aria-label={dir === 1 ? "次の動画へ" : "前の動画へ"}
      className={`chip absolute top-[calc(12px+(100cqw-80px)/4.6*8/9)] z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-white text-navy-700 shadow-[0_4px_16px_rgba(30,41,59,0.18)] sm:flex ${dir === 1 ? "-right-5" : "-left-5"}`}
    >
      <Icon name={dir === 1 ? "chevronRight" : "chevronLeft"} size={20} />
    </button>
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
      {/* 矢印の高さは、動画の幅（下のカードと同じ指定）からサムネイルの中央を計算する */}
      <div
        className="sm:@container relative"
        onPointerEnter={() => setHovering(true)}
        onPointerLeave={() => setHovering(false)}
      >
        {lead > 0 && arrow(-1)}
        <ul
          ref={listRef}
          onScroll={onScroll}
          onFocus={() => setHovering(true)}
          onBlur={() => setHovering(false)}
          onTouchStart={() => {
            touching.current = true;
            setHovering(true);
          }}
          onTouchEnd={endTouch}
          onTouchCancel={endTouch}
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
        {lead > 0 && arrow(1)}
      </div>
    </div>
  );
}
