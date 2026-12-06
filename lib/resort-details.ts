import type { ResortDetail } from "./resorts";

/**
 * スキー場の詳しい情報（ゲレンデのデータ・アクセス・ひとこと解説）。
 * 公的な観光サイトやスキー場の公式サイトで確かめた値だけを入れ、source と checkedAt を必ず付ける。
 * 出典の中で数字が食い違っているもの（最大斜度・コース割合など）は載せない。
 * 解説文は出典の内容をもとに自分の言葉で書く。
 */

const NIIGATA = (id: number) => ({
  label: "にいがた観光ナビ（新潟県観光協会）",
  url: `https://niigata-kankou.or.jp/ski/${id}`,
});

export const RESORT_DETAILS: Record<string, ResortDetail> = {
  naeba: {
    description:
      "ワールドカップでも使われた大斜面から、ゆるやかなロングコースまで24コース。山頂から4kmのダウンヒルも楽しめます。苗場ドラゴンドラでかぐらスキー場とつながっています。",
    specs: [
      { label: "標高", value: "900–1,789 m" },
      { label: "標高差", value: "889 m" },
      { label: "コース数", value: "24" },
      { label: "最長滑走距離", value: "4,000 m" },
    ],
    access: [
      { label: "車", value: "関越道 湯沢ICから約30分" },
      {
        label: "電車",
        value: "上越新幹線 越後湯沢駅（東口）から路線バスで約45分",
      },
    ],
    source: NIIGATA(10680),
    checkedAt: "2026-12-06",
  },
  kagura: {
    description:
      "かぐら・みつまた・田代の3エリアからなる大きなスキー場。標高が高く、春先までパウダースノーを楽しめます。最長6kmのコースがあり、苗場とはドラゴンドラでつながっています。",
    specs: [
      { label: "標高", value: "620–1,845 m" },
      { label: "標高差", value: "1,225 m" },
      { label: "コース数", value: "32" },
      { label: "最長滑走距離", value: "6,000 m" },
      { label: "最大斜度", value: "32°" },
    ],
    access: [
      { label: "車", value: "関越道 湯沢ICから約15分（みつまた）" },
      {
        label: "電車",
        value: "上越新幹線 越後湯沢駅からバスで約20分（みつまた）",
      },
    ],
    source: NIIGATA(10682),
    checkedAt: "2026-12-06",
  },
  gala: {
    description:
      "新幹線のガーラ湯沢駅を降りるとすぐゲレンデ。標高800mのゴンドラ山頂駅から3つのエリアが広がり、緩急さまざまな16コースがあります。温泉やプールのある日帰り施設も併設。",
    specs: [
      { label: "標高", value: "358–1,181 m" },
      { label: "標高差", value: "823 m" },
      { label: "コース数", value: "16" },
      { label: "最長滑走距離", value: "2,500 m" },
      { label: "最大斜度", value: "33°" },
    ],
    levels: { beginner: 35, intermediate: 45, advanced: 20 },
    access: [
      { label: "車", value: "関越道 湯沢ICから約5分" },
      { label: "電車", value: "上越新幹線 ガーラ湯沢駅に直結" },
    ],
    source: NIIGATA(10692),
    checkedAt: "2026-12-06",
  },
  kandatsu: {
    description:
      "湯沢ICから車で約3分。最長3,500mのコースに、パーク・パウダー・モーグルなど4つのエリアがあり、いろいろな滑り方を楽しめます。大浴場や仮眠スペースのある施設もあります。",
    specs: [
      { label: "標高", value: "460–1,000 m" },
      { label: "標高差", value: "540 m" },
      { label: "コース数", value: "16" },
      { label: "最長滑走距離", value: "3,500 m" },
      { label: "最大斜度", value: "45°" },
    ],
    levels: { beginner: 30, intermediate: 40, advanced: 30 },
    access: [
      { label: "車", value: "関越道 湯沢ICから約3分（約1km）" },
      { label: "電車", value: "上越新幹線 越後湯沢駅からバスで約7分" },
    ],
    source: NIIGATA(10687),
    checkedAt: "2026-12-06",
  },
  ishiuchi: {
    description:
      "1949年開業の老舗で、広い敷地と南魚沼の景色が自慢。GALA湯沢・湯沢高原とゲレンデがつながり、共通券で3つのスキー場を滑れます。場内に飲食店が多いのも特徴です。",
    specs: [
      { label: "標高", value: "256–920 m" },
      { label: "標高差", value: "664 m" },
      { label: "コース数", value: "23" },
      { label: "最長滑走距離", value: "4,000 m" },
    ],
    levels: { beginner: 30, intermediate: 40, advanced: 30 },
    access: [
      { label: "車", value: "関越道 塩沢石打ICから約5分" },
      { label: "電車", value: "上越新幹線 越後湯沢駅からバスで約10分" },
    ],
    source: NIIGATA(10693),
    checkedAt: "2026-12-06",
  },
  maiko: {
    description:
      "塩沢石打ICから車で約1分。3つのエリアが連絡コースでつながる26コースのスキー場で、最長6kmのロングコースと6人乗りゴンドラがあります。ホテルや温泉、託児所も併設。",
    specs: [
      { label: "標高", value: "260–920 m" },
      { label: "標高差", value: "660 m" },
      { label: "コース数", value: "26" },
      { label: "最長滑走距離", value: "6,000 m" },
      { label: "最大斜度", value: "32°" },
    ],
    levels: { beginner: 40, intermediate: 40, advanced: 20 },
    access: [
      { label: "車", value: "関越道 塩沢石打ICから約1分" },
      {
        label: "電車",
        value: "上越新幹線 越後湯沢駅（東口）から無料シャトルバスで約20分",
      },
    ],
    source: NIIGATA(10694),
    checkedAt: "2026-12-06",
  },
  "joetsu-kokusai": {
    description:
      "4つのゾーンからなる広いスキー場で、22コース・最長6km。JR上越線の上越国際スキー場前駅の目の前にあります。雪遊びができるキッズエリアや、ゲレンデ直結のホテルもあります。",
    specs: [
      { label: "標高", value: "200–1,017 m" },
      { label: "標高差", value: "817 m" },
      { label: "コース数", value: "22" },
      { label: "最長滑走距離", value: "6,000 m" },
      { label: "最大斜度", value: "38°" },
    ],
    levels: { beginner: 30, intermediate: 50, advanced: 20 },
    access: [
      { label: "車", value: "関越道 塩沢石打ICから約7分" },
      { label: "電車", value: "JR上越線 上越国際スキー場前駅の目の前" },
    ],
    source: NIIGATA(10698),
    checkedAt: "2026-12-06",
  },
  "muikamachi-hakkaisan": {
    description:
      "全長約2.2kmのロープウェーで山頂へ上がり、標高差820mを一気に滑り降りられます。山頂から麓まで続く5,280mのコースは初級者でも滑れる緩斜面です。",
    specs: [
      { label: "標高", value: "355–1,175 m" },
      { label: "標高差", value: "820 m" },
      { label: "コース数", value: "11" },
      { label: "最長滑走距離", value: "5,280 m" },
      { label: "最大斜度", value: "35°" },
    ],
    levels: { beginner: 30, intermediate: 40, advanced: 30 },
    access: [
      { label: "車", value: "関越道 六日町ICから約20分" },
      { label: "電車", value: "JR上越線 六日町駅からバスで約30分（終点下車）" },
    ],
    source: NIIGATA(10701),
    checkedAt: "2026-12-06",
  },
};
