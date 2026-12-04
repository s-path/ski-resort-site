import type { Metadata } from "next";
import Link from "next/link";
import { ExternalIcon, PrefChip } from "@/components/Badges";
import { Chevron } from "@/components/Chevron";
import { GuidePage } from "@/components/GuidePage";
import { IconTile } from "@/components/Icons";
import {
  fullSetPrice,
  RENTAL_CHECKED_AT,
  RENTALS,
  rentalYen,
} from "@/lib/rentals";
import { formatShortDate, getResort } from "@/lib/resorts";

const title =
  "スキー・スノボのレンタル料金比較【2026-27】関東から行けるスキー場";
const description =
  "関東から行けるスキー場の現地レンタル料金（大人1日のセット・ウェア）を比較。セットとウェアを両方借りたときの合計、現地レンタル・宅配レンタル・購入の違い、レンタルを安く済ませるコツをまとめました。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/rental" },
  openGraph: { url: "/rental", title, description },
};

export const revalidate = 21600;

const ways = [
  {
    name: "スキー場で現地レンタル",
    good: "予約なしでも借りられる。道具を持って行かなくていい。サイズが合わなければその場で交換しやすい",
    bad: "土日の朝は受付が混む。人気サイズや新しいモデルは早くなくなる",
    fit: "年1〜2回だけ行く人、まず試してみたい人",
  },
  {
    name: "宅配レンタル（ネットで予約）",
    good: "自宅や宿に届くので、現地の行列に並ばない。モデルを選べるサービスが多い",
    bad: "数日前までの予約が必要。往復の送料や返送の手間がかかる",
    fit: "連休に何日も滑る人、混雑を避けたい人",
  },
  {
    name: "シーズンレンタル",
    good: "1シーズン定額で借りっぱなし。保管やメンテナンス込みのサービスもある",
    bad: "行く回数が少ないと割高。オフシーズンは使えない",
    fit: "シーズン3回以上行くけれど、まだ買うか迷っている人",
  },
  {
    name: "買う",
    good: "自分に合った道具で上達が早い。何度も行くほど1回あたりは安くなる",
    bad: "最初の出費が大きい。保管場所と持ち運びが必要",
    fit: "毎シーズン何度も行く人",
  },
];

