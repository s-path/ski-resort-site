import type { ReactNode } from "react";
import { IconHeading } from "@/components/IconHeading";
import type { IconName } from "@/components/Icons";

/** 囲みの見た目（plain：白地に枠線、mist：薄いスカイブルーの地） */
const TONE = {
  plain: "border border-line",
  mist: "bg-mist",
} as const;

/**
 * 小見出しつきの囲み（「損しないコツ」「あわせて読みたい」など）。
 * 特集ページの下のほうに置く補足をそろえるための部品。
 */
export function Panel({
  icon,
  title,
  tone = "plain",
  children,
}: {
  icon: IconName;
  title: ReactNode;
  tone?: keyof typeof TONE;
  children: ReactNode;
}) {
  return (
    <section
      className={`flex flex-col gap-3 rounded-xl ${TONE[tone]} p-5 sm:p-6`}
    >
      <IconHeading icon={icon} size="lg">
        {title}
      </IconHeading>
      {children}
    </section>
  );
}

/** 囲みの中の箇条書き（コツ・注意点の一覧） */
export function BulletList({ children }: { children: ReactNode }) {
  return (
    <ul className="flex list-disc flex-col gap-1.5 pl-5 text-sm leading-[1.8] text-[#4B5563]">
      {children}
    </ul>
  );
}
