import Link from "next/link";
import { ExternalIcon, PrefChip, StatusBadge } from "@/components/Badges";
import { FavoriteButton } from "@/components/FavoriteButton";
import { Icon } from "@/components/Icons";
import { ShareButton } from "@/components/ShareButton";
import { SnsLinks } from "@/components/SnsLinks";
import { Tag } from "@/components/Tag";
import { areaPathFor } from "@/lib/area-pages";
import { routeLabel, routeUrl } from "@/lib/maps";
import { nearbyOpen, OPEN_NEARBY_ID } from "@/lib/nearby-open";
import type { Resort } from "@/lib/resorts";
import { formatJaDate } from "@/lib/site";
import { getSns } from "@/lib/sns";

type Props = { resort: Resort; description: string; updatedAt: string };

/** 詳細ページ上部：パンくず・名前・説明・公式サイトなどのボタン */
export function ResortHero({ resort: r, description, updatedAt }: Props) {
  const nearby = nearbyOpen(r).length;
  const areaHref = areaPathFor(r.areaKey);
  return (
    <section className="border-b border-line bg-mist">
      <div className="reveal mx-auto flex max-w-[1200px] flex-col gap-5 px-4 pb-8 pt-6 sm:px-6 sm:pb-10 sm:pt-8">
        <nav aria-label="パンくずリスト" className="text-[13px] text-sub">
          <Link href="/" className="tlink text-sub">
            トップ
          </Link>{" "}
          /{" "}
          <Link href="/resorts" className="tlink text-sub">
            スキー場を探す
          </Link>{" "}
          / <span aria-current="page">{r.name}</span>
        </nav>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="flex flex-col gap-2.5">
            <div className="flex flex-wrap items-center gap-2">
              <PrefChip prefecture={r.prefecture} />
              {areaHref ? (
                <Link href={areaHref} className="tlink text-[13px] text-sub">
                  {r.areaLabel}
                </Link>
              ) : (
                <span className="text-[13px] text-sub">{r.areaLabel}</span>
              )}
              <StatusBadge resort={r} />
            </div>
            <h1 className="text-[28px] font-bold leading-tight text-navy-950 sm:text-[40px]">
              {r.name}
            </h1>
            <p className="max-w-[640px] text-[15px] leading-[1.8] text-sub">
              {description}
            </p>
            {/* 特徴（ゴンドラ・ナイターなど）は名前のすぐ下に出し、最初に目に入るようにする */}
            {r.tags.length > 0 && (
              <ul aria-label="特徴" className="flex flex-wrap gap-1.5">
                {r.tags.map((t) => (
                  <li key={t}>
                    <Tag label={t} />
                  </li>
                ))}
              </ul>
            )}
            <p className="text-xs text-sub">
              <time dateTime={updatedAt}>{formatJaDate(updatedAt)}</time>
              更新
            </p>
          </div>
          {/* いちばん使う「公式サイトで確認」を先頭に（スマホは横いっぱい）。共有はページの共有1つにまとめる */}
          <div className="flex w-full flex-wrap gap-3 sm:w-auto">
            {/* まだ滑れないスキー場では、いちばん知りたい「今どこなら滑れるか」へ先に案内する */}
            {nearby > 0 && (
              <a
                href={`#${OPEN_NEARBY_ID}`}
                className="btn inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#16A34A] px-[18px] py-2 text-sm font-semibold text-white sm:w-auto"
              >
                近くで今滑れるスキー場を見る（{nearby}か所）
                <span aria-hidden="true">↓</span>
              </a>
            )}
            {r.url && (
              <a
                href={r.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-navy-700 px-[18px] text-sm font-semibold text-white sm:w-auto"
              >
                公式サイトで確認
                <ExternalIcon />
                <span className="sr-only">（新しいタブで開く）</span>
              </a>
            )}
            {/* 自分の所からどう行くかをすぐ見られるように、現在地からの道のりも上に置く */}
            <a
              href={routeUrl(r)}
              target="_blank"
              rel="noopener noreferrer"
              className="chip inline-flex min-h-11 w-full items-center gap-2 rounded-lg border border-navy-700 bg-white px-[18px] py-2 text-left text-sm font-semibold leading-snug text-navy-700 sm:w-auto"
            >
              <Icon name="pin" size={16} className="shrink-0" />
              <span className="min-w-0">{routeLabel(r)}</span>
              <span className="sr-only">（新しいタブで開く）</span>
            </a>
            <FavoriteButton id={r.id} />
            <ShareButton title={`${r.name}｜オープン日・営業状況`} />
            {r.links?.map((l) => (
              <a
                key={l.url}
                href={l.url}
                target="_blank"
                rel="noopener noreferrer"
                className="chip inline-flex h-11 items-center gap-2 rounded-lg border border-line bg-white px-[18px] text-sm font-semibold text-navy-950"
              >
                {l.label}
                <ExternalIcon color="#556070" />
                <span className="sr-only">（新しいタブで開く）</span>
              </a>
            ))}
          </div>
          <SnsLinks items={getSns(r.id)} resortName={r.name} />
        </div>
      </div>
    </section>
  );
}
