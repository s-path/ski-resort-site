import Link from "next/link";
import { ExternalIcon } from "@/components/Badges";
import { IconHeading } from "@/components/IconHeading";
import { endText, monthDay, type SeasonEnd } from "@/lib/season-end";
import { formatJaDate } from "@/lib/site";
import { card } from "./styles";

/** スキー場ページの「今季の営業期間」。公式で営業終了（予定）日を確かめたときだけ出す */
export function SeasonEndSection({
  season: s,
  startPostponed = false,
  openedOn,
}: {
  season?: SeasonEnd;
  /** 営業を始めた日（営業中・一時休業中のとき）。当初の予定日ではなく、この日を期間の先頭に出す */
  openedOn?: string;
  /** 営業開始が延期中か。延期中は、過ぎた開始予定日を期間の先頭に出さない */
  startPostponed?: boolean;
}) {
  if (!s) return null;
  const start = openedOn ?? (startPostponed ? undefined : s.startDate);
  return (
    <section className="flex flex-col gap-4" aria-labelledby="season-heading">
      <IconHeading icon="calendar" id="season-heading" className="scroll-mt-24">
        今季の営業期間
      </IconHeading>
      <div className={`${card} flex flex-col gap-2 p-4 sm:p-5`}>
        <p className="text-[15px] font-bold text-navy-950">
          {start && `${monthDay(start)}〜`}
          {endText(s)}
        </p>
        {s.startDate && startPostponed && (
          <p className="text-xs leading-relaxed text-sub">
            当初は{monthDay(s.startDate)}に始まる予定でしたが、延期しています
          </p>
        )}
        {openedOn && s.startDate && s.startDate < openedOn && (
          <p className="text-xs leading-relaxed text-sub">
            当初の予定は{monthDay(s.startDate)}から
          </p>
        )}
        {s.area && <p className="text-xs text-sub">{s.area}の営業期間</p>}
        {s.note && <p className="text-xs leading-relaxed text-sub">{s.note}</p>}
        <a
          href={s.source.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 self-start text-xs font-semibold text-navy-700 underline-offset-2 hover:underline"
        >
          {s.source.label}を見る
          <ExternalIcon />
          <span className="sr-only">（新しいタブで開く）</span>
        </a>
      </div>
      <p className="text-[11px] leading-relaxed text-muted">
        <time dateTime={s.checkedAt}>{formatJaDate(s.checkedAt)}</time>
        に公式サイトで確認。雪の状況で早く終わったり延びたりします。ほかのスキー場は
        <Link href="/spring" className="underline underline-offset-2">
          春スキー・いつまで滑れる？
        </Link>
        で比べられます。
      </p>
    </section>
  );
}
