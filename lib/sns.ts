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

/** 志賀高原全体の公式（志賀高原観光協会） */
const SHIGA_KOGEN: ResortSns = {
  instagram: "https://www.instagram.com/shigakogen.jpn/",
  x: "https://x.com/shigaofficial",
  youtube: "https://www.youtube.com/@shigaofficial",
  facebook: "https://www.facebook.com/shigakogen",
};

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
  // 2026-12-04 追加（長野）
  blanche: {
    x: "https://x.com/blanche_ski",
    youtube: "https://www.youtube.com/@infoblanche",
  },
  "chateraise-koumi": {
    instagram: "https://www.instagram.com/chateraiseskivalleykoumi/",
    x: "https://x.com/reex_ski",
  },
  "chateraise-nobeyama": {
    instagram: "https://www.instagram.com/chateraiseski_n/",
    x: "https://x.com/chateraiseski",
  },
  cortina: {
    instagram: "https://www.instagram.com/hakubacortina/",
  },
  "echo-valley": {},
  "fujimi-panorama": {
    x: "https://x.com/fujimi_panorama",
    youtube: "https://www.youtube.com/@fujimipanorama1",
  },
  iizuna: {
    instagram: "https://www.instagram.com/iizunaresort/",
    x: "https://x.com/1127resort",
  },
  iwatake: {
    instagram: "https://www.instagram.com/hakuba_iwatake_mountain_resort/",
    x: "https://x.com/HakubaIwatake",
  },
  jigatake: {
    instagram: "https://www.instagram.com/jigatake_snow_resort/",
  },
  kashimayari: {
    instagram: "https://www.instagram.com/kashimayari.ski_park/",
    x: "https://x.com/kashimayariSV",
    youtube: "https://www.youtube.com/@kashimayari.ski_park",
    tiktok: "https://www.tiktok.com/@kashimayari.ski_park",
  },
  komaruyama: {
    instagram: "https://www.instagram.com/komaru1966/",
    x: "https://x.com/komaruyama2001",
  },
  kurohime: {
    instagram: "https://www.instagram.com/kurohime_kogen_snowpark/",
    x: "https://x.com/kurohime_kogen",
  },
  kurumayama: {
    instagram: "https://www.instagram.com/kurumayama_skyplaza/",
    x: "https://x.com/skypark1925",
    youtube: "https://www.youtube.com/@kurumayamaTV",
    tiktok: "https://www.tiktok.com/@kurumayama_skypark",
    facebook: "https://www.facebook.com/Kurumayama1925/",
  },
  madarao: {
    instagram: "https://www.instagram.com/madarao.ski/",
    x: "https://x.com/the_madarao",
  },
  minenohara: {
    instagram: "https://www.instagram.com/rewild_ninja_snow_highland/",
    x: "https://x.com/NinjaSnowLand",
  },
  "norikura-hakuba": {
    instagram: "https://www.instagram.com/hakunori_official/",
    x: "https://x.com/hakubaalps",
  },
  parada: {
    instagram: "https://www.instagram.com/sakuparada/",
    x: "https://x.com/39parada",
    youtube: "https://www.youtube.com/channel/UCiZo7IhhAfi6ZRrM0CIqKOA",
  },
  romance: {
    instagram: "https://www.instagram.com/snowresort_romance/",
    x: "https://x.com/romance_ski",
  },
  "royal-hill": {
    instagram: "https://www.instagram.com/shirakabakoroyalhill/",
    x: "https://x.com/_shirakabako",
  },
  ryuo: {
    instagram: "https://www.instagram.com/soraterrace_ryuooski/",
    x: "https://x.com/ryuooski",
    youtube: "https://www.youtube.com/channel/UCA33NWdiXsHqJN7HqB46cZg",
    tiktok: "https://www.tiktok.com/@soraterrace.ryuooskipark",
    facebook: "https://www.facebook.com/soraterrace.ryuooski",
  },
  sanosaka: {
    instagram: "https://www.instagram.com/wrh_sanosaka/",
    x: "https://x.com/wrh_sanosaka",
  },
  "shiga-kumanoyu": {
    instagram: "https://www.instagram.com/kumanoyu_ski_area/",
    youtube: "https://www.youtube.com/channel/UC9rA3oJa94_m45Km0OJpO5w",
    facebook: "https://www.facebook.com/kumanoyulift",
  },
  "shiga-okushiga": {
    instagram: "https://www.instagram.com/okushigakogen_resort/",
    x: "https://x.com/okushigakogen",
  },
  "shiga-shibutoge": {
    instagram: "https://www.instagram.com/yokoteyama2307/",
    x: "https://x.com/2307Mt",
  },
  "shiga-yakebitaiyama": {
    x: "https://x.com/yakebiski",
    youtube: "https://www.youtube.com/@officialshigakogenyakebita9269",
  },
  "shiga-yokoteyama": {
    instagram: "https://www.instagram.com/yokoteyama2307/",
    x: "https://x.com/2307Mt",
  },
  "shirakaba-2in1": {
    instagram: "https://www.instagram.com/2in1ski_official/",
    x: "https://x.com/shirakaba2in1",
  },
  "shirakaba-kokusai": {
    instagram: "https://www.instagram.com/shirakabakokusai/",
    x: "https://x.com/shirakabakogen",
  },
  sugadaira: {
    instagram: "https://www.instagram.com/sugadaira_snowresort/",
    x: "https://x.com/sugadaira_snow",
    youtube: "https://www.youtube.com/channel/UCQynGaPHMEd9NdPG4yutrIQ",
    tiktok: "https://www.tiktok.com/@sugadaira_snowresort",
    facebook: "https://www.facebook.com/sugadairasnowresort/",
  },
  takamine: {
    instagram: "https://www.instagram.com/takamine_mountainresort/",
  },
  tangram: {
    instagram: "https://www.instagram.com/tangram.madarao/",
  },
  "tateshina-tokyu": {
    instagram: "https://www.instagram.com/tateshina109gc/",
  },
  togakushi: {
    x: "https://x.com/togacky",
    youtube: "https://www.youtube.com/channel/UCf6Ri9HfEyIw3I-_zs1lK8A",
  },
  togari: {
    x: "https://x.com/togari_jp_",
    youtube: "https://www.youtube.com/user/togariski",
  },
  tsugaike: {
    instagram: "https://www.instagram.com/tsugaike_kogen/",
    x: "https://x.com/gogotsugaike",
    youtube: "https://www.youtube.com/channel/UCoqB-h-vzcV__rp538kSmBQ",
    tiktok: "https://www.tiktok.com/@tsugaike_kogen",
    facebook: "https://www.facebook.com/tsugaikeresort",
  },
  "x-jam": {
    instagram: "https://www.instagram.com/xjam_takaifuji/",
    x: "https://x.com/JamzoX",
  },
  yachiho: {
    instagram: "https://www.instagram.com/yachiho_ski/",
    x: "https://x.com/yachiho_ski",
    youtube: "https://www.youtube.com/channel/UC7ktQfHR0K-srzbmBbB5iGQ",
  },
  yomase: {},
  yunomaru: {
    x: "https://x.com/info_yunomaru",
    youtube:
      "https://www.youtube.com/@%E5%85%AC%E5%BC%8F%E4%BF%A1%E5%B7%9E%E6%B9%AF%E3%81%AE%E4%B8%B8%E3%82%B9%E3%82%AD%E3%83%BC%E5%A0%B4",
  },
  // 志賀高原の中央エリアは単独の公式SNSがないため、志賀高原全体の公式を載せる
  "shiga-giant": SHIGA_KOGEN,
  "shiga-hasuike": SHIGA_KOGEN,
  "shiga-higashitateyama": SHIGA_KOGEN,
  "shiga-hoppo-bunadaira": SHIGA_KOGEN,
  "shiga-ichinose-diamond": SHIGA_KOGEN,
  "shiga-ichinose-family": SHIGA_KOGEN,
  "shiga-ichinose-yamanokami": SHIGA_KOGEN,
  "shiga-maruike": SHIGA_KOGEN,
  "shiga-nishitateyama": SHIGA_KOGEN,
  "shiga-sunvalley": SHIGA_KOGEN,
  "shiga-takamagahara": SHIGA_KOGEN,
  "shiga-tanne": SHIGA_KOGEN,
  "shiga-terakoya": SHIGA_KOGEN,
  // ---- 福島（公式サイトに載っているリンク。2026-12-13 確認） ----
  nekoma: {
    instagram: "https://www.instagram.com/nekoma.mountain/",
    x: "https://x.com/nekoma_mountain",
    youtube: "https://www.youtube.com/@nekoma.mountain",
    facebook: "https://www.facebook.com/nekoma.mountain/",
  },
  grandeco: {
    instagram: "https://www.instagram.com/enresort.grandeco/",
    x: "https://x.com/grandeco",
    facebook: "https://www.facebook.com/En-Resort-Grandeco-125932050405440",
  },
  inawashiro: {
    instagram: "https://www.instagram.com/inawashiro_ski/",
    x: "https://x.com/inawashiro_ski",
    youtube: "https://www.youtube.com/channel/UC8AHDeJk9r2ko0f2LWp8h1A",
    facebook: "https://www.facebook.com/snowparadise.iNAWASHiRO",
  },
  numajiri: {
    instagram: "https://www.instagram.com/sns.numajiri/",
    x: "https://x.com/numajiri_office",
    youtube: "https://www.youtube.com/channel/UCB99UYrvqQzuY1h4E32oRBw",
  },
  listel: {
    instagram: "https://www.instagram.com/listelskifantasia/",
  },
  adatara: {
    instagram: "https://www.instagram.com/adatara_resort/",
    x: "https://x.com/adatara_resort",
    facebook: "https://www.facebook.com/adatarakougen/",
  },
  takatsue: {
    instagram: "https://www.instagram.com/takatsueski/",
    x: "https://x.com/TakatsueStaff",
    youtube: "https://www.youtube.com/channel/UC0-sWcNQujWeLjtuJ8xbNPw",
    facebook: "https://www.facebook.com/takatsue/",
  },
  nango: {
    instagram: "https://www.instagram.com/nango_ski/",
    x: "https://x.com/nango_ski",
    tiktok: "https://www.tiktok.com/@nango_ski",
    facebook: "https://www.facebook.com/nango.ski/",
  },
  sannokura: {
    x: "https://x.com/aquagerende",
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
