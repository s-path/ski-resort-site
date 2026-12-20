import { IconHeading } from "@/components/IconHeading";
import type { Resort } from "@/lib/resorts";
import {
  STAY_IMPRESSION_PIXEL,
  type StayArea,
  stayAreaFor,
  stayLink,
} from "@/lib/stay-links";
import { ExternalIcon } from "./Badges";

/** いま営業中のスキー場を、楽天トラベルのエリアごとにまとめる（スキー場の多いエリアから） */
function areasOf(open: Resort[]): { area: StayArea; resorts: Resort[] }[] {
  const m = new Map<string, { area: StayArea; resorts: Resort[] }>();
  for (const r of open) {
    const area = stayAreaFor(r);
    if (!area) continue;
    const hit = m.get(area.url);
    if (hit) hit.resorts.push(r);
    else m.set(area.url, { area, resorts: [r] });
  }
  return [...m.values()].sort((a, b) => b.resorts.length - a.resorts.length);
}

/**
 * オープン状況のページ用：いま営業中のスキー場があるエリアの宿（楽天トラベル・A8.net 経由のアフィリエイトリンク）。
 * 泊まりで行く人が、滑れるエリアの宿をそのまま探せるようにする。営業中がなければ何も出さない
 */
export function OpenStayAreas({ open }: { open: Resort[] }) {
  const areas = areasOf(open);
  if (areas.length === 0) return null;
  return (
    <section
      className="flex flex-col gap-3"
      aria-labelledby="open-stay-heading"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <IconHeading icon="hotel" id="open-stay-heading">
          いま滑れるエリアの宿を探す
        </IconHeading>
        <span className="rounded border border-line px-1.5 py-0.5 text-[11px] font-semibold text-sub">
          PR
        </span>
      </div>
      <p className="text-[13px] leading-[1.8] text-sub">
        営業中のスキー場があるエリアだけを並べています。泊まりで行くときは、滑れるスキー場の近くから宿を選ぶと、オープン延期の影響を受けにくくなります。
      </p>
      <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {areas.map(({ area, resorts }) => (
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
                  営業中：{resorts.map((r) => r.name).join("、")}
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
