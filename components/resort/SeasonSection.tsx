import Link from "next/link";
import { StatusBadge } from "@/components/Badges";
import { IconHeading } from "@/components/IconHeading";
import { lastCheckedText } from "@/lib/last-check";
import type { LiftHours } from "@/lib/lift-hours";
import { openCoursesAsOf, openLiftsText } from "@/lib/open-courses";
import type { OpenCourses } from "@/lib/open-courses-types";
import {
  meanwhileOf,
  type OpeningOutlook,
  type OutlookSource,
  outlookFor,
} from "@/lib/opening-outlook";
import { type Closure, formatShortDate, type Resort } from "@/lib/resorts";
import {
  openingAnswer,
  openingQuestion,
  todayAnswer,
  todayQuestion,
} from "@/lib/seo";
import { formatJaDate } from "@/lib/site";
import { adultPriceLabel, type TicketInfo } from "@/lib/tickets";
import { PlanLinks } from "./PlanLinks";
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
  // 営業状況の欄と同じ長い文を繰り返さず、期日だけを出す
  const outlook = outlookFor(r);
  if (outlook)
    return `日程は未発表（${formatShortDate(outlook.by)}までが目標）`;
  return r.openingLabel ?? "確認中";
}

const cell = "bg-white p-5";

/** 滑れるコースの本数・今季の営業状況・オープン日・大人1日券 */
export function SeasonSection({
  resort: r,
  tickets,
  hours,
  courses,
}: {
  resort: Resort;
  tickets: TicketInfo | undefined;
  /** リフトの営業時間（公式で確かめたスキー場だけ） */
  hours?: LiftHours;
  /** 滑れるコースの本数（当日か前日の公式発表があるスキー場だけ） */
  courses?: OpenCourses;
}) {
  // 何シーズンも休業が続いているスキー場は、今季の営業・料金の欄を出さず、休業中とだけ伝える
  if (r.longClosed)
    return (
      <section className="flex flex-col gap-4">
        <IconHeading icon="calendar" id="status-heading">
          営業状況
        </IconHeading>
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
  const checked = lastCheckedText(r);
  const isOpen = r.status === "open";
  return (
    <section className="flex flex-col gap-4">
      <IconHeading icon="calendar" id="status-heading">
        2026-27シーズンの営業
      </IconHeading>
      <dl
        className={`grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line ${
          hours ? "sm:grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-3"
        }`}
      >
        {courses && <OpenCoursesCell courses={courses} />}
        <div className={cell}>
          <dt className="text-xs text-sub">営業状況</dt>
          <dd className="mt-1.5 text-lg font-bold">
            <StatusBadge resort={r} />
          </dd>
          {checked && <dd className="mt-1.5 text-xs text-sub">{checked}</dd>}
        </div>
        <div className={cell}>
          <dt className="text-xs text-sub">{OPENING_LABEL[r.status]}</dt>
          <dd className="mt-1.5 text-lg font-bold tabular-nums text-navy-950">
            {openingValue(r)}
          </dd>
        </div>
        <div className={cell}>
          <dt className="text-xs text-sub">大人1日券</dt>
          <dd className="mt-1.5 text-lg font-bold tabular-nums text-navy-950">
            {tickets ? adultPriceLabel(tickets) : "確認中"}
          </dd>
        </div>
        {hours && (
          <div className={cell}>
            <dt className="text-xs text-sub">リフトの運行時間</dt>
            <dd className="mt-1.5 text-lg font-bold tabular-nums text-navy-950">
              {hours.holidayStart}〜{hours.end}
            </dd>
            <dd className="mt-1 text-xs text-sub">
              {hours.weekdayEnd
                ? `平日は${hours.weekdayStart}〜${hours.weekdayEnd}。`
                : hours.weekdayStart !== hours.holidayStart &&
                  `平日は${hours.weekdayStart}から。`}
              <a href="#hours-heading" className="underline underline-offset-2">
                くわしく
              </a>
            </dd>
          </div>
        )}
      </dl>
      {r.closure && <ClosureNotice closure={r.closure} />}
      <PlanLinks resort={r} />
      {r.status === "closed" ? (
        <p className="text-sm leading-[1.8] text-[#4B5563]">
          {r.name}は{r.prefecture}・{r.areaLabel}のスキー場です。
          {openingAnswer(r)}
        </p>
      ) : (
        <div className="flex flex-col gap-1">
          <h3 className="text-[15px] font-bold text-navy-950">
            {isOpen ? todayQuestion(r) : openingQuestion(r)}
          </h3>
          <p className="text-sm leading-[1.8] text-[#4B5563]">
            {isOpen ? todayAnswer(r) : openingAnswer(r)}
            {r.name}は{r.prefecture}・{r.areaLabel}のスキー場です。
          </p>
          <OutlookNotice outlook={outlookFor(r)} />
        </div>
      )}
    </section>
  );
}

/** 滑れるコースの本数。いつの公式発表かを必ず添える */
function OpenCoursesCell({ courses: c }: { courses: OpenCourses }) {
  const lifts = openLiftsText(c);
  return (
    <div className={`${cell} col-span-full`}>
      <dt className="text-xs text-sub">滑れるコース</dt>
      <dd className="mt-1 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-navy-950">
        <span className="tabular-nums">
          <span className="text-[30px] font-bold leading-none text-navy-700">
            {c.open}
          </span>
          <span className="ml-0.5 text-sm font-bold text-navy-700">本</span>
          <span className="ml-1.5 text-sm font-semibold">／全{c.total}本</span>
        </span>
        {lifts && (
          <span className="text-sm font-semibold tabular-nums">
            リフト {lifts}
          </span>
        )}
      </dd>
      {(c.partial || c.note) && (
        <dd className="mt-1 text-[13px] text-navy-950">
          {[c.partial && `うち${c.partial}本は一部だけ`, c.note]
            .filter(Boolean)
            .join("・")}
        </dd>
      )}
      <dd className="mt-1.5 text-xs leading-relaxed text-sub">
        {openCoursesAsOf(c)}（
        <a
          href={c.source.url}
          target="_blank"
          rel="noopener noreferrer"
          className="tlink"
        >
          {c.source.label}
          <span className="sr-only">（新しいタブで開く）</span>
        </a>
        ）。
        <Link href="/open-courses" className="tlink">
          ほかのスキー場と比べる
        </Link>
      </dd>
    </div>
  );
}

/** 延期中の公式のお知らせへのリンクと、オープンまでの間の案内（データがあるスキー場だけ） */
function OutlookNotice({ outlook: o }: { outlook?: OpeningOutlook }) {
  if (!o) return null;
  const m = meanwhileOf(o);
  return (
    <>
      <p className="text-xs leading-[1.7] text-sub">
        出典：
        <OfficialLink source={o.source} />
      </p>
      {m && (
        <div className="mt-3 flex flex-col gap-1.5 rounded-xl border border-line bg-mist p-5 text-sm leading-[1.8] text-[#4B5563]">
          <h3 className="text-[15px] font-bold text-navy-950">{m.title}</h3>
          <p>{m.text}</p>
          {m.resortId && (
            <Link
              href={`/resorts/${m.resortId}`}
              className="tlink self-start font-semibold"
            >
              行き先のスキー場の営業状況・料金を見る
            </Link>
          )}
          <p className="text-xs text-sub">
            出典：
            <OfficialLink source={m.source} />（{formatShortDate(o.checkedAt)}
            に確認）
          </p>
        </div>
      )}
    </>
  );
}

function OfficialLink({ source }: { source: OutlookSource }) {
  return (
    <a
      href={source.url}
      target="_blank"
      rel="noopener noreferrer"
      className="tlink"
    >
      {source.label}
      <span className="sr-only">（新しいタブで開く）</span>
    </a>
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
