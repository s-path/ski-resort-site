import Link from "next/link";
import type { ReactNode } from "react";
import { AdSlot } from "@/components/AdSlot";
import { Chevron } from "@/components/Chevron";
import { Panel } from "@/components/Panel";
import { ShareButton } from "@/components/ShareButton";
import { FROM_ROUTES, fromRouteLabel, fromRoutePath } from "@/lib/from-routes";
import { PREF_PAGES } from "@/lib/guides";
import { routeLabel, routeUrl } from "@/lib/maps";
import { countPrefs } from "@/lib/prefCount";
import { openingSummary, type Resort } from "@/lib/resorts";
import { jsonLdString } from "@/lib/seo";
import {
  absoluteUrl,
  adsenseClient,
  DATA_UPDATED_AT,
  formatJaDate,
} from "@/lib/site";
import { adultPriceLabel, getTickets } from "@/lib/tickets";
import { videoDateLabel, videoForPath } from "@/lib/videos";
import { PrefChip, StatusBadge } from "./Badges";
import { Icon, type IconName, IconTile } from "./Icons";
import { PrefFilter } from "./PrefFilter";
import { ShortVideoCard } from "./ShortVideoCard";

/** 特集ページ（一覧ページ）の一覧。フッターや関連リンクで使う */
export const GUIDE_LINKS: { href: string; label: string; icon: IconName }[] = [
  { href: "/open-status", label: "いまのオープン状況", icon: "open" },
  { href: "/opening", label: "オープン日一覧（2026-27）", icon: "calendar" },
  { href: "/postponed", label: "オープン延期・一時休業中", icon: "clock" },
  {
    href: "/updates",
    label: "オープン日・営業状況の更新記録",
    icon: "calendar",
  },
  {
    href: "/snow-depth",
    label: "積雪が多いスキー場（公式発表）",
    icon: "snow",
  },
  {
    href: "/open-courses",
    label: "滑れるコースが多いスキー場",
    icon: "mountain",
  },
  { href: "/weekend", label: "今週末滑れるスキー場", icon: "calendar" },
  { href: "/new-year", label: "年末年始に滑れるスキー場", icon: "sparkle" },
  {
    href: "/january-holiday",
    label: "1月の3連休に滑れるスキー場",
    icon: "calendar",
  },
  { href: "/tickets", label: "リフト券の料金比較", icon: "ticket" },
  { href: "/cost", label: "1日の費用（総額で比較）", icon: "deal" },
  { href: "/early-bird", label: "早割リフト券まとめ", icon: "deal" },
  { href: "/season-pass", label: "共通シーズン券まとめ", icon: "layers" },
  {
    href: "/short-ticket",
    label: "4時間券・半日券があるスキー場",
    icon: "ticket",
  },
  { href: "/weekday", label: "平日が安いスキー場", icon: "ticket" },
  { href: "/rental", label: "レンタル料金の比較", icon: "rental" },
  { href: "/shops", label: "スノーボードショップ特集", icon: "shop" },
  { href: "/shops/kanda", label: "神田のスノボショップ", icon: "shop" },
  { href: "/test-ride", label: "スノーボード試乗会の日程", icon: "calendar" },
  { href: "/gear", label: "持っていく小物リスト", icon: "gear" },
  { href: "/night", label: "ナイター営業のスキー場", icon: "moon" },
  { href: "/kids", label: "子連れ・ファミリー向け", icon: "kids" },
  { href: "/beginner", label: "初心者におすすめのスキー場", icon: "mountain" },
  { href: "/school", label: "スクールが安い・初心者歓迎", icon: "deal" },
  { href: "/long-run", label: "ロングコースがあるスキー場", icon: "mountain" },
  { href: "/steep", label: "急斜面（最大斜度ランキング）", icon: "sparkle" },
  { href: "/course-count", label: "コースが多いスキー場", icon: "data" },
  {
    href: "/gondola",
    label: "ゴンドラ・ロープウェイがあるスキー場",
    icon: "gondola",
  },
  {
    href: "/advanced",
    label: "上級者向けコースが多いスキー場",
    icon: "layers",
  },
  {
    href: "/park",
    label: "スノーパーク・ハーフパイプがあるスキー場",
    icon: "sparkle",
  },
  {
    href: "/near-tokyo",
    label: "関東から日帰り（東京から近い順）",
    icon: "car",
  },
  {
    href: "/near-ic",
    label: "高速ICから近いスキー場（雪道が短い）",
    icon: "car",
  },
  ...FROM_ROUTES.map((r) => ({
    href: fromRoutePath(r),
    label: fromRouteLabel(r),
    icon: "car" as const,
  })),
  { href: "/shuttle", label: "シャトルバスで行けるスキー場", icon: "bus" },
  { href: "/train", label: "電車で行けるスキー場", icon: "train" },
  { href: "/parking", label: "駐車場が無料のスキー場", icon: "car" },
  { href: "/stay", label: "泊まりで行きやすいスキー場", icon: "hotel" },
  { href: "/onsen", label: "温泉に入れるスキー場", icon: "onsen" },
  { href: "/early-morning", label: "朝早く滑れるスキー場", icon: "clock" },
  { href: "/livecam", label: "ライブカメラ一覧", icon: "camera" },
  { href: "/spring", label: "春スキー・いつまで滑れる？", icon: "sun" },
  {
    href: "/kids-free",
    label: "小学生のリフト券が無料のスキー場",
    icon: "gift",
  },
  ...PREF_PAGES.map((p) => ({
    href: `/area/${p.slug}`,
    label: `${p.label}のスキー場`,
    icon: "pin" as const,
  })),
];

