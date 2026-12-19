import type { Resort } from "@/lib/resorts";

/** Googleマップで探すときの検索語。同名のスキー場と取り違えないよう、まとまり名と県を付ける */
export function mapQuery(r: Resort) {
  return (
    r.mapQuery ??
    [r.group, r.name, `${r.prefecture}県`].filter(Boolean).join(" ")
  );
}

/** Googleマップで、現在地からスキー場までのルートを開くURL */
export function routeUrl(r: Resort) {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(mapQuery(r))}`;
}

/** 現在地からの道のりを開くボタン・リンクの文言（サイト内で同じ文言にそろえる） */
export function routeLabel(r: Pick<Resort, "name">) {
  return `現在地から${r.name}までの道のりをGoogleマップで見る`;
}

/** Googleマップで、指定した場所（駅など）からスキー場までの車のルートを開くURL */
export function routeFromUrl(r: Resort, origin: string) {
  const q = new URLSearchParams({
    api: "1",
    origin,
    destination: mapQuery(r),
    travelmode: "driving",
  });
  return `https://www.google.com/maps/dir/?${q.toString()}`;
}

/** 県内のスキー場を Googleマップで探すときの検索語（Google 側の検索結果なので、このサイトの一覧とは一致しない） */
export function prefMapQuery(prefecture: string) {
  return `${prefecture}県 スキー場`;
}

/** Googleマップで県内のスキー場の検索結果を開くURL */
export function prefMapUrl(prefecture: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(prefMapQuery(prefecture))}`;
}
