import Link from "next/link";
import { ExternalIcon } from "@/components/Badges";
import { IconHeading } from "@/components/IconHeading";
import {
  lessonLength,
  lessonPrice,
  type SchoolLesson,
  yen,
} from "@/lib/schools";
import { formatJaDate } from "@/lib/site";
import { card } from "./styles";

/** スキー場ページの「スクール」。公式で料金を確かめたグループレッスンがあるときだけ出す */
export function SchoolSection({ lessons }: { lessons: SchoolLesson[] }) {
  if (lessons.length === 0) return null;
  return (
    <section className="flex flex-col gap-4" aria-labelledby="school-heading">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <IconHeading icon="kids" id="school-heading" className="scroll-mt-24">
          スクール
        </IconHeading>
        <span className="text-xs text-sub">
          グループレッスンの料金（リフト券は別）
        </span>
      </div>
      <ul className="flex flex-col gap-3">
        {lessons.map((l) => (
          <li
            key={`${l.school}-${l.sport}-${l.lesson}`}
            className={`${card} flex flex-col gap-2 p-4 sm:p-5`}
          >
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-navy-100 px-2 py-0.5 text-xs font-semibold text-navy-700">
                {l.sport}
              </span>
              <span className="text-sm font-bold text-navy-950">
                {l.school}
              </span>
            </div>
            <p className="flex flex-wrap items-baseline gap-x-2">
              <span className="text-xs text-sub">「{l.lesson}」</span>
              <span className="text-lg font-bold tabular-nums text-navy-950">
                {lessonPrice(l)}
              </span>
              {l.longer && (
                <span className="text-sm tabular-nums text-sub">
                  {lessonLength(l.longer.minutes)} {yen(l.longer.price)}
                </span>
              )}
            </p>
            {l.target && <p className="text-xs text-sub">対象：{l.target}</p>}
            {l.beginner && (
              <p className="text-[13px] font-semibold text-[#0F766E]">
                {l.beginner}
              </p>
            )}
            {(l.note || l.season === "unverified") && (
              <p className="text-xs leading-relaxed text-sub">
                {[l.note, l.season === "unverified" && "料金表に年の記載なし"]
                  .filter(Boolean)
                  .join("。")}
              </p>
            )}
            <a
              href={l.source.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 self-start text-xs font-semibold text-navy-700 underline-offset-2 hover:underline"
            >
              {l.source.label}を見る
              <ExternalIcon />
              <span className="sr-only">（新しいタブで開く）</span>
            </a>
          </li>
        ))}
      </ul>
      <p className="text-[11px] leading-relaxed text-muted">
        <time dateTime={lessons[0].checkedAt}>
          {formatJaDate(lessons[0].checkedAt)}
        </time>
        に公式サイトで確認。ほかのスキー場との比べ方は
        <Link href="/school" className="underline underline-offset-2">
          スクールが安い・初心者歓迎
        </Link>
        にまとめています。
      </p>
    </section>
  );
}
