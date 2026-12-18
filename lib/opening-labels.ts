// オープン日が出ていないときの表示（openingLabel）の決まった書き方。
// データ（data/resorts/）ではこの定数・関数を使い、同じ意味の文言がばらばらにならないようにする。

/** オープンが延期され、新しい日がまだ出ていない */
export const POSTPONED_TBD = "オープン延期（日程未定）";

/** 公式で確かめられていない（延期の発表もない） */
export const OPENING_CHECKING = "オープン日は確認中";

/** 延期で、公式が見込みや発表の予定を出しているとき。例：postponed("12/23前後を予定") */
export function postponed(note: string): string {
  return `オープン延期（${note}）`;
}

/** 観光（ゴンドラ・アクティビティ）だけ営業していて、スキーはまだ滑れない。from は「12/18」のような日付 */
export function sightseeingOnly(from: string): string {
  return `スキー営業開始は未定（${from}から観光営業のみ）`;
}

/** 確認中の文言に、その日の様子を足す。例：checking("12/18はコース・リフトとも運行なし") */
export function checking(note: string): string {
  return `${OPENING_CHECKING}（${note}）`;
}

export function isSightseeingOnlyLabel(label: string | undefined): boolean {
  return /観光営業のみ/.test(label ?? "");
}

export function isCheckingLabel(label: string | undefined): boolean {
  return (label ?? "").startsWith(OPENING_CHECKING);
}
