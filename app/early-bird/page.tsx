import type { Metadata } from "next";
import Link from "next/link";
import { ExternalIcon, PrefChip } from "@/components/Badges";
import { Chevron } from "@/components/Chevron";
import { GuidePage } from "@/components/GuidePage";
import { earlyBirdDeals, ongoingDeals } from "@/lib/guides";
import { formatShortDate } from "@/lib/resorts";
import { pageMetadata } from "@/lib/seo";
import { todayInTokyo } from "@/lib/site";

const title = "早割リフト券まとめ【2026-27】締め切りが近い順";
const description =
  "関東から行けるスキー場の2026-27シーズンの早割リフト券・Web割を、締め切りが近い順にまとめました。価格と購入ページへのリンクつき。締め切りを過ぎたものは自動で消えます。";

export const metadata: Metadata = pageMetadata(
  "/early-bird",
  title,
  description,
);

// 締め切りを過ぎた早割が消えるよう、1日1回作り直す
export const revalidate = 21600;

export default function EarlyBirdPage() {
  const rows = earlyBirdDeals(todayInTokyo());
  const ongoing = ongoingDeals(todayInTokyo());
  const items = [...new Map(rows.map((x) => [x.resort.id, x.resort])).values()];
  return (
    <GuidePage
      path="/early-bird"
      title={title}
      lead={`いま買える締め切りつきの早割は${rows.length}件、締め切りのないWeb割・お得な買い方は${ongoing.length}件です。窓口より大幅に安くなるものが多いので、行く予定のスキー場があれば締め切り前にチェックしてください。`}
      items={items}
      prefFilter
    >
      {rows.length === 0 ? (
        <p className="rounded-xl border border-line p-6 text-sub">
          いま販売中の早割はありません。
        </p>
      ) : (
        <ol
          data-pref-list
          className="divide-y divide-line overflow-hidden rounded-xl border border-line"
        >
          {rows.map(({ resort: r, deal: d }) => (
            <li
              key={`${r.id}-${d.title}`}
              data-pref={r.prefecture}
              className="flex flex-col gap-2 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-5"
            >
              <div className="flex min-w-0 flex-col gap-1.5">
                <span className="flex flex-wrap items-center gap-2 text-xs text-sub">
                  <PrefChip prefecture={r.prefecture} />
                  <Link
                    href={`/resorts/${r.id}`}
                    className="tlink group inline-flex items-center gap-0.5 text-sm font-bold text-navy-950"
                  >
                    {r.name}
                    <Chevron size={16} />
                  </Link>
                </span>
                <span className="font-semibold text-navy-950">{d.title}</span>
                <span className="text-[13px] text-[#4B5563]">{d.detail}</span>
              </div>
              <div className="flex shrink-0 items-center gap-3 sm:flex-col sm:items-end">
                {d.until && (
                  <span className="rounded-md bg-[#FFFBD1] px-2 py-0.5 text-xs font-semibold text-[#7A5600]">
                    {formatShortDate(d.until)}まで
                    {daysLeftLabel(d.until)}
                  </span>
                )}
                {d.url && (
                  <a
                    href={d.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tlink inline-flex items-center gap-1 text-[13px] font-semibold text-navy-700"
                  >
                    購入ページへ
                    <ExternalIcon />
                    <span className="sr-only">（新しいタブで開く）</span>
                  </a>
                )}
              </div>
            </li>
          ))}
        </ol>
      )}
      {ongoing.length > 0 && (
        <section className="flex flex-col gap-3">
          <h2 className="text-xl font-bold text-navy-950">
            締め切りのないWeb割・お得な買い方
            <span className="ml-2 text-sm font-normal text-sub">
              {ongoing.length}件
            </span>
          </h2>
          <ul
            data-pref-list
            className="divide-y divide-line overflow-hidden rounded-xl border border-line"
          >
            {ongoing.map(({ resort: r, deal: d }) => (
              <li
                key={`${r.id}-${d.title}`}
                data-pref={r.prefecture}
                className="flex flex-col gap-1 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-5"
              >
                <span className="flex min-w-0 flex-wrap items-center gap-2 text-sm">
                  <PrefChip prefecture={r.prefecture} />
                  <Link
                    href={`/resorts/${r.id}`}
                    className="tlink font-bold text-navy-950"
                  >
                    {r.name}
                  </Link>
                  <span className="text-[13px] text-[#4B5563]">
                    {d.title}：{d.detail}
                  </span>
                </span>
                {d.url && (
                  <a
                    href={d.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tlink inline-flex shrink-0 items-center gap-1 text-[13px] font-semibold text-navy-700"
                  >
                    購入ページへ
                    <ExternalIcon />
                    <span className="sr-only">（新しいタブで開く）</span>
                  </a>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}
    </GuidePage>
  );
}

/** 締め切りまでの日数（「・あと3日」「・今日まで」）。7日より先なら出さない */
function daysLeftLabel(until: string): string {
  const today = todayInTokyo();
  const days = Math.round(
    (Date.parse(`${until}T00:00:00Z`) - Date.parse(`${today}T00:00:00Z`)) /
      86_400_000,
  );
  if (days < 0 || days > 7) return "";
  return days === 0 ? "・今日まで" : `・あと${days}日`;
}
