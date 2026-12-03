/**
 * スキー場の公式SNS。プロフィールに「公式」とあるか、プロフィールのリンクが公式サイトのものだけを載せる。
 * スクールやホテル、ファンのアカウントは載せない。
 * ここに載っているスキー場は「確認済み」。載っていないSNSは「公式なし」としてグレーアウトで表示する。
 */
export const SNS_CHECKED_AT = "2026-12-03";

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
