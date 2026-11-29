import type { Prefecture } from "./resorts";

type Palette = { bg: string; fg: string; dot: string };

/**
 * 県ごとの色。チップとカード角の帯は、ビビッドな背景（bg）＋文字色（fg）。
 * 白文字で読める濃さにしている（山梨のみ黄色＋濃い文字）
 */
export const PREF_COLORS: Record<Prefecture, Palette> = {
  群馬: { bg: "#0A74DA", fg: "#FFFFFF", dot: "#0A74DA" },
  栃木: { bg: "#C2410C", fg: "#FFFFFF", dot: "#EA580C" },
  新潟: { bg: "#0F766E", fg: "#FFFFFF", dot: "#14B8A6" },
  長野: { bg: "#7C3AED", fg: "#FFFFFF", dot: "#8B5CF6" },
  山梨: { bg: "#FFC41F", fg: "#3D2E00", dot: "#FFC41F" },
  静岡: { bg: "#DB2777", fg: "#FFFFFF", dot: "#EC4899" },
  埼玉: { bg: "#475569", fg: "#FFFFFF", dot: "#64748B" },
};

export function prefColor(p: string): Palette {
  return PREF_COLORS[p as Prefecture] ?? PREF_COLORS.埼玉;
}
