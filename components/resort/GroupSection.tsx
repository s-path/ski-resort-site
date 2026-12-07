import Link from "next/link";
import { StatusBadge } from "@/components/Badges";
import { Chevron } from "@/components/Chevron";
import { IconTile } from "@/components/Icons";
import { type Resort, resorts } from "@/lib/resorts";
import { sectionHeading } from "./styles";

/** 共通リフト券でつながるスキー場の一覧（志賀高原など） */
export function GroupSection({ resort: r }: { resort: Resort }) {
  if (!r.group) return null;
  const siblings = resorts.filter((x) => x.group === r.group && x.id !== r.id);
  if (siblings.length === 0) return null;
  return (
    <section className="flex flex-col gap-4" aria-labelledby="group-heading">
      <h2 id="group-heading" className={sectionHeading}>
        <IconTile name="layers" />
        {r.group}のほかのスキー場
      </h2>
      <p className="text-sm leading-[1.8] text-[#4B5563]">
        {r.group}の{siblings.length + 1}
        スキー場は、全山共通リフト券1枚で滑れます。
      </p>
      <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {siblings.map((x) => (
          <li key={x.id}>
            <Link
              href={`/resorts/${x.id}`}
              className="lift group flex h-full items-center justify-between gap-3 rounded-lg border border-line py-3 pl-4 pr-2"
            >
              <span className="flex min-w-0 flex-col gap-0.5">
                <span className="text-sm font-semibold text-navy-950">
                  {x.name}
                </span>
                <span className="text-xs text-sub">{x.areaLabel}</span>
              </span>
              <span className="flex shrink-0 items-center gap-1">
                <StatusBadge resort={x} />
                <Chevron />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
