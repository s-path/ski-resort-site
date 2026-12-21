import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { GuidePage, ResortList } from "@/components/GuidePage";
import { IconHeading } from "@/components/IconHeading";
import { NearbyHotels } from "@/components/NearbyHotels";
import { BulletList, Panel } from "@/components/Panel";
import {
  otherStayGuides,
  STAY_GUIDES,
  STAY_SECTIONS,
  stayFeatures,
  stayGuideFor,
} from "@/data/stay-guides";
import { getResort } from "@/lib/resorts";
import { pageMetadata } from "@/lib/seo";
import { formatJaDate } from "@/lib/site";

export const revalidate = 21600;
export const dynamicParams = false;

export function generateStaticParams() {
  return STAY_GUIDES.map((g) => ({ id: g.resortId }));
}

type Params = { params: Promise<{ id: string }> };

const titleOf = (name: string, tail: string) =>
  `${name}の宿泊ガイド【2026-27】${tail}`;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { id } = await params;
  const r = getResort(id);
  const g = stayGuideFor(id);
  if (!r || !g) return {};
  return pageMetadata(
    `/resorts/${id}/stay`,
    titleOf(r.name, g.titleTail),
    `${r.name}に泊まりで行く人向けに、ゲレンデの近くの宿、宿泊者向けのリフト券、宿までの行き方、温泉、滑る以外の楽しみを公式サイトで確かめてまとめました。${g.summary}`,
  );
}

export default async function StayGuidePage({ params }: Params) {
  const { id } = await params;
  const r = getResort(id);
  const g = stayGuideFor(id);
  if (!r || !g) notFound();
  const others = otherStayGuides(id, (x) => getResort(x)?.prefecture);
  return (
    <GuidePage
      path={`/resorts/${id}/stay`}
      title={titleOf(r.name, g.titleTail)}
      lead={g.summary}
      items={[r]}
      crumbs={[{ label: r.name, href: `/resorts/${id}` }]}
      icon="hotel"
    >
      <section className="flex flex-col gap-4">
        <IconHeading icon="open">いまの営業状況</IconHeading>
        <ResortList items={[r]} />
      </section>

      {g.sections.map((s) => {
        const meta = STAY_SECTIONS[s.kind];
        return (
          <section key={s.kind} className="flex flex-col gap-4">
            <IconHeading icon={meta.icon}>{meta.heading}</IconHeading>
            <ul className="flex flex-col gap-3">
              {s.points.map((p) => (
                <li
                  key={p.title}
                  className="flex flex-col gap-2 rounded-xl border border-line bg-white p-5"
                >
                  <h3 className="text-base font-bold text-navy-950">
                    {p.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-ink">{p.text}</p>
                  <a
                    href={p.source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="self-start text-xs text-sub underline underline-offset-2 hover:text-navy-700"
                  >
                    出典：{p.source.label}
                    <span className="sr-only">（新しいタブで開く）</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        );
      })}

      <NearbyHotels resort={r} />

      {others.length > 0 && (
        <section className="flex flex-col gap-4">
          <IconHeading icon="hotel">ほかのスキー場の宿泊ガイド</IconHeading>
          <ul className="flex flex-col divide-y divide-line overflow-hidden rounded-xl border border-line bg-white">
            {others.map((o) => {
              const or = getResort(o.resortId);
              if (!or) return null;
              return (
                <li key={o.resortId}>
                  <Link
                    href={`/resorts/${o.resortId}/stay`}
                    className="flex flex-col gap-0.5 px-5 py-3.5 hover:bg-mist"
                  >
                    <span className="text-sm font-bold text-navy-950">
                      {or.name}（{or.prefecture}）
                    </span>
                    <span className="text-xs text-sub">
                      {stayFeatures(o).join("・")}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <Link href="/stay" className="tlink self-start text-sm font-semibold">
            泊まりで行きやすいスキー場の一覧を見る
          </Link>
        </section>
      )}

      <Panel icon="list" title="泊まりで行く前に" tone="mist">
        <BulletList>
          <li>
            リフト券の料金と早割、オープン日は
            <Link href={`/resorts/${id}`} className="tlink font-semibold">
              {r.name}のページ
            </Link>
            にまとめています。
          </li>
          <li>
            駅からのバスは
            <Link href="/shuttle" className="tlink font-semibold">
              シャトルバスがあるスキー場
            </Link>
            、夜も滑るなら
            <Link href="/night" className="tlink font-semibold">
              ナイター営業のスキー場
            </Link>
            で比べられます。
          </li>
          <li>
            宿泊の料金、プランの内容、送迎バスの時刻は変わることがあります。予約の前に公式サイトで確かめてください。
          </li>
        </BulletList>
      </Panel>

      <p className="text-[11px] leading-relaxed text-muted">
        {formatJaDate(g.checkedAt)}
        に公式サイトで確かめた内容です。料金と営業時間は変わりやすいため載せていません。
      </p>
    </GuidePage>
  );
}
