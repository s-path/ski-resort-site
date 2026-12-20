"use client";

import { type ReactNode, useId, useState } from "react";

import type { PrefCount } from "@/lib/prefCount";

/**
 * 特集ページのカードを県で切り替える。
 * カード（li など）に data-pref="群馬" を付けておくと、選んだ県以外を隠す（この部品が出す <style>）。
 * カードに data-open を付けて openPrefs（営業中だけを数えた県リスト）を渡すと、「営業中だけ」の切り替えが付く。
 * 県と組み合わせて絞り込める（例：営業中 かつ 群馬）。最初は「営業中だけ」がオン・県は「すべて」。
 * チップは件数の多い順、「すべて」は最後。初期選択は「すべて」（initialFirst なら件数のいちばん多い県）。
 */
export function PrefFilter({
  prefs,
  initialFirst = false,
  openPrefs,
  children,
}: {
  prefs: PrefCount[];
  /** 初期表示をいちばん件数の多い県にする（「すべて」だと長くなりすぎるページ用） */
  initialFirst?: boolean;
  /**
   * いま営業中のスキー場だけを数えた県リスト。1か所以上あれば「営業中だけ」の切り替えを出し、最初はオンにする
   * （カードには data-open を付けておく）
   */
  openPrefs?: PrefCount[];
  children: ReactNode;
}) {
  const openTotal = (openPrefs ?? []).reduce((n, p) => n + p.count, 0);
  const hasOpen = openTotal > 0;
  const [openOnly, setOpenOnly] = useState(hasOpen);
  // 「営業中だけ」があるページは、件数が少ないので県は「すべて」から始める
  const [sel, setSel] = useState<string>(
    !hasOpen && initialFirst ? (prefs[0]?.pref ?? "") : "",
  );
  const root = useId();
  // 1県だけで「営業中だけ」もなければ、切り替える意味がないのでそのまま表示
  if (prefs.length < 2 && !hasOpen) return <>{children}</>;
  // 初期表示は「すべて」（ランキングの上位が隠れないように）
  const current = sel || "all";
  const countOf = (pref: string) =>
    openOnly
      ? ((openPrefs ?? []).find((p) => p.pref === pref)?.count ?? 0)
      : (prefs.find((p) => p.pref === pref)?.count ?? 0);
  const total = openOnly ? openTotal : prefs.reduce((n, p) => n + p.count, 0);
  const chips = [
    ...prefs.map((p) => ({ pref: p.pref, count: countOf(p.pref) })),
    { pref: "all", count: total },
  ];
  const half = chips.length > 4 ? Math.ceil(chips.length / 2) : chips.length;
  const rows = [chips.slice(0, half), chips.slice(half)].filter(
    (r) => r.length > 0,
  );
  // 残すカードの条件（県・営業中）。当てはまらないカードを隠し、空になった一覧は案内文に置き換える
  const keep = `${current === "all" ? "" : `[data-pref="${current.replace(/["\\]/g, "")}"]`}${openOnly ? "[data-open]" : ""}`;
  const scope = `[data-pref-root="${root}"]`;
  const empty =
    current === "all"
      ? "いま営業中のスキー場はありません"
      : openOnly
        ? "この県で営業中のスキー場はありません"
        : "この県のスキー場はありません";
  const css = keep
    ? `${scope} [data-pref]:not(${keep}){display:none}` +
      `${scope} [data-pref-list]:not(:has(${keep})){border:0}` +
      `${scope} [data-pref-list]:not(:has(${keep}))::before{content:"${empty}";display:block;border-radius:12px;background:var(--color-mist);padding:16px;font-size:13px;color:#6b7280}`
    : "";
  return (
    <>
      <div className="-mb-4 flex flex-col gap-2">
        {hasOpen && (
          <button
            type="button"
            aria-pressed={openOnly}
            onClick={() => setOpenOnly((v) => !v)}
            className={`chip inline-flex h-8 w-fit items-center gap-1.5 whitespace-nowrap rounded-full border px-3 text-xs font-semibold ${
              openOnly
                ? "border-[#16A34A] bg-[#DCFCE7] text-[#166534]"
                : "border-line bg-white text-[#4B5563]"
            }`}
          >
            <span
              aria-hidden="true"
              className={`flex h-3.5 w-3.5 items-center justify-center rounded-[4px] border text-[10px] leading-none ${
                openOnly
                  ? "border-[#16A34A] bg-[#16A34A] text-white"
                  : "border-[#9CA3AF] bg-white text-transparent"
              }`}
            >
              ✓
            </span>
            営業中だけ
            <span className="chip-count text-[11px] font-medium tabular-nums">
              {openTotal}
            </span>
          </button>
        )}
        {prefs.length >= 2 && (
          <fieldset className="no-scrollbar -mx-4 min-w-0 max-w-[100vw] overflow-x-auto px-4 sm:mx-0 sm:max-w-full sm:px-0">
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
                        {c.pref === "all" ? "すべて" : c.pref}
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
        )}
      </div>
      {css && <style>{css}</style>}
      <div data-pref-root={root} className="contents">
        {children}
      </div>
    </>
  );
}
