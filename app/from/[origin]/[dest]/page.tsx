import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ExternalIcon } from "@/components/Badges";
import { GuidePage, ResortList } from "@/components/GuidePage";
import { IconHeading } from "@/components/IconHeading";
import { BulletList, Panel } from "@/components/Panel";
import { ETC_DISCOUNTS } from "@/components/resort/DriveSection";
import { DRIVE_MADE_AT, driveFrom, formatMinutes, yen } from "@/lib/drive";
import {
  FROM_ROUTES,
  type FromRoute,
  fromRouteLabel,
  fromRoutePath,
  getFromRoute,
} from "@/lib/from-routes";
import { type Resort, resorts } from "@/lib/resorts";
import { pageMetadata } from "@/lib/seo";
import { formatJaDate } from "@/lib/site";

// オープン予定日を過ぎたら「営業中」に切り替わるよう、6時間ごとに作り直す
export const revalidate = 21600;
export const dynamicParams = false;

export function generateStaticParams() {
  return FROM_ROUTES.map((r) => ({ origin: r.origin, dest: r.dest }));
}

type Params = { params: Promise<{ origin: string; dest: string }> };

function titleFor(r: FromRoute) {
  // 「東京から行きやすい…東京から」と同じ言葉が並ばないよう、県名と同じときは駅名のまま出す
  const city = r.stationName.replace(/駅$/, "");
  const start = city === r.originLabel ? r.stationName : city;
  return `${r.originLabel}から行きやすい${r.prefecture}のスキー場【2026-27】${start}から車で近い順`;
}

function descriptionFor(r: FromRoute) {
  const also = r.alsoFrom.map((a) => a.stationName).join("・");
  return `${r.originLabel}から行きやすい${r.prefecture}のスキー場を、${r.stationName}から車で行く所要時間の目安が短い順にまとめました。${also ? `${also}からの時間、` : ""}降りるIC・土日祝の高速代（往復）・いまの営業状況・リフト券の料金を並べて比べられます。`;
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { origin, dest } = await params;
  const route = getFromRoute(origin, dest);
  if (!route) return {};
  return pageMetadata(
    fromRoutePath(route),
    titleFor(route),
    descriptionFor(route),
  );
}

type Row = {
  resort: Resort;
  minutes: number;
  drive: NonNullable<ReturnType<typeof driveFrom>>;
  /** ほかの出発地からの時間（分） */
  also: { stationName: string; minutes: number }[];
};

function rows(route: FromRoute): Row[] {
  return resorts
    .filter((r) => r.prefecture === route.prefecture && r.status !== "closed")
    .flatMap((r) => {
      const drive = driveFrom(r, route.stationId);
      if (!drive) return [];
      if (route.maxMinutes && drive.minutes > route.maxMinutes) return [];
      const also = route.alsoFrom.flatMap((a) => {
        const d = driveFrom(r, a.stationId);
        return d ? [{ stationName: a.stationName, minutes: d.minutes }] : [];
      });
      return [{ resort: r, minutes: drive.minutes, drive, also }];
    })
    .sort(
      (a, b) =>
        a.minutes - b.minutes ||
        a.resort.name.localeCompare(b.resort.name, "ja"),
    );
}

/** 「2時間30分以内」「2時間30分〜2時間45分」「2時間45分より遠い」のような区切りの見出し */
function bandHeading(bands: number[], i: number) {
  if (i === 0) return `${formatMinutes(bands[0])}以内`;
  if (i < bands.length)
    return `${formatMinutes(bands[i - 1])}〜${formatMinutes(bands[i])}`;
  return `${formatMinutes(bands[bands.length - 1])}より遠い`;
}

function noteFor(list: Row[], stationName: string) {
  return (r: Resort) => {
    const row = list.find((x) => x.resort.id === r.id);
    if (!row) return null;
    const h = row.drive.estimate.highway;
    return (
      <span className="flex flex-col gap-0.5">
        <span>
          <span className="font-bold text-navy-950">
            {stationName}から約{formatMinutes(row.minutes)}
          </span>
          {h ? `（${h.exit}で降りる）` : "（一般道）"}
        </span>
        {row.also.length > 0 && (
          <span className="text-xs text-[#4B5563]">
            {row.also
              .map((a) => `${a.stationName} 約${formatMinutes(a.minutes)}`)
              .join("・")}
          </span>
        )}
        {h && (
          <span className="text-xs text-sub">
            土日祝の高速代 往復約{yen(h.tollWeekend * 2)}（{stationName}発）
          </span>
        )}
      </span>
    );
  };
}

