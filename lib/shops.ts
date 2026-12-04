/**
 * ショップ特集（/shops）のお店。
 * 載せるのは、紹介記事や店の情報で中身を確かめられたお店だけ。営業時間・定休日は季節で変わるので載せない。
 * 確認した日は SHOPS_CHECKED_AT。出典は各お店の source。
 */
export const SHOPS_CHECKED_AT = "2026-12-04";

/** 何をしに行くか（チップで絞り込む） */
export type ShopPurpose = "first" | "boots" | "tune" | "big";

export const PURPOSE_LABEL: Record<ShopPurpose, string> = {
  first: "はじめての一式",
  boots: "ブーツ・足の悩み",
  tune: "チューンナップ",
  big: "品ぞろえで比べる",
};

/** 地域（この順にセクションを並べる） */
export const SHOP_REGIONS = [
  "神田・御茶ノ水",
  "東京（神田以外）",
  "神奈川",
  "埼玉",
  "千葉",
  "群馬・栃木",
  "茨城",
] as const;
export type ShopRegion = (typeof SHOP_REGIONS)[number];

export type Shop = {
  id: string;
  name: string;
  region: ShopRegion;
  /** 市区町村・最寄り駅などの目安 */
  place: string;
  purposes: ShopPurpose[];
  /** このお店を選ぶ理由（出典で確かめられたことだけ） */
  why: string;
  source: { label: string; url: string };
};

const YAMAHACK = "YAMA HACK（2026-11-28更新）";

