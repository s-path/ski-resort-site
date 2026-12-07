import { NO_VALUE, type Resort, type Stat } from "./resorts";

/** 同じ項目とみなすラベル（カードの短い名前 → 詳しい情報の名前） */
const SPEC_ALIAS: Record<string, string> = {
  最長滑走: "最長滑走距離",
  ダウンヒル: "最長滑走距離",
  山頂標高: "標高",
  最高地点: "標高",
};

const sameLabel = (label: string) => SPEC_ALIAS[label] ?? label;

/** 値が「—」だけの項目は出さない */
const hasValue = (v: string) => !v.startsWith(NO_VALUE);

/**
 * 詳細ページの「ゲレンデ情報」に並べる項目。
 * 詳しい情報（出典付き）を先に、カードの数字のうち同じ項目でないものを後ろに足す。
 */
export function resortSpecs(r: Resort): Stat[] {
  const detailSpecs = r.detail?.specs ?? [];
  const covered = new Set(detailSpecs.map((s) => sameLabel(s.label)));
  const cardSpecs = r.stats.filter(
    (s) => s.label !== "積雪" && !covered.has(sameLabel(s.label)),
  );
  return [...detailSpecs, ...cardSpecs].filter((s) => hasValue(s.value));
}
