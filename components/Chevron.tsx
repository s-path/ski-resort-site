import { ChevronRight } from "lucide-react";

/**
 * スキー場の詳細ページへ進めることを示す「›」。
 * 親のリンクに group を付けると、ホバーで少し右へ動く
 */
export function Chevron({
  size = 18,
  className = "text-muted",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <ChevronRight
      aria-hidden
      size={size}
      strokeWidth={2.25}
      className={`shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none ${className}`}
    />
  );
}