type Props = {
  path: string;
  title: string;
  lead: string;
  /** JSON-LD の ItemList に入れるスキー場（空なら ItemList を出さない） */
  items: Resort[];
  /** カード（data-pref 付き）を県で切り替えるチップを本文の先頭に出す */
  prefFilter?: boolean;
  /** チップの件数を数える対象（ページに並ぶカードと同じもの）。省略時は items */
  prefItems?: Resort[];
  /** 県の切り替えの初期表示を、いちばん件数の多い県にする */
  prefInitialFirst?: boolean;
  /** 「営業中だけ」の切り替えを足し、最初はいま営業中のスキー場だけを見せる。県と組み合わせて絞り込める（営業中が0か所なら足さない） */
  prefOpenFirst?: boolean;
  /** 見出しのすぐ下、県の切り替えより前に出す内容（絞り込みの対象にしない案内） */
  top?: ReactNode;
  /** リード下の注意書き（スキー場ではないページ用）。省略時は更新日とスキー場の公式確認のお願い */
  note?: ReactNode;
  /** トップと現在のページのあいだに入れるパンくず（例：県のページ） */
  crumbs?: { label: string; href: string }[];
  /** 見出しの横のアイコン。省略時は GUIDE_LINKS から探す */
  icon?: IconName;
  children: ReactNode;
};

