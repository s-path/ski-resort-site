import type { Metadata } from "next";
import Link from "next/link";
import { ExternalIcon, PrefChip } from "@/components/Badges";
import { Chevron } from "@/components/Chevron";
import { GuidePage } from "@/components/GuidePage";
import { IconHeading } from "@/components/IconHeading";
import { BulletList, Panel } from "@/components/Panel";
import { ETC_DISCOUNTS } from "@/components/resort/DriveSection";
import { type CostRow, costRows, median } from "@/lib/cost";
import { DRIVE_MADE_AT, formatMinutes, yen } from "@/lib/drive";
import { RENTAL_CHECKED_AT } from "@/lib/rentals";
import { SEASON_LABEL } from "@/lib/season";
import { pageMetadata } from "@/lib/seo";
import { formatJaDate } from "@/lib/site";

const title =
  "スキー・スノボ1日の費用はいくら？【2026-27】関東のスキー場を総額で比較";
const description =
  "スキー・スノーボードに1日行くといくらかかる？関東から行けるスキー場を、リフト券（大人1日）と東京駅からの高速代（土日祝・往復）の合計が安い順に比較。レンタル料金の目安、費用を安くするコツもまとめました。";

export const metadata: Metadata = pageMetadata("/cost", title, description);

// オープン状況のバッジ・早割の締め切りが変わるので、6時間ごとに作り直す
export const revalidate = 21600;

/** 表に出す名前（志賀高原など共通券のスキー場は、まとめた名前にする） */
const nameOf = (x: CostRow) => x.resort.group ?? x.resort.name;

/** 高速代の欄 */
const tollText = (x: CostRow) => (x.localOnly ? "一般道で約0円" : yen(x.toll));

