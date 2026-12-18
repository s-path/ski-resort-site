import type { Metadata } from "next";
import Link from "next/link";
import {
  type FeatureKey,
  ResortExplorer,
  type SortKey,
} from "@/components/ResortExplorer";
import { DRIVE_SORT_STATIONS } from "@/lib/resort-filters";
import { AREA_GROUPS, type AreaKey, resorts } from "@/lib/resorts";

export const metadata: Metadata = {
  title: "関東から行けるスキー場を探す｜エリア・オープン日・設備で絞り込み",
  description: `群馬・新潟・長野など関東から行けるスキー場${resorts.length}か所を、エリア・ナイター・ゴンドラ・新幹線アクセスなどで絞り込み。オープンが早い順にも並べられます。`,
  // 絞り込み・並び替えのURLは一覧ページにまとめる
  alternates: { canonical: "/resorts" },
  openGraph: { url: "/resorts" },
};

const AREA_KEYS = new Set<string>(
  AREA_GROUPS.flatMap((g) => g.areas.map((a) => a.key)),
);
const FEATURE_KEYS = new Set<string>([
  "open",
  "night",
  "gondola",
  "kids",
  "spring",
  "shinkansen",
  "shuttle",
]);

type Props = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

function first(v: string | string[] | undefined): string | undefined {
  return Array.isArray(v) ? v[0] : v;
}

export default async function ResortsPage({ searchParams }: Props) {
  const sp = await searchParams;
  const area = first(sp.area);
  const q = first(sp.q);
  const f = first(sp.f);
  const sort = first(sp.sort);
  const initialSort: SortKey | undefined =
    sort === "opening" ||
    sort === "name" ||
    sort === "prefecture" ||
    sort === "drive" ||
    DRIVE_SORT_STATIONS.some((st) => sort === `drive-${st.id}`)
      ? (sort as SortKey)
      : undefined;
  // ?pref=新潟 で県を選んだ状態にする（掲載している県だけ受け付ける）
  const prefParam = first(sp.pref);
  const initialPref =
    prefParam && resorts.some((r) => r.prefecture === prefParam)
      ? prefParam
      : undefined;
  // ?f=night,kids のように複数の設備をカンマでつなげられる
  const features = (f ?? "")
    .split(",")
    .filter((k): k is FeatureKey => FEATURE_KEYS.has(k));

  return (
    <div className="mx-auto flex max-w-[1200px] flex-col gap-6 px-4 pb-16 pt-6 sm:gap-7 sm:px-6 sm:pb-[88px] sm:pt-10">
      <div className="reveal flex flex-col gap-2">
        <p className="text-[13px] text-sub">
          <Link href="/" className="tlink text-sub">
            トップ
          </Link>{" "}
          / スキー場を探す
        </p>
        <h1 className="text-[32px] font-bold text-navy-950">スキー場を探す</h1>
      </div>
      <ResortExplorer
        // 同じページ内でURLの条件だけが変わったとき（ヘッダーの「スキー場を探す」など）も、条件を読み直す
        key={JSON.stringify([area, q, f, sort, initialPref])}
        resorts={resorts}
        initialArea={
          area && AREA_KEYS.has(area) ? (area as AreaKey) : undefined
        }
        initialQuery={q}
        initialFeatures={features}
        initialSort={initialSort}
        initialPref={initialPref}
      />
    </div>
  );
}
