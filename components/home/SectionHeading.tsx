import { type IconName, IconTile } from "@/components/Icons";

/** トップの各セクションの見出し（英字の小見出し・アイコン・見出し・ひとこと）。
 * 見出しは折り返さず1行で出す（スマホは画面幅に合わせて字を小さくする。13文字まで収まる） */
export function SectionHeading({
  eyebrow,
  icon,
  title,
  lead,
}: {
  eyebrow: string;
  icon: IconName;
  title: string;
  lead?: string;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <p className="text-xs font-semibold tracking-[0.08em] text-navy-700">
        {eyebrow}
      </p>
      <h2 className="flex items-center gap-2.5 whitespace-nowrap text-[min(24px,5.8vw)] font-bold text-navy-950 sm:text-[28px]">
        <IconTile name={icon} />
        {title}
      </h2>
      {lead && <p className="text-[13px] text-sub">{lead}</p>}
    </div>
  );
}