/** 特集ページの共通レイアウト：パンくず・見出し・リード・更新日・関連リンク・構造化データ */
export function GuidePage({
  path,
  title,
  lead,
  items,
  prefFilter = false,
  prefItems,
  prefInitialFirst = false,
  prefOpenFirst = false,
  top,
  note,
  crumbs = [],
  icon,
  children,
}: Props) {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "トップ",
          item: absoluteUrl("/"),
        },
        ...crumbs.map((c, i) => ({
          "@type": "ListItem",
          position: i + 2,
          name: c.label,
          item: absoluteUrl(c.href),
        })),
        {
          "@type": "ListItem",
          position: crumbs.length + 2,
          name: title,
          item: absoluteUrl(path),
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: title,
      url: absoluteUrl(path),
      numberOfItems: items.length,
      itemListElement: items.map((r, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: r.name,
        url: absoluteUrl(`/resorts/${r.id}`),
      })),
    },
  ];

  const video = videoForPath(path);
  const ld = items.length > 0 ? jsonLd : jsonLd.slice(0, 1);
  return (
    <div className="mx-auto flex max-w-[960px] flex-col gap-8 px-4 pb-16 pt-6 sm:px-6 sm:pb-[88px] sm:pt-10">
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: 自前のデータをエスケープして埋め込む構造化データ
        dangerouslySetInnerHTML={{ __html: jsonLdString(ld) }}
      />
      <nav aria-label="パンくずリスト" className="text-[13px] text-sub">
        <Link href="/" className="tlink text-sub">
          トップ
        </Link>{" "}
        {crumbs.map((c) => (
          <span key={c.href}>
            /{" "}
            <Link href={c.href} className="tlink text-sub">
              {c.label}
            </Link>{" "}
          </span>
        ))}
        / <span aria-current="page">{title}</span>
      </nav>
      <header className="reveal flex flex-col gap-3">
        <div className="flex items-start gap-3">
          <span className="mt-0.5 sm:mt-1">
            <IconTile
              name={
                icon ??
                GUIDE_LINKS.find((g) => g.href === path)?.icon ??
                "sparkle"
              }
              size="lg"
            />
          </span>
          <h1 className="text-[26px] font-bold leading-tight text-navy-950 sm:text-[34px]">
            {title}
          </h1>
        </div>
        <p className="text-[15px] leading-[1.8] text-[#4B5563]">{lead}</p>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-sub">
            {note ?? (
              <>
                <time dateTime={DATA_UPDATED_AT}>
                  {formatJaDate(DATA_UPDATED_AT)}
                </time>
                更新。オープン日・料金は変わることがあるので、出かける前に各スキー場の公式サイトで確認してください。
              </>
            )}
          </p>
          <ShareButton title={title} />
        </div>
      </header>

      {top}

      {prefFilter ? (
        <PrefFilter
          prefs={countPrefs(prefItems ?? items)}
          initialFirst={prefInitialFirst}
          openPrefs={
            prefOpenFirst
              ? countPrefs(
                  (prefItems ?? items).filter((r) => r.status === "open"),
                )
              : undefined
          }
        >
          {children}
        </PrefFilter>
      ) : (
        children
      )}

      <AdSlot place="guideBottom" client={adsenseClient()} />

      {video && (
        <Panel icon="play" title="この特集を動画で">
          <div className="flex items-start gap-4">
            <ShortVideoCard
              video={video}
              compact
              className="w-[120px] shrink-0 sm:w-[150px]"
            />
            <div className="flex flex-col gap-1.5">
              <p className="text-xs text-sub">
                {videoDateLabel(video.date)}公開
              </p>
              <Link
                href={`/videos/${video.id}`}
                className="tlink font-bold text-navy-950"
              >
                {video.title}
              </Link>
              <p className="text-sm leading-[1.7] text-[#4B5563]">
                {video.description}
              </p>
            </div>
          </div>
        </Panel>
      )}

      <nav
        aria-label="ほかの特集"
        className="flex flex-col gap-3 border-t border-line pt-8"
      >
        <h2 className="flex items-center gap-2 text-base font-bold text-navy-950">
          <IconTile name="sparkle" size="sm" />
          ほかの特集
        </h2>
        <ul className="flex flex-wrap gap-2">
          {GUIDE_LINKS.filter((g) => g.href !== path).map((g) => (
            <li key={g.href}>
              <Link
                href={g.href}
                className="chip inline-flex min-h-10 items-center gap-1.5 rounded-full border border-line px-4 text-sm font-semibold text-[#4B5563]"
              >
                <Icon name={g.icon} size={15} className="text-navy-700" />
                {g.label}
              </Link>
            </li>
          ))}
          <li>
            <Link
              href="/resorts"
              className="chip inline-flex min-h-10 items-center gap-1.5 rounded-full border border-line px-4 text-sm font-semibold text-[#4B5563]"
            >
              <Icon name="filter" size={15} className="text-navy-700" />
              条件で絞り込んで探す
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}

