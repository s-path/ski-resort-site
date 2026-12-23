// 楽天トラベル 観光体験（https://experiences.travel.rakuten.co.jp/）で売られているリフト券への
// アフィリエイトリンク（楽天アフィリエイト）。
// - 商品ページの題名で、スキー場と券の種類を確かめたものだけ入れる（確認日：CHECKED_AT）
// - 価格はサイトに載せない（楽天側で変わるため）。リンクには rel="sponsored" と「PR」を付ける
// - リンク先URLには「?」以降のパラメータを付けない
// - 値はリンクに含まれて公開されるもので、秘密の情報ではない

/** 楽天アフィリエイトのID（リンクの hgc/ の後ろに入る） */
const RAKUTEN_AFFILIATE_ID = "5b5631dd.a69faa6b.5b5631de.33c09b34";
/** 楽天アフィリエイトのリンク作成ツールが付ける値（テキストリンク） */
const LINK_TAIL =
  "link_type=text&ut=eyJwYWdlIjoidXJsIiwidHlwZSI6InRleHQiLCJjb2wiOjF9";

export const TICKET_AFFILIATE_CHECKED_AT = "2026-12-23";

export type TicketAffiliate = {
  /** 楽天トラベル 観光体験の商品番号（/experiences/<番号>） */
  experienceId: number;
  /** ボタンと説明に出す券の名前 */
  label: string;
  /** リフト券だけか、レンタルなどとのセットか */
  kind: "ticket" | "set";
};

const t = (experienceId: number, label: string): TicketAffiliate => ({
  experienceId,
  label,
  kind: "ticket",
});
const set = (experienceId: number, label: string): TicketAffiliate => ({
  experienceId,
  label,
  kind: "set",
});

/** 志賀高原の全山共通リフト券（志賀高原の各スキー場で使える） */
const SHIGA = t(63046, "志賀高原 全山共通リフト券（1日券）");

const BY_RESORT: Record<string, TicketAffiliate> = {
  happo: t(63180, "1日リフト券"),
  grandeco: t(63167, "リフト1日券"),
  palcall: t(63376, "1日リフト券"),
  kurumayama: t(63398, "リフト券"),
  nekoma: t(63432, "リフト1日券"),
  togari: t(63202, "リフト券（1日券）"),
  "kamui-misaka": t(63527, "リフト1日券"),
  jigatake: t(63383, "リフト券"),
  iwatake: t(63551, "前売リフト券"),
  "yuzawa-kogen": t(63594, "リフト乗車チケット（1日券）"),
  "hakkaisan-sanroku": t(63207, "リフト券（1日券）"),
  iizuna: t(63418, "リフト券"),
  "fujimi-panorama": t(63513, "リフト・ゴンドラ1日券"),
  yomase: t(63350, "よませ温泉＆X-JAM高井富士 共通リフト券（1日券）"),
  "x-jam": t(63350, "よませ温泉＆X-JAM高井富士 共通リフト券（1日券）"),
  naspa: t(63482, "リフト券"),
  "chateraise-nobeyama": t(63457, "1日リフト券"),
  "chateraise-koumi": t(63453, "1日リフト券"),
  numajiri: t(63406, "リフト券（1日券）"),
  sanosaka: t(63375, "リフト券"),
  // レンタルなどとのセット（リフト券だけの商品は載っていない）
  "karuizawa-prince": set(61068, "リフト1日券＋ギアレンタル"),
  goryu: set(63369, "リフト券＋スキー・スノーボードレンタル"),
  kandatsu: set(54655, "リフト1日券＋ギアレンタル"),
  hunter: set(61830, "リフト1日券＋スキー・ウェアレンタル"),
  kashimayari: set(63372, "リフト券＋入浴券"),
  tsugaike: set(63373, "リフト券＋レンタル"),
};

/** そのスキー場のリフト券（楽天トラベル 観光体験）。なければ undefined */
export function ticketAffiliateFor(
  resortId: string,
): TicketAffiliate | undefined {
  return (
    BY_RESORT[resortId] ?? (resortId.startsWith("shiga-") ? SHIGA : undefined)
  );
}

/** 楽天アフィリエイト経由のリンク */
export function ticketAffiliateLink(a: TicketAffiliate): string {
  const page = `https://experiences.travel.rakuten.co.jp/experiences/${a.experienceId}`;
  return `https://hb.afl.rakuten.co.jp/hgc/${RAKUTEN_AFFILIATE_ID}/?pc=${encodeURIComponent(page)}&${LINK_TAIL}`;
}

/** 入っているスキー場のid（テスト・確認用） */
export const TICKET_AFFILIATE_RESORT_IDS = Object.keys(BY_RESORT);
