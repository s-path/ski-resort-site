import type { Metadata } from "next";
import Link from "next/link";
import { PrefChip } from "@/components/Badges";
import { Chevron } from "@/components/Chevron";
import { GuidePage } from "@/components/GuidePage";
import { BulletList, Panel } from "@/components/Panel";
import { childMin, earlyBirdDeals, resortsByAdultPrice } from "@/lib/guides";
import { resorts } from "@/lib/resorts";
import { SEASON_LABEL } from "@/lib/season";
import { pageMetadata } from "@/lib/seo";
import { todayInTokyo } from "@/lib/site";
import { activeDeals, adultPriceLabel } from "@/lib/tickets";

const title = "リフト券が安いスキー場【2026-27】関東の1日券を安い順に比較";
const description =
  "関東から行けるスキー場で、リフト券が安いのはどこ？大人1日券の料金を安い順に比較し、安いスキー場トップ5と県ごとのいちばん安いスキー場をまとめました。こどもの料金、早割・Web割の有無、リフト券を安く買うコツも紹介。";

export const metadata: Metadata = pageMetadata("/tickets", title, description);

// 早割の締め切りを過ぎたら表示が変わるよう、1日1回作り直す
export const revalidate = 21600;

const groupSize = (g: string) => resorts.filter((r) => r.group === g).length;

const yen = (n: number) =>
  n === 0 ? "無料" : `${n.toLocaleString("ja-JP")}円〜`;

