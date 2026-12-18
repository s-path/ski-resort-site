import Link from "next/link";
import { AREA_GROUPS, formatShortDate, resorts, statusOn } from "@/lib/resorts";
import { todayInTokyo } from "@/lib/site";
import { SectionHeading } from "./SectionHeading";

/** 今日から見て次の土曜日（今日が土曜なら今日、日曜なら今日）と、その翌日 */
function weekendDays(today: string): [string, string] {
  const d = new Date(`${today}T00:00:00Z`);
  const dow = d.getUTCDay(); // 0=日
  const toSat = dow === 0 ? -1 : 6 - dow;
  const sat = new Date(d);
  sat.setUTCDate(d.getUTCDate() + toSat);
  const sun = new Date(sat);
  sun.setUTCDate(sat.getUTCDate() + 1);
  return [sat.toISOString().slice(0, 10), sun.toISOString().slice(0, 10)];
}

/**
 * トップの「今週末に滑れるスキー場」。土曜か日曜に営業予定（いま営業中で休業の予定がない、
 * または週末までにオープン予定）のスキー場を県ごとに並べる。
 */
export function WeekendSection() {
  const [sat, sun] = weekendDays(todayInTokyo());
  const list = resorts.filter(
    (r) => statusOn(r, sat) === "open" || statusOn(r, sun) === "open",
  );
  if (list.length === 0) return null;
  // 県の並びはサイト全体と同じ（群馬・新潟・長野…）
  const byPref = new Map<string, typeof list>(
    AREA_GROUPS.map((g) => [g.label, []]),
  );
  for (const r of list) {
    const arr = byPref.get(r.prefecture) ?? [];
    arr.push(r);
    byPref.set(r.prefecture, arr);
  }
  return (
    <section
      id="weekend"
      className="reveal mx-auto flex max-w-[1200px] scroll-mt-4 flex-col gap-5 px-4 pt-12 sm:px-6 sm:pt-14"
    >
      <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-2">
        <SectionHeading
          eyebrow="THIS WEEKEND"
          icon="calendar"
          title="今週末に滑れるスキー場"
        />
        <p className="text-[13px] text-sub">
          {formatShortDate(sat)}（土）・{formatShortDate(sun)}
          （日）の営業予定（公式発表から）。雪不足で直前に変わることがあるので、出かける前に公式サイトで確かめてください
        </p>
      </div>
      <div className="flex flex-col gap-3">
        {[...byPref]
          .filter(([, rs]) => rs.length > 0)
          .map(([pref, rs]) => (
            <div
              key={pref}
              className="flex flex-wrap items-baseline gap-x-3 gap-y-2"
            >
              <span className="w-12 shrink-0 text-xs font-bold text-sub">
                {pref}
              </span>
              {rs.map((r) => (
                <Link
                  key={r.id}
                  href={`/resorts/${r.id}`}
                  className="rounded-full border border-line bg-white px-3 py-1 text-[13px] font-semibold text-navy-950 hover:border-navy-700"
                >
                  {r.name}
                  {statusOn(r, sat) !== "open" && (
                    <span className="ml-1 text-[11px] font-normal text-sub">
                      （{formatShortDate(sun)}のみ）
                    </span>
                  )}
                </Link>
              ))}
            </div>
          ))}
      </div>
      <p className="text-xs text-sub">{list.length}か所</p>
    </section>
  );
}
