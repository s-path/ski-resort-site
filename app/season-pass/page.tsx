import type { Metadata } from "next";
import Link from "next/link";
import { ExternalIcon } from "@/components/Badges";
import { GuidePage } from "@/components/GuidePage";
import { IconTile } from "@/components/Icons";
import { type PassCalcRow, SeasonPassCalc } from "@/components/SeasonPassCalc";
import { STATIONS } from "@/data/drive";
import { driveEstimates, formatMinutes } from "@/lib/drive";
import { getResort, type Resort } from "@/lib/resorts";
import {
  NATIONAL_PASS_TARGETS,
  NATIONAL_PASS_YEN,
  NATIONAL_TICKETS_COUNT,
  NATIONAL_TICKETS_YEN,
  SEASON_PASSES,
  SEASON_PASSES_CHECKED_AT,
} from "@/lib/season-passes";
import { formatJaDate } from "@/lib/site";
import { getTickets } from "@/lib/tickets";

const title = "共通シーズン券まとめ【2026-27】複数のスキー場で使えるシーズン券";
const description =
  "16スキー場共通シーズン券（75,000円）やNAGANO7、Mt.3パスなど、複数のスキー場で使える2026-27シーズンの共通シーズン券・回数券をまとめました。関東の主要駅からの車の時間・高速代と、元が取れる回数も比べられます。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/season-pass" },
  openGraph: { url: "/season-pass", title, description },
};

// 動画の公開日を過ぎたら「この特集を動画で」が出るよう、作り直す
export const revalidate = 21600;

function calcRows(): PassCalcRow[] {
  return NATIONAL_PASS_TARGETS.flatMap((t) => {
    const r = t.resortId ? getResort(t.resortId) : undefined;
    if (!r) return [];
    const drive: PassCalcRow["drive"] = {};
    for (const e of driveEstimates(r) ?? []) {
      const minutes = e.highway?.minutes ?? e.local.minutes;
      drive[e.station.id] = {
        minutes,
        label: formatMinutes(minutes),
        weekendRoundTrip: (e.highway?.tollWeekend ?? 0) * 2,
      };
    }
    return [
      {
        id: r.id,
        name: r.name,
        pref: r.prefecture,
        adultMax: getTickets(r.id)?.adultMax,
        drive,
      },
    ];
  });
}

