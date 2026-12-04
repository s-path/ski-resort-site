import { prefColor } from "@/lib/prefectures";
import type { Resort } from "@/lib/resorts";
import { statusLabel } from "@/lib/resorts";

/** 県の色つきチップ */
export function PrefChip({ prefecture }: { prefecture: string }) {
  const c = prefColor(prefecture);
  return (
    <span
      className="inline-flex h-[22px] items-center rounded-full px-2.5 text-xs font-bold tracking-[0.02em]"
      style={{ background: c.bg, color: c.fg }}
    >
      {prefecture}
    </span>
  );
}

/** 営業状況のバッジ。営業中＝緑、オープン予定＝黄、確認中・今季休業＝グレー。営業中だけ点滅させる */
export function StatusBadge({ resort }: { resort: Resort }) {
  const open = resort.status === "open";
  const planned = resort.status === "planned";
  const closed = resort.status === "closed";
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold ${
        open
          ? "bg-[#2EE06F] text-[#05301A]"
          : planned
            ? "bg-sun-400 text-[#3D2E00]"
            : closed
              ? "bg-[#E4E7EB] text-[#4B5563]"
              : "bg-[#F1F2F4] text-sub"
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${open ? "pulse bg-[#05301A]" : planned ? "bg-[#3D2E00]" : closed ? "bg-[#9CA3AF]" : "bg-muted"}`}
      />
      {statusLabel(resort)}
    </span>
  );
}

export function ExternalIcon({ color = "currentColor" }: { color?: string }) {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 17L17 7" />
      <path d="M8 7h9v9" />
    </svg>
  );
}
