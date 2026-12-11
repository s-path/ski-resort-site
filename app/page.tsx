import type { Metadata } from "next";
import Link from "next/link";
import { AreaTabs } from "@/components/AreaTabs";
import { PrefChip } from "@/components/Badges";
import { Chevron } from "@/components/Chevron";
import { Icon, type IconName, IconTile } from "@/components/Icons";
import { OpenStatus } from "@/components/OpenStatus";
import { RotatingPlace } from "@/components/RotatingPlace";
import { ShortVideoCard } from "@/components/ShortVideoCard";
import { Snowfall } from "@/components/Snowfall";
import { SnowAreas } from "@/components/SnowReport";
import { TrickMarquee } from "@/components/TrickMarquee";
import { getSnowReport } from "@/lib/amedas";
import { nightsByClosing } from "@/lib/night";
import { getResort, resorts } from "@/lib/resorts";
import { jsonLdString } from "@/lib/seo";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";
import { publishedVideos } from "@/lib/videos";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const WEBSITE_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME,
  url: SITE_URL,
  description: SITE_DESCRIPTION,
  inLanguage: "ja",
  potentialAction: {
    "@type": "SearchAction",
    target: `${SITE_URL}/resorts?q={search_term_string}`,
    "query-input": "required name=search_term_string",
  },
};

const QUICK: { key: string; label: string; icon: IconName }[] = [
  { key: "open", label: "営業中", icon: "open" },
  { key: "night", label: "ナイターあり", icon: "moon" },
  { key: "spring", label: "春スキー", icon: "sun" },
  { key: "shinkansen", label: "新幹線で行ける", icon: "train" },
  { key: "kids", label: "キッズパーク", icon: "kids" },
];

// 積雪（アメダス）を1時間ごとに取り直す
export const revalidate = 3600;

