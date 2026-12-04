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
