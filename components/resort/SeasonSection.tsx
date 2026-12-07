import { StatusBadge } from "@/components/Badges";
import { IconTile } from "@/components/Icons";
import type { Resort } from "@/lib/resorts";
import { openingSentence } from "@/lib/seo";
import { formatJaDate } from "@/lib/site";
import { adultPriceLabel, type TicketInfo } from "@/lib/tickets";
import { card, sectionHeading } from "./styles";

const OPENING_LABEL: Record<Resort["status"], string> = {
  open: "営業開始",
  closed: "今季の営業",
  planned: "オープン予定",
  unknown: "オープン予定",
};

function openingValue(r: Resort): string {
  if (r.status === "closed") return "休止";
  if (r.openingDate) return formatJaDate(r.openingDate).replace(/^\d+年/, "");
  return r.openingLabel ?? "確認中";
}

const cell = "-mb-px border-b border-line p-5 sm:border-r sm:border-b-0";

/** 今季の営業状況・オープン日・大人1日券 */
export function SeasonSection({
  resort: r,
  tickets,
}: {
  resort: Resort;
  tickets: TicketInfo | undefined;
}) {
  return (
    <section className="flex flex-col gap-4">
      <h2 className={sectionHeading}>
        <IconTile name="calendar" />
        2026-27シーズンの営業
      </h2>
      <dl className={`${card} grid grid-cols-1 overflow-hidden sm:grid-cols-3`}>
        <div className={cell}>
          <dt className="text-xs text-sub">営業状況</dt>
          <dd className="mt-1.5 text-lg font-bold">
            <StatusBadge resort={r} />
          </dd>
        </div>
        <div className={cell}>
          <dt className="text-xs text-sub">{OPENING_LABEL[r.status]}</dt>
          <dd className="mt-1.5 text-lg font-bold tabular-nums text-navy-950">
            {openingValue(r)}
          </dd>
        </div>
        <div className="p-5">
          <dt className="text-xs text-sub">大人1日券</dt>
          <dd className="mt-1.5 text-lg font-bold tabular-nums text-navy-950">
            {tickets ? adultPriceLabel(tickets) : "確認中"}
          </dd>
        </div>
      </dl>
      <p className="text-sm leading-[1.8] text-[#4B5563]">
        {r.name}は{r.prefecture}・{r.areaLabel}のスキー場です。
        {openingSentence(r)}
        オープン日は積雪によって変わることがあるので、出かける前に公式サイトで最新の情報を確認してください。
      </p>
    </section>
  );
}
