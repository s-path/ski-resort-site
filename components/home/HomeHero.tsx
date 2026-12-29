import Link from "next/link";
import { preload } from "react-dom";
import { Icon, type IconName } from "@/components/Icons";
import { RotatingPlace } from "@/components/RotatingPlace";
import { Snowfall } from "@/components/Snowfall";
import { resorts } from "@/lib/resorts";
import "./hero-fonts.css";

/** href があるものはそのページへ、ないものは「スキー場を探す」の絞り込みへ送る */
const QUICK: { key: string; label: string; icon: IconName; href?: string }[] = [
  { key: "open", label: "営業中", icon: "open" },
  // リフトの営業開始が早い順の一覧（時間つき）へ
  { key: "early", label: "早朝OPEN", icon: "clock", href: "/early-morning" },
  { key: "night", label: "ナイターあり", icon: "moon" },
  { key: "spring", label: "春スキー", icon: "sun" },
  { key: "shinkansen", label: "新幹線で行ける", icon: "train" },
  { key: "kids", label: "キッズパーク", icon: "kids" },
];

/** トップの最初の画面：キャッチコピー・検索への入口・よく使う絞り込み */
export function HomeHero() {
  // 背景の山の絵は CSS（.hero-bg）で指定しているので、CSS を読むまで取りに行けない。先に取りに行かせて最初の表示（LCP）を早める
  preload("/snow-mountains.svg", { as: "image", fetchPriority: "high" });
  return (
    <section className="hero-bg relative overflow-hidden border-b border-line">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(231,245,251,0.94) 0%, rgba(231,245,251,0.82) 44%, rgba(231,245,251,0.1) 62%, rgba(231,245,251,0) 100%)",
        }}
      />
      <Snowfall />

      <div className="reveal relative mx-auto flex max-w-[1200px] flex-col gap-4 px-4 pb-6 pt-5 sm:gap-5 sm:px-6 sm:pb-10 sm:pt-12">
        <div className="relative flex flex-wrap items-center gap-x-14 gap-y-2 sm:gap-y-6">
          <div className="flex max-w-[760px] flex-col gap-2 sm:max-w-[min(740px,62%)] sm:gap-3">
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
              fontSize: "clamp(56px, 10vw, 130px)",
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
        {/* 検索とライブカメラは横に並べる。スマホは半分ずつの幅にし、収まるよう矢印を省く（幅320pxなど、並ばない端末では縦に折り返す） */}
        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/resorts"
            className="btn inline-flex h-9 min-w-[160px] flex-1 items-center justify-center gap-1 whitespace-nowrap rounded-lg border border-field bg-white px-2 text-xs font-semibold text-navy-950 shadow-[0_1px_2px_rgba(10,31,68,0.04)] sm:w-fit sm:min-w-0 sm:flex-none sm:justify-start sm:gap-1.5 sm:px-3.5"
          >
            <Icon name="search" size={14} />
            条件でスキー場を検索
            <span aria-hidden="true" className="hidden text-sub sm:inline">
              →
            </span>
          </Link>
          {/* 公式ライブカメラの一覧（その日のゲレンデを見に来る人の入口） */}
          <Link
            href="/livecam"
            className="btn inline-flex h-9 min-w-[160px] flex-1 items-center justify-center gap-1 whitespace-nowrap rounded-lg border border-field bg-white px-2 text-xs font-semibold text-navy-950 shadow-[0_1px_2px_rgba(10,31,68,0.04)] sm:w-fit sm:min-w-0 sm:flex-none sm:justify-start sm:gap-1.5 sm:px-3.5"
          >
            <span className="inline-flex items-center gap-1 rounded bg-[#D5343A] px-1 py-px text-[10px] font-bold tracking-wide text-white">
              <span className="h-1 w-1 rounded-full bg-white" />
              LIVE
            </span>
            ライブカメラを見る
            <span aria-hidden="true" className="hidden text-sub sm:inline">
              →
            </span>
          </Link>
        </div>

        <div className="flex flex-col gap-1.5">
          <span className="text-[11px] text-sub">よく使う条件</span>
          {/* 折り返して全部見せる（横スクロールだと右端の条件に気づきにくいため） */}
          <div className="flex flex-wrap gap-1.5">
            {QUICK.map((q) => (
              <Link
                key={q.key}
                href={q.href ?? `/resorts?f=${q.key}`}
                className="chip inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full border border-field bg-white px-3 py-2 text-xs text-ink"
              >
                <Icon name={q.icon} size={12} className="text-navy-700" />
                {q.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
