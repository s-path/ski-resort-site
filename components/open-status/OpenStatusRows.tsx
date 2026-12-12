import Link from "next/link";
import { PrefChip } from "@/components/Badges";
import { Chevron } from "@/components/Chevron";
import { FavoriteStar } from "@/components/FavoriteButton";
import { openingDateCell } from "@/lib/open-status";
import { type Resort, snowValue } from "@/lib/resorts";
import { OpenBadge } from "./OpenBadge";

/** スマホの一覧で、日付の後ろに付ける言葉（「12/19 予定」「12/3 から」） */
const DATE_SUFFIX: Partial<Record<Resort["status"], string>> = {
  planned: " 予定",
  open: " から",
};

const EMPTY = "この県のスキー場はまだ登録されていません。";

/** 行ごとに少しずつ遅らせて表示する */
const rowAnimation = (n: number, step: number) => ({
  animationDelay: `${n * step}s`,
  animationDuration: "0.45s",
});

/** スマホ向けのリスト */
export function OpenStatusList({ rows }: { rows: Resort[] }) {
  return (
    <ul className="divide-y divide-line md:hidden">
      {rows.map((r, n) => (
        <li
          key={r.id}
          className="reveal flex items-center pr-1"
          style={rowAnimation(n, 0.04)}
        >
          <Link
            href={`/resorts/${r.id}`}
            className="flex min-w-0 flex-1 items-center justify-between gap-3 py-3.5 pl-4 pr-1 active:bg-mist"
          >
            <span className="flex min-w-0 flex-col gap-1">
              <span className="text-[15px] font-semibold text-ink">
                {r.name}
              </span>
              <span className="inline-flex items-center gap-2 text-xs">
                <PrefChip prefecture={r.prefecture} />
                <span className="text-sub">{r.areaLabel}</span>
              </span>
            </span>
            <span className="flex shrink-0 items-center gap-2">
              <span className="flex flex-col items-end gap-1">
                <OpenBadge status={r.status} />
                <span className="text-xs tabular-nums text-sub">
                  {openingDateCell(r)}
                  {DATE_SUFFIX[r.status]}
                </span>
              </span>
              <Chevron />
            </span>
          </Link>
          <FavoriteStar id={r.id} name={r.name} />
        </li>
      ))}
      {rows.length === 0 && (
        <li className="px-4 py-10 text-center text-sub">{EMPTY}</li>
      )}
    </ul>
  );
}

const TH = "px-5 py-3.5 font-semibold";
const ROW =
  "reveal relative border-t border-line transition-colors hover:bg-mist";

/** PC向けの表 */
export function OpenStatusTable({ rows }: { rows: Resort[] }) {
  return (
    <table className="hidden w-full border-collapse text-sm md:table">
      <thead>
        <tr className="bg-mist text-left text-xs text-sub">
          <th scope="col" className="w-12 py-3.5 pl-3">
            <span className="sr-only">お気に入り</span>
          </th>
          <th scope="col" className={TH}>
            スキー場
          </th>
          <th scope="col" className={TH}>
            エリア
          </th>
          <th scope="col" className={TH}>
            状況
          </th>
          <th scope="col" className={TH}>
            営業開始
          </th>
          <th scope="col" className="px-5 py-3.5 text-right font-semibold">
            積雪
          </th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r, n) => (
          <tr key={r.id} className={ROW} style={rowAnimation(n, 0.05)}>
            <td className="relative z-10 py-2 pl-3">
              <FavoriteStar id={r.id} name={r.name} />
            </td>
            <td className="px-5 py-4 font-semibold">
              <Link
                href={`/resorts/${r.id}`}
                className="tlink group inline-flex items-center gap-0.5 text-ink after:absolute after:inset-0 after:content-['']"
              >
                {r.name}
                <Chevron size={16} />
              </Link>
            </td>
            <td className="px-5 py-4">
              <span className="inline-flex flex-wrap items-center gap-2">
                <PrefChip prefecture={r.prefecture} />
                <span className="text-sub">{r.areaLabel}</span>
              </span>
            </td>
            <td className="px-5 py-4">
              <OpenBadge status={r.status} />
            </td>
            <td className="px-5 py-4 text-sub">
              {openingDateCell(r)}
              {r.status === "planned" && " 予定"}
            </td>
            <td className="px-5 py-4 text-right tabular-nums text-sub">
              {r.snow ? snowValue(r.snow) : r.stats[0]?.value}
            </td>
          </tr>
        ))}
        {rows.length === 0 && (
          <tr className={ROW}>
            <td colSpan={6} className="px-5 py-10 text-center text-sub">
              {EMPTY}
            </td>
          </tr>
        )}
      </tbody>
    </table>
  );
}
