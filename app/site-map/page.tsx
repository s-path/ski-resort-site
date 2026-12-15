import type { Metadata } from "next";
import Link from "next/link";
import { GUIDE_LINKS } from "@/components/GuidePage";
import { Icon, IconTile } from "@/components/Icons";
import { areaPathFor } from "@/lib/area-pages";
import { PREF_PAGES } from "@/lib/guides";
import { AREA_GROUPS, resorts } from "@/lib/resorts";
import { STATION_PAGES, stationPath } from "@/lib/station-pages";
import { publishedVideos } from "@/lib/videos";

const title = "サイトマップ";
const description = `SNOWLINE 関東のすべてのページの一覧です。特集、県別ページ、スキー場${resorts.length}か所の詳細、動画まとめへ移動できます。`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/site-map" },
};

// 公開日を迎えた動画を載せるため、1時間ごとに作り直す
export const revalidate = 3600;

const MAIN = [
  { href: "/", label: "トップ" },
  { href: "/resorts", label: "スキー場を探す（条件で絞り込み）" },
  { href: "/open-status", label: "オープン状況" },
  { href: "/videos", label: "動画まとめ" },
  { href: "/tricks", label: "スノーボードの技の種類一覧" },
  { href: "/favorites", label: "お気に入り" },
  { href: "/privacy", label: "プライバシーポリシー" },
];

function Heading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="flex items-center gap-2.5 text-xl font-bold text-navy-950">
      {children}
    </h2>
  );
}

export default function SiteMapPage() {
  const guides = GUIDE_LINKS.filter((g) => !g.href.startsWith("/area/"));
  const videos = publishedVideos();
  return (
    <div className="mx-auto flex max-w-[1200px] flex-col gap-10 px-4 pb-16 pt-6 sm:px-6 sm:pb-[88px] sm:pt-10">
      <div className="flex flex-col gap-2">
        <p className="text-[13px] text-sub">
          <Link href="/" className="tlink text-sub">
            トップ
          </Link>{" "}
          / サイトマップ
        </p>
        <h1 className="text-[28px] font-bold text-navy-950 sm:text-[32px]">
          サイトマップ
        </h1>
      </div>

      <div className="grid gap-10 sm:grid-cols-3">
        <section className="flex flex-col gap-3">
          <Heading>
            <IconTile name="home" />
            メイン
          </Heading>
          <ul className="flex flex-col gap-1.5 text-sm">
            {MAIN.map((m) => (
              <li key={m.href}>
                <Link href={m.href} className="tlink text-navy-700">
                  {m.label}
                </Link>
              </li>
            ))}
          </ul>
        </section>
        <section className="flex flex-col gap-3">
          <Heading>
            <IconTile name="sparkle" />
            特集
          </Heading>
          <ul className="flex flex-col gap-1.5 text-sm">
            {guides.map((g) => (
              <li key={g.href}>
                <Link href={g.href} className="tlink text-navy-700">
                  {g.label}
                </Link>
              </li>
            ))}
          </ul>
        </section>
        <section className="flex flex-col gap-3">
          <Heading>
            <IconTile name="pin" />
            県別
          </Heading>
          <ul className="flex flex-col gap-1.5 text-sm">
            {PREF_PAGES.map((p) => (
              <li key={p.slug}>
                <Link href={`/area/${p.slug}`} className="tlink text-navy-700">
                  {p.label}のスキー場
                </Link>
              </li>
            ))}
          </ul>
          <Heading>
            <IconTile name="train" />
            駅別
          </Heading>
          <ul className="flex flex-col gap-1.5 text-sm">
            {STATION_PAGES.map((s) => (
              <li key={s.id}>
                <Link href={stationPath(s)} className="tlink text-navy-700">
                  {s.name}から行けるスキー場
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="flex flex-col gap-4">
        <Heading>
          <IconTile name="mountain" />
          スキー場（{resorts.length}か所）
        </Heading>
        {/* 段組みで詰めて並べる（エリアごとの件数の差で空白ができないように） */}
        <div className="gap-x-8 sm:columns-2 lg:columns-3">
          {AREA_GROUPS.flatMap((g) =>
            g.areas.map((a) => {
              const items = resorts.filter((r) => r.areaKey === a.key);
              if (items.length === 0) return null;
              return (
                <div
                  key={a.key}
                  className="mb-6 flex break-inside-avoid flex-col gap-1.5"
                >
                  <h3 className="flex items-center gap-1.5 text-sm font-bold text-navy-950">
                    <Icon name="pin" size={14} className="text-navy-700" />
                    {areaPathFor(a.key) ? (
                      <Link href={areaPathFor(a.key) ?? ""} className="tlink">
                        {g.label}・{a.label}
                      </Link>
                    ) : (
                      <>
                        {g.label}・{a.label}
                      </>
                    )}
                    <Link
                      href={`/resorts?area=${a.key}`}
                      className="tlink ml-1 text-xs font-normal text-sub"
                    >
                      {items.length}か所 →
                    </Link>
                  </h3>
                  <ul className="flex flex-col gap-1 text-[13px]">
                    {items.map((r) => (
                      <li key={r.id}>
                        <Link
                          href={`/resorts/${r.id}`}
                          className="tlink text-navy-700"
                        >
                          {r.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            }),
          )}
        </div>
      </section>

      {videos.length > 0 && (
        <section className="flex flex-col gap-3">
          <Heading>
            <IconTile name="play" />
            動画まとめ
          </Heading>
          <ul className="flex flex-col gap-1.5 text-sm">
            {videos.map((v) => (
              <li key={v.id}>
                <Link href={`/videos/${v.id}`} className="tlink text-navy-700">
                  {v.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
