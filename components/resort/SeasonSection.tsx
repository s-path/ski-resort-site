import { StatusBadge } from "@/components/Badges";
import { IconHeading } from "@/components/IconHeading";
import type { LiftHours } from "@/lib/lift-hours";
import type { Closure, Resort } from "@/lib/resorts";
import { openingAnswer, openingQuestion } from "@/lib/seo";
import { formatJaDate } from "@/lib/site";
import { adultPriceLabel, type TicketInfo } from "@/lib/tickets";
import { card } from "./styles";

const OPENING_LABEL: Record<Resort["status"], string> = {
  open: "営業開始",
  paused: "営業開始",
  closed: "今季の営業",
  planned: "オープン予定",
  unknown: "オープン予定",
};

function openingValue(r: Resort): string {
  if (r.status === "closed") return "休止";
  if (r.openingDate) return formatJaDate(r.openingDate).replace(/^\d+年/, "");
  return r.openingLabel ?? "確認中";
}

// いちばん先に見てほしい欄なので、ブランドの青で塗って目立たせる
const cell = "bg-navy-700 p-5 text-white";

/** 今季の営業状況・オープン日・大人1日券 */
export function SeasonSection({
  resort: r,
  tickets,
  hours,
}: {
  resort: Resort;
  tickets: TicketInfo | undefined;
  /** リフトの営業時間（公式で確かめたスキー場だけ） */
  hours?: LiftHours;
}) {
  // 何シーズンも休業が続いているスキー場は、今季の営業・料金の欄を出さず、休業中とだけ伝える
  if (r.longClosed)
    return (
      <section className="flex flex-col gap-4">
        <IconHeading icon="calendar">営業状況</IconHeading>
        <div className={`${card} flex flex-col gap-2 p-5`}>
          <span className="text-lg font-bold">
            <StatusBadge resort={r} />
          </span>
          <p className="text-sm leading-[1.8] text-[#4B5563]">
            {r.name}は{r.prefecture}・{r.areaLabel}
            のスキー場です。営業を休止しています。
          </p>
        </div>
      </section>
    );
  return (
    <section className="flex flex-col gap-4">
      <IconHeading icon="calendar">2026-27シーズンの営業</IconHeading>
      <dl
        className={`grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-navy-700 bg-white/30 shadow-[0_6px_20px_rgba(10,116,218,0.18)] ${
          hours ? "sm:grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-3"
        }`}
      >
        <div className={cell}>
          <dt className="text-xs font-semibold text-white/80">営業状況</dt>
          <dd className="mt-1.5 text-lg font-bold">
            <StatusBadge resort={r} />
          </dd>
        </div>
        <div className={cell}>
          <dt className="text-xs font-semibold text-white/80">
            {OPENING_LABEL[r.status]}
          </dt>
          <dd className="mt-1.5 text-[22px] font-bold leading-tight tabular-nums text-white">
            {openingValue(r)}
          </dd>
        </div>
        <div className={cell}>
          <dt className="text-xs font-semibold text-white/80">大人1日券</dt>
          <dd className="mt-1.5 text-[22px] font-bold leading-tight tabular-nums text-white">
            {tickets ? adultPriceLabel(tickets) : "確認中"}
          </dd>
        </div>
        {hours && (
          <div className={cell}>
            <dt className="text-xs font-semibold text-white/80">
              リフトの運行時間
            </dt>
            <dd className="mt-1.5 text-[22px] font-bold leading-tight tabular-nums text-white">
              {hours.holidayStart}〜{hours.end}
            </dd>
            <dd className="mt-1 text-xs text-white/85">
              {hours.weekdayStart !== hours.holidayStart &&
                `平日は${hours.weekdayStart}から。`}
              <a href="#hours-heading" className="underline underline-offset-2">
                くわしく
              </a>
            </dd>
          </div>
        )}
      </dl>
      {r.closure && <ClosureNotice closure={r.closure} />}
      {r.status === "closed" ? (
        <p className="text-sm leading-[1.8] text-[#4B5563]">
          {r.name}は{r.prefecture}・{r.areaLabel}のスキー場です。
          {openingAnswer(r)}
        </p>
      ) : (
        <div className="flex flex-col gap-1">
          <h3 className="text-[15px] font-bold text-navy-950">
            {openingQuestion(r)}
          </h3>
          <p className="text-sm leading-[1.8] text-[#4B5563]">
            {openingAnswer(r)}
            {r.name}は{r.prefecture}・{r.areaLabel}のスキー場です。
          </p>
        </div>
      )}
    </section>
  );
}

/** 一時休業のお知らせ（期間・理由・公式の出典） */
function ClosureNotice({ closure: c }: { closure: Closure }) {
  const period = c.until
    ? `${formatJaDate(c.from).replace(/^\d+年/, "")}〜${formatJaDate(c.until).replace(/^\d+年/, "")}`
    : `${formatJaDate(c.from).replace(/^\d+年/, "")}から（再開日は未定）`;
  return (
    <div
      role="status"
      className="flex flex-col gap-1.5 rounded-xl border border-[#FDBA74] bg-[#FFF7ED] p-5 text-sm leading-[1.8] text-[#7C2D12]"
    >
      <p className="font-bold">一時休業中：{period}</p>
      <p>{c.reason}</p>
      {c.decision && <p className="font-bold">判断：{c.decision}</p>}
      <p className="text-xs text-[#9A3412]">
        出典：
        <a
          href={c.source.url}
          target="_blank"
          rel="noopener noreferrer"
          className="tlink"
        >
          {c.source.label}
          <span className="sr-only">（新しいタブで開く）</span>
        </a>
        （
        {c.checkedAt.replace(
          /^\d+-(\d+)-(\d+)T(\d+:\d+)$/,
          (_, m, d, t) => `${Number(m)}/${Number(d)} ${t}`,
        )}
        に確認）。再開は公式サイトで確認してください。
      </p>
    </div>
  );
}
