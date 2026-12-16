import { prefColor } from "@/lib/prefectures";
import type { Resort } from "@/lib/resorts";
import { statusLabel } from "@/lib/resorts";

/** 県の色つきチップ */
export function PrefChip({ prefecture }: { prefecture: string }) {
  const c = prefColor(prefecture);
  return (
    <span
      className="inline-flex h-[22px] shrink-0 items-center whitespace-nowrap rounded-full px-2.5 text-xs font-bold tracking-[0.02em]"
      style={{ background: c.bg, color: c.fg }}
    >
      {prefecture}
    </span>
  );
}

const BADGE: Record<Resort["status"], { cls: string; dot: string }> = {
  open: { cls: "bg-[#2EE06F] text-[#05301A]", dot: "pulse bg-[#05301A]" },
  paused: { cls: "bg-[#FFE4D5] text-[#9A3412]", dot: "bg-[#EA580C]" },
  planned: { cls: "bg-sun-400 text-[#3D2E00]", dot: "bg-[#3D2E00]" },
  closed: { cls: "bg-[#E4E7EB] text-[#4B5563]", dot: "bg-[#9CA3AF]" },
  unknown: { cls: "bg-[#F1F2F4] text-sub", dot: "bg-muted" },
};

/**
 * 営業状況のバッジ。営業中＝緑、一時休業＝オレンジ、オープン予定＝黄、確認中・今季休業＝グレー。
 * 営業中だけ点滅させる
 */
export function StatusBadge({ resort }: { resort: Resort }) {
  const b = BADGE[resort.status];
  return (
    <span
      className={`inline-flex max-w-full shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${b.cls}`}
    >
      <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${b.dot}`} />
      <span className="min-w-0">{statusLabel(resort)}</span>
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
