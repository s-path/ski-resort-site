import Link from "next/link";
import { ExternalIcon } from "@/components/Badges";
import { IconHeading } from "@/components/IconHeading";
import { hoursText, type LiftHours } from "@/lib/lift-hours";
import { formatJaDate } from "@/lib/site";
import { card } from "./styles";

/** スキー場ページの「リフトの営業時間」。公式で確かめたときだけ出す */
export function LiftHoursSection({ hours: h }: { hours?: LiftHours }) {
  if (!h) return null;
  return (
    <section className="flex flex-col gap-4" aria-labelledby="hours-heading">
      <IconHeading icon="clock" id="hours-heading" className="scroll-mt-24">
        リフトの営業時間
      </IconHeading>
      <div className={`${card} flex flex-col gap-2 p-4 sm:p-5`}>
        <p className="text-[15px] font-bold text-navy-950">{hoursText(h)}</p>
        {h.period && <p className="text-xs text-sub">{h.period}の時間</p>}
        {h.note && <p className="text-xs leading-relaxed text-sub">{h.note}</p>}
        <a
          href={h.source.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 self-start text-xs font-semibold text-navy-700 underline-offset-2 hover:underline"
        >
          {h.source.label}を見る
          <ExternalIcon />
          <span className="sr-only">（新しいタブで開く）</span>
        </a>
      </div>
      <p className="text-[11px] leading-relaxed text-muted">
        <time dateTime={h.checkedAt}>{formatJaDate(h.checkedAt)}</time>
        に公式サイトで確認。天候や雪の状況で変わることがあります。ほかのスキー場は
        <Link href="/early-morning" className="underline underline-offset-2">
          朝早く滑れるスキー場
        </Link>
        で比べられます。
      </p>
    </section>
  );
}
