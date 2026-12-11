"use client";

import { usePathname } from "next/navigation";
import { type RefObject, useEffect, useState } from "react";

/**
 * スマホのメニューの開閉。
 * ページを移動したら閉じる。開いているあいだは背面のスクロールを止め、Esc で閉じる（ボタンにフォーカスを戻す）。PC幅になったら閉じる
 */
export function useMenu(buttonRef: RefObject<HTMLButtonElement | null>) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // biome-ignore lint/correctness/useExhaustiveDependencies: pathname の変化をきっかけに閉じる
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    const mq = window.matchMedia("(min-width: 1024px)");
    const onMq = () => mq.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [open, buttonRef]);

  return { open, setOpen, pathname };
}

/** 少しでもスクロールしたら true（上部に固定したヘッダーに影をつける） */
export function useScrolled() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return scrolled;
}
