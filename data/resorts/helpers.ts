import {
  type AreaKey,
  NO_VALUE,
  type Prefecture,
  type Resort,
  type ResortStatus,
  type Stat,
} from "@/lib/resort-types";

/** カードの1つめに出す積雪（まだ取得していないので「—」） */
export const SNOW: Stat = { label: "積雪", value: `${NO_VALUE} cm` };

/** 一覧に追加したスキー場（2026-11 追加分）。データが少ないものは分かる項目だけ入れる */
export function more(o: {
  id: string;
  name: string;
  prefecture: Prefecture;
  areaKey: AreaKey;
  areaLabel: string;
  status: ResortStatus;
  openingDate?: string;
  openingLabel?: string;
  stats?: Stat[];
  tags?: string[];
  url?: string;
  updatedAt?: string;
  group?: string;
  mapQuery?: string;
  newsUrl?: string;
  longClosed?: boolean;
}): Resort {
  const stats = o.stats ?? [];
  return {
    ...o,
    stats: [
      SNOW,
      ...stats,
      ...Array.from({ length: Math.max(0, 3 - stats.length) }, (_, i) => ({
        label: ["コース数", "リフト数", "最長滑走"][i] ?? "—",
        value: NO_VALUE,
      })),
    ].slice(0, 4),
    tags: o.tags ?? [],
  };
}
