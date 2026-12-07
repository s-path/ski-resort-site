import type { CSSProperties, ReactNode } from "react";

const ON = "border-navy-700 bg-[#E6F2FF] text-navy-700";
const OFF = "border-line bg-white text-[#4B5563]";

/** 横にスクロールできるボタンの列（スマホでは1行、PCでは折り返す） */
export function ChipRow({
  legend,
  first = false,
  style,
  children,
}: {
  legend: string;
  /** 一番上の列（登場アニメーションあり）。2列目以降は上の列に詰める */
  first?: boolean;
  style?: CSSProperties;
  children: ReactNode;
}) {
  const cls = first
    ? "reveal no-scrollbar -mx-4 min-w-0"
    : "no-scrollbar -mx-4 -mt-2 min-w-0";
  return (
    <fieldset
      className={`${cls} max-w-[100vw] overflow-x-auto px-4 sm:mx-0 sm:max-w-full sm:px-0`}
      style={style}
    >
      <legend className="sr-only">{legend}</legend>
      <div className="flex w-max gap-1.5 sm:w-auto sm:flex-wrap">
        {children}
      </div>
    </fieldset>
  );
}

const SIZE = {
  md: {
    h: "h-9",
    gap: "gap-1.5",
    px: "px-3.5",
    text: "text-[13px]",
    count: "text-[11px]",
  },
  sm: {
    h: "h-7",
    gap: "gap-1",
    px: "px-2.5",
    text: "text-xs",
    count: "text-[10px]",
  },
} as const;

/** 押すと選択が切り替わるボタン。県は md、エリア・設備は sm */
export function Chip({
  on,
  onClick,
  size,
  rounded = "rounded-full",
  count,
  children,
}: {
  on: boolean;
  onClick: () => void;
  size: keyof typeof SIZE;
  rounded?: "rounded-full" | "rounded-md";
  /** ボタンの右に出す件数 */
  count: number;
  children: ReactNode;
}) {
  const s = SIZE[size];
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={`chip inline-flex ${s.h} shrink-0 items-center ${s.gap} whitespace-nowrap ${rounded} border ${s.px} ${s.text} font-semibold ${on ? ON : OFF}`}
    >
      {children}
      <span
        className={`chip-count ${s.count} font-medium tabular-nums text-sub`}
      >
        {count}
      </span>
    </button>
  );
}
