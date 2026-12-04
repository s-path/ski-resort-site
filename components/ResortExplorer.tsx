"use client";

import { Check } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { prefColor } from "@/lib/prefectures";
import {
  AREA_GROUPS,
  type AreaKey,
  openingSortKey,
  type Resort,
} from "@/lib/resorts";
import { ResortCard } from "./ResortCard";

export type FeatureKey =
  | "open"
  | "night"
  | "gondola"
  | "kids"
  | "spring"
  | "shinkansen";

const FEATURES: {
  key: FeatureKey;
  label: string;
  /** 一覧の上のボタンに出す短い名前 */
  short?: string;
  test: (r: Resort) => boolean;
}[] = [
  {
    key: "open",
    label: "営業中のみ",
    short: "営業中",
    test: (r) => r.status === "open",
  },
  {
    key: "night",
    label: "ナイター",
    test: (r) => r.tags.some((t) => t.includes("ナイター")),
  },
  {
    key: "gondola",
    label: "ゴンドラ・ロープウェイ",
    short: "ゴンドラ",
    test: (r) => r.tags.some((t) => t === "ゴンドラ" || t === "ロープウェイ"),
  },
  {
    key: "kids",
    label: "キッズパーク",
    test: (r) => r.tags.includes("キッズパーク"),
  },
  {
    key: "spring",
    label: "春スキー",
    test: (r) => r.tags.includes("春スキー"),
  },
  {
    key: "shinkansen",
    label: "新幹線で行ける",
    short: "新幹線",
    test: (r) => r.tags.includes("新幹線で行ける"),
  },
];

const ALL_KEYS = AREA_GROUPS.flatMap((g) => g.areas.map((a) => a.key));
/** エリアのボタンに出す名前（狭いので short があればそちら） */
const AREA_NAME = new Map<AreaKey, string>(
  AREA_GROUPS.flatMap((g) => g.areas.map((a) => [a.key, a.short ?? a.label])),
);

export type SortKey = "recommended" | "opening" | "name" | "prefecture";
const PREF_ORDER = AREA_GROUPS.map((g) => g.label);

const checkbox = "h-[18px] w-[18px] accent-navy-700";

/** 前回選んだ県を覚えておくキー */
const PREF_STORAGE_KEY = "snowline:resorts-pref";

