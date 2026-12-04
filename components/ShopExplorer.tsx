"use client";

import { useState } from "react";
import {
  PURPOSE_LABEL,
  purposeCounts,
  SHOP_REGIONS,
  SHOPS,
  type ShopPurpose,
} from "@/lib/shops";

function ExternalIcon() {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 17L17 7" />
      <path d="M8 7h9v9" />
    </svg>
  );
}

const KANDA_NOTE =
  "靖国通りの駿河台下交差点から小川町交差点までの約400mに、スキー・スノーボードの専門店が並ぶ通り。1日で何軒も見比べられます。最寄り駅は都営新宿線の小川町駅、東京メトロの新御茶ノ水駅・淡路町駅・神保町駅、JR御茶ノ水駅。";

/**
 * ショップ特集のお店一覧。目的のチップで絞り込み、地域ごとに並べる。
 * チップは件数の多い順、「すべて」は最後。初期選択は「すべて」。
 */
export function ShopExplorer() {
  const [sel, setSel] = useState<ShopPurpose | "all">("all");
  const chips = [
    ...purposeCounts(),
    { purpose: "all" as const, count: SHOPS.length },
  ];
  const shown = SHOPS.filter((s) => sel === "all" || s.purposes.includes(sel));

  return (
    <div className="flex flex-col gap-6">
      <fieldset className="no-scrollbar -mx-4 min-w-0 max-w-[100vw] overflow-x-auto px-4 sm:mx-0 sm:max-w-full sm:px-0">
        <legend className="mb-2 text-xs font-semibold text-sub">
          何をしに行く？
        </legend>
        <div className="flex w-max gap-1.5 sm:w-auto sm:flex-wrap">
          {chips.map((c) => {
            const on = c.purpose === sel;
            return (
              <button
                key={c.purpose}
                type="button"
                aria-pressed={on}
                onClick={() => setSel(c.purpose)}
                className={`chip inline-flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-3 text-xs font-semibold ${
                  on
                    ? "border-navy-700 bg-[#E6F2FF] text-navy-700"
                    : "border-line bg-white text-[#4B5563]"
                }`}
              >
                {c.purpose === "all" ? "すべて" : PURPOSE_LABEL[c.purpose]}
                <span className="chip-count text-[11px] font-medium tabular-nums text-sub">
                  {c.count}
                </span>
              </button>
            );
          })}
        </div>
      </fieldset>

      {SHOP_REGIONS.map((region) => {
        const list = shown.filter((s) => s.region === region);
        if (list.length === 0) return null;
        return (
          <section key={region} className="flex flex-col gap-3">
            <h3 className="flex items-baseline gap-2 text-lg font-bold text-navy-950">
              {region}
              <span className="text-xs font-medium tabular-nums text-sub">
                {list.length}店
              </span>
            </h3>
            {region === "神田・御茶ノ水" && (
              <p className="text-sm leading-[1.8] text-[#4B5563]">
                {KANDA_NOTE}
              </p>
            )}
            <ul className="grid gap-3 sm:grid-cols-2">
              {list.map((s) => (
                <li
                  key={s.id}
                  className="flex flex-col gap-2 rounded-xl border border-line p-5"
                >
                  <span className="flex flex-wrap gap-1.5">
                    {s.purposes.map((p) => (
                      <span
                        key={p}
                        className="rounded-full bg-navy-100 px-2.5 py-0.5 text-[11px] font-semibold text-navy-700"
                      >
                        {PURPOSE_LABEL[p]}
                      </span>
                    ))}
                  </span>
                  <span className="flex flex-col gap-0.5">
                    <span className="text-base font-bold text-navy-950">
                      {s.name}
                    </span>
                    <span className="text-xs text-sub">{s.place}</span>
                  </span>
                  <p className="text-sm leading-[1.7] text-[#4B5563]">
                    {s.why}
                  </p>
                  <a
                    href={s.source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tlink mt-auto inline-flex w-fit items-center gap-1 text-xs text-sub"
                  >
                    出典：{s.source.label}
                    <ExternalIcon />
                    <span className="sr-only">（新しいタブで開く）</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
