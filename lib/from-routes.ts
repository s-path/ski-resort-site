import type { Prefecture } from "./resort-types";

// 「◯◯県から行きやすい◯◯のスキー場」のページ（/from/<出発地>/<行き先>）。
// 所要時間は data/drive.ts の概算（主要駅から）を使う。組み合わせは、スキー場が十分にあるものだけ足す。

export type FromRoute = {
  /** URL の出発地（例：saitama） */
  origin: string;
  /** 出発する県の名前（例：埼玉） */
  originLabel: string;
  /** 所要時間の起点にする駅（data/drive.ts の STATIONS の id と名前） */
  stationId: string;
  stationName: string;
  /** 同じ県のほかの出発地（各スキー場の行に、ここからの時間も出す） */
  alsoFrom: { stationId: string; stationName: string }[];
  /** これより遠いスキー場は載せない（分）。数が多い県を日帰りしやすい範囲に絞るとき */
  maxMinutes?: number;
  /** URL の行き先（例：gunma。/area/<dest> と同じ） */
  dest: string;
  prefecture: Prefecture;
  /** 所要時間で分ける区切り（分）。最後の区切りより遠い所は「それより遠い」にまとめる */
  bands: number[];
  /** 主に使う高速道路（リード文用） */
  highway: string;
  /** 行くときのコツ（この組み合わせの道路事情） */
  tips: string[];
  /** 電車で行くときの案内 */
  train: string;
};

// 埼玉の出発地：大宮駅を基準に並べ、川越・所沢・熊谷からの時間も添える
const SAITAMA = {
  origin: "saitama",
  originLabel: "埼玉",
  stationId: "omiya",
  stationName: "大宮駅",
  alsoFrom: [
    { stationId: "kawagoe", stationName: "川越駅" },
    { stationId: "tokorozawa", stationName: "所沢駅" },
    { stationId: "kumagaya", stationName: "熊谷駅" },
  ],
} as const;

const SAITAMA_START_TIP =
  "並び順は大宮駅からの時間です。川越駅・所沢駅・熊谷駅からの目安も、各スキー場の行に出しています。関越道のICに近い所から出るほど短くなります。";
const TRAFFIC_TIP =
  "ほとんどのスキー場は関越道の沼田IC・水上IC・渋川伊香保ICで降ります。土日の朝は関越道の下りが、夕方は上りが混みやすく、帰りは1〜2時間多くかかることもあります。";
const AGATSUMA_TIP =
  "嬬恋・万座・草津は、関越道と上信越道のどちらからも行けます。ICを降りてからの一般道が長いので、ほかのエリアより時間に余裕をみてください。";
const YUZAWA_TIP =
  "湯沢・南魚沼のスキー場は、関越道の湯沢IC・塩沢石打IC・六日町ICで降ります。ICから近い所が多く、新潟の中では日帰りしやすいエリアです。";
const KANETSU_TUNNEL_TIP =
  "関越トンネルを抜けると雪の量が大きく変わります。群馬側が晴れていても新潟側は雪のことがあり、トンネルの前後でチェーン規制が出ることもあります。";
const SNOW_ROAD_TIP =
  "ICからスキー場までは山道です。雪や凍結で時間が延びるので、スタッドレスタイヤかチェーンは必ず用意してください。チェーン規制の区間では、スタッドレスでもチェーンが必要になることがあります。";

const TOKYO = {
  origin: "tokyo",
  originLabel: "東京",
  stationId: "tokyo",
  stationName: "東京駅",
  alsoFrom: [],
} satisfies Partial<FromRoute>;
const KANAGAWA = {
  origin: "kanagawa",
  originLabel: "神奈川",
  stationId: "yokohama",
  stationName: "横浜駅",
  alsoFrom: [],
} satisfies Partial<FromRoute>;
const CHIBA = {
  origin: "chiba",
  originLabel: "千葉",
  stationId: "chiba",
  stationName: "千葉駅",
  alsoFrom: [],
} satisfies Partial<FromRoute>;

