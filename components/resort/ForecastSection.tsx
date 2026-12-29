import { ExternalIcon } from "@/components/Badges";
import { Icon } from "@/components/Icons";
import { type Forecast, type ForecastDay, forecastUrl } from "@/lib/forecast";
import { formatShortDate } from "@/lib/resorts";

const WEEKDAYS = ["日", "月", "火", "水", "木", "金", "土"] as const;

/** 「今日 12/29（火）」「今夜 12/29（火）」「明日 12/30（水）」 */
function dayLabel(d: ForecastDay, today: string) {
  const diff = Math.round(
    (Date.parse(`${d.date}T00:00:00Z`) - Date.parse(`${today}T00:00:00Z`)) /
      86_400_000,
  );
  const word = d.tonight ? "今夜" : (["今日", "明日", "あさって"][diff] ?? "");
  const weekday = WEEKDAYS[new Date(`${d.date}T00:00:00Z`).getUTCDay()];
  return { word, date: `${formatShortDate(d.date)}（${weekday}）` };
}

/** "2026-12-29T11:00:00+09:00" → "12/29 11時" */
function reportedLabel(iso: string) {
  return `${formatShortDate(iso.slice(0, 10))} ${Number(iso.slice(11, 13))}時`;
}

/** スキー場ページの「天気予報」。気象庁が発表した地域の予報を、文を変えずに出す */
export function ForecastSection({
  forecast,
  today,
}: {
  forecast: Forecast | null;
  today: string;
}) {
  if (!forecast) return null;
  return (
    <section
      className="flex flex-col gap-3 rounded-xl border border-line p-5 sm:p-6"
      aria-labelledby="forecast-heading"
    >
      <h2
        id="forecast-heading"
        className="flex items-center gap-2 text-base font-bold text-navy-950"
      >
        <Icon name="sun" size={18} className="shrink-0 text-navy-700" />
        {forecast.area.label}の天気予報
      </h2>
      <ul className="flex flex-col divide-y divide-line">
        {forecast.days.map((d) => {
          const label = dayLabel(d, today);
          return (
            <li
              key={d.date}
              className="flex flex-col gap-1.5 py-3 first:pt-0 last:pb-0 sm:flex-row sm:gap-6"
            >
              <p className="flex shrink-0 items-baseline gap-1.5 text-sm font-bold text-navy-950 sm:w-36">
                {label.word}
                <span className="text-xs font-medium tabular-nums text-sub">
                  {label.date}
                </span>
              </p>
              <div className="flex min-w-0 flex-col gap-1 text-sm leading-[1.7]">
                <p className="font-semibold text-navy-950">{d.weather}</p>
                {d.wind && <p className="text-[#4B5563]">風：{d.wind}</p>}
                {d.pops.length > 0 && (
                  <p className="flex flex-wrap gap-x-3 tabular-nums text-[#4B5563]">
                    <span>降水確率：</span>
                    {d.pops.map((p) => (
                      <span key={p.from} className="whitespace-nowrap">
                        {p.from}〜{p.to}時 {p.pop}%
                      </span>
                    ))}
                  </p>
                )}
              </div>
            </li>
          );
        })}
      </ul>
      <p className="text-xs leading-[1.7] text-sub">
        {reportedLabel(forecast.reportedAt)}、{forecast.office}
        の発表です。地域全体の予報なので、標高の高いゲレンデでは天気や風が違うことがあります。リフトの運行は公式サイトで確認してください。出典：
        <a
          href={forecastUrl(forecast.area)}
          target="_blank"
          rel="noopener noreferrer"
          className="tlink inline-flex items-center gap-0.5 text-sub"
        >
          気象庁ホームページの天気予報を加工して作成
          <ExternalIcon />
          <span className="sr-only">（新しいタブで開く）</span>
        </a>
      </p>
    </section>
  );
}
