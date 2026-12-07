"use client";

import type { PointerEvent } from "react";
import { useEffect, useRef, useState } from "react";

/**
 * 一定時間ごとに onNext を呼ぶ自動切り替え。
 * - 表が画面外にある間・マウスが乗っている間は一時停止（止めていても、画面外に出たら再開する）
 * - 「動きを減らす」設定の人には最初から止めておく
 * - 一時停止しても経過時間を覚えておき、再開したら残りの時間だけ待つ。step が変わったら0から
 *
 * 切り替えはタイマーで行う（メーターは見た目だけ）。
 * 「動きを減らす」設定ではアニメーションが止まるため、アニメーションの終わりを待つと進まなくなる。
 */
export function useAutoRotate({
  interval,
  step,
  onNext,
}: {
  interval: number;
  /** いま表示している項目。変わったら経過時間を0に戻す */
  step: string;
  onNext: () => void;
}) {
  const [auto, setAuto] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const reducedRef = useRef(false);

  useEffect(() => {
    reducedRef.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reducedRef.current) setAuto(false);
  }, []);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        setVisible(e.isIntersecting);
        if (!e.isIntersecting && !reducedRef.current) setAuto(true);
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const running = auto && visible && !hovered;

  const elapsedRef = useRef(0);
  const nextRef = useRef(onNext);
  nextRef.current = onNext;
  // biome-ignore lint/correctness/useExhaustiveDependencies: 項目が変わったときに経過時間を0に戻すため step を見る
  useEffect(() => {
    elapsedRef.current = 0;
  }, [step]);
  // biome-ignore lint/correctness/useExhaustiveDependencies: 項目が変わったら同じタイマーを作り直すため step を見る
  useEffect(() => {
    if (!running) return;
    const start = Date.now();
    const id = window.setTimeout(
      () => nextRef.current(),
      Math.max(0, interval - elapsedRef.current),
    );
    return () => {
      window.clearTimeout(id);
      elapsedRef.current += Date.now() - start;
    };
  }, [running, step, interval]);

  // 「再開」を押したあとは、一度マウスが外れるまでホバーで止めない。
  // タッチ操作では pointerleave が来ず止まったままになるため、マウスのときだけ見る
  const skipHoverRef = useRef(false);
  const hoverHandlers = {
    onPointerEnter: (e: PointerEvent) => {
      if (e.pointerType === "mouse" && !skipHoverRef.current) setHovered(true);
    },
    onPointerLeave: (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      skipHoverRef.current = false;
      setHovered(false);
    },
  };

  /** 停止／再開ボタン。再開はボタンの上にマウスがあってもすぐに進める */
  const toggle = () => {
    if (!auto) {
      skipHoverRef.current = true;
      setHovered(false);
    }
    setAuto((v) => !v);
  };

  return {
    auto,
    running,
    rootRef,
    hoverHandlers,
    toggle,
    stop: () => setAuto(false),
  };
}