export const FROM_ROUTES: FromRoute[] = [
  {
    ...SAITAMA,
    alsoFrom: [...SAITAMA.alsoFrom],
    dest: "gunma",
    prefecture: "群馬",
    bands: [150, 165],
    highway: "関越道",
    tips: [SAITAMA_START_TIP, TRAFFIC_TIP, SNOW_ROAD_TIP, AGATSUMA_TIP],
    train:
      "大宮駅からは上越新幹線で上毛高原駅へ行けます。駅からバスで行けるスキー場もあります。",
  },
  {
    ...SAITAMA,
    alsoFrom: [...SAITAMA.alsoFrom],
    dest: "niigata",
    prefecture: "新潟",
    bands: [165, 190],
    highway: "関越道",
    tips: [
      SAITAMA_START_TIP,
      YUZAWA_TIP,
      KANETSU_TUNNEL_TIP,
      "妙高のスキー場は、関越道から藤岡JCTで上信越道に入り、妙高高原ICで降ります。大宮駅から3時間45分ほどかかるので、泊まりで行く人が多いエリアです。",
      SNOW_ROAD_TIP,
    ],
    train:
      "大宮駅からは上越新幹線で越後湯沢駅へ行けます。駅から無料のシャトルバスが出ているスキー場もあります。",
  },
  {
    ...SAITAMA,
    alsoFrom: [...SAITAMA.alsoFrom],
    dest: "nagano",
    prefecture: "長野",
    maxMinutes: 210,
    bands: [175, 195],
    highway: "関越道から上信越道",
    tips: [
      SAITAMA_START_TIP,
      "軽井沢・佐久・菅平・北志賀のスキー場は、関越道から藤岡JCTで上信越道に入ります。軽井沢と佐久は長野の中でいちばん近く、日帰りしやすいエリアです。",
      "白樺湖・蓼科・車山のスキー場は、中部横断道の佐久南ICで降りてから峠道が続きます。距離のわりに時間がかかるので、余裕をみてください。",
      "白馬・野沢温泉・志賀高原など、大宮駅から3時間30分を超えるスキー場はこのページに載せていません。長野のスキー場一覧から探してください。",
      SNOW_ROAD_TIP,
    ],
    train: "大宮駅からは北陸新幹線で軽井沢駅・佐久平駅・長野駅へ行けます。",
  },
  {
    ...TOKYO,
    dest: "gunma",
    prefecture: "群馬",
    bands: [180, 195],
    highway: "関越道",
    tips: [
      "並び順は東京駅からの時間です。関越道の入口に近い所から出るほど短くなります。",
      TRAFFIC_TIP,
      AGATSUMA_TIP,
      SNOW_ROAD_TIP,
    ],
    train:
      "東京駅からは上越新幹線で上毛高原駅へ行けます。駅からバスで行けるスキー場もあります。",
  },
  {
    ...TOKYO,
    dest: "niigata",
    prefecture: "新潟",
    bands: [185, 210],
    highway: "関越道",
    tips: [
      "並び順は東京駅からの時間です。関越道の入口に近い所から出るほど短くなります。",
      YUZAWA_TIP,
      KANETSU_TUNNEL_TIP,
      "妙高のスキー場は、関越道から藤岡JCTで上信越道に入り、妙高高原ICで降ります。東京駅から4時間ほどかかるので、日帰りなら湯沢・南魚沼のほうが向いています。",
      SNOW_ROAD_TIP,
    ],
    train:
      "東京駅からは上越新幹線で越後湯沢駅へ行けます。駅から無料のシャトルバスが出ているスキー場もあります。",
  },
  {
    ...TOKYO,
    dest: "nagano",
    prefecture: "長野",
    maxMinutes: 215,
    bands: [180, 195],
    highway: "中央道か上信越道",
    tips: [
      "並び順は東京駅からの時間です。長野は行き先で使う高速道路が分かれるので、家から乗りやすいほうで選ぶと時間を短くできます。",
      "富士見・白樺湖・蓼科・車山は中央道で、諏訪南ICか諏訪ICで降ります。白樺湖や車山はICから峠道が続くので、余裕をみてください。",
      "軽井沢・佐久・湯の丸・菅平は、関越道から藤岡JCTで上信越道に入ります。",
      "白馬・野沢温泉・志賀高原など、東京駅から3時間35分を超えるスキー場はこのページに載せていません。長野のスキー場一覧から探してください。",
      SNOW_ROAD_TIP,
    ],
    train: "東京駅からは北陸新幹線で軽井沢駅・佐久平駅・長野駅へ行けます。",
  },
  {
    ...KANAGAWA,
    dest: "gunma",
    prefecture: "群馬",
    bands: [195, 210],
    highway: "関越道",
    tips: [
      "並び順は横浜駅からの時間です。東京駅から出る場合より、20分ほど長くみています。各スキー場のページからGoogleマップを開くと、家からの道のりを確かめられます。",
      TRAFFIC_TIP,
      AGATSUMA_TIP,
      SNOW_ROAD_TIP,
    ],
    train:
      "横浜駅からは、東京駅で上越新幹線に乗り換えて上毛高原駅へ行けます。駅からバスで行けるスキー場もあります。",
  },
  {
    ...KANAGAWA,
    dest: "nagano",
    prefecture: "長野",
    maxMinutes: 235,
    bands: [190, 205],
    highway: "中央道か上信越道",
    tips: [
      "並び順は横浜駅からの時間です。長野は行き先で使う高速道路が分かれるので、家から乗りやすいほうで選ぶと時間を短くできます。",
      "富士見・白樺湖・蓼科・車山は中央道で、諏訪南ICか諏訪ICで降ります。横浜駅からいちばん近いのは、中央道で行く富士見や野辺山のあたりです。",
      "軽井沢・佐久・湯の丸・菅平は、関越道から藤岡JCTで上信越道に入ります。",
      "白馬・野沢温泉・志賀高原など、横浜駅から3時間55分を超えるスキー場はこのページに載せていません。長野のスキー場一覧から探してください。",
      SNOW_ROAD_TIP,
    ],
    train:
      "横浜駅からは、東京駅で北陸新幹線に乗り換えて軽井沢駅・佐久平駅・長野駅へ行けます。",
  },
  {
    ...CHIBA,
    dest: "gunma",
    prefecture: "群馬",
    bands: [210, 220],
    highway: "関越道",
    tips: [
      "並び順は千葉駅からの時間です。東京駅から出る場合より、30分ほど長くみています。",
      TRAFFIC_TIP,
      AGATSUMA_TIP,
      SNOW_ROAD_TIP,
    ],
    train:
      "千葉駅からは、東京駅で上越新幹線に乗り換えて上毛高原駅へ行けます。駅からバスで行けるスキー場もあります。",
  },
  {
    ...CHIBA,
    dest: "niigata",
    prefecture: "新潟",
    bands: [220, 240],
    highway: "関越道",
    tips: [
      "並び順は千葉駅からの時間です。東京駅から出る場合より、30分ほど長くみています。",
      YUZAWA_TIP,
      KANETSU_TUNNEL_TIP,
      "妙高のスキー場は、関越道から藤岡JCTで上信越道に入り、妙高高原ICで降ります。千葉駅から4時間30分ほどかかるので、泊まりで考えるのがおすすめです。",
      SNOW_ROAD_TIP,
    ],
    train:
      "千葉駅からは、東京駅で上越新幹線に乗り換えて越後湯沢駅へ行けます。駅から無料のシャトルバスが出ているスキー場もあります。",
  },
];

export function fromRoutePath(r: Pick<FromRoute, "origin" | "dest">) {
  return `/from/${r.origin}/${r.dest}`;
}

export function getFromRoute(origin: string, dest: string) {
  return FROM_ROUTES.find((r) => r.origin === origin && r.dest === dest);
}

export function fromRouteLabel(r: FromRoute) {
  return `${r.originLabel}から行きやすい${r.prefecture}のスキー場`;
}
