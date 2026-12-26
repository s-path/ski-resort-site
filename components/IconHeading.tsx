import type { ReactNode } from "react";
import { type IconName, IconTile } from "@/components/Icons";

/** 見出しの大きさ（lg：囲みの中の小見出し、xl：ページ内の見出し、2xl：PCで一段大きくする見出し） */
const SIZE = {
  lg: "text-lg",
  xl: "text-xl",
  "2xl": "text-xl sm:text-2xl",
} as const;

/**
 * アイコンつきのセクション見出し（h2）。
 * 特集ページ・スキー場ページで同じ形の見出しをそろえるための部品。
 * count を渡すと、見出しの後ろに「12か所」のような件数を青字で付ける。
 */
export function IconHeading({
  icon,
  size = "xl",
  id,
  count,
  className = "",
  children,
}: {
  icon: IconName;
  size?: keyof typeof SIZE;
  id?: string;
  count?: ReactNode;
  className?: string;
  children: ReactNode;
}) {
  return (
    <h2
      id={id}
      className={`flex items-center gap-2.5 ${SIZE[size]} font-bold text-navy-950 ${className}`}
    >
      <IconTile name={icon} />
      {children}
      {count !== undefined && (
        <span className="shrink-0 whitespace-nowrap text-base font-semibold text-navy-700">
          {count}
        </span>
      )}
    </h2>
  );
}