export default function RentalPage() {
  const rows = RENTALS.flatMap((x) => {
    const r = getResort(x.resortId);
    return r ? [{ resort: r, rental: x }] : [];
  }).sort((a, b) => a.rental.adultSet - b.rental.adultSet);
  const cheapest = rows[0];
  return (
    <GuidePage
      path="/rental"
      title={title}
      lead={`現地レンタルの料金がわかるスキー場${rows.length}か所を、大人1日のセット料金が安い順に並べました。いちばん安いのは${cheapest ? `${cheapest.resort.name}（${rentalYen(cheapest.rental.adultSet, cheapest.rental.from)}）` : "—"}です。ウェアも借りる場合は「セット＋ウェア」の列が合計の目安です。`}
      items={rows.map((x) => x.resort)}
    >
      <div className="overflow-hidden rounded-xl border border-line">
        <table className="w-full text-sm">
          <caption className="sr-only">
            レンタル料金（大人1日、セットが安い順）
          </caption>
          <thead className="bg-mist text-left text-xs text-sub">
            <tr>
              <th scope="col" className="px-4 py-3 font-medium">
                スキー場
              </th>
              <th scope="col" className="px-4 py-3 font-medium">
                セット
              </th>
              <th
                scope="col"
                className="hidden px-4 py-3 font-medium sm:table-cell"
              >
                ウェア上下
              </th>
              <th
                scope="col"
                className="hidden px-4 py-3 font-medium sm:table-cell"
              >
                セット＋ウェア
              </th>
              <th
                scope="col"
                className="hidden px-4 py-3 font-medium md:table-cell"
              >
                こどもセット
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map(({ resort: r, rental: x }) => {
              const full = fullSetPrice(x);
              return (
                <tr key={r.id} className="border-t border-line align-top">
                  <th scope="row" className="px-4 py-3 text-left font-normal">
                    <span className="flex flex-col gap-1">
                      <Link
                        href={`/resorts/${r.id}`}
                        className="tlink group inline-flex items-center gap-0.5 w-fit font-bold text-navy-950"
                      >
                        {r.name}
                        <Chevron size={16} />
                      </Link>
                      <span className="flex items-center gap-2 text-xs text-sub">
                        <PrefChip prefecture={r.prefecture} />
                        {r.areaLabel}
                        {x.season === "previous" && (
                          <span className="rounded bg-sun-100 px-1.5 text-[11px] font-semibold text-sun-700">
                            昨季
                          </span>
                        )}
                      </span>
                    </span>
                  </th>
                  <td className="whitespace-nowrap px-4 py-3 font-bold tabular-nums text-navy-950">
                    {rentalYen(x.adultSet, x.from)}
                    {x.wearIncluded && (
                      <span className="block text-xs font-normal text-sub">
                        ウェア込み
                      </span>
                    )}
                    <span className="mt-0.5 block text-xs font-normal text-sub sm:hidden">
                      ＋ウェア{" "}
                      {full === undefined ? "—" : rentalYen(full, x.from)}
                    </span>
                  </td>
                  <td className="hidden whitespace-nowrap px-4 py-3 tabular-nums sm:table-cell">
                    {x.wearIncluded
                      ? "込み"
                      : x.wear === undefined
                        ? "—"
                        : rentalYen(x.wear, x.from)}
                  </td>
                  <td className="hidden whitespace-nowrap px-4 py-3 font-bold tabular-nums text-navy-700 sm:table-cell">
                    {full === undefined ? "—" : rentalYen(full, x.from)}
                  </td>
                  <td className="hidden whitespace-nowrap px-4 py-3 tabular-nums md:table-cell">
                    {x.childSet === undefined
                      ? "—"
                      : rentalYen(x.childSet, x.from)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="-mt-4 text-xs leading-relaxed text-sub">
        セット＝スキー（板・ブーツ・ストック）またはスノーボード（板・ブーツ）の大人1日料金。「昨季」は2025-26シーズンの料金で、今季の料金が出たら更新します。
        {formatShortDate(RENTAL_CHECKED_AT)}
        確認。出典：
        {rows.map(({ resort: r, rental: x }, i) => (
          <span key={r.id}>
            {i > 0 && "・"}
            <a
              href={x.source}
              target="_blank"
              rel="noopener noreferrer"
              className="tlink inline-flex items-center gap-0.5"
            >
              {r.name}
              <ExternalIcon />
            </a>
          </span>
        ))}
      </p>

      <section className="flex flex-col gap-4">
        <h2 className="flex items-center gap-2.5 text-xl font-bold text-navy-950">
          <IconTile name="rental" />
          借り方は4通り。どれが合う？
        </h2>
        <ul className="grid gap-3 sm:grid-cols-2">
          {ways.map((w) => (
            <li
              key={w.name}
              className="flex flex-col gap-2 rounded-xl border border-line p-5"
            >
              <h3 className="text-base font-bold text-navy-950">{w.name}</h3>
              <dl className="flex flex-col gap-1.5 text-sm leading-[1.7] text-[#4B5563]">
                <div className="flex gap-2">
                  <dt className="shrink-0 font-semibold text-navy-700">
                    いいところ
                  </dt>
                  <dd>{w.good}</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="shrink-0 font-semibold text-sub">
                    気になる点
                  </dt>
                  <dd>{w.bad}</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="shrink-0 font-semibold text-sun-700">
                    向いている人
                  </dt>
                  <dd>{w.fit}</dd>
                </div>
              </dl>
            </li>
          ))}
        </ul>
      </section>

      <section className="flex flex-col gap-3 rounded-xl bg-mist p-5 sm:p-6">
        <h2 className="flex items-center gap-2.5 text-lg font-bold text-navy-950">
          <IconTile name="sparkle" />
          レンタルで損しないコツ
        </h2>
        <ul className="flex list-disc flex-col gap-1.5 pl-5 text-sm leading-[1.8] text-[#4B5563]">
          <li>
            事前のWeb申込・Web決済で数百円安くなったり、受付が早く済んだりするスキー場があります。
          </li>
          <li>
            グローブ・ゴーグル・帽子は貸し出していないスキー場が多いので、持っていくか現地で買う前提で（
            <Link href="/gear" className="tlink">
              持っていく小物リスト
            </Link>
            ）。
          </li>
          <li>受付では身分証の提示を求められることがあります。</li>
          <li>
            2日以上滑るなら、2日料金や「2日目以降」の料金が用意されていないか確認を。
          </li>
          <li>
            何度も行くなら、ブーツだけ自分のものにすると足が痛くなりにくく、上達も早くなります。
          </li>
        </ul>
      </section>

      <section className="flex flex-col gap-3 rounded-xl border border-line p-5 sm:p-6">
        <h2 className="flex items-center gap-2.5 text-lg font-bold text-navy-950">
          <IconTile name="shop" />
          そろそろ自分の道具がほしくなったら
        </h2>
        <p className="text-sm leading-[1.8] text-[#4B5563]">
          お店選びと買い時のコツは、
          <Link href="/shops" className="tlink font-semibold">
            スノーボードショップ特集
          </Link>
          にまとめています。
        </p>
      </section>
    </GuidePage>
  );
}
