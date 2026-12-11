"use client";

import type { Ref } from "react";

/** スマホのメニューを開閉するボタン（三本線 ⇄ ×） */
export function MenuButton({
  ref,
  open,
  controls,
  onToggle,
}: {
  ref: Ref<HTMLButtonElement>;
  open: boolean;
  /** 開閉するメニューの id */
  controls: string;
  onToggle: () => void;
}) {
  return (
    <button
      ref={ref}
      type="button"
      className="flex h-11 w-11 items-center justify-center rounded-lg text-navy-950"
      aria-expanded={open}
      aria-controls={controls}
      aria-label={open ? "メニューを閉じる" : "メニューを開く"}
      onClick={onToggle}
    >
      <span className="relative block h-4 w-5" aria-hidden="true">
        <span
          className={`absolute left-0 h-0.5 w-5 rounded bg-current transition-transform duration-300 motion-reduce:transition-none ${open ? "top-[7px] rotate-45" : "top-0"}`}
        />
        <span
          className={`absolute left-0 top-[7px] h-0.5 w-5 rounded bg-current transition-opacity duration-200 ${open ? "opacity-0" : ""}`}
        />
        <span
          className={`absolute left-0 h-0.5 w-5 rounded bg-current transition-transform duration-300 motion-reduce:transition-none ${open ? "top-[7px] -rotate-45" : "top-[14px]"}`}
        />
      </span>
    </button>
  );
}
