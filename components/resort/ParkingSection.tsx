import Link from "next/link";
import { ExternalIcon } from "@/components/Badges";
import { IconHeading } from "@/components/IconHeading";
import { PARKING_KIND, type Parking } from "@/lib/parking";
import { formatJaDate } from "@/lib/site";
import { card } from "./styles";

/** スキー場ページの「駐車場」。公式で料金を確かめたときだけ出す */
export function ParkingSection({ parking: p }: { parking?: Parking }) {
  if (!p) return null;
  return (
    <section className="flex flex-col gap-4" aria-labelledby="parking-heading">
      <IconHeading icon="car" id="parking-heading" className="scroll-mt-24">
        駐車場
      </IconHeading>
      <div className={`${card} flex flex-col gap-2 p-4 sm:p-5`}>
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`rounded-md px-2 py-0.5 text-xs font-semibold ${
              p.kind === "free"
                ? "bg-[#DCFCE7] text-[#166534]"
                : p.kind === "weekday-free"
                  ? "bg-navy-100 text-navy-700"
                  : "bg-mist text-sub"
            }`}
          >
            {PARKING_KIND[p.kind].label}
          </span>
          <span className="text-[15px] font-bold text-navy-950">
            {p.summary}
          </span>
        </div>
        {p.capacity && (
          <p className="text-xs text-sub">収容台数：{p.capacity}</p>
        )}
        {p.note && <p className="text-xs leading-relaxed text-sub">{p.note}</p>}
        <a
          href={p.source.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 self-start text-xs font-semibold text-navy-700 underline-offset-2 hover:underline"
        >
          {p.source.label}を見る
          <ExternalIcon />
          <span className="sr-only">（新しいタブで開く）</span>
        </a>
      </div>
      <p className="text-[11px] leading-relaxed text-muted">
        普通車1台・1日の料金。
        <time dateTime={p.checkedAt}>{formatJaDate(p.checkedAt)}</time>
        に公式サイトで確認。ほかのスキー場は
        <Link href="/parking" className="underline underline-offset-2">
          駐車場が無料のスキー場
        </Link>
        で比べられます。
      </p>
    </section>
  );
}
