import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { GuidePage, ResortList } from "@/components/GuidePage";
import { IconHeading } from "@/components/IconHeading";
import { Panel } from "@/components/Panel";
import { PrefMap } from "@/components/PrefMap";
import { areaPagesIn, areaPath } from "@/lib/area-pages";
import { PREF_PAGES, prefPage, resortsIn } from "@/lib/guides";
import { isPostponed, type Resort } from "@/lib/resorts";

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
      heading: "今季は営業休止のスキー場",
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

// オープン予定日を過ぎたら「営業中」に切り替わるよう、6時間ごとに作り直す
export const revalidate = 21600;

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
        <section key={g.id} className="flex flex-col gap-4">
          <IconHeading icon="calendar" count={`${g.items.length}か所`}>
            {g.heading}
          </IconHeading>
          <ResortList items={g.items} />
        </section>
      ))}
      <PrefMap prefecture={p.prefecture} label={p.label} />
    </GuidePage>
  );
}
