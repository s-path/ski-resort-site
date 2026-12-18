import type { Metadata } from "next";
import Link from "next/link";
import { historyByDate } from "@/lib/history";
import { formatShortDate, getResort } from "@/lib/resorts";

const title = "オープン日・営業状況の更新記録";
const description =
  "関東から行けるスキー場の、オープン日の変更・延期・営業再開などを、公式サイトで確かめて直した日ごとにまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/updates" },
};

export const revalidate = 3600;

export default function UpdatesPage() {
  const days = historyByDate();
  return (
    <div className="mx-auto flex max-w-[860px] flex-col gap-8 px-4 pb-16 pt-6 sm:px-6 sm:pt-10">
      <div className="flex flex-col gap-2">
        <p className="text-[13px] text-sub">
          <Link href="/" className="tlink text-sub">
            トップ
          </Link>{" "}
          / 更新記録
        </p>
        <h1 className="text-2xl font-bold text-navy-950 sm:text-3xl">
          {title}
        </h1>
        <p className="text-[15px] leading-[1.9] text-[#4B5563]">
          {description}
          いまの状況は
          <Link href="/open-status" className="tlink">
            オープン状況
          </Link>
          で見られます。
        </p>
      </div>
      {days.map((d) => (
        <section key={d.date} className="flex flex-col gap-3">
          <h2 className="text-lg font-bold text-navy-950">
            {formatShortDate(d.date)}
            <span className="ml-2 text-sm font-normal text-sub">
              {d.entries.length}件
            </span>
          </h2>
          <ul className="divide-y divide-line rounded-xl border border-line">
            {d.entries.map((h) => {
              const r = getResort(h.resortId);
              return (
                <li
                  key={`${h.resortId}-${h.text}`}
                  className="flex flex-col gap-0.5 px-4 py-3 sm:flex-row sm:gap-4"
                >
                  <Link
                    href={`/resorts/${h.resortId}`}
                    className="tlink shrink-0 font-semibold text-navy-950 sm:w-64"
                  >
                    {r?.name ?? h.resortId}
                  </Link>
                  <span className="text-sm text-[#4B5563]">{h.text}</span>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}
