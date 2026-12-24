// サイト全体の設定。本番のURLは独自ドメイン。NEXT_PUBLIC_SITE_URL を設定すると上書きできる。
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://snowline-ski.com"
).replace(/\/$/, "");

export const SITE_NAME = "SNOWLINE 関東";

export const SITE_DESCRIPTION =
  // 掲載数は増減するので数字は入れず「100か所以上」とする（resorts.ts がこのファイルを読むため、ここから件数は参照できない）
  "関東から行けるスキー場の2026-27シーズンのオープン状況・積雪・リフト券やレンタル・ナイターの料金をまとめてチェック。群馬・新潟・長野・栃木・山梨・静岡・埼玉・福島の100か所以上を掲載。";

/** オープン日・料金のデータを最後に確認した日 */
export const DATA_UPDATED_AT = "2026-12-24";

export function absoluteUrl(path: string) {
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

/** 「2026-11-23」→「2026年11月23日」 */
export function formatJaDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return `${y}年${m}月${d}日`;
}

/** 今日の日付（日本時間、YYYY-MM-DD） */
export function todayInTokyo() {
  return new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Tokyo" }).format(
    new Date(),
  );
}

/**
 * Google AdSense のパブリッシャーID（ca-pub-＋16桁）。サイト運営者（s-path）のアカウントのもので、
 * ページのHTMLと /ads.txt に出る公開の値。public/ads.txt の pub- 番号と同じにする。
 * 別のIDで試すときだけ NEXT_PUBLIC_ADSENSE_CLIENT を入れる。"off" を入れるとタグもプライバシーポリシーの項も出さない
 */
const ADSENSE_CLIENT = "ca-pub-3030163720098003";

export function adsenseClient() {
  const v = process.env.NEXT_PUBLIC_ADSENSE_CLIENT?.trim();
  if (v === "off") return undefined;
  const id = v || ADSENSE_CLIENT;
  return /^ca-pub-\d{16}$/.test(id) ? id : undefined;
}

/** Google アナリティクス（GA4）の測定ID（G-XXXXXXX）。未設定なら GA のタグもプライバシーポリシーの GA の項も出さない */
export function gaId() {
  return normalizeGaId(process.env.NEXT_PUBLIC_GA_ID);
}

/**
 * 環境変数に入れた測定IDを G-XXXXXXX の形にそろえる。
 * 全角の文字・前後の空白や引用符・小文字が混ざっていても受け付け、形が合わなければ undefined
 */
export function normalizeGaId(raw: string | undefined) {
  const id = raw
    ?.normalize("NFKC")
    .replace(/[\s"'`]/g, "")
    .replace(/[‐-―−ー]/g, "-")
    .toUpperCase();
  return id && /^G-[A-Z0-9]+$/.test(id) ? id : undefined;
}
