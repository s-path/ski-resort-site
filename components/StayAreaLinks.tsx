import type { ReactNode } from "react";
import { IconHeading } from "@/components/IconHeading";
import type { Resort } from "@/lib/resorts";
import {
  STAY_IMPRESSION_PIXEL,
  type StayArea,
  stayAreaFor,
  stayLink,
} from "@/lib/stay-links";
import { ExternalIcon } from "./Badges";

/** スキー場を、楽天トラベルのエリアごとにまとめる（スキー場の多いエリアから） */
function areasOf(list: Resort[]): { area: StayArea; resorts: Resort[] }[] {
  const m = new Map<string, { area: StayArea; resorts: Resort[] }>();
  for (const r of list) {
    const area = stayAreaFor(r);
    if (!area) continue;
    const hit = m.get(area.url);
    if (hit) hit.resorts.push(r);
    else m.set(area.url, { area, resorts: [r] });
  }
  return [...m.values()].sort((a, b) => b.resorts.length - a.resorts.length);
}

/**
 * スキー場のあるエリアの宿（楽天トラベル・A8.net 経由のアフィリエイトリンク）をまとめて出す。
 * 泊まりを考える人が見るページ（オープン状況・連休の特集・県のページ）に、1ページ1か所だけ置く。
 * 並べるスキー場がなければ何も出さない
 */
export function StayAreaLinks({
  id,
  title,
  lead,
  resorts,
  rowLabel,
  max = 14,
}: {
  /** 見出しの id（ページ内で重ならないもの） */
  id: string;
  title: ReactNode;
  /** なぜここで宿を探すとよいかの説明 */
  lead: ReactNode;
  resorts: Resort[];
  /** エリア名の下に出すスキー場名の前置き（例：「営業中」「このエリア」） */
  rowLabel: string;
  /** 出すエリアの上限 */
  max?: number;
}) {
  const areas = areasOf(resorts).slice(0, max);
  if (areas.length === 0) return null;
  return (
    <section className="flex flex-col gap-3" aria-labelledby={id}>
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <IconHeading icon="hotel" id={id}>
          {title}
        </IconHeading>
        <span className="rounded border border-line px-1.5 py-0.5 text-[11px] font-semibold text-sub">
          PR
        </span>
      </div>
      <p className="text-[13px] leading-[1.8] text-sub">{lead}</p>
      <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {areas.map(({ area, resorts: rs }) => (
          <li key={area.url}>
            <a
              href={stayLink(area)}
              target="_blank"
              rel="sponsored noopener noreferrer"
              className="lift flex h-full items-center justify-between gap-3 rounded-lg border border-line px-4 py-3"
            >
              <span className="flex min-w-0 flex-col gap-0.5">
                <span className="text-sm font-semibold text-navy-950">
                  {area.label}の宿
                </span>
                <span className="text-xs leading-relaxed text-sub">
                  {rowLabel}：
                  {rs
                    .slice(0, 4)
                    .map((r) => r.name)
                    .join("、")}
                  {rs.length > 4 ? ` ほか${rs.length - 4}か所` : ""}
                </span>
              </span>
              <span className="shrink-0 text-navy-700">
                <ExternalIcon />
              </span>
              <span className="sr-only">
                （楽天トラベルを新しいタブで開く）
              </span>
            </a>
          </li>
        ))}
      </ul>
      <p className="text-xs text-sub">
        リンク先は楽天トラベルのエリアの宿一覧です。日程と人数を入れると空室と料金が出ます。リンク先で予約すると、当サイトに紹介料が入ることがあります。
      </p>
      {/* A8.net の表示回数の計測用（1px） */}
      {/* biome-ignore lint/performance/noImgElement: 計測用の1px画像のため next/image を使わない */}
      <img
        src={STAY_IMPRESSION_PIXEL}
        width={1}
        height={1}
        alt=""
        loading="lazy"
        className="h-px w-px"
      />
    </section>
  );
}
