import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { GuidePage, ResortList } from "@/components/GuidePage";
import { Panel } from "@/components/Panel";
import { PrefMap } from "@/components/PrefMap";
import { areaPagesIn, areaPath } from "@/lib/area-pages";
import { PREF_PAGES, prefPage, resortsIn } from "@/lib/guides";

type Props = { params: Promise<{ pref: string }> };

export function generateStaticParams() {
  return PREF_PAGES.map((p) => ({ pref: p.slug }));
}

export const dynamicParams = false;

function texts(label: string, count: number) {
  return {
    title: `${label}のスキー場 オープン日・リフト券料金一覧【2026-27】`,
    description: `${label}県で関東から行けるスキー場${count}か所の2026-27シーズンのオープン日・営業状況・大人1日券の料金を一覧にしました。オープンが早い順に並べています。`,
  };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { pref } = await params;
  const p = prefPage(pref);
  if (!p) return {};
  const { title, description } = texts(p.label, resortsIn(p.prefecture).length);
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
  const { title, description } = texts(p.label, items.length);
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
      <ResortList items={items} />
      <PrefMap prefecture={p.prefecture} label={p.label} />
    </GuidePage>
  );
}