export function ResortExplorer({
  resorts,
  initialArea,
  initialQuery,
  initialFeatures,
  initialSort,
  initialPref,
}: {
  resorts: Resort[];
  initialArea?: AreaKey;
  initialQuery?: string;
  initialFeatures?: FeatureKey[];
  initialSort?: SortKey;
  /** URL の ?pref=新潟 で指定された県 */
  initialPref?: string;
}) {
  const [selected, setSelected] = useState<Set<AreaKey>>(
    () => new Set(initialArea ? [initialArea] : ALL_KEYS),
  );
  const [features, setFeatures] = useState<Set<FeatureKey>>(
    () => new Set(initialFeatures ?? []),
  );
  const [query, setQuery] = useState(initialQuery ?? "");
  const [minutes, setMinutes] = useState(150);
  const [sort, setSort] = useState<SortKey>(initialSort ?? "recommended");
  // 県のボタンで選んだ県（"all" はすべて）。エリアの絞り込みとは別に、県名でそのまま絞る
  const [prefSel, setPrefSel] = useState<string>(initialPref ?? "all");
  // 県のボタンの下に出すエリアのボタンで選んだエリア（"all" はその県すべて）
  const [areaSel, setAreaSel] = useState<AreaKey | "all">("all");
  const [panelOpen, setPanelOpen] = useState(false);

  // URL で県やエリアの指定がないときは、前回選んだ県を復元する
  useEffect(() => {
    if (initialPref || initialArea) return;
    try {
      const saved = localStorage.getItem(PREF_STORAGE_KEY);
      if (saved && resorts.some((r) => r.prefecture === saved)) {
        setPrefSel(saved);
      }
    } catch {
      // ストレージが使えない環境では何もしない
    }
  }, [initialPref, initialArea, resorts]);

  /** 県のボタンを押したとき：選んだ県を覚えておき、URL にも ?pref= を反映する（共有・再読み込み用） */
  const choosePref = (value: string) => {
    setPrefSel(value);
    // 県を選んだらエリアの絞り込みは解除して、その県を全部見せる
    setSelected(new Set(ALL_KEYS));
    setAreaSel("all");
    try {
      if (value === "all") localStorage.removeItem(PREF_STORAGE_KEY);
      else localStorage.setItem(PREF_STORAGE_KEY, value);
    } catch {
      // 保存できなくても絞り込みは動く
    }
    const url = new URL(window.location.href);
    if (value === "all") url.searchParams.delete("pref");
    else url.searchParams.set("pref", value);
    window.history.replaceState(null, "", url);
  };

  const countBy = useMemo(() => {
    const m = new Map<AreaKey, number>();
    for (const r of resorts) m.set(r.areaKey, (m.get(r.areaKey) ?? 0) + 1);
    return m;
  }, [resorts]);

  const list = useMemo(() => {
    const q = query.trim();
    const filtered = resorts.filter(
      (r) =>
        selected.has(r.areaKey) &&
        (prefSel === "all" || r.prefecture === prefSel) &&
        (areaSel === "all" || r.areaKey === areaSel) &&
        FEATURES.every((f) => !features.has(f.key) || f.test(r)) &&
        (!q ||
          r.name.includes(q) ||
          r.areaLabel.includes(q) ||
          r.prefecture.includes(q)),
    );
    if (sort === "opening")
      return [...filtered].sort((a, b) =>
        openingSortKey(a).localeCompare(openingSortKey(b)),
      );
    if (sort === "name")
      return [...filtered].sort((a, b) => a.name.localeCompare(b.name, "ja"));
    if (sort === "prefecture")
      return [...filtered].sort(
        (a, b) =>
          PREF_ORDER.indexOf(a.prefecture) - PREF_ORDER.indexOf(b.prefecture),
      );
    return filtered;
  }, [resorts, selected, features, query, sort, prefSel, areaSel]);

  const toggleArea = (key: AreaKey) =>
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });

  const toggleGroup = (keys: AreaKey[]) =>
    setSelected((prev) => {
      const next = new Set(prev);
      const allOn = keys.every((k) => prev.has(k));
      for (const k of keys) {
        if (allOn) next.delete(k);
        else next.add(k);
      }
      return next;
    });

  const toggleFeature = (key: FeatureKey) =>
    setFeatures((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });

  // 県のボタン：件数の多い順、「すべて」は最後
  const prefButtons = [
    ...resorts.reduce(
      (m, r) => m.set(r.prefecture, (m.get(r.prefecture) ?? 0) + 1),
      new Map<string, number>(),
    ),
  ]
    .map(([label, count]) => ({ label, count }))
    .sort((a, b) => b.count - a.count);

  // エリアのボタン：選んだ県のエリアを件数の多い順、「すべて」は最後。エリアが1つだけの県では出さない
  const areaButtons =
    prefSel === "all"
      ? []
      : [
          ...resorts
            .filter((r) => r.prefecture === prefSel)
            .reduce(
              (m, r) => m.set(r.areaKey, (m.get(r.areaKey) ?? 0) + 1),
              new Map<AreaKey, number>(),
            ),
        ]
          .map(([key, count]) => ({ key, count }))
          .sort((a, b) => b.count - a.count);

  // 設備・特徴のボタン：選んでいる県・エリアの中で当てはまる件数（0件のものは出さない）
  const scope = resorts.filter(
    (r) =>
      (prefSel === "all" || r.prefecture === prefSel) &&
      (areaSel === "all" || r.areaKey === areaSel),
  );
  const featureButtons = FEATURES.map((f) => ({
    ...f,
    count: scope.filter(f.test).length,
  })).filter((f) => f.count > 0 || features.has(f.key));

  const two = list.length >= 5;
  const activeCount = (selected.size < ALL_KEYS.length ? 1 : 0) + features.size;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  const filterKey = `${[...selected].join()}|${[...features].join()}|${query}|${sort}|${prefSel}|${areaSel}`;
  // カードの登場アニメーションは最初の表示だけ。絞り込みのたびに全カードを作り直して
  // アニメーションさせると、スマホで切り替わりが遅く見える（押しても変わらないように見える）ため
  const firstKey = useRef(filterKey);
  const changed = useRef(false);
  if (filterKey !== firstKey.current) changed.current = true;
  const animate = !changed.current;

  return (
    <div className="flex flex-wrap items-start gap-8">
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
              onClick={() => {
                choosePref("all");
              }}
              className="cursor-pointer py-2 text-[13px] text-navy-700"
            >
              すべて
            </button>
            <button
              type="button"
              onClick={() => {
                setSelected(new Set());
                setFeatures(new Set());
                setQuery("");
                choosePref("all");
                setSelected(new Set());
              }}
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
          onClick={() => setPanelOpen((v) => !v)}
          aria-expanded={panelOpen}
          aria-controls="filter-details"
          className="btn flex h-11 cursor-pointer items-center justify-between rounded-lg border border-field px-4 text-sm font-semibold text-ink md:hidden"
        >
          <span>
            エリア・設備で絞り込む
            {activeCount > 0 && (
              <span className="ml-2 rounded-full bg-navy-700 px-2 py-0.5 text-xs text-white">
                {activeCount}
              </span>
            )}
          </span>
          <span aria-hidden="true">{panelOpen ? "▲" : "▼"}</span>
        </button>

        <div
          id="filter-details"
          className={`${panelOpen ? "flex" : "hidden"} flex-col gap-6 md:flex`}
        >
          <fieldset className="flex flex-col gap-3.5 border-t border-line pt-5">
            <legend className="mb-2.5 text-xs font-semibold text-sub">
              エリア
            </legend>
            {AREA_GROUPS.map((g) => {
              const keys = g.areas.map((a) => a.key);
              const n = keys.filter((k) => selected.has(k)).length;
              const state =
                n === 0
                  ? ""
                  : n === keys.length
                    ? "すべて"
                    : `${n}/${keys.length}`;
              const dot = prefColor(g.label).dot;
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
                      style={{ background: dot }}
                    />
                    {g.label}
                    <span className="ml-auto text-xs font-medium text-muted">
                      {state}
                    </span>
                  </label>
                  <div className="flex flex-wrap gap-1.5 pl-7 md:pl-0">
                    {g.areas.map((a) => {
                      const on = selected.has(a.key);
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
                            {countBy.get(a.key) ?? 0}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </fieldset>

          <fieldset className="flex flex-col gap-2.5 border-t border-line pt-5">
            <legend className="mb-2.5 text-xs font-semibold text-sub">
              練馬ICからの時間
            </legend>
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
            <p className="text-[11px] text-muted">
              所要時間のデータは準備中です
            </p>
          </fieldset>

          <fieldset className="flex flex-col gap-2.5 border-t border-line pt-5">
            <legend className="mb-2.5 text-xs font-semibold text-sub">
              設備・特徴
            </legend>
            {FEATURES.map((f) => (
              <label
                key={f.key}
                className="flex cursor-pointer items-center gap-2.5 text-sm"
              >
                <input
                  type="checkbox"
                  checked={features.has(f.key)}
                  onChange={() => toggleFeature(f.key)}
                  className={checkbox}
                />
                {f.label}
              </label>
            ))}
          </fieldset>
        </div>
      </aside>

      <section
        aria-label="検索結果"
        className="flex min-w-0 flex-[999_1_560px] flex-col gap-4"
      >
        <fieldset
          className="reveal no-scrollbar -mx-4 min-w-0 max-w-[100vw] overflow-x-auto px-4 sm:mx-0 sm:max-w-full sm:px-0"
          style={{ animationDelay: "0.12s" }}
        >
          <legend className="sr-only">県で絞り込む</legend>
          <div className="flex w-max gap-1.5 sm:w-auto sm:flex-wrap">
            {[...prefButtons, { label: "すべて", count: resorts.length }].map(
              (b) => {
                const value = b.label === "すべて" ? "all" : b.label;
                const on = prefSel === value;
                return (
                  <button
                    key={b.label}
                    type="button"
                    aria-pressed={on}
                    onClick={() => choosePref(value)}
                    className={`chip inline-flex h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-3.5 text-[13px] font-semibold ${
                      on
                        ? "border-navy-700 bg-[#E6F2FF] text-navy-700"
                        : "border-line bg-white text-[#4B5563]"
                    }`}
                  >
                    {value !== "all" && (
                      <span
                        aria-hidden="true"
                        className="size-2 rounded-full"
                        style={{ background: prefColor(b.label).dot }}
                      />
                    )}
                    {b.label}
                    <span className="chip-count text-[11px] font-medium tabular-nums text-sub">
                      {b.count}
                    </span>
                  </button>
                );
              },
            )}
          </div>
        </fieldset>

        {areaButtons.length > 1 && (
          <fieldset className="no-scrollbar -mx-4 -mt-2 min-w-0 max-w-[100vw] overflow-x-auto px-4 sm:mx-0 sm:max-w-full sm:px-0">
            <legend className="sr-only">{prefSel}のエリアで絞り込む</legend>
            <div className="flex w-max gap-1.5 sm:w-auto sm:flex-wrap">
              {[
                ...areaButtons,
                {
                  key: "all" as const,
                  count: areaButtons.reduce((n, a) => n + a.count, 0),
                },
              ].map((a) => {
                const on = areaSel === a.key;
                return (
                  <button
                    key={a.key}
                    type="button"
                    aria-pressed={on}
                    onClick={() => setAreaSel(a.key)}
                    className={`chip inline-flex h-7 shrink-0 items-center gap-1 whitespace-nowrap rounded-full border px-2.5 text-xs font-semibold ${
                      on
                        ? "border-navy-700 bg-[#E6F2FF] text-navy-700"
                        : "border-line bg-white text-[#4B5563]"
                    }`}
                  >
                    {a.key === "all"
                      ? `${prefSel}すべて`
                      : (AREA_NAME.get(a.key) ?? a.key)}
                    <span className="chip-count text-[10px] font-medium tabular-nums text-sub">
                      {a.count}
                    </span>
                  </button>
                );
              })}
            </div>
          </fieldset>
        )}

        {featureButtons.length > 0 && (
          <fieldset className="no-scrollbar -mx-4 -mt-2 min-w-0 max-w-[100vw] overflow-x-auto px-4 sm:mx-0 sm:max-w-full sm:px-0">
            <legend className="sr-only">
              設備・特徴で絞り込む（複数選べます）
            </legend>
            <div className="flex w-max gap-1.5 sm:w-auto sm:flex-wrap">
              {featureButtons.map((f) => {
                const on = features.has(f.key);
                return (
                  <button
                    key={f.key}
                    type="button"
                    aria-pressed={on}
                    onClick={() => toggleFeature(f.key)}
                    className={`chip inline-flex h-7 shrink-0 items-center gap-1 whitespace-nowrap rounded-md border px-2.5 text-xs font-semibold ${
                      on
                        ? "border-navy-700 bg-[#E6F2FF] text-navy-700"
                        : "border-line bg-white text-[#4B5563]"
                    }`}
                  >
                    {on && <Check aria-hidden size={12} strokeWidth={3} />}
                    {f.short ?? f.label}
                    <span className="chip-count text-[10px] font-medium tabular-nums text-sub">
                      {f.count}
                    </span>
                  </button>
                );
              })}
            </div>
          </fieldset>
        )}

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
              onChange={(e) => setSort(e.target.value as SortKey)}
              className="h-10 rounded-lg border border-field bg-white px-3 text-sm text-ink"
            >
              <option value="recommended">おすすめ順</option>
              <option value="opening">オープンが早い順</option>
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
            two
              ? "grid-cols-[repeat(auto-fill,minmax(340px,1fr))]"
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
              <ResortCard resort={r} compact={two} />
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
    </div>
  );
}
