import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { GuidePage, ResortList } from "@/components/GuidePage";
import { IconHeading } from "@/components/IconHeading";
import { Panel } from "@/components/Panel";
import { legLabel } from "@/components/resort/TrainSection";
import { AREA_GROUPS } from "@/data/areas";
import { areaPathFor } from "@/lib/area-pages";
import type { Resort } from "@/lib/resorts";
import { formatJaDate } from "@/lib/site";
import {
  STATION_PAGES,
  type StationResort,
  stationPage,
  stationPath,
  stationResorts,
} from "@/lib/station-pages";
import { formatTrainMinutes, JR_CHECKED, JR_TIMETABLE } from "@/lib/trains";

type Props = { params: Promise<{ station: string }> };

export function generateStaticParams() {
  return STATION_PAGES.map((s) => ({ station: s.id }));
}

export const dynamicParams = false;

export const revalidate = 21600;

function texts(name: string, count: number) {
  return {
    title: `${name}から行けるスキー場${count}か所【2026-27】シャトルバス・所要時間`,
    description: `${name}からシャトルバス・特急バス・徒歩で行けるスキー場${count}か所を、駅からの時間が短い順にまとめました。運賃・予約の要否と、東京駅からの最速の所要時間も。行き方は各スキー場・バス会社の公式サイトで確認。`,
  };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { station } = await params;
  const st = stationPage(station);
  if (!st) return {};
  const { title, description } = texts(st.name, stationResorts(st).length);
  const path = stationPath(st);
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { url: path, title, description },
  };
}

function Note({ x }: { x: StationResort }) {
  const r = x.route;
  if (r) {
    return (
      <span className="flex flex-col gap-0.5">
        <span>
          <strong className="font-bold text-navy-950">
            駅から{legLabel(r)}
          </strong>
          {r.total !== undefined &&
            `（東京駅から最速 約${formatTrainMinutes(r.total)}）`}
        </span>
        {(r.fare || r.reservation) && (
          <span className="text-xs text-sub">
            {[r.fare, r.reservation].filter(Boolean).join("・")}
          </span>
        )}
        {r.note && <span className="text-xs text-sub">{r.note}</span>}
      </span>
    );
  }
  return (
    <span className="flex flex-col gap-0.5">
      {x.shuttles.map((s) => (
        <span key={s.from} className="flex flex-col gap-0.5">
          <span>
            <strong className="font-bold text-navy-950">
              シャトルバス{s.duration ? `で${s.duration}` : ""}
            </strong>
            （{s.from}から）
          </span>
          <span className="text-xs text-sub">
            {[s.fare, s.reservation, s.schedule].filter(Boolean).join("・")}
            {s.season === "unverified" && "・今季分か未確認"}
          </span>
        </span>
      ))}
    </span>
  );
}

function areaLabel(r: Resort) {
  for (const g of AREA_GROUPS) {
    const a = g.areas.find((x) => x.key === r.areaKey);
    if (a) return a.label;
  }
  return undefined;
}

export default async function StationPage({ params }: Props) {
  const { station } = await params;
  const st = stationPage(station);
  if (!st) notFound();
  const list = stationResorts(st);
  const items = list.map((x) => x.resort);
  const { title } = texts(st.name, list.length);
  const nearest = list.find((x) => x.route);
  const lead = [
    st.fromTokyo !== undefined
      ? `${st.name}は東京駅から${st.line}で最速${st.fromTokyo}分（土曜休日ダイヤ）。`
      : `${st.name}は在来線の駅で、新幹線の駅から乗り換えて行きます。`,
    `駅からシャトルバス・特急バス・徒歩で行けるスキー場は${list.length}か所です。`,
    nearest
      ? `駅からいちばん近いのは${nearest.resort.name}（${legLabel(nearest.route as NonNullable<StationResort["route"]>)}）。`
      : "",
    "予約制のバスや、運行日の限られるバスがあるので、乗る前に各スキー場の公式サイトで時刻表を確かめてください。",
  ].join("");
  // 同じ駅から行けるスキー場のエリア（エリアのページがあるものだけ）
  const areas = [
    ...new Map(
      items.flatMap((r) => {
        const href = areaPathFor(r.areaKey);
        const label = areaLabel(r);
        return href && label ? [[href, label] as const] : [];
      }),
    ),
  ];
  const others = STATION_PAGES.filter((s) => s.id !== st.id);
  return (
    <GuidePage
      path={stationPath(st)}
      title={title}
      lead={lead}
      items={items}
      crumbs={[{ label: "電車で行けるスキー場", href: "/train" }]}
      icon="train"
    >
      <section className="flex flex-col gap-4">
        <IconHeading icon="bus" count={`${list.length}か所`}>
          {st.name}から行けるスキー場（駅から近い順）
        </IconHeading>
        <ResortList
          items={items}
          note={(r) => {
            const x = list.find((y) => y.resort.id === r.id);
            return x ? <Note x={x} /> : null;
          }}
        />
        <p className="text-[11px] leading-relaxed text-muted">
          駅からの行き方は各スキー場・バス会社の公式サイトで確認。
          {st.fromTokyo !== undefined && (
            <>
              新幹線の時間は
              <a
                href={JR_TIMETABLE.url}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2"
              >
                {JR_TIMETABLE.label}
              </a>
              のいちばん早い列車（{formatJaDate(JR_CHECKED)}
              確認）で、合計には乗り継ぎの待ち時間を含みません。
            </>
          )}
        </p>
      </section>

      {areas.length > 0 && (
        <Panel icon="pin" title="このあたりのエリア">
          <div className="flex flex-wrap gap-2">
            {areas.map(([href, label]) => (
              <Link
                key={href}
                href={href}
                className="chip inline-flex min-h-9 items-center rounded-lg border border-line bg-white px-3 text-[13px] font-semibold text-navy-700"
              >
                {label}のスキー場
              </Link>
            ))}
          </div>
        </Panel>
      )}

      <Panel icon="train" title="ほかの駅から行けるスキー場">
        <div className="flex flex-wrap gap-2">
          {others.map((s) => (
            <Link
              key={s.id}
              href={stationPath(s)}
              className="chip inline-flex min-h-9 items-center rounded-lg border border-line bg-white px-3 text-[13px] font-semibold text-navy-700"
            >
              {s.name}
            </Link>
          ))}
          <Link
            href="/shuttle"
            className="chip inline-flex min-h-9 items-center rounded-lg border border-line bg-white px-3 text-[13px] font-semibold text-navy-700"
          >
            シャトルバスで行けるスキー場
          </Link>
        </div>
      </Panel>
    </GuidePage>
  );
}
