import { ExternalIcon } from "@/components/Badges";
import { IconHeading } from "@/components/IconHeading";
import type { ResortHighlights } from "@/data/resort-highlights";
import { formatJaDate } from "@/lib/site";
import { card } from "./styles";

/** スキー場ページの「ここならでは」。公式で確かめた特徴があるスキー場だけ出す */
export function HighlightsSection({
  highlights: h,
  resortName,
}: {
  highlights?: ResortHighlights;
  resortName: string;
}) {
  if (!h || h.points.length === 0) return null;
  return (
    <section
      className="flex flex-col gap-4"
      aria-labelledby="highlights-heading"
    >
      <IconHeading
        icon="sparkle"
        id="highlights-heading"
        className="scroll-mt-24"
      >
        {resortName}ならでは
      </IconHeading>
      <ul className="grid gap-3 sm:grid-cols-2">
        {h.points.map((p) => (
          <li
            key={p.title}
            className={`${card} flex min-w-0 flex-col gap-2 p-4 sm:p-5`}
          >
            <h3 className="text-[15px] font-bold leading-snug text-navy-950">
              {p.title}
            </h3>
            <p className="text-[13px] leading-relaxed text-ink">{p.text}</p>
            <a
              href={p.source.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-auto inline-flex items-center gap-1 self-start text-xs font-semibold text-navy-700 underline-offset-2 hover:underline"
            >
              {p.source.label}を見る
              <ExternalIcon />
              <span className="sr-only">（新しいタブで開く）</span>
            </a>
          </li>
        ))}
      </ul>
      <p className="text-[11px] leading-relaxed text-muted">
        <time dateTime={h.checkedAt}>{formatJaDate(h.checkedAt)}</time>
        に公式サイトで確認。料金・営業時間・利用のルールは公式サイトで確かめてください。
      </p>
    </section>
  );
}
