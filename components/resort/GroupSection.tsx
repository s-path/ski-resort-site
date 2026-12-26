import Link from "next/link";
import { StatusBadge } from "@/components/Badges";
import { Chevron } from "@/components/Chevron";
import { IconHeading } from "@/components/IconHeading";
import { type Resort, resorts } from "@/lib/resorts";

/** 共通リフト券でつながるスキー場の一覧（志賀高原など） */
export function GroupSection({ resort: r }: { resort: Resort }) {
  if (!r.group) return null;
  const siblings = resorts.filter((x) => x.group === r.group && x.id !== r.id);
  if (siblings.length === 0) return null;
  return (
    <section className="flex flex-col gap-4" aria-labelledby="group-heading">
      <IconHeading icon="layers" id="group-heading">
        {r.group}のほかのスキー場
      </IconHeading>
      <p className="text-sm leading-[1.8] text-[#4B5563]">
        {r.group}の{siblings.length + 1}
        スキー場は、共通リフト券1枚で滑れます。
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
                {/* 延期の説明が長いとき名前を潰さないよう、バッジは名前の下に置く */}
                <span className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-sub">
                  {x.areaLabel}
                  <StatusBadge resort={x} />
                </span>
              </span>
              <Chevron />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
