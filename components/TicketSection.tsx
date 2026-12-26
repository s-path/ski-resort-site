import Link from "next/link";
import { IconHeading } from "@/components/IconHeading";
import { formatShortDate } from "@/lib/resorts";
import {
  activeDeals,
  SEASON_NOTE,
  TICKETS_CHECKED_AT,
  type TicketInfo,
} from "@/lib/tickets";
import { ExternalIcon } from "./Badges";
import { Icon } from "./Icons";

const card = "rounded-xl border border-line";

/** 今日の日付（日本時間、YYYY-MM-DD） */
function todayInTokyo() {
  return new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Tokyo" }).format(
    new Date(),
  );
}

/** 料金の文字。「平日5,300円・土日祝6,000円」「5,300円（Web 5,200円）」のような長いものは、区切りの前でだけ折り返す */
function PriceText({ text }: { text: string }) {
  return text.split(/(?<=・|\/ )|(?=（)/).map((part) => (
    <span key={part} className="inline-block whitespace-pre">
      {part}
    </span>
  ));
}

/** 詳細ページのリフト券料金。料金表・お得な買い方・購入ページ */
export function TicketSection({
  tickets: t,
  officialUrl,
  resortName,
}: {
  tickets?: TicketInfo;
  officialUrl?: string;
  /** 見出しに入れるスキー場名（「〇〇のリフト券を安く買う方法」） */
  resortName?: string;
}) {
  if (!t) {
    return (
      <section className="flex flex-col gap-4">
        <IconHeading icon="ticket" id="ticket-heading">
          リフト券料金
        </IconHeading>
        <p className={`${card} p-5 text-sm text-sub`}>
          今季の料金を確認中です。最新の料金は
          {officialUrl ? (
            <a
              href={officialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="tlink mx-1 text-navy-700"
            >
              公式サイト
            </a>
          ) : (
            "公式サイト"
          )}
          でご確認ください。
        </p>
      </section>
    );
  }

  const deals = activeDeals(t, todayInTokyo());
  const seasonNote = SEASON_NOTE[t.season];
  const hasChild = t.rows.some((r) => r.child);

  return (
    <section className="flex flex-col gap-4">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <IconHeading icon="ticket" id="ticket-heading">
          リフト券料金
        </IconHeading>
        <span className="text-xs text-sub">
          {seasonNote ?? "2026-27シーズン"}
        </span>
      </div>

      <div className={`${card} overflow-hidden`}>
        <table className="w-full text-sm">
          <caption className="sr-only">1日券の料金</caption>
          <thead className="bg-mist text-left text-xs text-sub">
            <tr>
              <th
                scope="col"
                className="whitespace-nowrap px-3 py-3 font-medium sm:px-5"
              >
                1日券
              </th>
              <th
                scope="col"
                className="whitespace-nowrap px-3 py-3 font-medium sm:px-5"
              >
                大人
              </th>
              {hasChild && (
                <th
                  scope="col"
                  className="whitespace-nowrap px-3 py-3 font-medium sm:px-5"
                >
                  こども
                </th>
              )}
            </tr>
          </thead>
          <tbody>
            {t.rows.map((r) => (
              <tr key={r.label} className="border-t border-line">
                <th
                  scope="row"
                  className="min-w-[6.5em] px-3 py-3 text-left font-normal sm:px-5"
                >
                  {r.label}
                </th>
                {/* 「7,000円」の途中では折り返さず、区切り（・／（）でだけ折り返す */}
                <td className="px-3 py-3 font-bold tabular-nums text-navy-950 sm:px-5">
                  <PriceText text={r.adult} />
                </td>
                {hasChild && (
                  <td className="px-3 py-3 tabular-nums sm:px-5">
                    <PriceText text={r.child ?? "—"} />
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
        {(t.ageNote || t.notes) && (
          <ul className="flex flex-col gap-1 border-t border-line px-5 py-3 text-xs text-sub">
            {t.ageNote && <li>{t.ageNote}</li>}
            {t.notes?.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        )}
      </div>

      {deals.length > 0 && (
        <div className="flex flex-col gap-3">
          <h3
            id="deals"
            className="flex scroll-mt-24 items-center gap-2 text-[15px] font-bold text-navy-950"
          >
            <Icon name="deal" size={16} className="text-navy-700" />
            {resortName
              ? `${resortName}のリフト券を安く買う方法`
              : "お得な買い方"}
          </h3>
          <p className="text-sm leading-relaxed text-[#4B5563]">
            窓口の通常料金より安く買える方法が{deals.length}
            つあります（公式サイトで確認したもの）。
            {deals.some((d) => d.until) &&
              "期限のあるものは、締め切りの日付も載せています。"}
            ほかのスキー場の早割は
            <Link href="/early-bird" className="tlink font-semibold">
              早割リフト券まとめ
            </Link>
            で比べられます。
          </p>
          <ul className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-3">
            {deals.map((d) => (
              <li
                key={d.title}
                className={`lift ${card} flex flex-col gap-1.5 p-5`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-bold text-navy-950">{d.title}</span>
                  {d.until && (
                    <span className="rounded-md bg-[#FFFBD1] px-2 py-0.5 text-xs font-semibold text-[#7A5600]">
                      {formatShortDate(d.until)}まで
                    </span>
                  )}
                </div>
                <p className="text-sm text-[#4B5563]">{d.detail}</p>
                {d.url && (
                  <a
                    href={d.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tlink mt-1 inline-flex w-fit items-center gap-1 text-[13px] font-semibold text-navy-700"
                  >
                    購入ページへ
                    <ExternalIcon />
                    <span className="sr-only">（新しいタブで開く）</span>
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-sub">
          {(t.checkedAt ?? TICKETS_CHECKED_AT).replaceAll("-", "/")}{" "}
          時点・出典：
          <a
            href={t.source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="tlink ml-1 text-sub"
          >
            {t.source.label}
          </a>
          。料金は変わることがあるので、購入前に公式サイトでご確認ください。
        </p>
        {t.buy && (
          <a
            href={t.buy.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn inline-flex h-11 items-center gap-2 rounded-lg bg-navy-700 px-[18px] text-sm font-semibold text-white"
          >
            リフト券を買う（{t.buy.label}）
            <ExternalIcon />
            <span className="sr-only">（新しいタブで開く）</span>
          </a>
        )}
      </div>
    </section>
  );
}
