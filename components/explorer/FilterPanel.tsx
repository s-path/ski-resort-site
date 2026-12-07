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

/** 左（スマホでは上）の絞り込み欄 */
export function FilterPanel({ f }: { f: ResortFilters }) {
  const [open, setOpen] = useState(false);
  const { query } = f.state;
  const { setQuery, choosePref, clear } = f.actions;
  return (
    <aside
      aria-label="絞り込み"
      className="reveal flex w-full flex-col gap-6 rounded-xl border border-line p-5 md:max-w-[300px] md:flex-[1_1_260px] md:p-6"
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
        <DriveTime />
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

/** 練馬ICからの時間（所要時間のデータがまだないので、絞り込みには使っていない） */
function DriveTime() {
  const [minutes, setMinutes] = useState(150);
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return (
    <fieldset className={section("gap-2.5")}>
      <legend className={legend}>練馬ICからの時間</legend>
      <input
        type="range"
        min={60}
        max={240}
        step={30}
        value={minutes}
        onChange={(e) => setMinutes(Number(e.target.value))}
        aria-label="練馬ICからの最大時間"
        className="accent-navy-700"
      />
      <div className="flex justify-between text-xs text-sub">
        <span>1時間</span>
        <span className="font-semibold text-ink">
          {m ? `${h}時間${m}分` : `${h}時間`}以内
        </span>
        <span>4時間</span>
      </div>
      <p className="text-[11px] text-muted">所要時間のデータは準備中です</p>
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