export default function SeasonPassPage() {
  const rows = calcRows();
  const items = SEASON_PASSES.flatMap((p) =>
    p.targets.flatMap((t) => {
      const r = t.resortId ? getResort(t.resortId) : undefined;
      return r ? [r] : [];
    }),
  ).filter(
    (r, i, list): r is Resort => list.findIndex((x) => x.id === r.id) === i,
  );
  const onSale = SEASON_PASSES.filter((p) => p.status === "on-sale");
  return (
    <GuidePage
      path="/season-pass"
      title={title}
      lead={`1枚で複数のスキー場を滑れる共通シーズン券は、いま買えるものが${onSale.length}種類あります。いちばん対象が広いのは16スキー場共通シーズン券（${NATIONAL_PASS_YEN.toLocaleString("ja-JP")}円）で、そのうち${rows.length}か所が関東から日帰りできる長野・群馬・新潟のスキー場です。`}
      items={items}
      note={
        <>
          <time dateTime={SEASON_PASSES_CHECKED_AT}>
            {formatJaDate(SEASON_PASSES_CHECKED_AT)}
          </time>
          に販売ページ・公式サイトで確認。価格や対象スキー場は変わることがあるので、買う前に販売ページで確かめてください。
        </>
      }
    >
      <section className="flex flex-col gap-4" aria-labelledby="calc-heading">
        <h2
          id="calc-heading"
          className="flex items-center gap-2.5 text-xl font-bold text-navy-950"
        >
          <IconTile name="train" />
          16スキー場共通シーズン券：駅から近い順
        </h2>
        <p className="text-sm leading-[1.8] text-[#4B5563]">
          対象のうち、このサイトに載っている{rows.length}
          か所を、選んだ駅から車で近い順に並べました。土日に通うときの高速代と、1日券何回分で元が取れるかもわかります。
        </p>
        <SeasonPassCalc
          stations={STATIONS.map((s) => ({ id: s.id, name: s.name }))}
          rows={rows}
          passYen={NATIONAL_PASS_YEN}
          ticketsYen={NATIONAL_TICKETS_YEN}
          ticketsCount={NATIONAL_TICKETS_COUNT}
        />
      </section>

      <section className="flex flex-col gap-4" aria-labelledby="list-heading">
        <h2
          id="list-heading"
          className="flex items-center gap-2.5 text-xl font-bold text-navy-950"
        >
          <IconTile name="ticket" />
          共通シーズン券の一覧
        </h2>
        <div className="flex flex-col gap-4">
          {SEASON_PASSES.map((p) => (
            <article
              key={p.id}
              className="flex flex-col gap-4 rounded-xl border border-line p-5 sm:p-6"
            >
              <header className="flex flex-col gap-2">
                <span
                  className={`w-fit rounded-md px-2 py-0.5 text-xs font-semibold ${
                    p.status === "on-sale"
                      ? "bg-[#FFFBD1] text-[#7A5600]"
                      : "bg-mist text-sub"
                  }`}
                >
                  {p.statusLabel}
                </span>
                <h3 className="text-lg font-bold text-navy-950">{p.name}</h3>
                <p className="text-sm leading-[1.8] text-[#4B5563]">
                  {p.summary}
                </p>
              </header>
              <dl className="divide-y divide-line overflow-hidden rounded-lg border border-line text-sm">
                {p.prices.map((x) => (
                  <div
                    key={x.label}
                    className="flex flex-wrap justify-between gap-x-4 gap-y-1 px-4 py-2.5"
                  >
                    <dt className="text-[#4B5563]">{x.label}</dt>
                    <dd className="font-bold tabular-nums text-navy-950">
                      {x.price}
                    </dd>
                  </div>
                ))}
              </dl>
              {p.points.length > 0 && (
                <ul className="list-disc pl-5 text-sm leading-[1.8] text-[#4B5563]">
                  {p.points.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              )}
              {p.targets.length > 0 && (
                <div className="flex flex-col gap-2">
                  <h4 className="text-[13px] font-semibold text-navy-950">
                    対象スキー場（{p.targets.length}か所）
                  </h4>
                  <ul className="flex flex-wrap gap-2">
                    {p.targets.map((t) => (
                      <li key={t.name}>
                        {t.resortId ? (
                          <Link
                            href={`/resorts/${t.resortId}`}
                            className="chip inline-flex min-h-9 items-center rounded-full border border-line px-3 text-[13px] font-semibold text-navy-700"
                          >
                            {t.name}
                          </Link>
                        ) : (
                          <span className="inline-flex min-h-9 items-center rounded-full bg-mist px-3 text-[13px] text-sub">
                            {t.name}（{t.pref}）
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px]">
                {p.buy && (
                  <a
                    href={p.buy.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tlink inline-flex items-center gap-1 font-semibold text-navy-700"
                  >
                    {p.buy.label}
                    <ExternalIcon />
                    <span className="sr-only">（新しいタブで開く）</span>
                  </a>
                )}
                <span className="text-xs text-sub">
                  出典：
                  <a
                    href={p.source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tlink"
                  >
                    {p.source.label}
                    <span className="sr-only">（新しいタブで開く）</span>
                  </a>
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-3" aria-labelledby="tips-heading">
        <h2
          id="tips-heading"
          className="flex items-center gap-2.5 text-xl font-bold text-navy-950"
        >
          <IconTile name="sparkle" />
          どれを選ぶ？
        </h2>
        <ul className="list-disc pl-5 text-[15px] leading-[1.9] text-[#4B5563]">
          <li>
            週1回くらい、いろいろなスキー場に行きたい →
            16スキー場共通シーズン券。大人1日券が5,000〜6,500円のスキー場なら、12〜15回で元が取れます
          </li>
          <li>
            行くのは10回くらい、友だちや家族とも行く →
            共通回数券（15回60,000円）。本人が一緒なら同行者も使えて、1回4,000円です
          </li>
          <li>
            志賀高原・野沢温泉など長野北部の大きいスキー場を広く滑りたい →
            NAGANO7（大人160,000円）。1日券7,000〜9,500円なら17〜23回で元が取れます
          </li>
          <li>志賀高原・斑尾の広いゲレンデやパウダーが目当て → Mt.3パス</li>
          <li>
            来季、長野のスキー場を広く滑りたい →
            春に出る長野県・4県共通パスの抽選をチェック
          </li>
        </ul>
        <p className="text-sm text-[#4B5563]">
          各スキー場のページには、主要9駅（高崎・宇都宮・水戸・大宮・東京・甲府・長野・千葉・横浜）から車で行く時間と高速料金の目安を載せています。
        </p>
      </section>
    </GuidePage>
  );
}
