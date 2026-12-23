import type { Metadata } from "next";
import Link from "next/link";
import { ExternalIcon, PrefChip } from "@/components/Badges";
import { GuidePage } from "@/components/GuidePage";
import { IconHeading } from "@/components/IconHeading";
import { BulletList, Panel } from "@/components/Panel";
import {
  CURRENT,
  LAST_SEASON,
  TEST_RIDES_CHECKED_AT,
  type TestRide,
} from "@/data/test-rides";
import { getResort } from "@/lib/resorts";
import { pageMetadata } from "@/lib/seo";
import { formatJaDate, todayInTokyo } from "@/lib/site";

const title = "スノーボード試乗会の日程【2027年】来季モデルに乗れるスキー場";
const description =
  "来季（2027-28）モデルのスノーボードを雪上で試せる試乗会の日程をまとめました。2027年に開催が決まっている会と、昨季に関東から行けるスキー場で開かれた会を、参加費・申し込み方法・持ち物と一緒に紹介します。日程は主催者とスキー場の公式サイトで確認。";

export const metadata: Metadata = pageMetadata(
  "/test-ride",
  title,
  description,
);

// 終わった試乗会を一覧から外すため、6時間ごとに作り直す
export const revalidate = 21600;

const WEEK = "日月火水木金土";

/** "2027-02-26" → "2/26（金）" */
function day(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  const w = WEEK[new Date(Date.UTC(y, m - 1, d)).getUTCDay()];
  return `${m}/${d}（${w}）`;
}

function dates(t: TestRide) {
  return t.start === t.end ? day(t.start) : `${day(t.start)}〜${day(t.end)}`;
}

