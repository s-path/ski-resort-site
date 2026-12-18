import type { Resort } from "@/lib/resorts";

const BASE =
  "inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold";

const BADGE: Record<
  Resort["status"],
  { cls: string; label: string; dot?: string }
> = {
  open: {
    cls: "bg-[#2EE06F] text-[#05301A]",
    label: "営業中",
    dot: "pulse h-1.5 w-1.5 rounded-full bg-[#05301A]",
  },
  paused: {
    cls: "bg-[#FFE4D5] text-[#9A3412]",
    label: "一時休業",
    dot: "h-1.5 w-1.5 rounded-full bg-[#EA580C]",
  },
  planned: {
    cls: "bg-sun-400 text-[#3D2E00]",
    label: "オープン予定",
    dot: "h-1.5 w-1.5 rounded-full bg-[#3D2E00]",
  },
  closed: { cls: "bg-[#E4E7EB] text-[#4B5563]", label: "今季休業" },
  unknown: {
    cls: "border border-dashed border-field text-muted",
    label: "確認中",
  },
};

export function OpenBadge({
  status,
  longClosed,
}: {
  status: Resort["status"];
  /** 何シーズンも休業が続いている（「休業中」と出す） */
  longClosed?: boolean;
}) {
  const b = BADGE[status];
  return (
    <span className={`${BASE} ${b.cls}`}>
      {b.dot && <span className={b.dot} />}
      {status === "closed" && longClosed ? "休業中" : b.label}
    </span>
  );
}
