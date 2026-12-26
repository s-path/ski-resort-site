import Link from "next/link";
import { Chevron } from "@/components/Chevron";
import { IconHeading } from "@/components/IconHeading";
import { isLowPriority } from "@/data/resorts";
import { PREF_PAGES } from "@/lib/guides";
import { countPrefs } from "@/lib/prefCount";
import { resorts } from "@/lib/resorts";

/** 休業・延期を知った人に、いま滑れるスキー場を県ごとに案内する（県のページがある県だけ。山梨は最後） */
export function OpenNowPanel() {
  const open = resorts.filter((r) => r.status === "open");
  if (open.length === 0) return null;
  const prefs = [
    ...countPrefs(open.filter((r) => !isLowPriority(r))),
    ...countPrefs(open.filter(isLowPriority)),
  ].flatMap(({ pref, count }) => {
    const page = PREF_PAGES.find((p) => p.prefecture === pref);
    return page ? [{ ...page, count }] : [];
  });
  return (
    <section
      aria-labelledby="open-now-heading"
      className="flex flex-col gap-4 rounded-xl bg-sun-100 p-5 sm:p-6"
    >
      <IconHeading
        icon="open"
        size="lg"
        id="open-now-heading"
        count={`${open.length}か所`}
      >
        いま営業中のスキー場
      </IconHeading>
      <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        {prefs.map((p) => (
          <li key={p.slug}>
            <Link
              href={`/area/${p.slug}`}
              className="lift group flex min-h-11 items-center justify-between gap-2 rounded-lg border border-line bg-white py-2 pl-4 pr-2 text-sm font-semibold text-navy-950"
            >
              <span>
                {p.label}
                <span className="ml-2 whitespace-nowrap text-navy-700 tabular-nums">
                  {p.count}か所
                </span>
              </span>
              <Chevron />
            </Link>
          </li>
        ))}
      </ul>
      <Link
        href="/open-status"
        className="tlink w-fit text-sm font-semibold text-navy-700"
      >
        営業中のスキー場をすべて見る
      </Link>
    </section>
  );
}