export default async function FromRoutePage({ params }: Params) {
  const { origin, dest } = await params;
  const route = getFromRoute(origin, dest);
  if (!route) notFound();
  const path = fromRoutePath(route);
  const all = rows(route);
  const groups = [...route.bands, Number.POSITIVE_INFINITY]
    .map((max, i) => ({
      heading: bandHeading(route.bands, i),
      items: all.filter(
        (x) => x.minutes <= max && (i === 0 || x.minutes > route.bands[i - 1]),
      ),
    }))
    .filter((g) => g.items.length > 0);
  const nearest = all[0];
  const openNow = all.filter((x) => x.resort.status === "open");
  const scope = route.maxMinutes
    ? `のうち、${route.stationName}から${formatMinutes(route.maxMinutes)}以内の${all.length}か所`
    : `${all.length}か所`;
  const alsoNames = route.alsoFrom.map((a) => a.stationName).join("・");
  const lead = `${route.originLabel}から車で行きやすい${route.prefecture}のスキー場${scope}を、${route.stationName}からの所要時間の目安が短い順に並べました。${alsoNames ? `${alsoNames}からの時間も出しています。` : ""}${nearest ? `いちばん近いのは${nearest.resort.name}（約${formatMinutes(nearest.minutes)}）で、` : ""}多くは${route.highway}を使います。${openNow.length > 0 ? `いま営業中なのは${openNow.length}か所です。` : "いま営業中のスキー場はありません。"}時間は渋滞や雪道を含まない目安なので、土日の朝夕は1〜2時間ほど余裕をみてください。`;
  return (
    <GuidePage
      path={path}
      title={titleFor(route)}
      lead={lead}
      items={all.map((x) => x.resort)}
      crumbs={[
        {
          label: `${route.prefecture}のスキー場`,
          href: `/area/${route.dest}`,
        },
      ]}
      icon="car"
    >
      {openNow.length > 0 && (
        <Panel
          icon="open"
          title={`いま滑れる${route.prefecture}のスキー場（${route.stationName}から近い順）`}
          tone="mist"
        >
          <ul className="flex flex-col gap-1.5 text-sm">
            {openNow.map((x) => (
              <li
                key={x.resort.id}
                className="flex flex-wrap items-baseline gap-x-2"
              >
                <Link
                  href={`/resorts/${x.resort.id}`}
                  className="tlink font-semibold text-navy-700"
                >
                  {x.resort.name}
                </Link>
                <span className="text-[#4B5563]">
                  約{formatMinutes(x.minutes)}
                </span>
              </li>
            ))}
          </ul>
          <p className="text-xs text-sub">
            営業状況は公式サイトで確かめた内容です。雪不足で変わることがあるので、出かける前に公式サイトでも確かめてください。
          </p>
        </Panel>
      )}

      {groups.map((g) => (
        <section key={g.heading} className="flex flex-col gap-4">
          <IconHeading icon="car" count={`${g.items.length}か所`}>
            {route.stationName}から{g.heading}
          </IconHeading>
          <ResortList
            items={g.items.map((x) => x.resort)}
            note={noteFor(g.items, route.stationName)}
          />
        </section>
      ))}

      <Panel
        icon="sparkle"
        title={`${route.originLabel}から${route.prefecture}へ行くときのコツ`}
        tone="mist"
      >
        <BulletList>
          {route.tips.map((t) => (
            <li key={t}>{t}</li>
          ))}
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

      <Panel icon="train" title="車がないときは">
        <p className="text-sm leading-[1.8] text-[#4B5563]">
          {route.train}
          駅からの行き方は
          <Link href="/train" className="tlink font-semibold">
            電車で行けるスキー場
          </Link>
          と
          <Link href="/shuttle" className="tlink font-semibold">
            シャトルバスで行けるスキー場
          </Link>
          にまとめています。
        </p>
      </Panel>

      <Panel icon="pin" title="あわせて見る">
        <BulletList>
          <li>
            <Link href={`/area/${route.dest}`} className="tlink font-semibold">
              {route.prefecture}のスキー場一覧
            </Link>
            ：オープン日とリフト券の料金をエリアごとに見られます。
          </li>
          {FROM_ROUTES.filter(
            (r) => r.origin === route.origin && r.dest !== route.dest,
          ).map((r) => (
            <li key={r.dest}>
              <Link href={fromRoutePath(r)} className="tlink font-semibold">
                {fromRouteLabel(r)}
              </Link>
            </li>
          ))}
          <li>
            <Link href="/cost" className="tlink font-semibold">
              スキー・スノボ1日の費用（総額で比較）
            </Link>
            ：リフト券と往復の高速代を足した額で比べられます。
          </li>
          <li>
            <Link href="/near-tokyo" className="tlink font-semibold">
              関東から日帰りできるスキー場
            </Link>
            ：東京駅から近い順の一覧です。
          </li>
        </BulletList>
      </Panel>

      <p className="text-xs leading-[1.7] text-sub">
        所要時間・高速料金は、地図をもとにした概算（
        {formatJaDate(DRIVE_MADE_AT)}
        作成）で、{route.stationName}
        を起点にしています
        {alsoNames && `（${alsoNames}からの時間は2026年12月19日に追加）`}
        。渋滞・積雪・チェーン規制は含みません。高速料金はETC・普通車です。各スキー場のページに、主要駅からの目安とGoogleマップの道のりへのリンクがあります。
      </p>
    </GuidePage>
  );
}
