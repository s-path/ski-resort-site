import { IconHeading } from "@/components/IconHeading";
import { historyFor } from "@/lib/history";
import { formatShortDate } from "@/lib/resorts";

/** スキー場ページの「オープン日・営業状況の変更の記録」 */
export function HistorySection({ resortId }: { resortId: string }) {
  const list = historyFor(resortId);
  if (list.length === 0) return null;
  return (
    <section className="flex flex-col gap-3" aria-labelledby="history-heading">
      <IconHeading icon="calendar" id="history-heading">
        オープン日・営業状況の変更の記録
      </IconHeading>
      <ul className="flex flex-col gap-1.5 text-sm leading-[1.8] text-[#4B5563]">
        {list.map((h) => (
          <li key={`${h.date}-${h.text}`} className="flex gap-3">
            <span className="w-12 shrink-0 tabular-nums text-sub">
              {formatShortDate(h.date)}
            </span>
            <span>{h.text}</span>
          </li>
        ))}
      </ul>
      <p className="text-xs text-sub">
        公式サイトの発表を確かめて、このページを直した日です。
      </p>
    </section>
  );
}
