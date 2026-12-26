import { openDays } from "@/lib/open-days";
import { OpenDays } from "./OpenDays";

/**
 * トップの「滑れるスキー場」。見出しと最初に見せる一覧は、曜日と時刻で変わる（lib/open-days.ts の phaseAt）。
 * ほかのページの下部には、同じ一覧を components/OpenDaysBottom.tsx で出す
 */
export function WeekendSection() {
  const data = openDays();
  if (!data) return null;
  return (
    <section
      id="weekend"
      className="reveal mx-auto flex max-w-[1200px] scroll-mt-4 flex-col gap-5 px-4 pt-12 sm:px-6 sm:pt-14"
    >
      <OpenDays data={data} />
    </section>
  );
}
