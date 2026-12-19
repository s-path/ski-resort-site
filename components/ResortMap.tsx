import { IconHeading } from "@/components/IconHeading";
import { mapQuery, routeLabel, routeUrl } from "@/lib/maps";
import type { Resort } from "@/lib/resorts";
import { Icon } from "./Icons";

/**
 * スキー場詳細の地図。Maps Embed API（無料）で埋め込む。
 * キー（NEXT_PUBLIC_GOOGLE_MAPS_EMBED_KEY）が未設定なら地図は出さず、Googleマップへのリンクだけ出す
 */
export function ResortMap({ resort: r }: { resort: Resort }) {
  const q = mapQuery(r);
  const key = process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_KEY;
  const open = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
  const route = routeUrl(r);
  return (
    <section className="flex flex-col gap-4" aria-labelledby="map-heading">
      <IconHeading icon="pin" id="map-heading">
        地図・アクセス
      </IconHeading>
      {key && (
        <div className="overflow-hidden rounded-xl border border-line bg-mist">
          <iframe
            title={`${r.name}の地図`}
            src={`https://www.google.com/maps/embed/v1/place?key=${encodeURIComponent(key)}&q=${encodeURIComponent(q)}&language=ja&region=JP`}
            className="block aspect-[4/3] w-full sm:aspect-[16/9]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      )}
      <div className="flex flex-wrap gap-2">
        <a
          href={route}
          target="_blank"
          rel="noopener noreferrer"
          className="btn inline-flex min-h-11 items-center gap-2 rounded-lg bg-navy-700 px-[18px] py-2 text-left text-sm font-semibold leading-snug text-white"
        >
          <Icon name="pin" size={16} className="shrink-0" />
          {routeLabel(r)}
          <span className="sr-only">（新しいタブで開く）</span>
        </a>
        <a
          href={open}
          target="_blank"
          rel="noopener noreferrer"
          className="chip inline-flex h-11 items-center gap-2 rounded-lg border border-line bg-white px-[18px] text-sm font-semibold text-navy-950"
        >
          <Icon name="map" size={16} className="text-navy-700" />
          Googleマップで開く
          <span className="sr-only">（新しいタブで開く）</span>
        </a>
      </div>
    </section>
  );
}
