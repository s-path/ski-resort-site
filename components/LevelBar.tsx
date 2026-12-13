import type { ResortDetail } from "@/lib/resorts";

export type Levels = NonNullable<ResortDetail["levels"]>;

export const LEVELS: { key: keyof Levels; label: string; color: string }[] = [
  { key: "beginner", label: "初級", color: "#9DB4DB" },
  { key: "intermediate", label: "中級", color: "#3F68B0" },
  { key: "advanced", label: "上級", color: "#0A74DA" },
];

/**
 * コースレベル（初級・中級・上級の割合）の帯グラフと凡例。
 * compact は一覧のカード用（細い帯と小さい文字）
 */
export function LevelBar({
  levels,
  compact,
}: {
  levels: Levels;
  compact?: boolean;
}) {
  const items = LEVELS.map((l) => ({ ...l, value: levels[l.key] }));
  return (
    <>
      <div
        role="img"
        aria-label={`コースレベル ${items.map((i) => `${i.label}${i.value}%`).join("、")}`}
        className={`growx flex overflow-hidden ${compact ? "h-1.5 rounded-full" : "h-3 rounded-md"}`}
      >
        {items.map((i) => (
          <div
            key={i.key}
            style={{ width: `${i.value}%`, background: i.color }}
          />
        ))}
      </div>
      <div
        className={`flex flex-wrap text-[#4B5563] ${compact ? "gap-3 text-xs" : "gap-5 text-[13px]"}`}
        aria-hidden="true"
      >
        {items.map((i) => (
          <span key={i.key} className="flex items-center gap-1.5">
            <span
              className={
                compact ? "h-2 w-2 rounded-sm" : "h-2.5 w-2.5 rounded-sm"
              }
              style={{ background: i.color }}
            />
            {i.label} {i.value}%
          </span>
        ))}
      </div>
    </>
  );
}
