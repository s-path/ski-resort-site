import Link from "next/link";
import { ExternalIcon, PrefChip } from "@/components/Badges";
import { Chevron } from "@/components/Chevron";
import { Icon } from "@/components/Icons";
import type { NightRow, NightState } from "@/lib/night-status";
import { SEASON_LABEL } from "@/lib/season";

const STATE_CLASS: Record<NightState, string> = {
  now: "bg-[#DCFCE7] text-[#166534]",
  soon: "bg-sky-100 text-navy-700",
  waiting: "bg-sun-100 text-sun-700",
  ended: "bg-mist text-sub",
};

/** ナイター1か所分のカード。スキー場のページでは、県とスキー場の名前を出さない（hideResort） */
export function NightCard({
  row: { n, r, state, label },
  hideResort = false,
}: {
  row: NightRow;
  hideResort?: boolean;
}) {
  const seasonNote = SEASON_LABEL[n.season].info;
  return (
    <li
      data-pref={r.prefecture}
      className="flex flex-col gap-3 rounded-xl border border-line p-4 sm:p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="flex flex-wrap items-center gap-2">
          {!hideResort && (
            <>
              <PrefChip prefecture={r.prefecture} />
              <Link
                href={`/resorts/${r.id}`}
                className="tlink group inline-flex items-center gap-0.5 text-base font-bold text-navy-950"
              >
                {r.name}
                <Chevron size={16} />
              </Link>
            </>
          )}
          <span
            className={`rounded-full px-2.5 py-1 text-xs font-semibold ${STATE_CLASS[state]}`}
          >
            {label}
          </span>
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-navy-950 px-3 py-1 text-sm font-bold tabular-nums text-white">
          <Icon name="moon" size={14} />
          {n.hours}
        </span>
      </div>
      <dl className="grid grid-cols-1 gap-x-6 gap-y-2 text-sm sm:grid-cols-3">
        <div>
          <dt className="text-xs text-sub">営業日</dt>
          <dd>{n.days}</dd>
        </div>
        <div>
          <dt className="text-xs text-sub">期間</dt>
          <dd className="tabular-nums">{n.period}</dd>
        </div>
        <div>
          <dt className="text-xs text-sub">ナイター券</dt>
          <dd className="tabular-nums">
            {n.price
              ? `大人 ${n.price.adult}${n.price.child ? ` / こども ${n.price.child}` : ""}`
              : "確認中"}
          </dd>
        </div>
      </dl>
      {n.hold && state === "waiting" && (
        <p className="rounded-lg bg-mist px-3 py-2 text-[13px] leading-[1.7] text-navy-950">
          {n.hold.text}（
          <a
            href={n.hold.source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="tlink [&>svg]:ml-0.5 [&>svg]:inline [&>svg]:align-[-1px]"
          >
            {n.hold.source.label}
            <ExternalIcon />
            <span className="sr-only">（新しいタブで開く）</span>
          </a>
          ・{n.hold.checkedAt.replaceAll("-", "/")}確認）
        </p>
      )}
      {(n.area || n.note) && (
        <p className="text-[13px] leading-[1.7] text-[#4B5563]">
          {[n.area && `コース：${n.area}`, n.note].filter(Boolean).join("。")}
        </p>
      )}
      <p className="flex flex-wrap items-center gap-x-3 text-xs text-sub">
        {seasonNote && (
          <span className="rounded bg-[#FFFBD1] px-1.5 py-0.5 font-semibold text-[#7A5600]">
            {seasonNote}
          </span>
        )}
        <span>
          出典：
          <a
            href={n.source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="tlink text-sub [&>svg]:ml-0.5 [&>svg]:inline [&>svg]:align-[-1px]"
          >
            {n.source.label}
            <ExternalIcon />
            <span className="sr-only">（新しいタブで開く）</span>
          </a>
        </span>
      </p>
    </li>
  );
}