export const SHOPS: Shop[] = [
  // ── 神田・御茶ノ水 ──
  {
    id: "fuso",
    name: "FUSO SNOWBOARD",
    region: "神田・御茶ノ水",
    place: "千代田区神田小川町",
    purposes: ["first", "big", "tune"],
    why: "ギア館とウェア＆アクセ館に分かれた老舗。初心者向けのセットから上級者向けのアイテムまでそろい、チューンナップも頼めます。",
    source: { label: YAMAHACK, url: "https://yamahack.com/1937" },
  },
  {
    id: "the-suns",
    name: "THE SUNS 神田小川町店",
    region: "神田・御茶ノ水",
    place: "千代田区神田小川町",
    purposes: ["first", "big"],
    why: "ムラサキスポーツが手がける、サーフィンとスノーボードの3フロアの大型店。新作のウェアや小物をまとめて見比べたいときに。",
    source: { label: YAMAHACK, url: "https://yamahack.com/1937/2" },
  },
  {
    id: "f-janck",
    name: "F-JANCK",
    region: "神田・御茶ノ水",
    place: "千代田区神田小川町",
    purposes: ["big", "tune"],
    why: "1995年創業。ウェアの品ぞろえが多く、正規品だけを扱っています。チューンナップにも対応。",
    source: { label: YAMAHACK, url: "https://yamahack.com/1937/2" },
  },
  {
    id: "juice",
    name: "JUICE",
    region: "神田・御茶ノ水",
    place: "千代田区神田小川町（小川町駅の近く）",
    purposes: ["tune"],
    why: "チューンナップに力を入れていて、ワックスの浸透機（Vサーモ）を置いています。板の手入れを相談したいときに。",
    source: { label: YAMAHACK, url: "https://yamahack.com/1937/2" },
  },
  {
    id: "onemake",
    name: "ワンメイク チューンナップショップ",
    region: "神田・御茶ノ水",
    place: "千代田区神田小川町",
    purposes: ["tune"],
    why: "メンテナンスの専門店。赤外線で温める自動ワックスマシンを入れていて、シーズン前の仕上げを任せられます。",
    source: { label: YAMAHACK, url: "https://yamahack.com/1937/2" },
  },
  // ── 東京（神田以外） ──
  {
    id: "alpen-tokyo",
    name: "Alpen TOKYO（8階 ウィンター売り場）",
    region: "東京（神田以外）",
    place: "新宿区新宿（新宿駅東口）",
    purposes: ["first", "big"],
    why: "アルペンの旗艦店。8階にスキー・スノーボード用品が集まり、板はそれぞれ500点以上。入門向けの板とビンディングのセットもあります（2022年の発表時点）。",
    source: {
      label: "GetNavi web",
      url: "https://getnavi.jp/entertainment/805450/",
    },
  },
  {
    id: "town-pump",
    name: "Town Pump",
    region: "東京（神田以外）",
    place: "墨田区（錦糸町・亀戸の近く）",
    purposes: ["boots", "tune"],
    why: "オーナーはプロのブーツも手がけるシューフィッター。インソール（SIDAS）のフルカスタムも作れるので、足が痛くなりやすい人に。",
    source: {
      label: "タイムアウト東京",
      url: "https://www.timeout.jp/tokyo/ja/%E3%82%B7%E3%83%A7%E3%83%83%E3%83%94%E3%83%B3%E3%82%B0/%E3%82%BF%E3%82%A6%E3%83%B3%E3%83%9D%E3%83%B3%E3%83%97",
    },
  },
  {
    id: "bs-east",
    name: "b's east",
    region: "東京（神田以外）",
    place: "町田市（町田駅の近く）",
    purposes: ["boots", "tune"],
    why: "足裏の形に合わせたアドバイスに定評があり、ブーツの販売数とチューンナップの実績が多いお店です。",
    source: { label: YAMAHACK, url: "https://yamahack.com/1937/2" },
  },
  {
    id: "off-1",
    name: "OFF-1",
    region: "東京（神田以外）",
    place: "福生市",
    purposes: ["tune"],
    why: "新作の販売に加えて、シーズン後の板のリフレッシュや低温サーモワックスも頼めます。夜まで営業していて仕事帰りに寄りやすいお店です。",
    source: { label: YAMAHACK, url: "https://yamahack.com/1937/2" },
  },
  // ── 神奈川 ──
  {
    id: "jack-in-the-box",
    name: "JACK IN THE BOX",
    region: "神奈川",
    place: "川崎市高津区（溝の口）",
    purposes: ["first", "tune"],
    why: "シーズン中は夜遅くまで営業。長く続けるための道具選びを相談できます。チューンナップにも対応。",
    source: { label: YAMAHACK, url: "https://yamahack.com/1937/3" },
  },
  {
    id: "spiny",
    name: "SPINY",
    region: "神奈川",
    place: "平塚市（湘南ブラッシュ内）",
    purposes: ["first", "tune"],
    why: "併設の湘南ブラッシュで無料レッスンを開いています。買ってすぐ練習したい初心者に。",
    source: { label: YAMAHACK, url: "https://yamahack.com/1937/3" },
  },
  // ── 埼玉 ──
  {
    id: "suffice",
    name: "SUFFICE",
    region: "埼玉",
    place: "さいたま市南区（南浦和・浦和）",
    purposes: ["big", "tune"],
    why: "スノーボード用品とウェアの品ぞろえが多く、新作の入荷も早いお店。人気の品は売り切れることがあるので早めの相談を。",
    source: { label: YAMAHACK, url: "https://yamahack.com/1937/4" },
  },
  // ── 千葉 ──
  {
    id: "shift",
    name: "SHIFT",
    region: "千葉",
    place: "船橋市",
    purposes: ["first", "tune"],
    why: "1995年にチューニングショップとして始まったお店。初心者の素朴な質問にも答えてくれて、板を買うとチューンとVサーモワックスの特典があります。",
    source: {
      label: "SHIFT（楽天市場店）",
      url: "https://www.rakuten.co.jp/shift-snowboard/contents/welcome/",
    },
  },
  // ── 群馬・栃木 ──
  {
    id: "twoeight",
    name: "TWOEIGHT",
    region: "群馬・栃木",
    place: "群馬県太田市",
    purposes: ["first", "tune"],
    why: "ブランドごとに選び抜いた品ぞろえで、限定ボードもあります。初心者のギア選びも相談しやすいお店です。",
    source: { label: YAMAHACK, url: "https://yamahack.com/1937/4" },
  },
  {
    id: "module",
    name: "MODULE",
    region: "群馬・栃木",
    place: "栃木県大田原市",
    purposes: ["tune"],
    why: "厳選した品ぞろえと、質の高いチューニングで根強いファンがいるお店です。",
    source: { label: YAMAHACK, url: "https://yamahack.com/1937/4" },
  },
  // ── 茨城 ──
  {
    id: "mind",
    name: "mind（ソサイアティ02水戸店）",
    region: "茨城",
    place: "水戸市",
    purposes: ["first", "big"],
    why: "広い店内に各ブランドの板やウェア・ゴーグルがそろい、初心者から上級者まで相談にのってくれます。",
    source: { label: YAMAHACK, url: "https://yamahack.com/1937/3" },
  },
  {
    id: "scene",
    name: "SCENE SB SHOP",
    region: "茨城",
    place: "土浦市",
    purposes: ["tune"],
    why: "スノーボードとスケートボードの専門店。ウェアのレンタルやチューンナップもあり、中古も扱っています。",
    source: { label: YAMAHACK, url: "https://yamahack.com/1937/3" },
  },
];

/** 目的ごとの件数（多い順） */
export function purposeCounts(shops: Shop[] = SHOPS) {
  const counts = new Map<ShopPurpose, number>();
  for (const s of shops)
    for (const p of s.purposes) counts.set(p, (counts.get(p) ?? 0) + 1);
  return [...counts.entries()]
    .map(([purpose, count]) => ({ purpose, count }))
    .sort((a, b) => b.count - a.count);
}
