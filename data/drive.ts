// 主要駅から車でスキー場へ行くときの目安を計算するためのデータ（lib/drive.ts が使う）。
//
// ここにある距離・時間は、地図をもとにした概算（2026-12 作成）。
// 道路会社の公式な距離ではないので、ページには必ず「目安」と書く。
// - 高速道路は路線ごとに、起点からのおおよその距離（km）でICを並べている
// - 駅→IC、IC→スキー場の時間・距離は、一般道の目安
// - 緯度経度は一般道だけで行く場合の距離の見積もりに使う（駐車場の位置ではない）

export type LatLng = [number, number];

/** 料金の種類：nexco＝距離制（休日割引あり）/ free＝無料区間 / flat＝距離×単価の一般有料道路（休日割引なし） */
export type TollKind = "nexco" | "free" | "flat";

export type HighwayLine = {
  name: string;
  toll: TollKind;
  /** 平均の速さ（km/h）。渋滞は見込まない */
  speed: number;
  /** [IC・JCTのid, 起点からのkm, 大都市近郊区間（休日割引なし）なら true] */
  stops: [string, number, boolean?][];
};

export const HIGHWAYS: HighwayLine[] = [
  {
    name: "関越道",
    toll: "nexco",
    speed: 85,
    stops: [
      ["oizumi-jct", 1, true],
      ["tokorozawa", 8, true],
      ["kawagoe", 25, true],
      ["tsurugashima-jct", 30],
      ["hanazono", 63],
      ["fujioka-jct", 87],
      ["takasaki-jct", 90],
      ["takasaki", 93],
      ["maebashi", 99],
      ["shibukawa", 112],
      ["numata", 132],
      ["tsukiyono", 143],
      ["minakami", 151],
      ["yuzawa", 182],
      ["shiozawa-ishiuchi", 189],
      ["muikamachi", 199],
      ["koide", 214],
      ["nagaoka-jct", 246],
    ],
  },
  {
    name: "上信越道",
    toll: "nexco",
    speed: 80,
    stops: [
      ["fujioka-jct", 0],
      ["matsuida", 37],
      ["usui", 49],
      ["saku", 61],
      ["saku-komoro-jct", 64],
      ["komoro", 67],
      ["tobu-yunomaru", 77],
      ["ueda", 89],
      ["kohshoku-jct", 106],
      ["nagano", 114],
      ["suzaka", 120],
      ["shinshu-nakano", 130],
      ["toyota-iiyama", 140],
      ["shinanomachi", 155],
      ["myoko-kogen", 165],
      ["nakago", 172],
      ["joetsu-jct", 197],
    ],
  },
  {
    name: "北陸道",
    toll: "nexco",
    speed: 80,
    // 米原JCTからの距離（キロポスト）。金沢〜新潟は 2026-12 に追加
    stops: [
      ["kanazawa-higashi", 180],
      ["oyabe-tonami-jct", 203],
      ["toyama", 234],
      ["asahi", 282],
      ["itoigawa", 312],
      ["nou", 326],
      ["joetsu-jct", 351],
      ["nagaoka-jct", 422],
      ["niigata-chuo-jct", 477],
    ],
  },
  {
    name: "中部横断道（佐久小諸JCT〜八千穂高原IC）",
    toll: "free",
    speed: 70,
    stops: [
      ["saku-komoro-jct", 0],
      ["saku-minami", 10],
      ["yachiho", 22],
    ],
  },
  {
    name: "新東名（清水連絡路）",
    toll: "nexco",
    speed: 70,
    stops: [
      ["shimizu-jct", 0],
      ["shin-shimizu-jct", 5],
    ],
  },
  {
    // 静岡と山梨を結ぶ区間。富沢IC〜六郷ICは無料区間（2026-12 追加）
    name: "中部横断道（新清水JCT〜富沢IC）",
    toll: "nexco",
    speed: 70,
    stops: [
      ["shin-shimizu-jct", 0],
      ["tomizawa", 21],
    ],
  },
  {
    name: "中部横断道（富沢IC〜六郷IC）",
    toll: "free",
    speed: 70,
    stops: [
      ["tomizawa", 21],
      ["rokugo", 49],
    ],
  },
  {
    name: "中部横断道（六郷IC〜双葉JCT）",
    toll: "nexco",
    speed: 70,
    stops: [
      ["rokugo", 49],
      ["futaba-jct", 75],
    ],
  },
  {
    name: "中央道",
    toll: "nexco",
    speed: 85,
    stops: [
      ["takaido", 0, true],
      ["hachioji-jct", 24, true],
      ["otsuki-jct", 62],
      ["ichinomiya", 91],
      ["kofu-minami", 98],
      ["kofu-showa", 104],
      ["futaba-jct", 111],
      ["sudama", 127],
      ["nagasaka", 134],
      ["suwa-minami", 151],
      ["suwa", 161],
      ["okaya-jct", 169],
      // 岡谷JCTから名古屋方面（2026-12 追加。区間の距離はキロポストの差）
      ["iida", 238],
      ["ena", 285],
      ["toki-jct", 310],
      ["komaki-jct", 331],
    ],
  },
  {
    name: "中央道（河口湖線）",
    toll: "nexco",
    speed: 80,
    stops: [
      ["otsuki-jct", 0],
      ["kawaguchiko", 22],
    ],
  },
  {
    name: "長野道",
    toll: "nexco",
    speed: 85,
    stops: [
      ["okaya-jct", 0],
      ["azumino", 48],
      ["kohshoku-jct", 76],
    ],
  },
  {
    name: "東名",
    toll: "nexco",
    speed: 85,
    stops: [
      ["tokyo", 0, true],
      ["yokohama-aoba", 13, true],
      ["yokohama-machida", 20, true],
      ["ebina-jct", 32, true],
      ["gotemba", 84],
      // 御殿場から名古屋方面（2026-12 追加。東京ICからのキロポスト）
      ["numazu", 103],
      ["fuji", 122],
      ["shimizu-jct", 146],
      ["shizuoka", 162],
      ["hamamatsu", 230],
      ["mikkabi-jct", 256],
      ["toyota-jct", 304],
      ["nagoya", 326],
      ["komaki-jct", 340],
    ],
  },
  {
    name: "圏央道",
    toll: "nexco",
    speed: 80,
    stops: [
      ["ebina-jct", 0],
      ["hachioji-jct", 29],
      ["tsurugashima-jct", 66],
      ["okegawa-kitamoto", 89],
      ["kuki-shiraoka-jct", 110],
    ],
  },
  {
    name: "東北道",
    toll: "nexco",
    speed: 90,
    stops: [
      ["kawaguchi-jct", 0, true],
      ["iwatsuki", 14, true],
      ["kuki-shiraoka-jct", 24],
      ["iwafune-jct", 63],
      ["tochigi-tsuga-jct", 69],
      ["utsunomiya", 94],
      ["nishinasuno", 129],
      ["shirakawa", 174],
      ["koriyama-jct", 217],
      ["nihonmatsu", 237],
      ["fukushima-nishi", 252],
    ],
  },
  {
    name: "磐越道",
    toll: "nexco",
    speed: 80,
    stops: [
      ["koriyama-jct", 0],
      ["inawashiro-bandai", 36],
      ["bandai-kawahigashi", 46],
      ["aizu-wakamatsu", 53],
      ["aizubange", 66],
      // 新潟方面（2026-12 追加。区間の距離はキロポストの差）
      ["niitsu", 127],
      ["niigata-chuo-jct", 141],
    ],
  },
  {
    name: "北関東道",
    toll: "nexco",
    speed: 85,
    stops: [
      ["takasaki-jct", 0],
      ["maebashi-minami", 6],
      ["iwafune-jct", 62],
    ],
  },
  {
    name: "北関東道（栃木都賀JCT〜）",
    toll: "nexco",
    speed: 85,
    stops: [
      ["tochigi-tsuga-jct", 0],
      ["utsunomiya-kaminokawa", 16],
      ["tomobe-jct", 58],
      ["mito-minami", 65],
    ],
  },
  {
    name: "常磐道",
    toll: "nexco",
    speed: 90,
    stops: [
      ["misato-jct", 0, true],
      ["yatabe", 33, true],
      ["tomobe-jct", 80],
      ["mito", 88],
    ],
  },
  {
    name: "外環道",
    toll: "nexco",
    speed: 70,
    stops: [
      ["oizumi-jct", 0, true],
      ["bijogi-jct", 9, true],
      ["kawaguchi-jct", 16, true],
      ["misato-jct", 29, true],
      ["koya-jct", 49, true],
    ],
  },
  {
    name: "東関東道",
    toll: "nexco",
    speed: 80,
    stops: [
      ["koya-jct", 0, true],
      ["miyanogi-jct", 20, true],
    ],
  },
  {
    name: "日光宇都宮道路",
    toll: "flat",
    speed: 70,
    stops: [
      ["utsunomiya", 0],
      ["imaichi", 16],
      ["kiyotaki", 26],
    ],
  },
];

