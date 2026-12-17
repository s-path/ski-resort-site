import { ExternalIcon } from "@/components/Badges";
import { IconHeading } from "@/components/IconHeading";
import { type DriveEstimate, formatMinutes, yen } from "@/lib/drive";
import { routeFromUrl } from "@/lib/maps";
import type { Resort } from "@/lib/resorts";
import { card } from "./styles";

/** スキー場詳細：主要駅から車で行くときの目安（高速・一般道） */
export function DriveSection({
  resort,
  estimates,
}: {
  resort: Resort;
  estimates?: DriveEstimate[];
}) {
  if (!estimates || estimates.length === 0) return null;
  const minutesOf = (e: DriveEstimate) => e.highway?.minutes ?? e.local.minutes;
  // 近い駅（所要時間が短い順）に並べる。同じ時間なら data/drive.ts の順のまま
  const sorted = [...estimates].sort((a, b) => minutesOf(a) - minutesOf(b));
  const fastest = minutesOf(sorted[0]);
  return (
    <section className="flex flex-col gap-4" aria-labelledby="drive-heading">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <IconHeading icon="clock" id="drive-heading" className="scroll-mt-24">
          主要駅から車で
        </IconHeading>
        <span className="text-xs text-sub">所要時間・高速料金の目安</span>
      </div>

      <ul className={`${card} divide-y divide-line overflow-hidden`}>
        {sorted.map((e) => {
          const h = e.highway;
          const near = minutesOf(e) === fastest;
          return (
            <li
              key={e.station.id}
              className="flex flex-col gap-2 px-4 py-3.5 sm:flex-row sm:items-start sm:gap-4 sm:px-5"
            >
              {/* 駅名と「最寄り」：スマホは横並び、PCは縦に並べて列の幅を詰める */}
              <div className="flex shrink-0 items-center gap-2 sm:w-[76px] sm:flex-col sm:items-start sm:gap-1 sm:pt-0.5">
                <span className="font-bold text-navy-950">
                  {e.station.name}
                </span>
                {near && (
                  <span className="rounded-md bg-[#FFFBD1] px-1.5 py-0.5 text-[11px] font-semibold text-[#7A5600]">
                    最寄り
                  </span>
                )}
              </div>
              <div className="flex min-w-0 flex-1 flex-col gap-2.5">
                <dl className="grid grid-cols-2 gap-3 sm:gap-6">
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
                        <table className="mt-0.5 w-fit whitespace-nowrap text-[13px] tabular-nums text-[#4B5563]">
                          <caption className="sr-only">
                            {e.station.name}からの高速料金（ETC・普通車）
                          </caption>
                          <thead>
                            <tr className="text-[11px] text-sub">
                              <th
                                scope="col"
                                className="pr-3 text-left font-normal"
                              >
                                ETC
                              </th>
                              <th
                                scope="col"
                                className="pr-3 text-right font-normal"
                              >
                                平日
                              </th>
                              <th
                                scope="col"
                                className="text-right font-normal"
                              >
                                土日祝
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr>
                              <th
                                scope="row"
                                className="pr-3 text-left font-normal"
                              >
                                片道
                              </th>
                              <td className="pr-3 text-right">{yen(h.toll)}</td>
                              <td className="text-right">
                                {yen(h.tollWeekend)}
                              </td>
                            </tr>
                            <tr>
                              <th
                                scope="row"
                                className="pr-3 text-left font-normal"
                              >
                                往復
                              </th>
                              <td className="pr-3 text-right">
                                {yen(h.toll * 2)}
                              </td>
                              <td className="text-right">
                                {yen(h.tollWeekend * 2)}
                              </td>
                            </tr>
                          </tbody>
                        </table>
                        <span className="text-xs text-sub">
                          {h.exit}で降りる
                        </span>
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
                    {/* 地図のボタンは一般道の下（空いている場所）に置き、行の高さを増やさない */}
                    <div className="mt-2">
                      <a
                        href={routeFromUrl(resort, e.station.name)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn inline-flex w-full items-center justify-between gap-2 rounded-lg border border-line bg-white px-2.5 py-2 text-left sm:gap-3 sm:px-4 sm:py-2.5"
                      >
                        <span className="flex min-w-0 flex-col">
                          {/* スマホは列が狭いので「〇〇駅からの道のり／Googleマップで見る」の2行にする（PCは元の文言） */}
                          <span className="whitespace-nowrap text-xs font-bold text-navy-950 sm:whitespace-normal sm:text-[13px]">
                            <span className="sm:hidden">
                              {e.station.name}からの道のり
                            </span>
                            <span className="hidden sm:inline">
                              {e.station.name}から{resort.name}まで
                            </span>
                          </span>
                          <span className="text-xs font-semibold text-navy-700">
                            <span className="inline-flex items-center gap-1 whitespace-nowrap sm:hidden">
                              Googleマップで見る
                              <ExternalIcon />
                            </span>
                            <span className="hidden sm:inline">
                              Googleマップで道のりを見る
                            </span>
                          </span>
                        </span>
                        <span className="hidden shrink-0 text-navy-700 sm:inline">
                          <ExternalIcon />
                        </span>
                        <span className="sr-only">
                          <span className="sm:hidden">
                            （{resort.name}まで）
                          </span>
                          （新しいタブで開く）
                        </span>
                      </a>
                    </div>
                  </div>
                </dl>
              </div>
            </li>
          );
        })}
      </ul>

      <EtcDiscounts />

      <p className="text-xs leading-[1.7] text-sub">
        地図をもとにした概算です（渋滞・積雪・チェーン規制は含みません）。冬の山道は時間が大きく延びることがあります。
        高速料金はETC・普通車で、首都高などの都市高速を含みます。土日祝は休日割引（地方部3割引）の目安で、年末年始など割引のない日もあります。
        出かける前にGoogleマップやNEXCOの料金検索で確かめてください。
      </p>
    </section>
  );
}

/** スキーに行くときに使えるETCの割引（2026-12-10 にNEXCOの発表で確認） */
export const ETC_DISCOUNTS = [
  {
    title: "ドラ割「ウィンターパス2027」",
    detail:
      "首都圏などからゲレンデ近くのICまで、往復の高速料金が定額で安くなるNEXCO東日本のプラン。2026/12/4〜2027/4/22のうち連続最大3日間（年末年始・3連休は除く）。宿泊かリフト券とセットのプランはさらにお得",
    url: "https://www.e-nexco.co.jp/pressroom/head_office/2026/1029/00016755.html",
  },
  {
    title: "深夜割引は2027/2/4から変更",
    detail:
      "割引の時間帯が0〜4時から22時〜翌5時に広がる一方、その時間帯に走った分だけが3割引になり、後日還元に変わります。早朝に出る人は要確認",
    url: "https://www.c-nexco.co.jp/corporate/pressroom/news_release/6729.html",
  },
];

function EtcDiscounts() {
  return (
    <div className={`${card} flex flex-col gap-2.5 px-4 py-3.5 sm:px-5`}>
      <p className="text-[13px] font-semibold text-navy-950">
        ETCの割引もチェック
      </p>
      <ul className="flex flex-col gap-2.5">
        {ETC_DISCOUNTS.map((d) => (
          <li key={d.title} className="flex flex-col gap-0.5 text-xs">
            <a
              href={d.url}
              target="_blank"
              rel="noopener noreferrer"
              className="tlink inline-flex w-fit items-center gap-1 font-semibold text-navy-700"
            >
              {d.title}
              <ExternalIcon />
              <span className="sr-only">（新しいタブで開く）</span>
            </a>
            <span className="leading-[1.7] text-[#4B5563]">{d.detail}</span>
          </li>
        ))}
      </ul>
      <p className="text-[11px] text-sub">
        上の土日祝の料金は休日割引（地方部3割引）込みの目安です。2026年12月10日にNEXCOの発表で確認
      </p>
    </div>
  );
}