export default async function Home() {
  const videos = publishedVideos();
  const nights = nightsByClosing().flatMap((n) => {
    const r = getResort(n.id);
    return r ? [{ n, r }] : [];
  });
  const snow = await getSnowReport();
  return (
    <>
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: 自前の定数をエスケープして埋め込む構造化データ
        dangerouslySetInnerHTML={{ __html: jsonLdString(WEBSITE_JSON_LD) }}
      />
      <section className="hero-bg relative overflow-hidden border-b border-line">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(246,247,249,0.94) 0%, rgba(246,247,249,0.82) 44%, rgba(246,247,249,0.1) 62%, rgba(246,247,249,0) 100%)",
          }}
        />
        <Snowfall />

        <div className="reveal relative mx-auto flex max-w-[1200px] flex-col gap-4 px-4 pb-6 pt-5 sm:gap-5 sm:px-6 sm:pb-10 sm:pt-12">
          <div className="relative flex flex-wrap items-center gap-x-14 gap-y-2 sm:gap-y-6">
            <div className="flex max-w-[760px] flex-col gap-2 sm:gap-3">
              <div className="flex items-center justify-between gap-3">
                <p className="text-[11px] font-semibold tracking-[0.08em] text-navy-700 sm:text-xs">
                  2026–27 SEASON
                  <span className="mx-2 text-muted">/</span>
                  <RotatingPlace />
                </p>
                <span aria-hidden="true" className="-my-3 shrink-0 sm:hidden">
                  <span
                    className="write -rotate-6 whitespace-nowrap font-script text-[28px] leading-none text-navy-700"
                    style={{
                      padding: "0.1em 0.2em 0.15em 0.1em",
                      animationDuration: "3s",
                    }}
                  >
                    snowline
                  </span>
                </span>
              </div>
              <h1
                className="font-mincho font-bold leading-[1.4] tracking-[0.04em] text-navy-900"
                style={{ fontSize: "clamp(18px, 2.6vw, 32px)" }}
              >
                <span className="block whitespace-nowrap">
                  雪山を、もっと気軽に。
                </span>
              </h1>
              <p className="text-xs leading-[1.7] text-sub sm:text-[13px]">
                関東から行ける{resorts.length}
                か所のスキー場の、オープン状況・積雪・リフト券やレンタルの料金をまとめてチェック。
              </p>
            </div>
            <span
              aria-hidden="true"
              className="snowmark hidden font-script leading-none text-white sm:flex sm:flex-col"
              style={{
                fontSize: "clamp(48px, 9vw, 130px)",
                textShadow:
                  "0 2px 18px rgba(10,31,68,0.35), 0 1px 2px rgba(10,31,68,0.25)",
                padding: "0.1em 0.25em",
              }}
            >
              <span
                className="write block whitespace-nowrap"
                style={{ padding: "0.08em 0.2em 0.12em 0.1em" }}
              >
                snow
              </span>
              <span
                className="snowmark-line write block whitespace-nowrap"
                style={{
                  padding: "0.08em 0.2em 0.16em 0.1em",
                  animationDelay: "3.6s",
                }}
              >
                line
              </span>
            </span>
          </div>

          {/* 検索はスキー場一覧ページで行う（スマホでは絞り込みパネルを閉じた状態で表示。PCは常に表示） */}
          <Link
            href="/resorts"
            className="btn inline-flex h-9 w-fit items-center gap-1.5 rounded-lg border border-field bg-white px-3.5 text-xs font-semibold text-navy-950 shadow-[0_1px_2px_rgba(10,31,68,0.04)]"
          >
            <Icon name="search" size={14} />
            条件でスキー場を検索
            <span aria-hidden="true" className="text-sub">
              →
            </span>
          </Link>

          <div className="flex flex-col gap-1.5">
            <span className="text-[11px] text-sub">よく使う条件</span>
            {/* 1行に並べ、はみ出す分は横スクロール（スクロールバーは出さない） */}
            <div className="no-scrollbar -mx-4 flex max-w-[100vw] gap-1.5 overflow-x-auto px-4 sm:-mx-6 sm:px-6">
              {QUICK.map((q) => (
                <Link
                  key={q.key}
                  href={`/resorts?f=${q.key}`}
                  className="chip inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full border border-field bg-white px-3 py-1.5 text-xs text-ink"
                >
                  <Icon name={q.icon} size={12} className="text-navy-700" />
                  {q.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {videos.length > 0 && (
        <section
          id="shorts"
          className="reveal mx-auto flex max-w-[1200px] scroll-mt-4 flex-col gap-4 px-4 pt-8 sm:gap-5 sm:px-6 sm:pt-12"
          style={{ animationDelay: "0.1s" }}
        >
          <div className="flex items-end justify-between gap-4">
            <div className="flex flex-col gap-1.5">
              <p className="text-xs font-semibold tracking-[0.08em] text-navy-700">
                VIDEOS
              </p>
              <h2 className="flex items-center gap-2.5 text-2xl font-bold text-navy-950 sm:text-[28px]">
                <IconTile name="play" />
                動画でわかるスキー場まとめ
              </h2>
              <p className="text-[13px] text-sub">
                オープン情報・料金・ナイターなどを、30秒以内の動画で
              </p>
            </div>
            <Link
              href="/videos"
              className="tlink shrink-0 text-sm font-semibold text-navy-700"
            >
              すべて見る →
            </Link>
          </div>
          {/* スマホは横スクロール（スクロールバーは出さない）。PCは4列 */}
          <ul className="no-scrollbar -mx-4 flex max-w-[100vw] gap-3 overflow-x-auto px-4 sm:mx-0 sm:grid sm:max-w-none sm:grid-cols-4 sm:gap-4 sm:overflow-visible sm:px-0">
            {videos.slice(0, 4).map((v) => (
              <li
                key={v.id}
                className="w-[42vw] max-w-[200px] shrink-0 sm:w-auto sm:max-w-none"
              >
                <ShortVideoCard video={v} />
              </li>
            ))}
          </ul>
        </section>
      )}

      <section
        className="reveal mx-auto flex max-w-[1200px] flex-col px-4 pt-8 sm:px-6 sm:pt-12"
        style={{ animationDelay: "0.15s" }}
      >
        <Link
          href="/tricks"
          className="lift group flex flex-col gap-4 overflow-hidden rounded-xl border border-line py-5 sm:py-6"
        >
          <div className="flex items-center justify-between gap-4 px-5 sm:px-6">
            <div className="flex items-center gap-4">
              <IconTile name="sparkle" />
              <div className="flex flex-col gap-1">
                <p className="text-xs font-semibold tracking-[0.08em] text-navy-700">
                  TRICKS
                </p>
                <h2 className="text-lg font-bold text-navy-950 sm:text-xl">
                  スノーボードの技の種類一覧
                </h2>
                <p className="text-[13px] text-sub">
                  グラトリ・グラブ・ジャンプ・ジブの技を、難しさの目安つきで1ページに
                </p>
              </div>
            </div>
            <span className="shrink-0 text-sm font-semibold text-navy-700">
              見る →
            </span>
          </div>
          <TrickMarquee />
        </Link>
      </section>

      <section
        id="open"
        className="reveal mx-auto flex max-w-[1200px] scroll-mt-4 flex-col gap-6 px-4 sm:px-6 pb-6 pt-12 sm:pt-14"
        style={{ animationDelay: "0.2s" }}
      >
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-1.5">
            <p className="text-xs font-semibold tracking-[0.08em] text-navy-700">
              OPEN STATUS
            </p>
            <h2 className="flex items-center gap-2.5 text-2xl font-bold text-navy-950 sm:text-[28px]">
              <IconTile name="calendar" />
              オープン状況
            </h2>
          </div>
          <p className="text-[13px] text-sub">
            オープン日は公式発表をもとに掲載。「確認中」は今季の発表を確認できていないスキー場です
          </p>
        </div>
        <OpenStatus resorts={resorts} />
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          <Link
            href="/open-status"
            className="tlink text-sm font-semibold text-navy-700"
          >
            オープン状況をくわしく見る →
          </Link>
          <Link
            href="/opening"
            className="tlink text-sm font-semibold text-navy-700"
          >
            オープン日一覧を見る →
          </Link>
          <Link
            href="/early-bird"
            className="tlink text-sm font-semibold text-navy-700"
          >
            早割リフト券まとめ →
          </Link>
          <Link
            href="/season-pass"
            className="tlink text-sm font-semibold text-navy-700"
          >
            共通シーズン券まとめ →
          </Link>
          <Link
            href="/kids-free"
            className="tlink text-sm font-semibold text-navy-700"
          >
            小学生リフト無料のスキー場 →
          </Link>
        </div>
      </section>

      {nights.length > 0 && (
        <section
          id="night"
          className="reveal mx-auto flex max-w-[1200px] scroll-mt-4 flex-col gap-4 px-4 pb-6 pt-12 sm:gap-5 sm:px-6 sm:pt-14"
          style={{ animationDelay: "0.25s" }}
        >
          <div className="flex items-end justify-between gap-4">
            <div className="flex flex-col gap-1.5">
              <p className="text-xs font-semibold tracking-[0.08em] text-navy-700">
                NIGHT SKI
              </p>
              <h2 className="flex items-center gap-2.5 text-2xl font-bold text-navy-950 sm:text-[28px]">
                <IconTile name="moon" />
                ナイター
              </h2>
              <p className="text-[13px] text-sub">
                夜遅くまで滑れる順。営業日はスキー場ごとに違うので要確認
              </p>
            </div>
            <Link
              href="/night"
              className="tlink shrink-0 text-sm font-semibold text-navy-700"
            >
              すべて見る →
            </Link>
          </div>
          {/* PC・スマホとも横スクロール（スクロールバーは出さない） */}
          <ul className="no-scrollbar -mx-4 flex max-w-[100vw] snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-1 sm:mx-0 sm:max-w-none sm:gap-4 sm:px-0">
            {nights.map(({ n, r }) => (
              <li
                key={r.id}
                className="w-[64vw] max-w-[260px] shrink-0 snap-start sm:w-[260px]"
              >
                <Link
                  href={`/resorts/${r.id}`}
                  className="group flex h-full flex-col gap-3 rounded-2xl bg-[#1e293b] p-4 text-white transition-transform duration-200 hover:-translate-y-0.5 motion-reduce:transition-none"
                >
                  <span className="flex items-center gap-2 text-xs text-white/70">
                    <PrefChip prefecture={r.prefecture} />
                    {r.areaLabel}
                  </span>
                  <span className="flex min-h-[2.6em] items-start justify-between gap-1">
                    <span className="line-clamp-2 text-[15px] font-bold leading-snug group-hover:underline">
                      {r.name}
                    </span>
                    <Chevron className="mt-px text-white/60" />
                  </span>
                  <span className="flex flex-col gap-0.5">
                    <span className="text-[11px] font-semibold text-sun-400">
                      営業時間
                    </span>
                    <span className="text-lg font-black leading-tight tabular-nums">
                      {n.hours.split("（")[0]}
                    </span>
                    {/* 「（土曜は〜23:00）」などの補足は小さく別の行に */}
                    {n.hours.includes("（") && (
                      <span className="text-xs font-semibold text-sun-400">
                        {n.hours
                          .slice(n.hours.indexOf("（") + 1)
                          .replace(/）$/, "")}
                      </span>
                    )}
                  </span>
                  <span className="mt-auto flex flex-col gap-1 border-t border-white/15 pt-3 text-xs text-white/80">
                    <span className="line-clamp-1">{n.days}</span>
                    <span>
                      ナイター券{" "}
                      <span className="font-bold text-white">
                        {n.price?.adult ?? "—"}
                      </span>
                      {n.season !== "current" && (
                        <span className="ml-1 text-white/60">
                          （{n.season === "previous" ? "昨季" : "未確認"}）
                        </span>
                      )}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section
        id="area"
        className="reveal mx-auto flex max-w-[1200px] scroll-mt-4 flex-col gap-6 px-4 sm:px-6 pb-6 pt-14"
        style={{ animationDelay: "0.3s" }}
      >
        <AreaTabs
          resorts={resorts.map(({ id, name, areaKey, group, prefecture }) => ({
            id,
            name,
            areaKey,
            group,
            prefecture,
          }))}
        />
      </section>

      <section
        id="snow"
        className="reveal mx-auto flex max-w-[1200px] scroll-mt-4 flex-col gap-6 px-4 sm:px-6 pb-[88px] pt-14"
        style={{ animationDelay: "0.4s" }}
      >
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-1.5">
            <p className="text-xs font-semibold tracking-[0.08em] text-navy-700">
              SNOW
            </p>
            <h2 className="flex items-center gap-2.5 text-2xl font-bold text-navy-950 sm:text-[28px]">
              <IconTile name="snow" />
              エリアの積雪
            </h2>
          </div>
        </div>
        <SnowAreas report={snow} />
      </section>
    </>
  );
}
