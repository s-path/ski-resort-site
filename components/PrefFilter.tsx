"use client";

import { type ReactNode, useState } from "react";

import type { PrefCount } from "@/lib/prefCount";

/**
 * 特集ページのカードを県で切り替える。
 * カード（li など）に data-pref="群馬" を付けておくと、選んだ県以外を CSS で隠す（globals.css の [data-pref-sel]）。
 * カードに data-open を付けて openCount を渡すと、先頭に「営業中」のチップが付く（[data-pref-sel="open"]）。
 * チップは件数の多い順、「すべて」は最後。初期選択は「すべて」（initialFirst なら件数のいちばん多い県）。
 */
export function PrefFilter({
  prefs,
  initialFirst = false,
  openCount = 0,
  children,
}: {
  prefs: PrefCount[];
  /** 初期表示をいちばん件数の多い県にする（「すべて」だと長くなりすぎるページ用） */
  initialFirst?: boolean;
  /**
   * いま営業中のスキー場の数。1以上なら先頭に「営業中」のチップを足し、最初はそれを選ぶ
   * （カードには data-open を付けておく）
   */
  openCount?: number;
  children: ReactNode;
}) {
  const [sel, setSel] = useState<string>(
    openCount > 0 ? "open" : initialFirst ? (prefs[0]?.pref ?? "") : "",
  );
  // 1県だけなら切り替える意味がないので、チップを出さずにそのまま表示
  if (prefs.length < 2) return <>{children}</>;
  // 初期表示は「すべて」（ランキングの上位が隠れないように）
  const current = sel || "all";
  const total = prefs.reduce((n, p) => n + p.count, 0);
  const chips = [
    ...(openCount > 0 ? [{ pref: "open", count: openCount }] : []),
    ...prefs,
    { pref: "all", count: total },
  ];
  const half = chips.length > 4 ? Math.ceil(chips.length / 2) : chips.length;
  const rows = [chips.slice(0, half), chips.slice(half)].filter(
    (r) => r.length > 0,
  );
  return (
    <>
      <fieldset className="no-scrollbar -mx-4 -mb-4 min-w-0 max-w-[100vw] overflow-x-auto px-4 sm:mx-0 sm:max-w-full sm:px-0">
        <legend className="sr-only">県で絞り込む</legend>
        <div className="flex w-max flex-col gap-1.5 sm:w-auto sm:flex-row sm:flex-wrap">
          {rows.map((row) => (
            <div key={row[0]?.pref} className="flex gap-1.5 sm:contents">
              {row.map((c) => {
                const on = c.pref === current;
                return (
                  <button
                    key={c.pref}
                    type="button"
                    aria-pressed={on}
                    onClick={() => setSel(c.pref)}
                    className={`chip inline-flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-3 text-xs font-semibold ${
                      on
                        ? "border-navy-700 bg-[#E6F2FF] text-navy-700"
                        : "border-line bg-white text-[#4B5563]"
                    }`}
                  >
                    {c.pref === "all"
                      ? "すべて"
                      : c.pref === "open"
                        ? "営業中"
                        : c.pref}
                    <span className="chip-count text-[11px] font-medium tabular-nums text-sub">
                      {c.count}
                    </span>
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </fieldset>
      <div
        data-pref-sel={current === "all" ? undefined : current}
        className="contents"
      >
        {children}
      </div>
    </>
  );
}
