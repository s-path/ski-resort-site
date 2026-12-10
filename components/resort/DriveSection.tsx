import { IconTile } from "@/components/Icons";
import { type DriveEstimate, formatMinutes, yen } from "@/lib/drive";
import { card, sectionHeading } from "./styles";

/** スキー場詳細：主要駅から車で行くときの目安（高速・一般道） */
export function DriveSection({ estimates }: { estimates?: DriveEstimate[] }) {
  if (!estimates || estimates.length === 0) return null;
  const fastest = Math.min(
    ...estimates.map((e) => e.highway?.minutes ?? e.local.minutes),
  );
  return (
    <section className="flex flex-col gap-4" aria-labelledby="drive-heading">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h2 id="drive-heading" className={`${sectionHeading} scroll-mt-24`}>
          <IconTile name="clock" />
          主要駅から車で
        </h2>
        <span className="text-xs text-sub">所要時間・高速料金の目安</span>
      </div>

      <ul className={`${card} divide-y divide-line overflow-hidden`}>
        {estimates.map((e) => {
          const h = e.highway;
          const near = (h?.minutes ?? e.local.minutes) === fastest;
          return (
            <li
              key={e.station.id}
              className="flex flex-col gap-2 px-4 py-3.5 sm:flex-row sm:items-start sm:gap-6 sm:px-5"
            >
              <div className="flex shrink-0 items-center gap-2 sm:w-[112px] sm:pt-0.5">
                <span className="font-bold text-navy-950">
                  {e.station.name}
                </span>
                {near && (
                  <span className="rounded-md bg-[#FFFBD1] px-1.5 py-0.5 text-[11px] font-semibold text-[#7A5600]">
                    最寄り
                  </span>
                )}
              </div>
              <dl className="grid min-w-0 flex-1 grid-cols-2 gap-3 sm:gap-6">
                <div className="flex flex-col gap-0.5">
                  <dt className="text-xs text-sub">高速道路を使う</dt>
                  {h ? (
                    <dd className="flex flex-col gap-0.5">
                      <span className="text-[15px] font-bold tabular-nums text-navy-950">
                        {formatMinutes(h.minutes)}
                        <span className="ml-1.5 text-[13px] font-normal text-sub">
                          {h.km}km
                        </span>
                      </span>
                      <span className="text-[13px] tabular-nums text-[#4B5563]">
                        ETC 平日{yen(h.toll)}／土日祝{yen(h.tollWeekend)}
                      </span>
                      <span className="text-xs text-sub">{h.exit}で降りる</span>
                    </dd>
                  ) : (
                    <dd className="text-[13px] text-[#4B5563]">
                      一般道とほぼ変わらないため、一般道がおすすめ
                    </dd>
                  )}
                </div>
                <div className="flex flex-col gap-0.5">
                  <dt className="text-xs text-sub">一般道だけ</dt>
                  <dd className="text-[15px] font-bold tabular-nums text-navy-950">
                    {formatMinutes(e.local.minutes)}
                    <span className="ml-1.5 text-[13px] font-normal text-sub">
                      {e.local.km}km
                    </span>
                  </dd>
                </div>
              </dl>
            </li>
          );
        })}
      </ul>

      <p className="text-xs leading-[1.7] text-sub">
        地図をもとにした概算です（渋滞・積雪・チェーン規制は含みません）。冬の山道は時間が大きく延びることがあります。
        高速料金はETC・普通車の片道で、首都高などの都市高速を含みます。土日祝は休日割引（地方部3割引）の目安で、年末年始など割引のない日もあります。
        出かける前にGoogleマップやNEXCOの料金検索で確かめてください。
      </p>
    </section>
  );
}
