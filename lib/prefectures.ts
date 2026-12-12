import type { Prefecture } from "./resorts";

type Palette = { bg: string; fg: string; dot: string };

/**
 * 県ごとの色。チップとカード角の帯は、明るいビビッドな背景（bg）＋文字色（fg）。
 * 明るくて白文字が読みにくい県（栃木・新潟・山梨）は濃い文字にしている
 */
export const PREF_COLORS: Record<Prefecture, Palette> = {
  群馬: { bg: "#1E90FF", fg: "#FFFFFF", dot: "#1E90FF" },
  栃木: { bg: "#FF8A1F", fg: "#3A1800", dot: "#FF8A1F" },
  新潟: { bg: "#2DD4BF", fg: "#053B35", dot: "#2DD4BF" },
  長野: { bg: "#8B5CF6", fg: "#FFFFFF", dot: "#8B5CF6" },
  山梨: { bg: "#FFE500", fg: "#3D2E00", dot: "#FFE500" },
  静岡: { bg: "#F0479B", fg: "#FFFFFF", dot: "#F0479B" },
  埼玉: { bg: "#64748B", fg: "#FFFFFF", dot: "#64748B" },
  福島: { bg: "#E5484D", fg: "#FFFFFF", dot: "#E5484D" },
};

export function prefColor(p: string): Palette {
  return PREF_COLORS[p as Prefecture] ?? PREF_COLORS.埼玉;
}
