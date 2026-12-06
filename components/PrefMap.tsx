import { prefMapQuery, prefMapUrl } from "@/lib/maps";
import { Icon, IconTile } from "./Icons";

/**
 * 県別ページの地図。Googleマップで「〇〇県 スキー場」を検索した結果を Maps Embed API（無料）で埋め込む。
 * Google 側の検索結果なので、このサイトの一覧と一致しないことを添える。
 * キー（NEXT_PUBLIC_GOOGLE_MAPS_EMBED_KEY）が未設定なら地図は出さず、Googleマップへのリンクだけ出す
 */
export function PrefMap({
  prefecture,
  label,
}: {
  prefecture: string;
  label: string;
}) {
  const key = process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_KEY;
  const q = prefMapQuery(prefecture);
  return (
    <section className="flex flex-col gap-4" aria-labelledby="pref-map-heading">
      <h2
        id="pref-map-heading"
        className="flex items-center gap-2.5 text-xl font-bold text-navy-950"
      >
        <IconTile name="pin" />
        {label}県のスキー場を地図で見る
      </h2>
      {key && (
        <div className="overflow-hidden rounded-xl border border-line bg-mist">
          <iframe
            title={`${label}県のスキー場の地図（Googleマップの検索結果）`}
            src={`https://www.google.com/maps/embed/v1/search?key=${encodeURIComponent(key)}&q=${encodeURIComponent(q)}&language=ja&region=JP`}
            className="block aspect-[4/3] w-full sm:aspect-[16/9]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      )}
      <a
        href={prefMapUrl(prefecture)}
        target="_blank"
        rel="noopener noreferrer"
        className="btn inline-flex h-11 w-fit items-center gap-2 rounded-lg bg-navy-700 px-[18px] text-sm font-semibold text-white"
      >
        <Icon name="map" size={16} />
        Googleマップで{label}県のスキー場を見る
        <span className="sr-only">（新しいタブで開く）</span>
      </a>
      <p className="text-xs leading-[1.8] text-sub">
        地図は Googleマップで「{q}
        」を検索した結果です。休業中のスキー場が出たり、このページのスキー場が出なかったりすることがあります。オープン日や料金は上の一覧をご覧ください。
      </p>
    </section>
  );
}
