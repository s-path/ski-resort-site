"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ALL_AREA_KEYS,
  countByDesc,
  FEATURES,
  type FeatureKey,
  filterResorts,
  inScope,
  type SortKey,
  sortResorts,
} from "@/lib/resort-filters";
import type { AreaKey, Resort } from "@/lib/resorts";

/** 前回選んだ県を覚えておくキー */
const PREF_STORAGE_KEY = "snowline:resorts-pref";

/** Set の中身を出し入れした新しい Set を返す */
function toggled<T>(prev: Set<T>, key: T): Set<T> {
  const next = new Set(prev);
  if (next.has(key)) next.delete(key);
  else next.add(key);
  return next;
}

function rememberPref(value: string) {
  try {
    if (value === "all") localStorage.removeItem(PREF_STORAGE_KEY);
    else localStorage.setItem(PREF_STORAGE_KEY, value);
  } catch {
    // 保存できなくても絞り込みは動く
  }
  // 共有・再読み込みのために URL にも ?pref= を反映する
  const url = new URL(window.location.href);
  if (value === "all") url.searchParams.delete("pref");
  else url.searchParams.set("pref", value);
  window.history.replaceState(null, "", url);
}

export type InitialFilters = {
  initialArea?: AreaKey;
  initialQuery?: string;
  initialFeatures?: FeatureKey[];
  initialSort?: SortKey;
  /** URL の ?pref=新潟 で指定された県 */
  initialPref?: string;
};

/** 「スキー場を探す」の絞り込みの状態と、そこから出す一覧・ボタン */
export function useResortFilters(resorts: Resort[], init: InitialFilters) {
  const { initialArea, initialPref } = init;
  const [areas, setAreas] = useState<Set<AreaKey>>(
    () => new Set(initialArea ? [initialArea] : ALL_AREA_KEYS),
  );
  const [features, setFeatures] = useState<Set<FeatureKey>>(
    () => new Set(init.initialFeatures ?? []),
  );
  const [query, setQuery] = useState(init.initialQuery ?? "");
  const [sort, setSort] = useState<SortKey>(init.initialSort ?? "recommended");
  // 県のボタンで選んだ県。エリアの絞り込みとは別に、県名でそのまま絞る
  const [pref, setPref] = useState<string>(initialPref ?? "all");
  // 県のボタンの下に出すエリアのボタンで選んだエリア
  const [area, setArea] = useState<AreaKey | "all">("all");

  // URL で県やエリアの指定がないときは、前回選んだ県を復元する
  useEffect(() => {
    if (initialPref || initialArea) return;
    try {
      const saved = localStorage.getItem(PREF_STORAGE_KEY);
      if (saved && resorts.some((r) => r.prefecture === saved)) setPref(saved);
    } catch {
      // ストレージが使えない環境では何もしない
    }
  }, [initialPref, initialArea, resorts]);

  /** 県のボタンを押したとき。エリアの絞り込みは解除して、その県を全部見せる */
  const choosePref = (value: string) => {
    setPref(value);
    setAreas(new Set(ALL_AREA_KEYS));
    setArea("all");
    rememberPref(value);
  };

  const toggleArea = (key: AreaKey) => setAreas((prev) => toggled(prev, key));

  /** 県のチェック：すべて選ばれていれば外し、そうでなければすべて選ぶ */
  const toggleGroup = (keys: AreaKey[]) =>
    setAreas((prev) => {
      const next = new Set(prev);
      const allOn = keys.every((k) => prev.has(k));
      for (const k of keys) {
        if (allOn) next.delete(k);
        else next.add(k);
      }
      return next;
    });

  const toggleFeature = (key: FeatureKey) =>
    setFeatures((prev) => toggled(prev, key));

  /** すべての条件を外して、全スキー場を表示する（並び替えはそのまま） */
  const clear = () => {
    setFeatures(new Set());
    setQuery("");
    choosePref("all");
  };

  // 検索語・設備の絞り込み・並び替えを URL に残す（共有・再読み込みで同じ一覧になるように）
  const firstRender = useRef(true);
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    const url = new URL(window.location.href);
    const set = (key: string, value: string) => {
      if (value) url.searchParams.set(key, value);
      else url.searchParams.delete(key);
    };
    set("q", query.trim());
    set("f", [...features].join(","));
    set("sort", sort === "recommended" ? "" : sort);
    window.history.replaceState(null, "", url);
  }, [query, features, sort]);

  const list = useMemo(
    () =>
      sortResorts(
        filterResorts(resorts, { areas, features, query, pref, area }),
        sort,
      ),
    [resorts, areas, features, query, sort, pref, area],
  );

  const countByArea = useMemo(
    () =>
      new Map(
        countByDesc(resorts, (r) => r.areaKey).map((x) => [x.key, x.count]),
      ),
    [resorts],
  );

  // 県のボタン：件数の多い順（「すべて」は画面側で最後に足す）
  const prefButtons = countByDesc(resorts, (r) => r.prefecture);

  // エリアのボタン：選んだ県のエリアを件数の多い順
  const areaButtons =
    pref === "all"
      ? []
      : countByDesc(
          resorts.filter((r) => r.prefecture === pref),
          (r) => r.areaKey,
        );

  // 設備・特徴のボタン：選んでいる県・エリアの中で当てはまる件数（0件のものは出さない）
  const scoped = resorts.filter((r) => inScope(r, { pref, area }));
  const featureButtons = FEATURES.map((f) => ({
    ...f,
    count: scoped.filter(f.test).length,
  }))
    // 「営業中」は一番上の専用のボタンで切り替えるので、設備の列には出さない
    .filter((f) => f.key !== "open")
    .filter((f) => f.count > 0 || features.has(f.key));

  /** 営業状況のボタンに出す件数（選んでいる県・エリアの中） */
  const statusCounts = {
    open: scoped.filter((r) => r.status === "open").length,
    all: scoped.length,
  };

  /** スマホの「エリア・設備で絞り込む」に出す、使っている条件の数 */
  const activeCount =
    (areas.size < ALL_AREA_KEYS.length ? 1 : 0) + features.size;

  /** 条件が変わったかどうかの判定に使うキー */
  const filterKey = `${[...areas].join()}|${[...features].join()}|${query}|${sort}|${pref}|${area}`;

  return {
    state: { areas, features, query, sort, pref, area },
    actions: {
      setQuery,
      setSort,
      setArea,
      choosePref,
      toggleArea,
      toggleGroup,
      toggleFeature,
      clear,
    },
    list,
    countByArea,
    prefButtons,
    areaButtons,
    featureButtons,
    statusCounts,
    activeCount,
    filterKey,
  };
}

export type ResortFilters = ReturnType<typeof useResortFilters>;
