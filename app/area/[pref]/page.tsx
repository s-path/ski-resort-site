import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { GuidePage, ResortList } from "@/components/GuidePage";
import { IconHeading } from "@/components/IconHeading";
import { Panel } from "@/components/Panel";
import { PrefMap } from "@/components/PrefMap";
import { StayAreaLinks } from "@/components/StayAreaLinks";
import { areaPagesIn, areaPath } from "@/lib/area-pages";
import { PREF_PAGES, prefPage, resortsIn } from "@/lib/guides";
import {
  formatShortDate,
  isPostponed,
  openThisWeekend,
  type Resort,
  statusOn,
  weekendDays,
} from "@/lib/resorts";
import { todayInTokyo } from "@/lib/site";

type Props = { params: Promise<{ pref: string }> };

export function generateStaticParams() {
  return PREF_PAGES.map((p) => ({ pref: p.slug }));
}

export const dynamicParams = false;

type Group = { id: string; heading: string; items: Resort[] };

/** 営業状況ごとに分ける（それぞれオープンが早い順のまま） */
function groupsOf(items: Resort[]): Group[] {
  const upcoming = (r: Resort) => r.status === "planned" && !isPostponed(r);
  return [
    {
      id: "open",
      heading: "営業中のスキー場",
      items: items.filter((r) => r.status === "open"),
    },
    {
      id: "paused",
      heading: "一時休業中のスキー場",
      items: items.filter((r) => r.status === "paused"),
    },
    {
      id: "planned",
      heading: "これからオープンするスキー場",
      items: items.filter(upcoming),
    },
    {
      id: "postponed",
      heading: "オープン延期・日程未定のスキー場",
      items: items.filter((r) => r.status === "planned" && isPostponed(r)),
    },
    {
      id: "closed",
      heading: "営業休止中のスキー場",
      items: items.filter((r) => r.status === "closed"),
    },
  ].filter((g) => g.items.length > 0);
}

function texts(label: string, items: Resort[]) {
  const open = items.filter((r) => r.status === "open").length;
  const planned = items.filter(
    (r) => r.status === "planned" && !isPostponed(r),
  ).length;
  const now = open > 0 ? `営業中${open}か所` : "オープン日";
  return {
    title: `${label}県のスキー場 オープン日一覧【2026-27】${now}・リフト券料金`,
    description: `${label}県で関東から行けるスキー場${items.length}か所の2026-27シーズンのオープン日・営業状況・大人1日券の料金を一覧にしました。いま営業中は${open}か所、これからオープン予定は${planned}か所。営業中・休業中・オープン予定に分けて、オープンが早い順に並べています。`,
  };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { pref } = await params;
  const p = prefPage(pref);
  if (!p) return {};
  const { title, description } = texts(p.label, resortsIn(p.prefecture));
  const path = `/area/${p.slug}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { url: path, title, description },
  };
}

// オープン予定日の朝に公式で確かめた結果がすぐ出るよう、1時間ごとに作り直す
export const revalidate = 3600;

export default async function AreaPage({ params }: Props) {
  const { pref } = await params;
  const p = prefPage(pref);
  if (!p) notFound();
  const items = resortsIn(p.prefecture);
  const { title, description } = texts(p.label, items);
  return (
    <GuidePage
      path={`/area/${p.slug}`}
      title={title}
      lead={description}
      items={items}
    >
      <AtAGlance items={items} label={p.label} />
      {areaPagesIn(p.slug).length > 0 && (
        <Panel icon="pin" title="エリアで見る">
          <div className="flex flex-wrap gap-2">
            {areaPagesIn(p.slug).map((a) => (
              <Link
                key={a.key}
                href={areaPath(a)}
                className="chip inline-flex min-h-9 items-center rounded-lg border border-line bg-white px-3 text-[13px] font-semibold text-navy-700"
              >
                {a.label}
              </Link>
            ))}
          </div>
        </Panel>
      )}
      {groupsOf(items).map((g) => (
        <section
          key={g.id}
          id={g.id}
          className="flex scroll-mt-4 flex-col gap-4"
        >
          <IconHeading icon="calendar" count={`${g.items.length}か所`}>
            {g.heading}
          </IconHeading>
          <ResortList items={g.items} />
        </section>
      ))}
      <StayAreaLinks
        id="pref-stay-heading"
        title={`${p.label}県のスキー場に近い宿を探す`}
        lead={`${p.label}県のスキー場があるエリアごとの宿です。泊まりで行くときや、朝いちばんから滑りたいときに使えます。`}
        resorts={items}
        rowLabel="このエリア"
        max={8}
      />
      <PrefMap prefecture={p.prefecture} label={p.label} />
    </GuidePage>
  );
}

/** ページの上で「いま滑れる所」「今週末に滑れる所」をひと目で見せる（下の一覧へ飛べる） */
function AtAGlance({ items, label }: { items: Resort[]; label: string }) {
  const today = todayInTokyo();
  const [sat, sun] = weekendDays(today);
  const weekend = openThisWeekend(items, today);
  const groups = groupsOf(items);
  return (
    <Panel icon="open" title={`${label}県でいま・今週末に滑れるスキー場`}>
      <div className="flex flex-col gap-3">
        {weekend.length > 0 ? (
          <ul className="flex flex-wrap gap-1.5">
            {weekend.map((r) => {
              const now = r.status === "open";
              const note = now
                ? null
                : statusOn(r, sat) === "open"
                  ? r.openingDate && r.openingDate > today
                    ? `${formatShortDate(r.openingDate)} OPEN`
                    : "再開"
                  : `${formatShortDate(sun)}のみ`;
              return (
                <li key={r.id}>
                  <Link
                    href={`/resorts/${r.id}`}
                    className="inline-flex items-center gap-1 rounded-full border border-line bg-white px-3 py-1 text-[13px] font-semibold text-navy-950 hover:border-navy-700"
                  >
                    {r.name}
                    {note && (
                      <span className="shrink-0 whitespace-nowrap rounded-full bg-[#FEF9C3] px-1.5 text-[10px] font-bold text-[#713F12]">
                        {note}
                      </span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        ) : (
          <p className="text-sm text-sub">
            今週末（{formatShortDate(sat)}・{formatShortDate(sun)}
            ）に営業予定のスキー場はまだありません。
          </p>
        )}
        <p className="flex flex-wrap gap-x-4 gap-y-1 text-[13px]">
          {groups.map((g) => (
            <a key={g.id} href={`#${g.id}`} className="tlink text-navy-700">
              {g.heading.replace(/(の|する)?スキー場$/, "")}（{g.items.length}
              ）↓
            </a>
          ))}
        </p>
      </div>
    </Panel>
  );
}
