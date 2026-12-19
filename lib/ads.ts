// Google AdSense の広告の枠（置く場所ごとの設定）。
//
// 広告ユニットのID（data-ad-slot。AdSense の「広告 → 広告ユニットごと」で作ると出る数字）が
// 入っていない場所には、何も出さない。まず AD_SLOT_DEFAULT に1つ入れれば、全部の場所で同じユニットを使う。
// 場所ごとに成績を分けて見たくなったら、AD_SLOTS にその場所だけ別のIDを入れる。

/** すべての場所で使う広告ユニットのID（数字だけ）。空なら広告の枠は出ない */
export const AD_SLOT_DEFAULT = "9678192111";

export const AD_PLACES = {
  /** オープン状況：件数のまとめの下（一覧の前） */
  openStatusTop: "オープン状況・件数のまとめの下",
  /** オープン状況：「いま営業中」の一覧の下 */
  openStatusMid: "オープン状況・営業中の一覧の下",
  /** 特集ページ共通：本文のいちばん下（動画・関連リンクの前） */
  guideBottom: "特集ページ・本文の下",
  /** スキー場ページ：営業状況・更新記録の下 */
  resortMid: "スキー場ページ・営業状況の下",
  /** スキー場ページ：本文のいちばん下 */
  resortBottom: "スキー場ページ・本文の下",
} as const;

export type AdPlace = keyof typeof AD_PLACES;

/** 場所ごとに別の広告ユニットを使うときだけ入れる */
export const AD_SLOTS: Partial<Record<AdPlace, string>> = {};

export function adSlotFor(place: AdPlace) {
  const id = AD_SLOTS[place] || AD_SLOT_DEFAULT;
  return /^\d{6,}$/.test(id) ? id : undefined;
}