export default function CostPage() {
  const rows = costRows();
  const top = rows[0];
  const liftMedian = median(rows.map((x) => x.lift));
  const tollMedian = median(
    rows.filter((x) => !x.localOnly).map((x) => x.toll),
  );
  const totalMedian = median(rows.map((x) => x.total));
  const rentals = rows.flatMap((x) => (x.rental ? [x.rental] : []));
  const rentalMin = rentals.length ? Math.min(...rentals) : undefined;
  const rentalMax = rentals.length ? Math.max(...rentals) : undefined;
  const under10k = rows.filter((x) => x.total <= 10000).length;
  return (
    <GuidePage
      path="/cost"
      title={title}
      lead={`関東から行けるスキー場${rows.length}か所で、リフト券（大人1日）と東京駅から車で行くときの高速代（土日祝・往復）を足した額を比べました。合計の真ん中（中央値）は約${totalMedian ? yen(totalMedian) : "—"}で、いちばん安いのは${top ? `${nameOf(top)}（${yen(top.total)}）` : "—"}です。合計1万円以下は${under10k}か所あります。道具を借りるなら、レンタル（セット＋ウェア）がさらに約${rentalMin ? yen(rentalMin) : "—"}〜${rentalMax ? yen(rentalMax) : "—"}かかります。`}
      items={rows.slice(0, 30).map((x) => x.resort)}
    >
      <section className="flex flex-col gap-4">
        <IconHeading icon="deal">1日にかかる費用の内訳（目安）</IconHeading>
        <dl className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="flex flex-col gap-1 rounded-xl border border-line p-4">
            <dt className="text-xs text-sub">リフト券（大人1日）</dt>
            <dd className="text-xl font-bold tabular-nums text-navy-950">
              約{liftMedian ? yen(liftMedian) : "—"}
            </dd>
            <dd className="text-xs text-sub">
              {rows.length}か所の最安料金の中央値。
              <Link href="/tickets" className="tlink font-semibold">
                安い順の一覧
              </Link>
            </dd>
          </div>
          <div className="flex flex-col gap-1 rounded-xl border border-line p-4">
            <dt className="text-xs text-sub">高速代（東京駅から・往復）</dt>
            <dd className="text-xl font-bold tabular-nums text-navy-950">
              約{tollMedian ? yen(tollMedian) : "—"}
            </dd>
            <dd className="text-xs text-sub">
              ETC・普通車・土日祝の中央値。車1台分なので、乗る人数で割れます
            </dd>
          </div>
          <div className="flex flex-col gap-1 rounded-xl border border-line p-4">
            <dt className="text-xs text-sub">レンタル（セット＋ウェア）</dt>
            <dd className="text-xl font-bold tabular-nums text-navy-950">
              約{rentalMin ? yen(rentalMin) : "—"}〜
              {rentalMax ? yen(rentalMax) : "—"}
            </dd>
            <dd className="text-xs text-sub">
              料金がわかる{rentals.length}か所。
              <Link href="/rental" className="tlink font-semibold">
                レンタル料金の比較
              </Link>
            </dd>
          </div>
        </dl>
        <p className="text-xs leading-[1.7] text-sub">
          ガソリン代・食事・駐車場代（有料のところ）・ロッカー代は含みません。電車やバスで行く場合は
          <Link href="/train" className="tlink font-semibold">
            電車で行けるスキー場
          </Link>
          を見てください。
        </p>
      </section>

      <section className="flex flex-col gap-4">
        <IconHeading icon="ticket" count={`${rows.length}か所`}>
          リフト券＋高速代が安い順
        </IconHeading>
        <div className="overflow-hidden rounded-xl border border-line">
          <table className="w-full text-sm">
            <caption className="sr-only">
              リフト券（大人1日）と東京駅からの高速代（土日祝・往復）の合計が安い順
            </caption>
            <thead className="bg-mist text-left text-xs text-sub">
              <tr>
                <th scope="col" className="px-3 py-3 font-medium sm:px-4">
                  スキー場
                </th>
                <th
                  scope="col"
                  className="px-3 py-3 text-right font-medium sm:px-4"
                >
                  合計
                </th>
                <th
                  scope="col"
                  className="hidden px-4 py-3 text-right font-medium sm:table-cell"
                >
                  リフト券
                </th>
                <th
                  scope="col"
                  className="hidden px-4 py-3 text-right font-medium sm:table-cell"
                >
                  高速代（往復）
                </th>
                <th
                  scope="col"
                  className="hidden px-4 py-3 text-right font-medium md:table-cell"
                >
                  レンタル
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((x, i) => {
                const season = SEASON_LABEL[x.tickets.season].short;
                return (
                  <tr
                    key={x.resort.id}
                    className="border-t border-line align-top"
                  >
                    <th
                      scope="row"
                      className="px-3 py-3 text-left font-normal sm:px-4"
                    >
                      <span className="flex flex-col gap-1">
                        <Link
                          href={`/resorts/${x.resort.id}`}
                          className="tlink group inline-flex w-fit items-center gap-0.5 font-bold text-navy-950"
                        >
                          <span className="mr-1 tabular-nums text-sub">
                            {i + 1}.
                          </span>
                          {nameOf(x)}
                          <Chevron size={16} />
                        </Link>
                        <span className="flex flex-wrap items-center gap-2 text-xs text-sub">
                          <PrefChip prefecture={x.resort.prefecture} />
                          東京駅から約{formatMinutes(x.minutes)}
                        </span>
                        {/* スマホは内訳を名前の下に出す */}
                        <span className="text-xs text-sub tabular-nums sm:hidden">
                          <span className="inline-block">
                            リフト券 {yen(x.lift)}
                            {season && `（${season}）`}・
                          </span>
                          <span className="inline-block">
                            高速 {tollText(x)}
                          </span>
                        </span>
                      </span>
                    </th>
                    <td className="whitespace-nowrap px-3 py-3 text-right font-bold tabular-nums text-navy-950 sm:px-4">
                      {yen(x.total)}
                    </td>
                    <td className="hidden px-4 py-3 text-right tabular-nums sm:table-cell">
                      {yen(x.lift)}
                      {season && (
                        <span className="block text-xs text-sub">{season}</span>
                      )}
                    </td>
                    <td className="hidden px-4 py-3 text-right tabular-nums sm:table-cell">
                      {tollText(x)}
                    </td>
                    <td className="hidden px-4 py-3 text-right tabular-nums text-sub md:table-cell">
                      {x.rental ? yen(x.rental) : "—"}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="text-xs leading-[1.7] text-sub">
          リフト券は各スキー場の公式サイトに載っている大人1日券のいちばん安い料金です（期間・曜日・購入方法で高くなる日があります。「昨季」は今季の料金が未発表のもの）。高速代は東京駅からの地図をもとにした概算（
          {formatJaDate(DRIVE_MADE_AT)}
          作成、ETC・普通車・首都高を含む・土日祝の休日割引あり。12/26〜1/11と3/20〜22の土日祝は割引がなく、これより高くなります）です。レンタルは大人1日のセット＋ウェアで、公式サイトで確認（
          {formatJaDate(RENTAL_CHECKED_AT)}
          ）。志賀高原など共通券のスキー場は1行にまとめています。
        </p>
      </section>

      <Panel icon="sparkle" title="1日の費用を安くするコツ" tone="mist">
        <BulletList>
          <li>
            リフト券は早割・Web購入で窓口より安くなることがあります。
            <Link href="/early-bird" className="tlink font-semibold">
              早割リフト券まとめ
            </Link>
            で、いま買えるものを確かめてください。何回も行くなら
            <Link href="/season-pass" className="tlink font-semibold">
              共通シーズン券
            </Link>
            も候補です。
          </li>
          <li>
            高速代は車1台分なので、2人なら半分、4人なら4分の1になります。近いスキー場は高速代が安く、少し遠くてもリフト券が安いと合計で逆転することがあります。
          </li>
          <li>
            小学生は無料のスキー場もあります（
            <Link href="/kids-free" className="tlink font-semibold">
              小学生リフト無料のスキー場
            </Link>
            ）。家族で行くときは、こどもの料金で大きく変わります。
          </li>
          <li>
            何度も行くなら、レンタルより手持ちの道具のほうが安く済むこともあります。小物は
            <Link href="/gear" className="tlink font-semibold">
              持っていく小物リスト
            </Link>
            にまとめています。
          </li>
        </BulletList>
      </Panel>

      <Panel icon="deal" title="高速代を安くする割引">
        <ul className="flex flex-col gap-3">
          {ETC_DISCOUNTS.map((d) => (
            <li key={d.title} className="flex flex-col gap-0.5 text-sm">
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
        <p className="text-xs text-sub">2026年12月25日にNEXCOの発表で確認</p>
      </Panel>
    </GuidePage>
  );
}
