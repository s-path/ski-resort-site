"use client";

import { useState } from "react";
import { prefColor } from "@/lib/prefectures";
import { FEATURES } from "@/lib/resort-filters";
import { AREA_GROUPS } from "@/lib/resorts";
import type { ResortFilters } from "./useResortFilters";

const checkbox = "h-[18px] w-[18px] accent-navy-700";
const section = (gap: string) =>
  `flex flex-col ${gap} border-t border-line pt-5`;
const legend = "mb-2.5 text-xs font-semibold text-sub";

/**
 * 左（920px より狭い画面では上）の絞り込み欄。
 * 左に置くときは、一覧をスクロールしてもヘッダー（69px）の下に固定する。
 * 1400px 以上では、画面の左端にすき間なく付けて、画面の下まで伸ばす（WordPress の管理画面のメニューと同じ置き方）。
 * 画面の高さに入りきらない分は、欄の中だけをスクロールして選べる。
 * fixed ではなく sticky にしているのは、一番下のフッターに重ならないようにするため
 */
export function FilterPanel({ f }: { f: ResortFilters }) {
  const [open, setOpen] = useState(false);
  const { query } = f.state;
  const { setQuery, choosePref, clear } = f.actions;
  return (
    <aside
      aria-label="絞り込み"
      className="reveal thin-scroll flex w-full flex-col gap-6 rounded-xl border border-line p-5 md:max-w-[300px] md:p-6 min-[57.5rem]:sticky min-[57.5rem]:top-[85px] min-[57.5rem]:max-h-[calc(100dvh-101px)] min-[57.5rem]:self-start min-[57.5rem]:overflow-y-auto min-[87.5rem]:top-[69px] min-[87.5rem]:col-start-1 min-[87.5rem]:row-span-2 min-[87.5rem]:row-start-1 min-[87.5rem]:h-[calc(100dvh-69px)] min-[87.5rem]:max-h-none min-[87.5rem]:rounded-none min-[87.5rem]:border-0 min-[87.5rem]:border-r"
      style={{ animationDelay: "0.1s" }}
    >
      <div className="flex items-center justify-between">
        <span className="text-[15px] font-bold">絞り込み</span>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => choosePref("all")}
            className="cursor-pointer py-2 text-[13px] text-navy-700"
          >
            すべて
          </button>
          <button
            type="button"
            onClick={clear}
            className="cursor-pointer py-2 text-[13px] text-sub"
          >
            クリア
          </button>
        </div>
      </div>

      <label className="flex flex-col gap-1.5 text-xs font-semibold text-sub">
        キーワード
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="スキー場名・地名"
          className="h-10 rounded-lg border border-field px-3 text-sm font-normal text-ink"
        />
      </label>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="filter-details"
        className="btn flex h-11 cursor-pointer items-center justify-between rounded-lg border border-field px-4 text-sm font-semibold text-ink md:hidden"
      >
        <span>
          エリア・設備で絞り込む
          {f.activeCount > 0 && (
            <span className="ml-2 rounded-full bg-navy-700 px-2 py-0.5 text-xs text-white">
              {f.activeCount}
            </span>
          )}
        </span>
        <span aria-hidden="true">{open ? "▲" : "▼"}</span>
      </button>

      <div
        id="filter-details"
        className={`${open ? "flex" : "hidden"} flex-col gap-6 md:flex`}
      >
        <AreaChecks f={f} />
        <FeatureChecks f={f} />
      </div>
    </aside>
  );
}

function AreaChecks({ f }: { f: ResortFilters }) {
  const { areas } = f.state;
  const { toggleArea, toggleGroup } = f.actions;
  return (
    <fieldset className={section("gap-3.5")}>
      <legend className={legend}>エリア</legend>
      {AREA_GROUPS.map((g) => {
        const keys = g.areas.map((a) => a.key);
        const n = keys.filter((k) => areas.has(k)).length;
        const state =
          n === 0 ? "" : n === keys.length ? "すべて" : `${n}/${keys.length}`;
        return (
          <div key={g.label} className="flex flex-col gap-2">
            <label className="flex cursor-pointer items-center gap-2.5 text-sm font-bold text-navy-950">
              <input
                type="checkbox"
                checked={n === keys.length}
                onChange={() => toggleGroup(keys)}
                aria-label={`${g.label}のエリアをすべて選択`}
                className={checkbox}
              />
              <span
                aria-hidden
                className="h-2 w-2 rounded-full"
                style={{ background: prefColor(g.label).dot }}
              />
              {g.label}
              <span className="ml-auto text-xs font-medium text-muted">
                {state}
              </span>
            </label>
            <div className="flex flex-wrap gap-1.5 pl-7 md:pl-0">
              {g.areas.map((a) => {
                const on = areas.has(a.key);
                return (
                  <button
                    key={a.key}
                    type="button"
                    aria-pressed={on}
                    onClick={() => toggleArea(a.key)}
                    title={a.label}
                    className={`chip inline-flex h-8 items-center gap-1.5 rounded-full border px-2.5 text-[13px] font-semibold ${
                      on
                        ? "border-navy-700 bg-[#E6F2FF] text-navy-700"
                        : "border-line bg-white text-sub"
                    }`}
                  >
                    {a.short ?? a.label}
                    <span
                      className={`tabular-nums text-[11px] ${on ? "text-navy-700/70" : "text-muted"}`}
                    >
                      {f.countByArea.get(a.key) ?? 0}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}
    </fieldset>
  );
}

function FeatureChecks({ f }: { f: ResortFilters }) {
  return (
    <fieldset className={section("gap-2.5")}>
      <legend className={legend}>設備・特徴</legend>
      {FEATURES.map((x) => (
        <label
          key={x.key}
          className="flex cursor-pointer items-center gap-2.5 text-sm"
        >
          <input
            type="checkbox"
            checked={f.state.features.has(x.key)}
            onChange={() => f.actions.toggleFeature(x.key)}
            className={checkbox}
          />
          {x.label}
        </label>
      ))}
    </fieldset>
  );
}
