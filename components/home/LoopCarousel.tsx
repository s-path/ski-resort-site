"use client";

import {
  type ReactNode,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

/** 次のカードへ進むまでの時間（ミリ秒） */
const INTERVAL = 5000;
/** スムーズスクロールが終わるまでの目安（ミリ秒） */
const SCROLL_MS = 700;

export type LoopItem = { key: string; node: ReactNode };

/**
 * 横スクロールのカード列を、5秒ごとに1枚ずつ自動で進める。
 * 進んで左端から外れたカードは列の最後に回し、途切れずにループする。
 * 触っている間（ホバー・フォーカス・タッチ）、画面外、「視差効果を減らす」設定のときは進めない
 */
export function LoopCarousel({
  items,
  label,
  className,
  itemClassName,
}: {
  items: LoopItem[];
  label: string;
  className: string;
  itemClassName: string;
}) {
  const listRef = useRef<HTMLUListElement>(null);
  const [order, setOrder] = useState(items);
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(false);
  const resetScroll = useRef(false);
  const rotateTimer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(rotateTimer.current), []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const el = listRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), {
      threshold: 0.4,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  /** リストの左端から i 番目のカードまでの距離 */
  const offsetOf = (i: number) => {
    const list = listRef.current;
    const item = list?.children[i] as HTMLElement | undefined;
    if (!list || !item) return 0;
    const pad = Number.parseFloat(getComputedStyle(list).paddingLeft);
    return item.offsetLeft - list.offsetLeft - pad;
  };

  /** いま左端にいちばん近いカードの位置 */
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

  // 回したあとの並びで、スクロール位置を左端に戻す（見た目は動かない）
  // biome-ignore lint/correctness/useExhaustiveDependencies: 並びが変わったときだけ動かす
  useLayoutEffect(() => {
    if (!resetScroll.current) return;
    const list = listRef.current;
    if (list) list.scrollLeft = 0;
    resetScroll.current = false;
  }, [order]);

  const paused = hovering || !visible || reduced;

  // biome-ignore lint/correctness/useExhaustiveDependencies: 並びが変わるたびにタイマーを張り直す
  useEffect(() => {
    if (paused || order.length < 2) return;
    const id = window.setTimeout(() => {
      const list = listRef.current;
      if (!list) return;
      const target = nearestIndex() + 1;
      if (!order[target]) return;
      list.scrollTo({ left: offsetOf(target), behavior: "smooth" });
      rotateTimer.current = window.setTimeout(() => {
        // 左端より前に出たカードを、列の最後に回す
        resetScroll.current = true;
        setOrder((o) => [...o.slice(target), ...o.slice(0, target)]);
      }, SCROLL_MS);
    }, INTERVAL);
    return () => window.clearTimeout(id);
  }, [paused, order]);

  return (
    <ul
      ref={listRef}
      onPointerEnter={() => setHovering(true)}
      onPointerLeave={() => setHovering(false)}
      onFocus={() => setHovering(true)}
      onBlur={() => setHovering(false)}
      onTouchStart={() => setHovering(true)}
      onTouchEnd={() => setHovering(false)}
      aria-label={label}
      className={className}
    >
      {order.map((it) => (
        <li key={it.key} className={itemClassName}>
          {it.node}
        </li>
      ))}
    </ul>
  );
}
