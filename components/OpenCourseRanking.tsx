"use client";

import Link from "next/link";
import { useState } from "react";
import { ExternalIcon, PrefChip } from "@/components/Badges";
import { IconHeading } from "@/components/IconHeading";

/** 順位の1行。サーバー側で文字にそろえてから渡す（スキー場の全データをブラウザに送らないため） */
export type RankingItem = {
  id: string;
  name: string;
  prefecture: string;
  areaLabel: string;
  open: number;
  total: number;
  /** 本数に添える説明（一部だけの本数・エリアの内訳など） */
  notes: string[];
  /** 「12/28 7:00 の発表」など、いつの値か */
  asOf: string;
  /** いちばん新しい日より前の値のとき、その日付（「12/27」） */
  olderDay?: string;
  /** リフトの数・東京からの時間など */
  details: string[];
  source: { label: string; url: string };
};

type Sort = "count" | "ratio";

const SORTS: { key: Sort; label: string }[] = [
  { key: "count", label: "本数が多い順" },
  { key: "ratio", label: "開いている割合順" },
];

const percent = (r: RankingItem) => Math.round((r.open / r.total) * 100);

/** 滑れるコースの順位。本数の順と、開いている割合の順を切り替える */
export function OpenCourseRanking({ items }: { items: RankingItem[] }) {
  const [sort, setSort] = useState<Sort>("count");
  const value = (r: RankingItem) =>
    sort === "count" ? r.open : r.open / r.total;
  // 渡される並びは本数の多い順。同じ割合なら、その並び（本数の多い順）のまま
  const sorted = [...items].sort((a, b) => value(b) - value(a));
  const longest = Math.max(...items.map((r) => r.total));
  return (
    <section className="flex flex-col gap-4">
      <IconHeading icon="mountain" count={`${items.length}か所`}>
        滑れるコースの順位
      </IconHeading>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <fieldset className="flex gap-1 rounded-xl bg-mist p-1">
          <legend className="sr-only">並べ替え</legend>
          {SORTS.map((s) => (
            <button
              key={s.key}
              type="button"
              aria-pressed={sort === s.key}
              onClick={() => setSort(s.key)}
              className={`min-h-10 rounded-lg px-3 text-sm font-semibold sm:px-4 ${
                sort === s.key
                  ? "bg-white text-navy-700 shadow-sm"
                  : "text-[#4B5563]"
              }`}
            >
              {s.label}
            </button>
          ))}
        </fieldset>
        <p className="text-xs text-sub">
          棒の長さが全コース数、青いところが滑れる本数です
        </p>
      </div>
      <ol
        data-pref-list
        className="divide-y divide-line overflow-hidden rounded-xl border border-line"
      >
        {sorted.map((r) => {
          const rank = sorted.findIndex((x) => value(x) === value(r)) + 1;
          return (
            <li
              key={r.id}
              data-pref={r.prefecture}
              className="group relative grid grid-cols-[34px_minmax(0,1fr)_auto] gap-x-3 gap-y-2 px-3.5 py-4 transition-colors hover:bg-mist sm:grid-cols-[44px_minmax(0,1.2fr)_minmax(0,1fr)_92px] sm:items-center sm:gap-x-5 sm:px-5"
            >
              <span
                className={`flex h-8 items-center justify-center rounded-lg text-lg font-bold tabular-nums ${
                  rank <= 3 ? "bg-sun-400 text-navy-950" : "text-sub"
                }`}
              >
                {rank}
                <span className="sr-only">位</span>
              </span>
              <div className="flex min-w-0 flex-col gap-1.5">
                <Link
                  href={`/resorts/${r.id}`}
                  className="tlink w-fit text-base font-bold text-navy-950 after:absolute after:inset-0 after:content-['']"
                >
                  {r.name}
                </Link>
                <span className="flex flex-wrap items-center gap-2 text-xs text-sub">
                  <PrefChip prefecture={r.prefecture} />
                  {r.areaLabel}
                </span>
              </div>
              <div className="whitespace-nowrap text-right sm:order-1">
                <span className="text-[30px] font-bold leading-none tabular-nums text-navy-700">
                  {sort === "count" ? r.open : percent(r)}
                </span>
                <span className="ml-0.5 text-sm font-semibold text-navy-700">
                  {sort === "count" ? "本" : "%"}
                </span>
                <span className="mt-1 block text-xs tabular-nums text-sub">
                  {sort === "count"
                    ? `全${r.total}本`
                    : `${r.open}/${r.total}本`}
                </span>
              </div>
              <div
                aria-hidden="true"
                className="col-span-2 col-start-2 sm:col-span-1 sm:col-start-auto"
              >
                <div
                  className="h-3 min-w-3 overflow-hidden rounded-full bg-[#D5E3F0]"
                  style={{ width: `${(r.total / longest) * 100}%` }}
                >
                  <div
                    className="h-full bg-navy-700"
                    style={{ width: `${(r.open / r.total) * 100}%` }}
                  />
                </div>
              </div>
              <div className="col-span-2 col-start-2 flex flex-col gap-0.5 text-xs leading-[1.7] text-sub sm:order-2 sm:col-span-3 sm:col-start-2">
                {r.notes.length > 0 && (
                  <span className="text-[13px] font-semibold text-navy-950">
                    {r.notes.join("・")}
                  </span>
                )}
                <span>
                  {r.olderDay && (
                    <span className="mr-1.5 inline-block rounded bg-[#FFE4D5] px-1.5 font-semibold text-[#9A3412]">
                      {r.olderDay}の値
                    </span>
                  )}
                  {[r.asOf, ...r.details].join("・")}
                </span>
                {/* 行全体がスキー場ページへのリンクなので、出典のリンクは上に重ねる */}
                <a
                  href={r.source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tlink relative z-10 inline-flex w-fit items-center gap-1 font-semibold text-navy-700"
                >
                  出典：{r.source.label}
                  <ExternalIcon />
                  <span className="sr-only">（新しいタブで開く）</span>
                </a>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
