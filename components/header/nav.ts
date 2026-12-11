import type { IconName } from "@/components/Icons";

export type NavLink = { href: string; label: string; icon?: IconName };

/** ヘッダーのメインの項目（PCは横並び、スマホはメニューのタイル） */
export const NAV: NavLink[] = [
  { href: "/resorts", label: "スキー場を探す", icon: "search" },
  { href: "/open-status", label: "オープン状況", icon: "calendar" },
  { href: "/#area", label: "エリア", icon: "map" },
  { href: "/#snow", label: "積雪・天気", icon: "snow" },
  { href: "/videos", label: "動画まとめ", icon: "play" },
  { href: "/tricks", label: "技の一覧", icon: "sparkle" },
];

export const FAVORITES: NavLink = {
  href: "/favorites",
  label: "お気に入り",
  icon: "star",
};

/** いまのページかどうか。「スキー場を探す」は詳細ページ（/resorts/〇〇）でも選択中にする */
export function isCurrentPath(pathname: string, href: string): boolean {
  return href === "/resorts"
    ? pathname.startsWith("/resorts")
    : pathname === href;
}
