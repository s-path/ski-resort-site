/**
 * スキー場の公式SNS。プロフィールに「公式」とあるか、プロフィールのリンクが公式サイトのものだけを載せる。
 * スクールやホテル、ファンのアカウントは載せない。
 * ここに載っているスキー場は「確認済み」。載っていないSNSは「公式なし」としてグレーアウトで表示する。
 */
export const SNS_CHECKED_AT = "2026-12-04";

export type SnsKind = "instagram" | "x" | "youtube" | "tiktok" | "facebook";

export type ResortSns = Partial<Record<SnsKind, string>>;

export const SNS_LABEL: Record<SnsKind, string> = {
  instagram: "Instagram",
  x: "X",
  youtube: "YouTube",
  tiktok: "TikTok",
  facebook: "Facebook",
};

/** 表示する順番 */
export const SNS_ORDER: SnsKind[] = [
  "instagram",
  "x",
  "youtube",
  "tiktok",
  "facebook",
];

const SNS: Record<string, ResortSns> = {
  marunuma: {
    instagram: "https://www.instagram.com/marunumaig/",
    x: "https://x.com/marunumakogen",
  },
  kawaba: {
    x: "https://x.com/kawabaski",
    youtube: "https://www.youtube.com/user/KawabaTV1",
  },
  naeba: {
    x: "https://x.com/Naebanow",
    youtube: "https://www.youtube.com/@Naebachannel",
  },
  kandatsu: {
    instagram: "https://www.instagram.com/insta.kandatsu/",
    x: "https://x.com/KandatsuPegasus",
  },
  happo: {
    instagram: "https://www.instagram.com/hakubahappoone/",
    x: "https://x.com/hakuba_happo",
  },
  nozawa: {
    instagram: "https://www.instagram.com/nozawaski/",
    x: "https://x.com/nozawanaski",
  },
  tambara: {
    instagram: "https://www.instagram.com/tambaratokyuresort/",
    x: "https://x.com/tambaraskipark",
  },
  gala: {
    instagram: "https://www.instagram.com/galayuzawa_official/",
    x: "https://x.com/GALA_yuzawa",
    youtube: "https://www.youtube.com/@galatv1181",
  },
  ishiuchi: {
    instagram: "https://www.instagram.com/ishiuchimaruyama/",
    x: "https://x.com/ishiuchi_IM",
  },
  hunter: {
    instagram: "https://www.instagram.com/hunter_mountain_jpn/",
    x: "https://x.com/huntama",
    youtube: "https://www.youtube.com/@huntermt4580",
    tiktok: "https://www.tiktok.com/@hunter_mountain",
  },
  yeti: {
    instagram: "https://www.instagram.com/yeti_snowresort/",
    x: "https://x.com/snowtownYeti",
  },
  goryu: {
    instagram: "https://www.instagram.com/hakubagoryuofficial/",
    x: "https://x.com/goryu_official",
    youtube: "https://www.youtube.com/@goryuofficial5046",
  },
  "karuizawa-prince": {
    instagram: "https://www.instagram.com/karusuki_official/",
  },
  // 2026-12-04 追加（群馬・栃木・埼玉・山梨）
  sayama: {
    instagram: "https://www.instagram.com/sayamaski_official/",
    x: "https://x.com/Sayama_ski",
  },
  fujiten: {
    x: "https://x.com/fujiten_now",
  },
  "kamui-misaka": {
    instagram: "https://www.instagram.com/kamuimisaka_official/",
    x: "https://x.com/kamuimisaka_ski",
  },
  sunmeadows: {
    instagram: "https://www.instagram.com/sunmeadows3302/",
    x: "https://x.com/sunmeadows",
  },
  edelweiss: {
    instagram: "https://www.instagram.com/edelweiss_ski/",
  },
  "nikko-yumoto": {
    x: "https://x.com/yumotoski01",
  },
  fujiwara: {},
  houdaigi: {
    instagram: "https://www.instagram.com/hodaigi.ski/",
    x: "https://x.com/houdaigiskiarea",
    youtube: "https://www.youtube.com/channel/UCZ1YJE_2SIDmazp4NyRt3-g",
    facebook: "https://www.facebook.com/houdaigiskiarea",
  },
  "karuizawa-snowpark": {
    instagram: "https://www.instagram.com/karuizawa_snowpark/",
    x: "https://x.com/karuizawasnow",
  },
  katashina: {
    instagram: "https://www.instagram.com/katashinakogen/",
    youtube: "https://www.youtube.com/@user-ru1gd8ko6c",
    facebook: "https://www.facebook.com/katashinakogen/",
  },
  kazawa: {
    instagram: "https://www.instagram.com/kazawasnowarea.kazawagreenarea/",
    x: "https://x.com/kazawasnow",
    youtube: "https://www.youtube.com/channel/UC1IsRxNxL5RE0Zor93oDpBw",
  },
  kusatsu: {
    x: "https://x.com/snowspa932",
  },
  manza: {
    x: "https://x.com/manzaspa_snow",
  },
  "minakami-kogen": {
    instagram: "https://www.instagram.com/minakamikogenresort200/",
    x: "https://x.com/minakami200l",
  },
  "mt-t": {
    x: "https://x.com/tenjindaira",
  },
  norn: {
    instagram: "https://www.instagram.com/nornsnow/",
    x: "https://x.com/nornsnow",
    youtube: "https://www.youtube.com/user/nornsnow6688",
    facebook: "https://www.facebook.com/nornminakami",
  },
  "oguna-hotaka": {
    instagram: "https://www.instagram.com/ognahotaka/",
    x: "https://x.com/ognahotaka",
    youtube: "https://www.youtube.com/channel/UCsTsJ04qEyoZoNU-YxOWa1A",
    facebook: "https://www.facebook.com/ognahotaka/",
  },
  okutone: {
    instagram: "https://www.instagram.com/okutone.snowpark/",
    x: "https://x.com/minakamiokutone",
    youtube: "https://www.youtube.com/@okutonesnowpark",
    facebook: "https://www.facebook.com/okutone.snowpark/",
  },
  "oze-iwakura": {
    instagram: "https://www.instagram.com/ozeiwakura_skiresort/",
    x: "https://x.com/ozeiwakura_2011",
  },
  "oze-tokura": {
    instagram: "https://www.instagram.com/ozetokura/",
  },
  palcall: {
    instagram: "https://www.instagram.com/palcall/",
    youtube: "https://www.youtube.com/channel/UCRAw8yfrBhMF2KDWCZvvzRA",
  },
  whitevalley: {
    x: "https://x.com/whitevalleyski",
  },
  // 2026-12-04 追加（新潟）
  "akakura-kanko": {
    instagram: "https://www.instagram.com/akakurakanko_ski_sky/",
  },
  "akakura-onsen": {
    instagram: "https://www.instagram.com/akakuraonsenskiarea/",
    x: "https://x.com/akakuraakakura",
  },
  arai: {
    instagram: "https://www.instagram.com/lottearairesort/",
  },
  "charmant-hiuchi": {
    instagram: "https://www.instagram.com/insidercharmant/",
    x: "https://x.com/insidercharmant",
    youtube: "https://www.youtube.com/@charmant_hiuchi",
  },
  "chateau-shiozawa": {
    youtube: "https://www.youtube.com/channel/UCDH6Go0Sp3Ed0fluqm0Gz0A",
  },
  "hakkaisan-sanroku": {
    x: "https://x.com/hakkaisanroku36",
  },
  ikenotaira: {
    instagram: "https://www.instagram.com/alpenblick.resort/",
    x: "https://x.com/ikenotairainfo",
    youtube: "https://www.youtube.com/channel/UCQLTDS8disWMxx1_jB3Ad2A",
  },
  iwappara: {
    instagram: "https://www.instagram.com/iwappara_ig/",
    x: "https://x.com/iwappara",
    youtube: "https://www.youtube.com/@iwapparachannel",
  },
  "joetsu-kokusai": {
    instagram: "https://www.instagram.com/jokoku_ig/",
    x: "https://x.com/jokoku_tw",
    youtube: "https://www.youtube.com/user/jkokusaichannel",
  },
  kagura: {
    instagram: "https://www.instagram.com/kagura__gram/",
    x: "https://x.com/kaguraski9221",
  },
  maiko: {
    instagram: "https://www.instagram.com/maikosnowresort/",
    x: "https://x.com/maiko_snow",
    youtube: "https://www.youtube.com/@maikosnowresort",
  },
  muika: {
    instagram: "https://www.instagram.com/muicasnowresort/",
    x: "https://x.com/muicasnowresort",
  },
  "muikamachi-hakkaisan": {
    instagram: "https://www.instagram.com/hakkaisanski/",
    x: "https://x.com/hakkai39",
  },
  "myoko-runrun": {},
  naspa: {
    instagram: "https://www.instagram.com/naspa_ski_official/",
    x: "https://x.com/naspanewotani",
  },
  okutadami: {
    x: "https://x.com/OkutaShipski",
  },
  suginohara: {
    instagram: "https://www.instagram.com/suginohara_official/",
  },
  "yuzawa-kogen": {
    instagram: "https://www.instagram.com/yuzawakogen/",
    x: "https://x.com/yuzawakogen",
  },
  "yuzawa-nakazato": {
    x: "https://x.com/yuzawa_nakazato",
  },
  "yuzawa-park": {
    instagram: "https://www.instagram.com/yuzawapark_ski/",
  },
};