function RideList({ items, year }: { items: TestRide[]; year: string }) {
  return (
    <ol className="divide-y divide-line overflow-hidden rounded-xl border border-line">
      {items.map((t) => {
        const resort = t.resortId ? getResort(t.resortId) : undefined;
        const facts = [
          { label: "参加費", value: t.fee },
          { label: "参加方法", value: t.entry },
        ].filter((f) => f.value);
        return (
          <li
            key={`${t.start}-${t.name}`}
            className="flex flex-col gap-2 p-4 sm:flex-row sm:gap-6 sm:p-5"
          >
            <p className="shrink-0 text-lg font-bold leading-snug text-navy-700 tabular-nums sm:w-[132px]">
              <span className="block text-xs font-semibold text-sub">
                {year}
              </span>
              {dates(t)}
            </p>
            <div className="flex min-w-0 flex-1 flex-col gap-1.5">
              <h3 className="text-base font-bold leading-snug text-navy-950">
                {t.name}
              </h3>
              <p className="flex flex-wrap items-center gap-2 text-sm">
                <PrefChip prefecture={t.prefecture} />
                {resort ? (
                  <Link
                    href={`/resorts/${resort.id}`}
                    className="tlink font-semibold text-navy-700"
                  >
                    {t.venue}
                  </Link>
                ) : (
                  <span className="font-semibold text-navy-950">{t.venue}</span>
                )}
              </p>
              {t.note && (
                <p className="text-sm leading-[1.7] text-[#4B5563]">{t.note}</p>
              )}
              {facts.length > 0 && (
                <dl className="flex flex-col gap-0.5 text-sm text-[#4B5563]">
                  {facts.map((f) => (
                    <div key={f.label} className="flex gap-2">
                      <dt className="w-14 shrink-0 text-sub">{f.label}</dt>
                      <dd>{f.value}</dd>
                    </div>
                  ))}
                </dl>
              )}
              <a
                href={t.source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="tlink inline-flex w-fit items-center gap-1 text-xs text-sub"
              >
                公式：{t.source.label}
                <ExternalIcon />
                <span className="sr-only">（新しいタブで開く）</span>
              </a>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

export default function TestRidePage() {
  const today = todayInTokyo();
  const upcoming = CURRENT.filter((t) => t.end >= today).sort((a, b) =>
    a.start.localeCompare(b.start),
  );
  const near = upcoming.filter((t) => t.resortId);
  const far = upcoming.filter((t) => !t.resortId);
  const lastVenues = new Set(LAST_SEASON.map((t) => t.venue)).size;
  return (
    <GuidePage
      path="/test-ride"
      title={title}
      lead={`試乗会は、発売前の来季モデルを実際のゲレンデで乗り比べられるイベントです。${near.length > 0 ? `関東から行きやすい会場で日程が決まっているのは、${near.map((t) => `${dates(t)}の${t.venue}`).join("、")}です。` : ""}昨季は尾瀬岩鞍のほか、関東から行けるスキー場${lastVenues}か所での開催を公式サイトで確認しています。今季の日程は、公式に発表されたものから追加します。`}
      items={[]}
      note={
        <>
          <time dateTime={TEST_RIDES_CHECKED_AT}>
            {formatJaDate(TEST_RIDES_CHECKED_AT)}
          </time>
          に主催者とスキー場の公式サイトで確認。雪の状況などで中止・変更になることがあるので、出かける前に公式サイトで確かめてください。
        </>
      }
    >
      {near.length > 0 && (
        <section className="flex flex-col gap-4">
          <IconHeading icon="calendar" count={`${near.length}件`}>
            関東から行きやすい試乗会
          </IconHeading>
          <RideList items={near} year="2027年" />
        </section>
      )}

      {far.length > 0 && (
        <section className="flex flex-col gap-4">
          <IconHeading icon="car" count={`${far.length}件`}>
            宮城・岐阜の試乗会
          </IconHeading>
          <p className="text-[15px] leading-[1.8] text-[#4B5563]">
            関東からは少し遠いですが、今季の日程が決まっている会です。
          </p>
          <RideList items={far} year="2027年" />
        </section>
      )}

      <section className="flex flex-col gap-4">
        <IconHeading icon="clock" count={`${LAST_SEASON.length}件`}>
          昨季（2026年）の試乗会
        </IconHeading>
        <p className="rounded-lg bg-[#FFF7ED] px-4 py-3 text-sm leading-[1.8] text-[#9A3412]">
          <strong>昨季の日程です。</strong>
          今季に開かれるかどうかと日程は、まだ確認できていません。時期と会場の目安にしてください。
        </p>
        <RideList items={LAST_SEASON} year="昨季 2026年" />
      </section>

      <Panel icon="gear" title="試乗会の持ち物と流れ" tone="mist">
        <BulletList>
          <li>
            <strong>ブーツとビンディングは自分のものを持っていく：</strong>
            借りられるのは板だけの会が多く、昨季の尾瀬岩鞍・川場・アルペンの会では持参が必要でした。
          </li>
          <li>
            <strong>身分証明書を忘れずに：</strong>
            受付で本人確認があります。昨季の尾瀬岩鞍では、住所と氏名が分かるものが必要でした。
          </li>
          <li>
            <strong>リフト券は別に買う：</strong>
            参加費にリフト券は含まれないのが普通です。料金は
            <Link href="/tickets" className="tlink font-semibold">
              リフト券の料金比較
            </Link>
            で確かめられます。
          </li>
          <li>
            <strong>1本30分ほどで返す：</strong>
            昨季の尾瀬岩鞍は1回30分程度が目安で、何度でも乗り換えられました。いちばん混むのは午前中です。
          </li>
          <li>
            <strong>18歳未満は保護者の同意書がいることがある：</strong>
            昨季の尾瀬岩鞍では必要でした。申し込みの前に確かめてください。
          </li>
        </BulletList>
      </Panel>

      <Panel icon="shop" title="乗ってみて気に入ったら">
        <p className="text-sm leading-[1.8] text-[#4B5563]">
          来季モデルは、試乗会やお店で早期予約を受け付けることがあります。相談できるお店は
          <Link href="/shops" className="tlink font-semibold">
            スノーボードショップ特集
          </Link>
          、買う前に借りて試すなら
          <Link href="/rental" className="tlink font-semibold">
            レンタル料金の比較
          </Link>
          を見てください。
        </p>
      </Panel>
    </GuidePage>
  );
}
