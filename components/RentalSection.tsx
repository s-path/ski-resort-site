import Link from "next/link";
import {
  fullSetPrice,
  RENTAL_CHECKED_AT,
  type Rental,
  rentalYen,
} from "@/lib/rentals";
import { formatShortDate } from "@/lib/resorts";
import { ExternalIcon } from "./Badges";
import { IconTile } from "./Icons";

/** 詳細ページのレンタル料金。データがあるスキー場だけ表示する */
export function RentalSection({ rental: r }: { rental?: Rental }) {
  if (!r) return null;
  const full = fullSetPrice(r);
  const rows: [string, string][] = [
    [
      r.wearIncluded ? "セット（ウェア込み）" : "スキー／スノボセット",
      rentalYen(r.adultSet, r.from),
    ],
  ];
  if (r.childSet !== undefined)
    rows.push(["こどもセット", rentalYen(r.childSet, r.from)]);
  if (r.wear !== undefined)
    rows.push(["ウェア上下", rentalYen(r.wear, r.from)]);
  if (full !== undefined && !r.wearIncluded)
    rows.push(["手ぶらの目安（セット＋ウェア）", rentalYen(full, r.from)]);
  return (
    <section className="flex flex-col gap-4">
      <h2 className="flex items-center gap-2.5 text-xl font-bold text-navy-950">
        <IconTile name="rental" />
        レンタル料金
        {r.season === "previous" && (
          <span className="rounded-full bg-sun-100 px-2.5 py-0.5 text-xs font-semibold text-sun-700">
            2025-26の料金
          </span>
        )}
      </h2>
      <div className="overflow-hidden rounded-xl border border-line">
        <table className="w-full text-sm">
          <caption className="sr-only">レンタル料金（大人1日）</caption>
          <tbody>
            {rows.map(([k, v]) => (
              <tr key={k} className="border-t border-line first:border-t-0">
                <th
                  scope="row"
                  className="bg-mist px-4 py-3 text-left font-medium text-sub"
                >
                  {k}
                </th>
                <td className="whitespace-nowrap px-4 py-3 text-right font-bold tabular-nums text-navy-950">
                  {v}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs leading-relaxed text-sub">
        大人1日の料金です。{r.note ? `${r.note}。` : ""}
        {r.season === "previous"
          ? "今季の料金が出るまで昨季の料金を載せています。"
          : ""}
        <a
          href={r.source}
          target="_blank"
          rel="noopener noreferrer"
          className="tlink inline-flex items-center gap-0.5"
        >
          出典
          <ExternalIcon />
        </a>
        （{formatShortDate(RENTAL_CHECKED_AT)}確認）・
        <Link href="/rental" className="tlink">
          ほかのスキー場と比べる
        </Link>
      </p>
    </section>
  );
}
