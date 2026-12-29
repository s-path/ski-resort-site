import Link from "next/link";
import { Chevron } from "@/components/Chevron";
import { LevelBar } from "@/components/LevelBar";
import { Tag } from "@/components/Tag";
import { routeLabel, routeUrl } from "@/lib/maps";
import { prefColor } from "@/lib/prefectures";
import { cardStats, NO_VALUE, type Resort } from "@/lib/resorts";
import { adultPriceLabel, getTickets } from "@/lib/tickets";
import { fastestTrainRoute, formatTrainMinutes } from "@/lib/trains";
import { ExternalIcon, PrefChip, StatusBadge } from "./Badges";
import { FavoriteStar } from "./FavoriteButton";
import { Icon } from "./Icons";

/**
 * スキー場一覧のカード。カード全体が詳細ページへのリンク（名前のリンクをカード全面に広げる）。
 * お気に入りの星・ルート・公式サイトのボタンは、その上に重ねて個別に押せるようにしている
 */
export function ResortCard({
  resort: r,
  compact,
  narrow = false,
}: {
  resort: Resort;
  /** 2列・3列表示のときは数字を2×2で並べる（1列表示でもスマホの幅では2×2） */
  compact: boolean;
  /** 3列に並べる一覧用。1281〜1399px ではカードが細くなるので、標高などが途中で折り返さないよう余白と数字を少し詰める */
  narrow?: boolean;
}) {
  const c = prefColor(r.prefecture);
  const t = getTickets(r.id);
  const train = fastestTrainRoute(r.id);
  return (
    <div
      className={`lift group relative flex min-w-0 flex-1 flex-col gap-4 overflow-hidden rounded-xl border border-line bg-white px-5 pb-5 pt-10 sm:px-6 sm:pb-6 ${narrow ? "min-[80.0625rem]:max-[87.5rem]:px-5" : ""}`}
    >
      <span
        className="absolute right-0 top-0 inline-flex h-7 items-center px-4 text-xs font-bold tracking-[0.08em]"
        style={{ background: c.bg, color: c.fg, borderRadius: "0 11px 0 10px" }}
      >
        {r.prefecture}
      </span>

      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex flex-col gap-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <PrefChip prefecture={r.prefecture} />
            <span className="text-xs text-sub">{r.areaLabel}</span>
          </div>
          <h3 className="text-xl font-bold text-navy-950">
            <Link
              href={`/resorts/${r.id}`}
              className="inline-flex items-center gap-1 after:absolute after:inset-0 after:rounded-xl after:content-[''] focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-navy-700"
            >
              {r.name}
              <Chevron size={20} />
            </Link>
          </h3>
        </div>
        <span className="relative z-10 -mr-2 -mt-1.5 flex max-w-full items-center gap-1">
          <span className="flex min-w-0">
            <StatusBadge resort={r} />
          </span>
          <span className="shrink-0">
            <FavoriteStar id={r.id} name={r.name} />
          </span>
        </span>
      </div>

      <dl
        className={`grid border-t border-line pt-4 ${
          compact
            ? "grid-cols-2 gap-x-4 gap-y-3"
            : "grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-4 sm:gap-4"
        } ${narrow ? "min-[80.0625rem]:max-[87.5rem]:gap-x-2" : ""}`}
      >
        {cardStats(r)
          .filter((s) => !s.value.startsWith(NO_VALUE))
          .map((s) => (
            <div key={s.label} className="flex flex-col gap-1">
              <dt className="text-xs text-sub">{s.label}</dt>
              <dd
                className={`font-bold tabular-nums ${compact ? "text-base" : "text-base sm:text-lg"} ${narrow ? "min-[80.0625rem]:max-[87.5rem]:text-sm" : ""}`}
              >
                {s.value}
              </dd>
            </div>
          ))}
      </dl>

      <p className="flex flex-wrap items-baseline gap-x-2 text-sm">
        <span className="text-xs text-sub">大人1日券</span>
        {t ? (
          <>
            <span className="font-bold tabular-nums text-navy-950">
              {adultPriceLabel(t)}
            </span>
            {t.season === "previous" && (
              <span className="text-xs text-sub">（昨季）</span>
            )}
          </>
        ) : (
          <span className="text-xs text-muted">確認中</span>
        )}
      </p>

      {train?.total !== undefined && (
        <p className="-mt-2 flex flex-wrap items-center gap-x-2 text-sm">
          <Icon name="train" size={14} className="text-navy-700" />
          <span className="text-xs text-sub">東京駅から電車で</span>
          <span className="font-bold tabular-nums text-navy-950">
            最速 約{formatTrainMinutes(train.total)}
          </span>
          <span className="text-xs text-sub">（{train.station.name}経由）</span>
        </p>
      )}

      {r.detail?.levels && (
        <div className="flex flex-col gap-1.5">
          <span className="text-xs text-sub">コースレベル</span>
          <LevelBar levels={r.detail.levels} compact />
        </div>
      )}

      {r.tags.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {r.tags.map((t) => (
            <Tag key={t} label={t} />
          ))}
        </div>
      )}

      {/* 詳細を見る・現在地からの道のり・公式サイトを縦に並べる（道のりのボタンは文言が長いので、幅いっぱいにして折り返す） */}
      <div className="mt-auto flex flex-col gap-2 border-t border-line pt-3.5">
        {/* 見た目の目印だけ（カード全体がリンク） */}
        <span
          aria-hidden="true"
          className="py-1 text-[13px] font-semibold text-navy-700 group-hover:underline"
        >
          詳細を見る →
        </span>
        <span className="flex flex-col items-start gap-2">
          <a
            href={routeUrl(r)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn relative z-10 inline-flex min-h-9 w-full items-center gap-1.5 rounded-lg bg-navy-700 px-2.5 py-1.5 text-left text-xs font-semibold leading-snug text-white sm:px-3"
          >
            <Icon name="pin" size={14} className="shrink-0" />
            <span className="min-w-0">{routeLabel(r)}</span>
            <span className="sr-only">（新しいタブで開く）</span>
          </a>
          {r.url ? (
            <a
              href={r.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${r.name} 公式サイト（新しいタブで開く）`}
              className="btn relative z-10 inline-flex min-h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-field bg-white px-3 text-xs font-semibold text-ink"
            >
              公式サイト
              <ExternalIcon />
            </a>
          ) : (
            <span className="text-xs text-muted">公式サイト確認中</span>
          )}
        </span>
      </div>
    </div>
  );
}