export type Station = {
  id: string;
  name: string;
  /** 一覧での分け方：関東の駅／周辺の県の駅 */
  region: "kanto" | "nearby";
  /**
   * 遠くて山を越える駅。一般道だけの目安を直線距離ではなく、
   * 高速道路に沿った道で見積もる（直線では短く出すぎるため）
   */
  alongHighway?: boolean;
  at: LatLng;
  /** 市街地を抜けるのにかかる時間（分）。一般道だけで行くときに足す */
  cityMinutes: number;
  /** 高速の入口。minutes・km は駅からの一般道（首都高などを使う場合はその分も含む）、toll はその有料道路の料金 */
  entries: { ic: string; minutes: number; km: number; toll?: number }[];
};

export const STATIONS: Station[] = [
  {
    id: "takasaki",
    region: "kanto",
    name: "高崎駅",
    at: [36.322, 139.013],
    cityMinutes: 5,
    entries: [
      { ic: "takasaki", minutes: 15, km: 6 },
      { ic: "maebashi-minami", minutes: 15, km: 7 },
      { ic: "fujioka-jct", minutes: 25, km: 12 },
    ],
  },
  {
    id: "utsunomiya",
    region: "kanto",
    name: "宇都宮駅",
    at: [36.559, 139.898],
    cityMinutes: 10,
    entries: [
      { ic: "utsunomiya", minutes: 20, km: 9 },
      { ic: "utsunomiya-kaminokawa", minutes: 20, km: 10 },
    ],
  },
  {
    id: "mito",
    region: "kanto",
    name: "水戸駅",
    at: [36.371, 140.476],
    cityMinutes: 10,
    entries: [
      { ic: "mito", minutes: 20, km: 9 },
      { ic: "mito-minami", minutes: 15, km: 8 },
    ],
  },
  {
    id: "omiya",
    region: "kanto",
    name: "大宮駅",
    at: [35.906, 139.624],
    cityMinutes: 20,
    entries: [
      { ic: "iwatsuki", minutes: 25, km: 10 },
      { ic: "okegawa-kitamoto", minutes: 30, km: 14 },
      { ic: "kawagoe", minutes: 40, km: 17 },
    ],
  },
  {
    id: "tokyo",
    region: "kanto",
    name: "東京駅",
    at: [35.681, 139.767],
    cityMinutes: 35,
    entries: [
      // 首都高（ETC・普通車の距離制。概算）
      { ic: "bijogi-jct", minutes: 35, km: 22, toll: 950 },
      { ic: "kawaguchi-jct", minutes: 30, km: 18, toll: 810 },
      { ic: "takaido", minutes: 30, km: 16, toll: 740 },
      { ic: "misato-jct", minutes: 30, km: 20, toll: 880 },
      { ic: "tokyo", minutes: 25, km: 11, toll: 560 },
    ],
  },
  {
    id: "kofu",
    region: "nearby",
    name: "甲府駅",
    at: [35.666, 138.569],
    cityMinutes: 5,
    entries: [
      { ic: "kofu-showa", minutes: 15, km: 6 },
      { ic: "kofu-minami", minutes: 20, km: 8 },
    ],
  },
  {
    id: "nagano",
    region: "nearby",
    name: "長野駅",
    at: [36.643, 138.189],
    cityMinutes: 5,
    entries: [
      { ic: "nagano", minutes: 20, km: 9 },
      { ic: "suzaka", minutes: 20, km: 10 },
    ],
  },
  {
    id: "chiba",
    region: "kanto",
    name: "千葉駅",
    at: [35.613, 140.113],
    cityMinutes: 30,
    entries: [{ ic: "miyanogi-jct", minutes: 15, km: 6, toll: 150 }],
  },
  {
    id: "yokohama",
    region: "kanto",
    name: "横浜駅",
    at: [35.466, 139.622],
    cityMinutes: 30,
    entries: [
      // 保土ヶ谷バイパス（無料）経由
      { ic: "yokohama-machida", minutes: 30, km: 15 },
      // 首都高・横浜北線経由
      { ic: "yokohama-aoba", minutes: 20, km: 15, toll: 700 },
    ],
  },
  // 周辺の県の駅（2026-12 追加）
  {
    id: "niigata",
    region: "nearby",
    name: "新潟駅",
    at: [37.912, 139.061],
    cityMinutes: 15,
    entries: [{ ic: "niigata-chuo-jct", minutes: 20, km: 9 }],
  },
  {
    id: "toyama",
    region: "nearby",
    name: "富山駅",
    at: [36.701, 137.213],
    cityMinutes: 5,
    alongHighway: true,
    entries: [{ ic: "toyama", minutes: 15, km: 7 }],
  },
  {
    id: "kanazawa",
    region: "nearby",
    name: "金沢駅",
    at: [36.578, 136.648],
    cityMinutes: 10,
    alongHighway: true,
    entries: [{ ic: "kanazawa-higashi", minutes: 15, km: 5 }],
  },
  {
    id: "shizuoka",
    region: "nearby",
    name: "静岡駅",
    at: [34.972, 138.389],
    cityMinutes: 10,
    alongHighway: true,
    entries: [{ ic: "shizuoka", minutes: 15, km: 6 }],
  },
  {
    id: "nagoya",
    region: "nearby",
    name: "名古屋駅",
    at: [35.171, 136.882],
    cityMinutes: 25,
    alongHighway: true,
    entries: [
      // 名古屋高速経由（ETC・普通車の距離制。概算）
      { ic: "komaki-jct", minutes: 25, km: 20, toll: 1000 },
      { ic: "nagoya", minutes: 30, km: 12 },
    ],
  },
  {
    id: "koriyama",
    region: "nearby",
    name: "郡山駅",
    at: [37.398, 140.388],
    cityMinutes: 10,
    entries: [{ ic: "koriyama-jct", minutes: 20, km: 8 }],
  },
  {
    id: "fukushima",
    region: "nearby",
    name: "福島駅",
    at: [37.754, 140.459],
    cityMinutes: 10,
    entries: [{ ic: "fukushima-nishi", minutes: 15, km: 7 }],
  },
];

