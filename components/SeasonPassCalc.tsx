"use client";

import Link from "next/link";
import { useState } from "react";
import { Chevron } from "./Chevron";

export type PassCalcRow = {
  id: string;
  name: string;
  pref: string;
  /** 大人1日券の最高値（土日の料金の目安）。料金未確認なら undefined */
  adultMax?: number;
  /** 駅 id → 高速を使った片道の目安 */
  drive: Record<
    string,
    { minutes: number; label: string; weekendRoundTrip: number }
  >;
};

type Props = {
  stations: { id: string; name: string }[];
  rows: PassCalcRow[];
  passYen: number;
  ticketsYen: number;
  ticketsCount: number;
};

const yen = (n: number) => `${n.toLocaleString("ja-JP")}円`;

/** 共通シーズン券の対象スキー場を、出発駅を選んで「時間・高速代・元が取れる回数」で比べる */
export function SeasonPassCalc({
  stations,
  rows,
  passYen,
  ticketsYen,
  ticketsCount,
}: Props) {
  const [station, setStation] = useState(stations[0]?.id ?? "");
  const sorted = [...rows].sort(
    (a, b) =>
      (a.drive[station]?.minutes ?? Infinity) -
      (b.drive[station]?.minutes ?? Infinity),
  );
  const nearest = sorted[0]?.drive[station];
  const visits = 15;
  return (
    <div className="flex flex-col gap-4">
      <fieldset className="flex flex-col gap-2">
        <legend className="mb-2 text-[13px] font-semibold text-navy-950">
          出発する駅
        </legend>
        <div className="flex flex-wrap gap-2">
          {stations.map((s) => {
            const on = s.id === station;
            return (
              <button
                key={s.id}
                type="button"
                aria-pressed={on}
                onClick={() => setStation(s.id)}
                className={`chip min-h-10 rounded-full border px-4 text-sm font-semibold ${
                  on
                    ? "border-navy-700 bg-navy-700 text-white"
                    : "border-line text-[#4B5563]"
                }`}
              >
                {s.name}
              </button>
            );
          })}
        </div>
      </fieldset>

      <ol className="divide-y divide-line overflow-hidden rounded-xl border border-line">
        {sorted.map((r) => {
          const d = r.drive[station];
          const breakEven = r.adultMax
            ? Math.ceil(passYen / r.adultMax)
            : undefined;
          return (
            <li
              key={r.id}
              className="flex flex-col gap-2 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-5"
            >
              <div className="flex min-w-0 flex-col gap-0.5">
                <span className="text-xs text-sub">{r.pref}</span>
                <Link
                  href={`/resorts/${r.id}`}
                  className="tlink group inline-flex items-center gap-0.5 font-bold text-navy-950"
                >
                  {r.name}
                  <Chevron size={16} />
                </Link>
              </div>
              <dl className="grid shrink-0 grid-cols-3 items-end gap-2 sm:gap-3 text-left sm:w-[400px] sm:text-right">
                <div>
                  <dt className="text-[11px] text-sub">車で片道</dt>
                  <dd className="whitespace-nowrap text-[15px] font-bold tabular-nums text-navy-950 max-[359px]:text-[13px] sm:text-base">
                    {d?.label ?? "—"}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] text-sub">土日の高速代 往復</dt>
                  <dd className="whitespace-nowrap text-[15px] font-bold tabular-nums text-navy-950 max-[359px]:text-[13px] sm:text-base">
                    {d ? yen(d.weekendRoundTrip) : "—"}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] text-sub">元が取れる回数</dt>
                  <dd className="whitespace-nowrap text-[15px] font-bold tabular-nums text-navy-950 max-[359px]:text-[13px] sm:text-base">
                    {breakEven ? `${breakEven}回` : "—"}
                  </dd>
                </div>
              </dl>
            </li>
          );
        })}
      </ol>

      {nearest && (
        <div className="rounded-xl bg-mist p-5 text-sm leading-[1.8] text-[#4B5563]">
          <p>
            <span className="font-bold text-navy-950">
              {stations.find((s) => s.id === station)?.name}
            </span>
            からいちばん近いのは
            <span className="font-bold text-navy-950">{sorted[0].name}</span>
            （片道{nearest.label}）。ここに土日{visits}回通うと、
          </p>
          <ul className="mt-1 list-disc pl-5">
            <li>
              シーズン券：1回あたり
              <span className="font-bold text-navy-950">
                {yen(
                  Math.round(
                    (passYen + nearest.weekendRoundTrip * visits) / visits,
                  ),
                )}
              </span>
              （高速代の往復込み）
            </li>
            <li>
              回数券（{ticketsCount}回）：1回あたり
              <span className="font-bold text-navy-950">
                {yen(
                  Math.round(
                    ticketsYen / ticketsCount + nearest.weekendRoundTrip,
                  ),
                )}
              </span>
              （高速代の往復込み）
            </li>
          </ul>
        </div>
      )}
      <p className="text-xs leading-[1.7] text-sub">
        「元が取れる回数」は、シーズン券の価格をそのスキー場の大人1日券（いちばん高い料金）で割った回数です。
        車の時間と高速代（ETC・普通車・休日割引）は地図をもとにした目安で、渋滞・積雪は含みません。
      </p>
    </div>
  );
}