const ALLOWED_HOSTS: Record<SnsKind, string[]> = {
  instagram: ["www.instagram.com", "instagram.com"],
  x: ["x.com", "twitter.com"],
  youtube: ["www.youtube.com", "youtube.com"],
  tiktok: ["www.tiktok.com", "tiktok.com"],
  facebook: ["www.facebook.com", "facebook.com"],
};

/** グレーアウトでも常に並べるSNS（Facebook は公式があるときだけ出す） */
const ALWAYS_SHOWN: SnsKind[] = ["instagram", "x", "youtube", "tiktok"];

export type SnsItem = {
  kind: SnsKind;
  label: string;
  /** 公式アカウントがないときは undefined（グレーアウトで表示） */
  url?: string;
};

function safeUrl(kind: SnsKind, url?: string) {
  if (!url) return undefined;
  try {
    const u = new URL(url);
    if (u.protocol !== "https:" || !ALLOWED_HOSTS[kind].includes(u.hostname))
      return undefined;
    return url;
  } catch {
    return undefined;
  }
}

/**
 * 表示する順に並べた公式SNS。想定外のURLは出さない。
 * まだ確認していないスキー場は空配列（行ごと出さない）。確認済みで公式がないSNSは url なしで返す
 */
export function getSns(resortId: string): SnsItem[] {
  const s = SNS[resortId];
  if (!s) return [];
  return SNS_ORDER.flatMap((kind) => {
    const url = safeUrl(kind, s[kind]);
    if (!url && !ALWAYS_SHOWN.includes(kind)) return [];
    return [{ kind, label: SNS_LABEL[kind], url }];
  });
}
