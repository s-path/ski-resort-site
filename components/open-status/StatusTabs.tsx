"use client";

import { useEffect, useRef } from "react";
import type { Tab } from "@/lib/open-status";

/** 県のタブ。自動切り替え中は選ばれたタブの下に残り時間のメーターを出す */
export function StatusTabs({
  tabs,
  current,
  countOf,
  openCountOf,
  onSelect,
  meter,
}: {
  tabs: Tab[];
  current: string;
  countOf: (t: Tab) => number;
  /** そのタブのうち営業中の数（0 なら出さない） */
  openCountOf?: (t: Tab) => number;
  onSelect: (key: string) => void;
  /** 自動切り替え中のメーター。止めているときは undefined */
  meter?: { duration: number; running: boolean };
}) {
  const listRef = useRef<HTMLDivElement>(null);

  // スマホでタブが横にはみ出すとき、選ばれたタブが見えるように横だけスクロール
  useEffect(() => {
    const list = listRef.current;
    const btn = list?.querySelector<HTMLElement>(`[data-tab="${current}"]`);
    if (!list || !btn || list.scrollWidth <= list.clientWidth) return;
    list.scrollTo({
      left: btn.offsetLeft - (list.clientWidth - btn.offsetWidth) / 2,
      behavior: "smooth",
    });
  }, [current]);

  return (
    <div
      ref={listRef}
      role="tablist"
      aria-label="オープン状況の県"
      className="no-scrollbar -mx-4 flex max-w-[calc(100%+2rem)] gap-1 self-start overflow-x-auto px-4 sm:mx-0 sm:max-w-full sm:flex-wrap sm:rounded-full sm:border sm:border-line sm:bg-mist sm:p-1"
    >
      {tabs.map((t) => {
        const on = t.key === current;
        return (
          <button
            key={t.key}
            type="button"
            role="tab"
            aria-selected={on}
            data-tab={t.key}
            onClick={() => onSelect(t.key)}
            className={`chip relative inline-flex min-h-10 shrink-0 items-center gap-2 overflow-hidden rounded-full border px-4 text-sm font-semibold ${
              on
                ? "border-navy-700 bg-navy-700 text-white"
                : "border-line bg-white text-[#4B5563] sm:border-transparent sm:bg-transparent"
            }`}
          >
            {t.label}
            <span
              className={`inline-flex h-5 min-w-5 items-center justify-center rounded-[10px] px-1.5 text-[11px] font-bold ${
                on ? "bg-white/20 text-white" : "bg-line text-sub"
              }`}
            >
              {countOf(t)}
            </span>
            {(openCountOf?.(t) ?? 0) > 0 && (
              <span
                className={`text-[11px] font-bold ${on ? "text-[#BBF7D0]" : "text-[#15803D]"}`}
              >
                営業{openCountOf?.(t)}
              </span>
            )}
            {on && meter && (
              <span
                key={current}
                aria-hidden="true"
                className="meter absolute inset-x-0 bottom-0 h-[3px] origin-left bg-sun-400"
                style={{
                  animationDuration: `${meter.duration}ms`,
                  animationPlayState: meter.running ? "running" : "paused",
                }}
              />
            )}
          </button>
        );
      })}
    </div>
  );
}
