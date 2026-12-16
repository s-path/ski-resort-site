import { IconHeading } from "@/components/IconHeading";
import { type Hotel, nearbyHotels } from "@/lib/hotels";
import type { Resort } from "@/lib/resorts";
import {
  STAY_IMPRESSION_PIXEL,
  type StayArea,
  stayAreaFor,
  stayLink,
} from "@/lib/stay-links";
import { ExternalIcon } from "./Badges";

const yen = (n: number) => n.toLocaleString("ja-JP");

/** 詳細ページの「近くの宿」。楽天トラベルのアフィリエイトリンク。取れなければ何も出さない */
export async function NearbyHotels({ resort }: { resort: Resort }) {
  const hotels = await nearbyHotels(resort);
  const area = stayAreaFor(resort);
  if (hotels.length === 0 && !area) return null;

  return (
    <section className="flex flex-col gap-4" aria-labelledby="hotels-heading">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <IconHeading icon="hotel" id="hotels-heading">
          {resort.name}周辺の宿
        </IconHeading>
        <span className="rounded border border-line px-1.5 py-0.5 text-[11px] font-semibold text-sub">
          PR
        </span>
      </div>
      {hotels.length > 0 && (
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {hotels.map((h) => (
            <HotelCard key={h.id} hotel={h} />
          ))}
        </ul>
      )}
      {area && <AreaLink area={area} />}
      <p className="text-xs text-sub">
        {hotels.length > 0
          ? "楽天トラベルの情報です。料金は1泊あたりの目安の最安値（税込）で、日程や人数によって変わります。"
          : "楽天トラベルで、このスキー場があるエリアの宿をまとめて探せます。日程と人数を入れると空室と料金が出ます。"}
        リンク先で予約すると、当サイトに紹介料が入ることがあります。
      </p>
    </section>
  );
}

/** 楽天トラベルのエリアの宿一覧へのボタン（A8.net経由のアフィリエイトリンク） */
function AreaLink({ area }: { area: StayArea }) {
  return (
    <div className="flex flex-col gap-1">
      <a
        href={stayLink(area)}
        target="_blank"
        rel="sponsored noopener noreferrer"
        className="btn inline-flex min-h-11 items-center justify-center gap-2 self-start rounded-lg bg-navy-700 px-[18px] py-2 text-sm font-semibold text-white"
      >
        楽天トラベルで{area.label}の宿を探す
        <ExternalIcon />
        <span className="sr-only">（新しいタブで開く）</span>
      </a>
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
    </div>
  );
}

function HotelCard({ hotel: h }: { hotel: Hotel }) {
  return (
    <li>
      <a
        href={h.url}
        target="_blank"
        rel="sponsored noopener noreferrer"
        className="lift group flex h-full gap-3 rounded-xl border border-line p-3"
      >
        {h.thumbnail ? (
          // 楽天の画像サーバーの画像をそのまま表示する（最適化は不要な小さいサムネイル）
          // biome-ignore lint/performance/noImgElement: 外部の小さなサムネイルのため next/image を使わない
          <img
            src={h.thumbnail}
            alt=""
            width={96}
            height={96}
            loading="lazy"
            className="h-24 w-24 shrink-0 rounded-lg bg-mist object-cover"
          />
        ) : (
          <span
            className="h-24 w-24 shrink-0 rounded-lg bg-mist"
            aria-hidden="true"
          />
        )}
        <span className="flex min-w-0 flex-col gap-1">
          <span className="line-clamp-2 text-sm font-bold text-navy-950 group-hover:underline">
            {h.name}
          </span>
          {h.reviewAverage ? (
            <span className="text-xs text-sub">
              <span className="text-[#F2D000]" aria-hidden="true">
                ★
              </span>{" "}
              {h.reviewAverage.toFixed(2)}
              {h.reviewCount ? `（${yen(h.reviewCount)}件）` : ""}
            </span>
          ) : null}
          {h.minCharge ? (
            <span className="text-sm font-semibold tabular-nums">
              {yen(h.minCharge)}円〜
              <span className="text-xs font-normal text-sub"> /泊</span>
            </span>
          ) : null}
          {h.access && (
            <span className="line-clamp-1 text-xs text-sub">{h.access}</span>
          )}
          <span className="mt-auto inline-flex items-center gap-1 text-xs font-semibold text-navy-700">
            楽天トラベルで見る
            <ExternalIcon />
            <span className="sr-only">（新しいタブで開く）</span>
          </span>
        </span>
      </a>
    </li>
  );
}
