import Link from "next/link";
import { StatusBadge } from "@/components/Badges";
import { Chevron } from "@/components/Chevron";
import { IconHeading } from "@/components/IconHeading";
import { driveMinutes } from "@/lib/resort-filters";
import { type Resort, resorts } from "@/lib/resorts";

/** 近い順に並べるときの目安：同じエリア → 同じ県（その中は東京駅から車で近い順） */
function nearbyOpen(r: Resort): Resort[] {
  return resorts
    .filter(
      (x) =>
        x.id !== r.id &&
        x.status === "open" &&
        (x.areaKey === r.areaKey || x.prefecture === r.prefecture),
    )
    .sort(
      (a, b) =>
        Number(b.areaKey === r.areaKey) - Number(a.areaKey === r.areaKey) ||
        driveMinutes(a, "tokyo") - driveMinutes(b, "tokyo"),
    )
    .slice(0, 6);
}

/** まだ滑れない（オープン前・延期・休業・確認中）スキー場のページに、近くで今滑れるスキー場を出す */
export function OpenNearbySection({ resort: r }: { resort: Resort }) {
  if (r.status === "open") return null;
  const list = nearbyOpen(r);
  if (list.length === 0) return null;
  return (
    <section
      className="flex flex-col gap-4"
      aria-labelledby="open-nearby-heading"
    >
      <IconHeading icon="calendar" id="open-nearby-heading">
        近くで今滑れるスキー場
      </IconHeading>
      <p className="text-sm leading-[1.8] text-[#4B5563]">
        {r.name}は
        {r.status === "closed" ? "営業していません" : "まだ滑れません"}
        。同じエリア・{r.prefecture}
        県で営業中のスキー場です。
      </p>
      <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {list.map((x) => (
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