/** 高速の出口からスキー場まで（一般道の目安） */
export type Exit = { ic: string; minutes: number; km: number };

export type Destination = {
  at: LatLng;
  exits: Exit[];
  /** 山道が多く、一般道だけで行くと遠回りになりやすい */
  mountain?: boolean;
  /**
   * 冬季閉鎖の峠などで、直線の方向には一般道で抜けられない駅。
   * この駅からの一般道の目安は、高速道路に沿った道で見積もる
   */
  detour?: string[];
};

/** 志賀高原の18スキー場はまとめて1か所として計算する（group が「志賀高原」のスキー場） */
export const SHIGA: Destination = {
  at: [36.75, 138.52],
  exits: [{ ic: "shinshu-nakano", minutes: 45, km: 32 }],
  mountain: true,
  // 草津側からの国道292号（渋峠）は冬季閉鎖
  detour: ["takasaki", "utsunomiya", "mito", "omiya", "tokyo", "chiba"],
};

const d = (
  lat: number,
  lng: number,
  exits: [string, number, number][],
  mountain = false,
  detour?: string[],
): Destination => ({
  at: [lat, lng],
  exits: exits.map(([ic, minutes, km]) => ({ ic, minutes, km })),
  mountain,
  detour,
});

// 冬に通れない峠の向こう側になる駅
/** 長野駅から群馬の水上・尾瀬方面（直線上の山を越える道がない） */
const FROM_NAGANO = ["nagano"];
/** 宇都宮駅から尾瀬・片品方面（金精峠が冬季閉鎖） */
const FROM_UTSUNOMIYA = ["utsunomiya"];

