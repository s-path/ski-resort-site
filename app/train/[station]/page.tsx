import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { GuidePage, ResortList } from "@/components/GuidePage";
import { IconHeading } from "@/components/IconHeading";
import { Panel } from "@/components/Panel";
import { FaqSection } from "@/components/resort/FaqSection";
import { legLabel } from "@/components/resort/TrainSection";
import { StayAreaLinks } from "@/components/StayAreaLinks";
import { AREA_GROUPS } from "@/data/areas";
import type { TrainStation } from "@/data/trains";
import { areaPathFor } from "@/lib/area-pages";
import type { Resort } from "@/lib/resorts";
import { formatJaDate } from "@/lib/site";
import {
  durationFrom,
  freeNames,
  guestShuttleResorts,
  noReservationNames,
  STATION_PAGES,
  type StationResort,
  type StationRow,
  stationFaqs,
  stationPage,
  stationPath,
  stationResorts,
  stationRows,
  stationWays,
} from "@/lib/station-pages";
import { formatTrainMinutes, JR_CHECKED, JR_TIMETABLE } from "@/lib/trains";

type Props = { params: Promise<{ station: string }> };

export function generateStaticParams() {
  return STATION_PAGES.map((s) => ({ station: s.id }));
}

export const dynamicParams = false;

export const revalidate = 21600;

function texts(st: TrainStation, count: number) {
  const ways = stationWays(stationRows(st));
  // 日帰りで乗れるシャトルバスのない駅（長野駅）は「直通バス」と書く
  const bus = ways.includes("シャトルバス") ? "シャトルバス" : "直通バス";
  return {
    title: `${st.name}から行けるスキー場${count}か所【2026-27】${bus}・所要時間`,
    description: `${st.name}から${ways}で行けるスキー場${count}か所を、駅からの時間が短い順にまとめました。運賃・予約の要否・運行期間の早見表${st.fromTokyo !== undefined ? "と、東京駅からの最速の所要時間も" : "つき"}。行き方は各スキー場・バス会社の公式サイトで確認。`,
  };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { station } = await params;
  const st = stationPage(station);
  if (!st) return {};
  const { title, description } = texts(st, stationResorts(st).length);
  const path = stationPath(st);
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { url: path, title, description },
  };
}

function Note({ x, st }: { x: StationResort; st: TrainStation }) {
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
              シャトルバス
              {durationFrom(s, st) ? `で${durationFrom(s, st)}` : ""}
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

/** 早見表。スマホでは運賃と予約を行き方の下に入れる */
function RowsTable({ name, rows }: { name: string; rows: StationRow[] }) {
  return (
    <div className="overflow-hidden rounded-xl border border-line">
      <table className="w-full text-sm">
        <caption className="sr-only">
          {name}から行けるスキー場の行き方・運賃・予約（駅から近い順）
        </caption>
        <thead className="bg-mist text-left text-xs text-sub">
          <tr>
            <th scope="col" className="px-4 py-3 font-medium">
              スキー場
            </th>
            <th scope="col" className="px-4 py-3 font-medium">
              行き方
            </th>
            <th
              scope="col"
              className="hidden whitespace-nowrap px-4 py-3 font-medium sm:table-cell"
            >
              運賃
            </th>
            <th
              scope="col"
              className="hidden whitespace-nowrap px-4 py-3 font-medium sm:table-cell"
            >
              予約
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {rows.map((r) => (
            <tr key={r.key} className="align-top">
              <th scope="row" className="px-4 py-3 text-left font-semibold">
                <Link
                  href={`/resorts/${r.resort.id}`}
                  className="tlink text-navy-950"
                >
                  {r.resort.name}
                </Link>
              </th>
              <td className="px-4 py-3">
                <span className="flex flex-col gap-1">
                  <span className="font-semibold text-navy-950">{r.way}</span>
                  {(r.fare || r.reservation) && (
                    <span className="text-xs text-[#4B5563] sm:hidden">
                      {[r.fare, r.reservation].filter(Boolean).join("・")}
                    </span>
                  )}
                  {r.schedule && (
                    <span className="text-xs leading-relaxed text-sub">
                      {r.schedule}
                    </span>
                  )}
                  {r.from && (
                    <span className="text-xs leading-relaxed text-sub">
                      乗り場：{r.from}
                    </span>
                  )}
                  {r.unverified && (
                    <span className="text-xs font-semibold text-sub">
                      今季の運行か未確認
                    </span>
                  )}
                  <a
                    href={r.source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tlink self-start text-xs text-navy-700"
                  >
                    {r.source.label}
                    <span className="sr-only">（新しいタブで開く）</span>
                  </a>
                </span>
              </td>
              <td className="hidden px-4 py-3 sm:table-cell">
                {r.fare ?? "—"}
              </td>
              <td className="hidden whitespace-nowrap px-4 py-3 sm:table-cell">
                {r.reservation ?? "—"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default async function StationPage({ params }: Props) {
  const { station } = await params;
  const st = stationPage(station);
  if (!st) notFound();
  const list = stationResorts(st);
  const items = list.map((x) => x.resort);
  const { title } = texts(st, list.length);
  const nearest = list.find((x) => x.route);
  const rows = stationRows(st);
  const free = freeNames(rows);
  const easy = noReservationNames(rows);
  const guests = guestShuttleResorts(st);
  // 行き方ごとに確かめた日が違うので、いちばん古い日を出す
  const checkedAt = rows.map((r) => r.checkedAt).sort()[0];
  const lead = [
    st.fromTokyo !== undefined
      ? `${st.name}は東京駅から${st.line}で最速${st.fromTokyo}分（土曜休日ダイヤ）。`
      : `${st.name}は${st.access ?? "在来線の駅で、新幹線の駅から乗り換えて行きます"}。`,
    `駅から${stationWays(rows)}で行けるスキー場は${list.length}か所です。`,
    nearest?.route
      ? `駅からいちばん近いのは${nearest.resort.name}（${legLabel(nearest.route)}）。`
      : "",
    free.length > 0 ? `無料のバスで行けるのは${free.length}か所です。` : "",
    easy.length > 0 ? `${easy.length}か所は予約なしで乗れます。` : "",
    "運行日や時刻は時期で変わるので、乗る前に公式サイトで時刻表を確かめてください。",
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
        <IconHeading icon="clock">
          {st.name}からの行き方・運賃・予約の早見表
        </IconHeading>
        <RowsTable name={st.name} rows={rows} />
        <p className="text-[11px] leading-relaxed text-muted">
          各スキー場・バス会社・自治体の公式サイトで確認（いちばん古い確認日：
          {formatJaDate(checkedAt)}
          ）。「—」は、便によって違うか、公式サイトで確かめられていない項目です。
          {guests.length > 0 &&
            `${guests.map((r) => r.name).join("、")}の送迎バスは宿泊者専用のため、表に入れていません。`}
        </p>
      </section>

      <section className="flex flex-col gap-4">
        <IconHeading icon="bus" count={`${list.length}か所`}>
          {st.name}から行けるスキー場（駅から近い順）
        </IconHeading>
        <ResortList
          items={items}
          note={(r) => {
            const x = list.find((y) => y.resort.id === r.id);
            return x ? <Note x={x} st={st} /> : null;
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

      <FaqSection faqs={stationFaqs(st)} />

      <StayAreaLinks
        id="station-stay-heading"
        title={`${st.name}から行けるスキー場の近くの宿を探す`}
        lead="朝いちばんのバスに間に合わないときや、2日続けて滑りたいときは、スキー場の近くに泊まるとラクです。"
        resorts={items}
        rowLabel="この駅から"
        max={4}
      />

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
