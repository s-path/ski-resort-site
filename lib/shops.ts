/**
 * ショップ特集（/shops）のお店。
 * 載せるのは、各お店の公式サイト（なければ公式SNS）で中身を確かめられたことだけ。営業時間・定休日は季節で変わるので載せない。
 * 確認した日は SHOPS_CHECKED_AT。出典は各お店の source。
 */
export const SHOPS_CHECKED_AT = "2026-12-15";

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

export const SHOPS: Shop[] = [
  // ── 神田・御茶ノ水 ──
  {
    id: "fuso",
    name: "FUSO SNOWBOARD",
    region: "神田・御茶ノ水",
    place: "千代田区神田小川町",
    purposes: ["first", "big"],
    why: "神田エリアの老舗のスノーボード専門店。ギア館とウェア＆アクセ館の2館があり、初心者向けのセットからコアブランドやパウダーボード、子ども用品まで幅広くそろいます。",
    source: { label: "公式サイト", url: "https://www.fuso-snowboard.com/" },
  },
  {
    id: "the-suns",
    name: "THE SUNS 神田小川町店",
    region: "神田・御茶ノ水",
    place: "千代田区神田小川町",
    purposes: ["first", "big"],
    why: "ムラサキスポーツの店舗。スノーボードに加えてサーフィン・スケートボード用品やアパレルもそろい、スノーボードのメンテナンスも受け付けています。",
    source: {
      label: "公式サイト（ムラサキスポーツ）",
      url: "https://shop.murasaki.jp/detail/336/",
    },
  },
  {
    id: "f-janck",
    name: "F-JANCK",
    region: "神田・御茶ノ水",
    place: "千代田区神田小川町",
    purposes: ["big"],
    why: "都営新宿線 小川町駅のB5出口から徒歩0分のスノーボードショップ。スキー用品も扱っています。",
    source: { label: "公式サイト", url: "https://www.f-janck.com/" },
  },
  {
    id: "juice",
    name: "JUICE",
    region: "神田・御茶ノ水",
    place: "千代田区神田小川町（小川町駅の近く）",
    purposes: ["tune"],
    why: "チューンナップとワックスに力を入れているお店。ワックスを染み込ませる装置（Vサーモ）を使った仕上げを売りにしています。",
    source: {
      label: "公式Instagram",
      url: "https://www.instagram.com/juicetokyo/",
    },
  },
  {
    id: "onemake",
    name: "ワンメイク チューンナップショップ",
    region: "神田・御茶ノ水",
    place: "千代田区神田小川町",
    purposes: ["tune"],
    why: "スキーとスノーボードのチューンナップ・メンテナンスの専門店。板の状態や使い方を見て、手入れの内容を提案してくれます。",
    source: { label: "公式サイト", url: "https://onemake-tune.com/" },
  },
  // ── 東京（神田以外） ──
  {
    id: "alpen-tokyo",
    name: "Alpen TOKYO 新宿本店",
    region: "東京（神田以外）",
    place: "新宿区新宿（新宿駅東口）",
    purposes: ["first", "big"],
    why: "アルペンの旗艦店で、新宿駅東口から徒歩1分。スキー・スノーボード用品もまとめて見比べられる大型店です。",
    source: {
      label: "公式サイト（アルペングループ）",
      url: "https://store.alpen-group.jp/Form/RealShop/ShopDetail.aspx?rsid=5200",
    },
  },
  {
    id: "town-pump",
    name: "Town Pump",
    region: "東京（神田以外）",
    place: "墨田区（錦糸町・亀戸の近く）",
    purposes: ["boots", "tune"],
    why: "ブーツフィッター（Soleman仁さん）が在籍するサーフ＆スノーボードショップ。ボードとブーツのチューニング、アイロンワックスのかけ方のマンツーマン講習もあります。",
    source: { label: "公式サイト", url: "http://www.townpump-soleman.com/" },
  },
  {
    id: "bs-east",
    name: "b's east",
    region: "東京（神田以外）",
    place: "町田市（町田駅の近く）",
    purposes: ["boots", "tune"],
    why: "DEELUXEのカスタムブーツ作りやインソール、足の骨格に合わせたフットケアに力を入れているお店。乗る人に合わせたチューンナップも受け付けています。",
    source: { label: "公式サイト", url: "https://www.bs-jp.com/" },
  },
  {
    id: "off-1",
    name: "OFF-1",
    region: "東京（神田以外）",
    place: "福生市",
    purposes: ["tune"],
    why: "1年中スノーボード・スキー用品を扱う専門店。サーモワックスや、買ったブーツの熱成型などのアフターサポートがあり、平日も夜20:30まで開いています。",
    source: { label: "公式サイト", url: "https://off-one.com/" },
  },
  // ── 神奈川 ──
  {
    id: "jack-in-the-box",
    name: "JACK IN THE BOX",
    region: "神奈川",
    place: "川崎市高津区（溝の口）",
    purposes: ["first", "tune"],
    why: "シーズン中（10〜3月）は夜23時まで営業しているスノーボードストア。用品の販売に加えて、レンタルとメンテナンスも受け付けています。",
    source: {
      label: "公式サイト",
      url: "https://jackinthebox-snow.com/storeinfo/",
    },
  },
  {
    id: "spiny",
    name: "SPINY",
    region: "神奈川",
    place: "平塚市",
    purposes: ["first", "tune"],
    why: "スノーボード用品とウェアを幅広く扱うお店。チューンナップの受付や、スノーボード・スケートボードのスクール（有料）もあります。",
    source: { label: "公式サイト", url: "https://www.spiny.co.jp/" },
  },
  // ── 埼玉 ──
  {
    id: "suffice",
    name: "SUFFICE",
    region: "埼玉",
    place: "さいたま市南区（南浦和・浦和）",
    purposes: ["big", "tune"],
    why: "スノーボード＆スケートボードのショップ。スノーボードのメンテナンスは予約不要で、ボードを持って行けば受け付けてくれます。",
    source: { label: "公式サイト", url: "https://www.suffice.jp/" },
  },
  // ── 千葉 ──
  {
    id: "shift",
    name: "SHIFT",
    region: "千葉",
    place: "船橋市",
    purposes: ["first", "tune"],
    why: "1995年に船橋でチューニングショップとして始まったお店。チューニングの持ち込みや相談は予約不要で、店頭で買った新品ボードはチューンしてから渡してくれます。",
    source: { label: "公式サイト", url: "https://shiftsnowboard.com/" },
  },
  // ── 群馬・栃木 ──
  {
    id: "twoeight",
    name: "TWOEIGHT",
    region: "群馬・栃木",
    place: "群馬県太田市",
    purposes: ["first", "tune"],
    why: "2003年にオープンしたスノーボード＆スケートボードのプロショップ。一人ひとりのレベルに合ったギア選びを手伝ってくれて、チューンナップルームもあります。",
    source: { label: "公式サイト", url: "https://www.twoeight88.com/" },
  },
  {
    id: "module",
    name: "MODULE",
    region: "群馬・栃木",
    place: "栃木県大田原市",
    purposes: ["tune"],
    why: "スノーボードのプロショップ。スノーボードの無料チューニングや、何をしたいかに合わせた買い方のアドバイスをしています。",
    source: { label: "公式サイト", url: "http://www.module-jp.com/snow/" },
  },
  // ── 茨城 ──
  {
    id: "mind",
    name: "mind（ソサイアティ02水戸店）",
    region: "茨城",
    place: "水戸市",
    purposes: ["first", "big"],
    why: "水戸のソサイアティ02の中にある、スノーボードとスケートボードのお店です。",
    source: {
      label: "公式Instagram",
      url: "https://www.instagram.com/mind.sksn/",
    },
  },
  {
    id: "scene",
    name: "SCENE SB SHOP",
    region: "茨城",
    place: "土浦市",
    purposes: ["tune"],
    why: "チューンナップとウェアのレンタルをしているスノーボードショップ。来店はアポイント制で、冬は18〜20時の営業です。",
    source: { label: "公式サイト", url: "https://scene-sb.com/" },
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