/** スキー場ごとの位置と、使う高速の出口（候補が2つあるものは速いほうを使う） */
export const DESTINATIONS: Record<string, Destination> = {
  // 群馬
  "minakami-kogen": d(36.83, 139.06, [["minakami", 30, 22]], true, FROM_NAGANO),
  fujiwara: d(36.84, 139.06, [["minakami", 30, 22]], true, FROM_NAGANO),
  norn: d(36.72, 138.98, [["minakami", 10, 4]], false, FROM_NAGANO),
  houdaigi: d(36.78, 139.05, [["minakami", 25, 16]], true, FROM_NAGANO),
  "mt-t": d(36.83, 138.95, [["minakami", 20, 13]], true, FROM_NAGANO),
  okutone: d(36.8, 139.04, [["minakami", 25, 15]], true, FROM_NAGANO),
  whitevalley: d(36.75, 139.0, [["tsukiyono", 15, 8]], false, FROM_NAGANO),
  tambara: d(36.75, 139.12, [["numata", 30, 20]], true, FROM_NAGANO),
  "oguna-hotaka": d(36.82, 139.27, [["numata", 45, 35]], true, [
    ...FROM_NAGANO,
    ...FROM_UTSUNOMIYA,
  ]),
  "oze-tokura": d(36.86, 139.25, [["numata", 50, 38]], true, [
    ...FROM_NAGANO,
    ...FROM_UTSUNOMIYA,
  ]),
  "oze-iwakura": d(36.82, 139.2, [["numata", 35, 27]], true, [
    ...FROM_NAGANO,
    ...FROM_UTSUNOMIYA,
  ]),
  katashina: d(36.79, 139.22, [["numata", 35, 26]], true, [
    ...FROM_NAGANO,
    ...FROM_UTSUNOMIYA,
  ]),
  marunuma: d(36.81, 139.32, [["numata", 45, 33]], true, [
    ...FROM_NAGANO,
    ...FROM_UTSUNOMIYA,
  ]),
  kawaba: d(36.75, 139.17, [["numata", 25, 15]], true, FROM_NAGANO),
  palcall: d(
    36.47,
    138.47,
    [
      ["usui", 60, 40],
      ["shibukawa", 80, 58],
    ],
    true,
  ),
  kusatsu: d(
    36.62,
    138.57,
    [
      ["shibukawa", 75, 55],
      ["usui", 75, 50],
    ],
    true,
    ["nagano"],
  ),
  manza: d(
    36.64,
    138.5,
    [
      ["shibukawa", 90, 65],
      ["suzaka", 70, 40],
    ],
    true,
    ["nagano"],
  ),
  kazawa: d(36.47, 138.43, [["tobu-yunomaru", 35, 22]], true),
  "karuizawa-snowpark": d(36.5, 138.6, [["usui", 45, 30]], true),
  "karuizawa-prince": d(36.34, 138.63, [["usui", 20, 12]]),
  // 栃木
  hunter: d(36.97, 139.79, [["nishinasuno", 40, 28]], true),
  "nikko-yumoto": d(36.81, 139.42, [["kiyotaki", 40, 27]], true, [
    "takasaki",
    "nagano",
  ]),
  edelweiss: d(36.85, 139.68, [["imaichi", 40, 30]], true),
  // 新潟（湯沢・南魚沼）
  "yuzawa-kogen": d(36.93, 138.81, [["yuzawa", 5, 2]]),
  kagura: d(36.85, 138.77, [["yuzawa", 30, 22]], true),
  naeba: d(36.8, 138.78, [["yuzawa", 30, 22]], true),
  kandatsu: d(36.97, 138.84, [["yuzawa", 10, 5]]),
  ishiuchi: d(37.0, 138.83, [["shiozawa-ishiuchi", 5, 3]]),
  gala: d(36.95, 138.8, [["yuzawa", 10, 4]]),
  maiko: d(37.0, 138.85, [["shiozawa-ishiuchi", 5, 2]]),
  iwappara: d(36.95, 138.8, [["yuzawa", 10, 5]]),
  "yuzawa-nakazato": d(36.89, 138.86, [["yuzawa", 15, 9]]),
  "yuzawa-park": d(36.94, 138.81, [["yuzawa", 10, 5]]),
  naspa: d(36.93, 138.82, [["yuzawa", 5, 3]]),
  "joetsu-kokusai": d(37.02, 138.86, [["shiozawa-ishiuchi", 15, 9]]),
  "chateau-shiozawa": d(37.03, 138.86, [["shiozawa-ishiuchi", 15, 8]]),
  muika: d(37.04, 138.88, [["muikamachi", 15, 8]]),
  "muikamachi-hakkaisan": d(37.07, 138.9, [["muikamachi", 10, 5]]),
  "hakkaisan-sanroku": d(37.1, 138.93, [["muikamachi", 20, 12]]),
  okutadami: d(37.15, 139.2, [["koide", 80, 55]], true),
  // 新潟（妙高・糸魚川）
  arai: d(37.03, 138.2, [["nakago", 25, 15]], true),
  "akakura-onsen": d(36.88, 138.17, [["myoko-kogen", 10, 6]]),
  "akakura-kanko": d(36.88, 138.17, [["myoko-kogen", 10, 6]]),
  ikenotaira: d(36.87, 138.16, [["myoko-kogen", 10, 6]]),
  suginohara: d(36.86, 138.13, [["myoko-kogen", 15, 9]]),
  "myoko-runrun": d(36.86, 138.14, [["myoko-kogen", 20, 12]]),
  "charmant-hiuchi": d(36.97, 137.99, [["nou", 20, 12]], true),
  // 長野（白馬・大町）
  cortina: d(
    36.8,
    137.86,
    [
      ["nagano", 85, 68],
      ["azumino", 95, 75],
      ["itoigawa", 50, 40],
    ],
    true,
  ),
  "norikura-hakuba": d(
    36.79,
    137.87,
    [
      ["nagano", 80, 65],
      ["azumino", 90, 72],
      ["itoigawa", 55, 43],
    ],
    true,
  ),
  tsugaike: d(
    36.77,
    137.85,
    [
      ["nagano", 70, 56],
      ["azumino", 80, 62],
      ["itoigawa", 60, 48],
    ],
    true,
  ),
  iwatake: d(
    36.72,
    137.87,
    [
      ["nagano", 60, 50],
      ["azumino", 75, 58],
      ["itoigawa", 65, 53],
    ],
    true,
  ),
  happo: d(
    36.7,
    137.83,
    [
      ["nagano", 60, 50],
      ["azumino", 70, 55],
      ["itoigawa", 70, 57],
    ],
    true,
  ),
  goryu: d(
    36.66,
    137.83,
    [
      ["nagano", 65, 53],
      ["azumino", 65, 50],
      ["itoigawa", 75, 62],
    ],
    true,
  ),
  kashimayari: d(
    36.62,
    137.83,
    [
      ["azumino", 55, 45],
      ["nagano", 75, 58],
    ],
    true,
  ),
  sanosaka: d(
    36.59,
    137.84,
    [
      ["azumino", 55, 45],
      ["nagano", 75, 58],
    ],
    true,
  ),
  jigatake: d(36.57, 137.82, [["azumino", 50, 42]], true),
  // 長野（北信・志賀）
  madarao: d(36.85, 138.3, [["toyota-iiyama", 25, 16]], true),
  tangram: d(36.83, 138.27, [["shinanomachi", 20, 12]], true),
  romance: d(36.85, 138.43, [["toyota-iiyama", 25, 15]], true),
  togari: d(36.92, 138.43, [["toyota-iiyama", 20, 12]]),
  nozawa: d(36.92, 138.45, [["toyota-iiyama", 25, 18]], true),
  "x-jam": d(36.76, 138.42, [["shinshu-nakano", 20, 12]], true),
  yomase: d(36.75, 138.43, [["shinshu-nakano", 25, 16]], true),
  komaruyama: d(36.75, 138.42, [["shinshu-nakano", 20, 13]], true),
  ryuo: d(36.8, 138.48, [["shinshu-nakano", 20, 13]], true),
  kurohime: d(36.79, 138.2, [["shinanomachi", 10, 5]]),
  togakushi: d(
    36.76,
    138.1,
    [
      ["shinanomachi", 30, 17],
      ["nagano", 50, 27],
    ],
    true,
  ),
  iizuna: d(
    36.73,
    138.13,
    [
      ["shinanomachi", 25, 16],
      ["nagano", 40, 22],
    ],
    true,
  ),
  // 長野（東信・軽井沢）
  sugadaira: d(
    36.53,
    138.33,
    [
      ["ueda", 40, 27],
      ["suzaka", 35, 25],
    ],
    true,
  ),
  minenohara: d(
    36.53,
    138.3,
    [
      ["ueda", 35, 23],
      ["suzaka", 40, 28],
    ],
    true,
  ),
  yunomaru: d(36.42, 138.42, [["tobu-yunomaru", 25, 15]], true),
  takamine: d(36.42, 138.48, [["komoro", 35, 20]], true),
  parada: d(36.27, 138.49, [["saku", 5, 2]]),
  yachiho: d(36.13, 138.37, [["yachiho", 16, 12]], true),
  // 長野（白樺湖・蓼科・八ヶ岳）
  "shirakaba-2in1": d(
    36.1,
    138.22,
    [
      ["suwa", 40, 27],
      ["saku-minami", 50, 38],
    ],
    true,
  ),
  "shirakaba-kokusai": d(
    36.1,
    138.22,
    [
      ["suwa", 40, 27],
      ["saku-minami", 50, 38],
    ],
    true,
  ),
  "royal-hill": d(
    36.11,
    138.22,
    [
      ["suwa", 40, 27],
      ["saku-minami", 50, 38],
    ],
    true,
  ),
  "echo-valley": d(
    36.12,
    138.25,
    [
      ["suwa", 40, 27],
      ["saku-minami", 55, 40],
    ],
    true,
  ),
  blanche: d(
    36.17,
    138.24,
    [
      ["saku-minami", 45, 34],
      ["suwa", 50, 33],
    ],
    true,
  ),
  "tateshina-tokyu": d(
    36.07,
    138.25,
    [
      ["suwa", 45, 28],
      ["saku-minami", 50, 36],
    ],
    true,
  ),
  kurumayama: d(
    36.1,
    138.2,
    [
      ["suwa", 35, 22],
      ["saku-minami", 60, 45],
    ],
    true,
  ),
  "fujimi-panorama": d(35.89, 138.21, [["suwa-minami", 10, 5]]),
  "chateraise-nobeyama": d(
    35.95,
    138.47,
    [
      ["sudama", 30, 25],
      ["yachiho", 40, 30],
    ],
    true,
  ),
  "chateraise-koumi": d(36.07, 138.44, [["yachiho", 25, 16]], true),
  // 山梨・静岡・埼玉
  sunmeadows: d(
    35.92,
    138.45,
    [
      ["nagasaka", 20, 14],
      ["sudama", 25, 17],
    ],
    true,
  ),
  fujiten: d(
    35.43,
    138.66,
    [
      ["kawaguchiko", 20, 14],
      ["fuji", 55, 42],
    ],
    true,
  ),
  "kamui-misaka": d(35.57, 138.66, [["ichinomiya", 25, 16]], true),
  yeti: d(
    35.33,
    138.8,
    [
      ["gotemba", 30, 20],
      ["kawaguchiko", 50, 35],
    ],
    true,
  ),
  sayama: d(35.77, 139.42, [["tokorozawa", 20, 10]]),
  // 福島（猪苗代・磐梯・安達太良）。グランデコの時間は公式のアクセス案内（猪苗代磐梯高原ICから約30分）
  nekoma: d(37.6, 140.04, [["bandai-kawahigashi", 20, 12]], true),
  grandeco: d(37.68, 140.06, [["inawashiro-bandai", 30, 24]], true),
  inawashiro: d(37.58, 140.08, [["inawashiro-bandai", 10, 6]]),
  urabandai: d(37.68, 140.1, [["inawashiro-bandai", 30, 23]], true),
  numajiri: d(37.62, 140.21, [["inawashiro-bandai", 30, 20]], true),
  listel: d(37.57, 140.13, [["inawashiro-bandai", 15, 9]]),
  minowa: d(37.62, 140.15, [["inawashiro-bandai", 25, 16]], true),
  adatara: d(37.62, 140.32, [["nihonmatsu", 25, 17]], true),
  "nihonmatsu-shiozawa": d(37.57, 140.36, [["nihonmatsu", 20, 12]]),
  // 福島（南会津・只見・喜多方）。国道121号（今市IC）・国道400号（西那須野塩原IC）経由の目安
  takatsue: d(
    37.13,
    139.55,
    [
      ["imaichi", 115, 92],
      ["nishinasuno", 120, 90],
    ],
    true,
  ),
  takahata: d(
    37.18,
    139.58,
    [
      ["imaichi", 115, 92],
      ["nishinasuno", 120, 92],
    ],
    true,
  ),
  daikura: d(
    37.2,
    139.73,
    [
      ["imaichi", 90, 74],
      ["nishinasuno", 95, 72],
    ],
    true,
  ),
  nango: d(
    37.27,
    139.6,
    [
      ["imaichi", 120, 100],
      ["nishinasuno", 125, 98],
    ],
    true,
  ),
  hinoemata: d(
    37.02,
    139.39,
    [
      ["imaichi", 140, 117],
      ["nishinasuno", 145, 115],
    ],
    true,
  ),
  tadami: d(37.35, 139.32, [["aizubange", 100, 75]], true),
  sannokura: d(37.72, 139.86, [["aizu-wakamatsu", 45, 30]], true),
};
