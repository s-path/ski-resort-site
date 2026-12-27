import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { GuidePage, ResortList } from "@/components/GuidePage";
import { IconHeading } from "@/components/IconHeading";
import { Panel } from "@/components/Panel";
import { ResortFacts } from "@/components/ResortFacts";
import { SnowNearResort } from "@/components/SnowReport";
import { StayAreaLinks } from "@/components/StayAreaLinks";
import { getSnowReport } from "@/lib/amedas";
import {
  AREA_PAGES,
  type AreaFacts,
  areaFacts,
  areaPage,
  areaPagesIn,
  areaPath,
  resortsInArea,
} from "@/lib/area-pages";
import { yen } from "@/lib/drive";
import { trainRoutesFor } from "@/lib/trains";

type Props = { params: Promise<{ pref: string; area: string }> };

export function generateStaticParams() {
  return AREA_PAGES.map((a) => ({ pref: a.prefSlug, area: a.key }));
}

export const dynamicParams = false;

// 積雪（アメダス）とオープン状況を取り直すため、1時間ごとに作り直す
export const revalidate = 3600;

function texts(label: string, f: AreaFacts) {
  const parts = [
    `${label}エリアのスキー場${f.total}か所`,
    "2026-27シーズンのオープン日・営業状況・リフト券料金",
    f.train > 0 ? "電車での行き方" : undefined,
    f.school > 0 ? "スクール料金" : undefined,
  ].filter(Boolean);
  return {
    title: `${label}のスキー場一覧【2026-27】オープン日・リフト券・アクセス`,
    description: `${parts[0]}の${parts.slice(1).join("・")}をまとめました。ふもとの積雪、東京駅から車・電車で行く目安も。`,
  };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { pref, area } = await params;
  const a = areaPage(pref, area);
  if (!a) return {};
  const { title, description } = texts(
    a.label,
    areaFacts(resortsInArea(a.key)),
  );
  const path = areaPath(a);
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { url: path, title, description },
  };
}

function leadFor(label: string, f: AreaFacts) {
  const s: string[] = [
    `${label}エリアには、このサイトで扱うスキー場が${f.total}か所あります。`,
  ];
  if (f.open > 0) s.push(`いま営業中なのは${f.open}か所です。`);
  if (f.cheapest) {
    s.push(
      `大人1日券がいちばん安いのは${f.cheapest.resort.name}（${yen(f.cheapest.price)}〜、今季の料金）。`,
    );
  }
  const extra = [
    f.night > 0 && `ナイター営業${f.night}か所`,
    f.train > 0 && `電車とバスで行ける${f.train}か所`,
    f.livecam > 0 && `公式ライブカメラ${f.livecam}か所`,
  ].filter(Boolean);
  if (extra.length > 0) s.push(`${extra.join("、")}があります。`);
  return s.join("");
}

export default async function AreaDetailPage({ params }: Props) {
  const { pref, area } = await params;
  const a = areaPage(pref, area);
  if (!a) notFound();
  const items = resortsInArea(a.key);
  const facts = areaFacts(items);
  const { title } = texts(a.label, facts);
  const snow = await getSnowReport();
  const trainItems = items.filter((r) => trainRoutesFor(r.id).length > 0);
  const siblings = areaPagesIn(a.prefSlug).filter((x) => x.key !== a.key);
  const prefPath = `/area/${a.prefSlug}`;
  return (
    <GuidePage
      path={areaPath(a)}
      title={title}
      lead={leadFor(a.label, facts)}
      items={items}
      crumbs={[{ label: `${a.prefLabel}のスキー場`, href: prefPath }]}
      icon="pin"
    >
      <section className="flex flex-col gap-4">
        <IconHeading icon="mountain" count={`${items.length}か所`}>
          {a.label}のスキー場（オープンが早い順）
        </IconHeading>
        <ResortList items={items} note={(r) => <ResortFacts resort={r} />} />
        <p className="text-[11px] leading-relaxed text-muted">
          車の時間は地図をもとにした目安（渋滞・積雪を含まない）。電車の時間は新幹線のいちばん早い列車と、駅からのバス・徒歩の時間の合計で、乗り継ぎの待ち時間を含みません。
        </p>
      </section>

      <StayAreaLinks
        id="area-stay-heading"
        title={`${a.label}のスキー場に近い宿を探す`}
        lead={`${a.label}エリアのスキー場に近い宿です。泊まりで行くときや、朝いちばんから滑りたいときに使えます。`}
        resorts={items}
        rowLabel="このエリア"
        max={4}
      />

      <SnowNearResort report={snow} areaKey={a.key} />

      {trainItems.length > 0 && (
        <section className="flex flex-col gap-4">
          <IconHeading icon="train" count={`${trainItems.length}か所`}>
            車がなくても行けるスキー場
          </IconHeading>
          <p className="text-sm leading-[1.8] text-[#4B5563]">
            駅からシャトルバス・特急バス・急行バス・徒歩などで行けるスキー場です。ほかのエリアも含めた一覧は
            <Link href="/train" className="tlink font-semibold">
              電車で行けるスキー場
            </Link>
            にあります。
          </p>
          <ResortList
            items={trainItems}
            compact
            note={(r) => <ResortFacts resort={r} showDrive={false} />}
          />
        </section>
      )}

      <Panel icon="pin" title={`${a.prefLabel}のほかのエリア`}>
        <div className="flex flex-wrap gap-2">
          <Link
            href={prefPath}
            className="chip inline-flex min-h-9 items-center rounded-lg border border-line bg-white px-3 text-[13px] font-semibold text-navy-700"
          >
            {a.prefLabel}のスキー場すべて
          </Link>
          {siblings.map((s) => (
            <Link
              key={s.key}
              href={areaPath(s)}
              className="chip inline-flex min-h-9 items-center rounded-lg border border-line bg-white px-3 text-[13px] font-semibold text-navy-700"
            >
              {s.label}
            </Link>
          ))}
        </div>
      </Panel>
    </GuidePage>
  );
}