export default function TicketsPage() {
  const today = todayInTokyo();
  const rows = resortsByAdultPrice();
  const deals = earlyBirdDeals(today);
  const cheapest = rows[0];
  const top5 = rows.slice(0, 5);
  // 県ごとのいちばん安いスキー場（rows は安い順なので、県が最初に出てきた行がその県の最安）
  const byPref = rows.filter(
    (x, i) =>
      rows.findIndex((y) => y.resort.prefecture === x.resort.prefecture) === i,
  );
  return (
    <GuidePage
      path="/tickets"
      title={title}
      lead={`リフト券の料金がわかるスキー場${rows.length}か所を、大人1日券が安い順に並べました。いちばん安いのは${cheapest ? `${cheapest.resort.name}（${adultPriceLabel(cheapest.tickets)}）` : "—"}です。料金は期間や曜日で変わるスキー場が多いので、幅で表示しています。いま買える早割は${deals.length}件あります。`}
      items={rows.map((x) => x.resort)}
    >
      <div className="flex flex-wrap gap-2">
        <Link
          href="/early-bird"
          className="btn inline-flex h-11 items-center rounded-lg bg-navy-700 px-[18px] text-sm font-semibold text-white"
        >
          早割リフト券まとめ（{deals.length}件）
        </Link>
        <Link
          href="/kids-free"
          className="chip inline-flex h-11 items-center rounded-lg border border-line px-[18px] text-sm font-semibold text-[#4B5563]"
        >
          小学生無料のスキー場
        </Link>
        <Link
          href="/season-pass"
          className="chip inline-flex h-11 items-center rounded-lg border border-line px-[18px] text-sm font-semibold text-[#4B5563]"
        >
          共通シーズン券まとめ
        </Link>
      </div>

      <section className="flex flex-col gap-3">
        <h2 className="text-lg font-bold text-navy-950">
          リフト券が安いスキー場トップ5
        </h2>
        <ol className="grid grid-cols-2 gap-2 sm:grid-cols-5">
          {top5.map(({ resort: r, tickets: t }, i) => (
            // スマホは2列なので、1位だけ横いっぱいにして5件で空きマスが出ないようにする
            <li
              key={r.id}
              className={i === 0 ? "col-span-2 sm:col-span-1" : ""}
            >
              <Link
                href={`/resorts/${r.id}`}
                className="chip flex h-full flex-col gap-1 rounded-xl border border-line bg-white p-3"
              >
                <span className="text-xs font-bold text-navy-700">
                  {i + 1}位
                </span>
                <span className="text-sm font-bold leading-snug text-navy-950">
                  {r.group ?? r.name}
                </span>
                <span className="text-[15px] font-bold tabular-nums text-navy-950">
                  {adultPriceLabel(t)}
                </span>
                <span className="text-xs text-sub">
                  {r.prefecture}・{r.areaLabel}
                  {SEASON_LABEL[t.season].short &&
                    `（${SEASON_LABEL[t.season].short}）`}
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-lg font-bold text-navy-950">
          県ごとのいちばん安いスキー場
        </h2>
        <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {byPref.map(({ resort: r, tickets: t }) => (
            <li key={r.id}>
              <Link
                href={`/resorts/${r.id}`}
                className="chip flex items-center justify-between gap-3 rounded-xl border border-line bg-white px-4 py-3"
              >
                <span className="flex min-w-0 flex-col items-start gap-0.5">
                  <PrefChip prefecture={r.prefecture} />
                  <span className="text-sm font-bold leading-snug text-navy-950">
                    {r.group ?? r.name}
                  </span>
                </span>
                <span className="shrink-0 text-sm font-bold tabular-nums text-navy-950">
                  {adultPriceLabel(t)}
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="text-xs text-sub">
          往復の高速代も足した「1日の費用」で比べるなら
          <Link href="/cost" className="tlink font-semibold">
            スキー・スノボ1日の費用（総額で比較）
          </Link>
          へ。
        </p>
      </section>

      <h2 className="text-lg font-bold text-navy-950">
        全{rows.length}か所のリフト券（大人1日券が安い順）
      </h2>
      <div className="overflow-hidden rounded-xl border border-line">
        <table className="w-full text-sm">
          <caption className="sr-only">
            リフト1日券の料金（大人が安い順）
          </caption>
          <thead className="bg-mist text-left text-xs text-sub">
            <tr>
              <th scope="col" className="px-3 py-3 font-medium sm:px-4">
                スキー場
              </th>
              <th
                scope="col"
                className="whitespace-nowrap px-3 py-3 font-medium sm:px-4"
              >
                大人1日券
              </th>
              <th
                scope="col"
                className="hidden px-4 py-3 font-medium sm:table-cell"
              >
                こども
              </th>
              <th
                scope="col"
                className="hidden px-4 py-3 font-medium md:table-cell"
              >
                早割・Web割
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map(({ resort: r, tickets: t }) => {
              const c = childMin(t);
              const d = activeDeals(t, today);
              const note = SEASON_LABEL[t.season].short;
              return (
                <tr key={r.id} className="border-t border-line align-top">
                  <th
                    scope="row"
                    className="px-3 py-3 text-left sm:px-4 font-normal"
                  >
                    <span className="flex flex-col gap-1">
                      <Link
                        href={`/resorts/${r.id}`}
                        className="tlink group inline-flex w-fit items-center gap-0.5 font-bold text-navy-950"
                      >
                        {r.group
                          ? `${r.group}（${groupSize(r.group)}スキー場共通）`
                          : r.name}
                        <Chevron size={16} />
                      </Link>
                      <span className="flex items-center gap-2 text-xs text-sub">
                        <PrefChip prefecture={r.prefecture} />
                        {r.areaLabel}
                      </span>
                    </span>
                  </th>
                  <td className="px-3 py-3 font-bold sm:px-4 tabular-nums text-navy-950">
                    <span className="mr-1 inline-block whitespace-nowrap">
                      {adultPriceLabel(t)}
                    </span>
                    {note && (
                      <span className="block whitespace-nowrap text-xs sm:inline-block font-normal text-sub">
                        （{note}）
                      </span>
                    )}
                    <span className="mt-0.5 block text-xs font-normal text-sub sm:hidden">
                      こども {c === undefined ? "—" : yen(c)}
                    </span>
                  </td>
                  <td className="hidden px-4 py-3 tabular-nums sm:table-cell">
                    {c === undefined ? "—" : yen(c)}
                  </td>
                  <td className="hidden px-4 py-3 text-xs text-[#4B5563] md:table-cell">
                    {d.length > 0 ? d.map((x) => x.title).join("、") : "—"}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <Panel icon="sparkle" title="リフト券を安く買うコツ" tone="mist">
        <BulletList>
          <li>
            早割は秋〜12月に販売されることが多く、窓口より2〜4割安くなることもあります。
          </li>
          <li>
            Web購入やICカードへのチャージで、窓口より数百円安くなるスキー場が増えています。
          </li>
          <li>
            初滑り期間や春スキーの期間は、1日券が安く設定されていることがあります。
          </li>
          <li>
            平日限定の割引や、19〜22歳向けの無料・割引キャンペーンもチェックを。
          </li>
        </BulletList>
      </Panel>
    </GuidePage>
  );
}