/** スキー場の一覧（名前・県・オープン日・大人1日券、と任意の補足） */
export function ResortList({
  items,
  note,
  compact = false,
}: {
  items: Resort[];
  note?: (r: Resort) => ReactNode;
  /** オープン日の欄を省く（バッジに同じ日付が出ているので、幅の狭いブロック用） */
  compact?: boolean;
}) {
  return (
    <ol
      data-pref-list
      className="divide-y divide-line overflow-hidden rounded-xl border border-line"
    >
      {items.map((r) => {
        const t = getTickets(r.id);
        return (
          <li
            key={r.id}
            data-pref={r.prefecture}
            data-open={r.status === "open" ? "" : undefined}
            className="group relative flex items-center gap-2 py-4 pl-4 pr-2 transition-colors hover:bg-mist sm:gap-4 sm:pl-5 sm:pr-3"
          >
            <div className="flex min-w-0 flex-1 flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
              <div className="flex min-w-0 flex-col gap-1.5">
                <Link
                  href={`/resorts/${r.id}`}
                  className="tlink w-fit text-base font-bold text-navy-950 after:absolute after:inset-0 after:content-['']"
                >
                  {r.name}
                </Link>
                <span className="flex flex-wrap items-center gap-2 text-xs text-sub">
                  <PrefChip prefecture={r.prefecture} />
                  {r.areaLabel}
                  <StatusBadge resort={r} />
                </span>
                {note && (
                  <span className="text-[13px] text-[#4B5563]">{note(r)}</span>
                )}
                {/* 行全体がスキー場ページへのリンクなので、道のりのリンクは上に重ねる */}
                <a
                  href={routeUrl(r)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tlink relative z-10 inline-flex w-fit items-start gap-1 text-xs font-semibold leading-snug text-navy-700"
                >
                  <Icon name="pin" size={13} className="mt-0.5 shrink-0" />
                  <span>{routeLabel(r)}</span>
                  <span className="sr-only">（新しいタブで開く）</span>
                </a>
              </div>
              {/* スマホは「項目名 値」を1行に、PC は項目名の下に値（右寄せ） */}
              <dl className="flex shrink-0 flex-col gap-0.5 text-sm sm:flex-row sm:gap-6 sm:text-right">
                <div
                  className={
                    compact ? "hidden" : "flex items-baseline gap-2 sm:block"
                  }
                >
                  <dt className="shrink-0 text-xs text-sub">オープン</dt>
                  <dd className="font-semibold tabular-nums">
                    {openingSummary(r)}
                  </dd>
                </div>
                <div className="flex items-baseline gap-2 sm:block">
                  <dt className="shrink-0 text-xs text-sub">大人1日券</dt>
                  <dd className="font-semibold tabular-nums">
                    {t ? adultPriceLabel(t) : "確認中"}
                  </dd>
                </div>
              </dl>
            </div>
            <Chevron />
          </li>
        );
      })}
    </ol>
  );
}

/**
 * スマホでは最初の perPage 件だけ縦に出し、残りは「残り○件を見る」で開く（縦スクロールと横スワイプが取り合わないように）。
 * PC（sm 以上）は従来どおり1つの一覧で表示する
 */
export function ResortPager({
  items,
  note,
  perPage = 4,
}: {
  items: Resort[];
  /** スキー場の名前の下に出す補足 */
  note?: (r: Resort) => ReactNode;
  perPage?: number;
}) {
  const first = items.slice(0, perPage);
  const rest = items.slice(perPage);
  return (
    <>
      <div className="flex flex-col gap-2 sm:hidden">
        <ResortList items={first} note={note} compact />
        {rest.length > 0 && (
          <details className="group flex flex-col gap-2">
            <summary className="chip flex min-h-11 cursor-pointer list-none items-center justify-center rounded-full border border-line bg-white px-4 text-[13px] font-semibold text-navy-700 [&::-webkit-details-marker]:hidden">
              <span className="group-open:hidden">
                残り{rest.length}件を見る（全{items.length}件）
              </span>
              <span className="hidden group-open:inline">閉じる</span>
            </summary>
            <div className="mt-2">
              <ResortList items={rest} note={note} compact />
            </div>
          </details>
        )}
      </div>
      <div className="hidden sm:block">
        <ResortList items={items} note={note} />
      </div>
    </>
  );
}
