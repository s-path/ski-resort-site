import Link from "next/link";
import { formatShortDate, type Resort } from "@/lib/resorts";
import { todayInTokyo } from "@/lib/site";

const DOW = ["日", "月", "火", "水", "木", "金", "土"];

function addDays(iso: string, n: number): string {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

/** これから days 日のオープン予定を、日付ごとに並べたカレンダー（オープン日が決まっているものだけ） */
export function OpeningCalendar({
  items,
  days = 14,
}: {
  items: Resort[];
  days?: number;
}) {
  const today = todayInTokyo();
  const list = Array.from({ length: days }, (_, i) => {
    const day = addDays(today, i);
    return {
      day,
      dow: new Date(`${day}T00:00:00Z`).getUTCDay(),
      resorts: items.filter(
        (r) => r.status === "planned" && r.openingDate === day,
      ),
    };
  });
  if (list.every((d) => d.resorts.length === 0)) return null;
  return (
    <section className="flex flex-col gap-3" aria-labelledby="calendar-heading">
      <h2 id="calendar-heading" className="text-xl font-bold text-navy-950">
        これから2週間のオープン予定
      </h2>
      <ol className="grid grid-cols-1 overflow-hidden rounded-xl border border-line sm:grid-cols-7">
        {list.map((d) => (
          <li
            key={d.day}
            className={`flex gap-3 border-line p-3 max-sm:border-b sm:min-h-28 sm:flex-col sm:gap-1.5 sm:border-r sm:border-b ${d.resorts.length === 0 ? "max-sm:hidden" : ""} ${d.dow === 0 || d.dow === 6 ? "bg-[#F8FAFF]" : ""}`}
          >
            <span
              className={`w-16 shrink-0 text-sm font-bold tabular-nums sm:w-auto ${d.dow === 0 ? "text-[#DC2626]" : d.dow === 6 ? "text-[#2563EB]" : "text-navy-950"}`}
            >
              {formatShortDate(d.day)}（{DOW[d.dow]}）
            </span>
            <span className="flex flex-col gap-1">
              {d.resorts.map((r) => (
                <Link
                  key={r.id}
                  href={`/resorts/${r.id}`}
                  className="tlink text-[13px] leading-snug text-navy-950"
                >
                  {r.name}
                </Link>
              ))}
            </span>
          </li>
        ))}
      </ol>
      <p className="text-xs text-sub">
        オープン日が決まっているスキー場だけ。延期で日程が出ていないものは下の一覧にあります。
      </p>
    </section>
  );
}
