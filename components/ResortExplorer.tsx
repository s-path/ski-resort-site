"use client";

import { useRef } from "react";
import type { Resort } from "@/lib/resorts";
import { FilterPanel } from "./explorer/FilterPanel";
import { ScopeChips } from "./explorer/ScopeChips";
import {
  type InitialFilters,
  useResortFilters,
} from "./explorer/useResortFilters";
import { ResortCard } from "./ResortCard";

export type { FeatureKey, SortKey } from "@/lib/resort-filters";

import { DRIVE_SORT_STATIONS } from "@/lib/resort-filters";

/**
 * 「スキー場を探す」：絞り込み欄・県などのボタン・結果の一覧。
 * 絞り込み欄と一覧は、ページ側のグリッド（app/resorts/page.tsx）に並べる
 */
export function ResortExplorer({
  resorts,
  ...init
}: { resorts: Resort[] } & InitialFilters) {
  const f = useResortFilters(resorts, init);
  const { list } = f;
  const { sort } = f.state;
  // 5件以上は複数列（1281px 以上は3列、それより狭いと幅に合わせて2列・1列）。4件までは1列で大きく見せる
  const grid = list.length >= 5;
  const results = useRef<HTMLElement>(null);
  // カードの登場アニメーションは最初の表示だけ。絞り込みのたびに全カードを作り直して
  // アニメーションさせると、スマホで切り替わりが遅く見える（押しても変わらないように見える）ため
  const firstKey = useRef(f.filterKey);
  const changed = useRef(false);
  if (f.filterKey !== firstKey.current) changed.current = true;
  const animate = !changed.current;

  // 左の欄は固定なので、一覧の途中からでも条件を変えられる。件数が減ったときに
  // 一覧の終わりやフッターが映らないよう、一覧の先頭まで戻す（先頭が見えていれば動かさない）
  const thenToTop =
    <A extends unknown[]>(action: (...args: A) => void) =>
    (...args: A) => {
      action(...args);
      const el = results.current;
      if (el && el.getBoundingClientRect().top < 0)
        el.scrollIntoView({ block: "start", behavior: "instant" });
    };
  const a = f.actions;
  const panel = {
    ...f,
    actions: {
      ...a,
      setQuery: thenToTop(a.setQuery),
      choosePref: thenToTop(a.choosePref),
      toggleArea: thenToTop(a.toggleArea),
      toggleGroup: thenToTop(a.toggleGroup),
      toggleFeature: thenToTop(a.toggleFeature),
      clear: thenToTop(a.clear),
    },
  };

  return (
    <>
      <FilterPanel f={panel} />

      <section
        ref={results}
        aria-label="検索結果"
        className="mt-2 flex min-w-0 scroll-mt-4 flex-col gap-4 sm:mt-1 min-[57.5rem]:mt-0 min-[87.5rem]:col-start-2 min-[87.5rem]:mx-auto min-[87.5rem]:w-full min-[87.5rem]:max-w-[1200px] min-[87.5rem]:px-6 min-[87.5rem]:pb-[88px]"
      >
        <ScopeChips f={f} total={resorts.length} />

        <div
          className="reveal flex flex-wrap items-center justify-between gap-3"
          style={{ animationDelay: "0.15s" }}
        >
          <p className="text-sm text-sub" aria-live="polite">
            <span className="text-xl font-bold tabular-nums text-ink">
              {list.length}
            </span>{" "}
            件のスキー場
          </p>
          <label className="flex items-center gap-2 text-[13px] text-sub">
            並び替え
            <select
              value={sort}
              onChange={(e) => f.actions.setSort(e.target.value as typeof sort)}
              className="h-10 rounded-lg border border-field bg-white px-3 text-sm text-ink"
            >
              <option value="recommended">おすすめ順</option>
              <option value="opening">オープンが早い順</option>
              <option value="drive">東京駅から車で近い順</option>
              {DRIVE_SORT_STATIONS.map((st) => (
                <option key={st.id} value={`drive-${st.id}`}>
                  {st.label}から車で近い順
                </option>
              ))}
              {/* 県ごとの並びは上の県ボタンで。URL の ?sort=prefecture で来たときだけ選択肢を残す */}
              {sort === "prefecture" && (
                <option value="prefecture">県ごと</option>
              )}
              <option value="name">名前順</option>
            </select>
          </label>
        </div>

        <div
          className={`grid gap-4 ${
            grid
              ? "grid-cols-[repeat(auto-fill,minmax(min(340px,100%),1fr))] min-[80.0625rem]:grid-cols-3"
              : "grid-cols-1"
          }`}
        >
          {list.map((r, i) => (
            <div
              key={r.id}
              className={animate ? "reveal flex" : "flex"}
              style={
                animate
                  ? { animationDelay: `${0.05 + Math.min(i, 8) * 0.04}s` }
                  : undefined
              }
            >
              <ResortCard resort={r} compact={grid} narrow={grid} />
            </div>
          ))}
        </div>

        {list.length === 0 && (
          <div className="reveal flex flex-col items-center gap-2 rounded-xl border border-dashed border-field px-6 py-12 text-center">
            <span className="text-[15px] font-bold">
              条件に合うスキー場がありません
            </span>
            <span className="text-[13px] text-sub">
              エリアや条件を変えてみてください。
            </span>
          </div>
        )}
      </section>
    </>
  );
}
