import type { ResortDetail } from "./resort-types";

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

const GLTJP = (id: number) => ({
  label: "Good Luck Trip（掲載施設が確認した情報）",
  url: `https://www.gltjp.com/ja/directory/item/${id}/`,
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
      "かぐら・みつまた・田代の3つのエリアからなる30コースのスキー場。標高差は1,225mあり、最長6,000mのロングコースを滑れます。かぐら・みつまたエリアは5月中旬ごろまでと営業期間が長く、田代エリアの下には苗場とつながる「苗場ドラゴンドラ」（5,481m）の山頂駅があります。",
    specs: [
      { label: "標高差", value: "1,225 m" },
      { label: "コース数", value: "30" },
      { label: "最長滑走距離", value: "6,000 m" },
      { label: "最大斜度", value: "32°" },
    ],
    source: {
      label: "かぐらスキー場 公式サイト（プリンスホテルズ＆リゾーツ）",
      url: "https://www.princehotels.co.jp/ski/kagura/winter/coursemap/",
    },
    checkedAt: "2026-12-06",
  },

  gala: {
    description:
      "北エリア6・中央エリア5・南エリア4の3つのエリアと下山コースを合わせて16コース。ゲレンデ面積は70haで、初級35%・中級45%・上級20%とバランスのよい構成です。最長2,500m、最大斜度33°のコースがあります。",
    specs: [
      { label: "標高", value: "358–1,181 m" },
      { label: "標高差", value: "823 m" },
      { label: "コース数", value: "16" },
      { label: "最長滑走距離", value: "2,500 m" },
      { label: "最大斜度", value: "33°" },
    ],
    levels: { beginner: 35, intermediate: 45, advanced: 20 },
    lifts: [{ label: "リフト", count: 11 }],
    source: {
      label: "GALA湯沢スキー場 公式サイト",
      url: "https://gala.co.jp/winter/?p=7",
    },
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
  happo: {
    description:
      "1998年の長野冬季オリンピックでアルペン競技の会場になった、単体では国内最大級のスキー場。山頂（1,831m）からは白馬三山などの北アルプスを一望できます。子どもや初めての人向けの「なきやまスノーランド」もあります。",
    specs: [{ label: "山頂標高", value: "1,831 m" }],
    source: GLTJP(14194),
    checkedAt: "2026-12-06",
  },
  nozawa: {
    description:
      "野沢温泉の温泉街のすぐそばにある大きなスキー場で、40以上のコースがあり、約4割は初心者向け。子ども用のコースやソリ・チュービングのコースもあり、家族で一日楽しめます。",
    specs: [{ label: "コース数", value: "40以上" }],
    access: [{ label: "車", value: "上信越道 豊田飯山ICから約25分" }],
    source: GLTJP(14233),
    checkedAt: "2026-12-06",
  },
  marunuma: {
    description:
      "日光白根山ロープウェイを中心に広がる、標高2,000mのスキー場。例年11月下旬から5月初めごろまでと営業期間が長く、山頂からの4kmのロングコースを楽しめます。センターステーションには日帰り温泉（座禅温泉）があります。",
    specs: [
      { label: "山頂標高", value: "2,000 m" },
      { label: "コース数", value: "12" },
      { label: "最長滑走距離", value: "4,000 m" },
    ],
    access: [{ label: "車", value: "練馬ICから約2時間30分" }],
    source: GLTJP(15202),
    checkedAt: "2026-12-06",
  },
  tambara: {
    description:
      "8コースのうち約8割が初中級者向けで、子どものスキーデビューにも向いたスキー場。第1リフト降り場からのファミリーコースは約750mで、平均5度のゆるやかな斜面です。雪遊び専用エリア「たんばランド」もあります。",
    specs: [{ label: "コース数", value: "8" }],
    access: [
      { label: "車", value: "東京から関越道で約2時間" },
      { label: "電車", value: "JR沼田駅から無料シャトルバス" },
    ],
    source: GLTJP(15335),
    checkedAt: "2026-12-06",
  },
  fujiten: {
    description:
      "富士山のふもと、鳴沢村にあるスキー場。初心者から上級者までの7コースがあり、振り返ると富士山が見えます。ソリや雪遊びができる「ちびっこ愛ランド」や、スノーボーダー向けのパークもあります。",
    specs: [{ label: "コース数", value: "7" }],
    lifts: [{ label: "リフト", count: 4 }],
    access: [
      { label: "車", value: "中央道 河口湖ICから約20分" },
      { label: "電車", value: "富士急行線 河口湖駅からタクシーで約20分" },
    ],
    source: {
      label: "富士の国やまなし観光ネット（山梨県公式観光情報）",
      url: "https://www.yamanashi-kankou.jp/kankou/spot/p2_3201.html",
    },
    checkedAt: "2026-12-06",
  },
  "shiga-yakebitaiyama": {
    description:
      "針葉樹林の中を滑る林間コースが特徴の、志賀高原のスキー場。初級者から上級者まで楽しめる20コースがあり、整備（グルーミング）の行き届いたゲレンデで知られています。",
    specs: [
      { label: "標高差", value: "440 m" },
      { label: "コース数", value: "20" },
      { label: "最長滑走距離", value: "2,430 m" },
      { label: "最大斜度", value: "39°" },
    ],
    source: {
      label: "焼額山スキー場 公式サイト（プリンスホテルズ＆リゾーツ）",
      url: "https://www.princehotels.co.jp/ski/shiga/winter/coursemap/",
    },
    checkedAt: "2026-12-06",
  },
  kawaba: {
    description:
      "初級4・中級4・上級4の12コースで、上級者向けは最大34°の「無名峰トライアル」など滑りがいのある斜面がそろっています。非圧雪のパウダー専用エリア「OFF THE PISTE」は、講習動画の視聴と受付での手続き（ココヘリの携帯）をした人だけが入れます。営業前に雪上車で山頂へ上がる「ファーストトラック」（WEB予約）もあります。ゲレンデ直結の立体駐車場は900台です。",
    specs: [
      { label: "コース数", value: "12" },
      { label: "最長滑走距離", value: "2,000 m（クリスタルコース）" },
      { label: "最大斜度", value: "34°" },
    ],
    lifts: [{ label: "リフト", count: 5 }],
    access: [
      { label: "車", value: "関越道 沼田ICからいちばん近いスキー場" },
      {
        label: "シャトル",
        value:
          "道の駅 川場田園プラザ（第4駐車場）から無料シャトルバス（2026年3月22日まで）",
      },
    ],
    source: {
      label: "川場スキー場 公式サイト",
      url: "https://www.kawaba.co.jp/gelande/",
    },
    checkedAt: "2026-12-06",
  },
  // ---- 福島（各公式サイトで 2026-12-13 確認） ----
  nekoma: {
    description:
      "磐梯山の北側に広がる、南北2つのエリアからなるスキー場。33コース・ゲレンデ面積189haと、福島でも指折りの広さです。ツリーランやスノーパークもあります。",
    specs: [
      { label: "標高", value: "700–1,338 m" },
      { label: "標高差", value: "638 m" },
      { label: "コース数", value: "33" },
      { label: "ゲレンデ面積", value: "189 ha" },
    ],
    lifts: [
      { label: "クワッドリフト", count: 3 },
      { label: "ペアリフト", count: 10 },
    ],
    source: {
      label: "星野リゾート ネコマ マウンテン 公式サイト",
      url: "https://www.nekoma.co.jp/liftguide/",
    },
    checkedAt: "2026-12-13",
  },
  grandeco: {
    description:
      "山頂1,590mと標高が高く、雪質のよさで知られる裏磐梯のスキー場。6人乗りゴンドラとフード付きクワッドで、最長4,500mのコースを滑れます。初級・中級コースが多めです。",
    specs: [
      { label: "標高", value: "1,010–1,590 m" },
      { label: "標高差", value: "580 m" },
      { label: "最長滑走距離", value: "4,500 m" },
      { label: "ゲレンデ面積", value: "58 ha" },
    ],
    levels: { beginner: 40, intermediate: 45, advanced: 15 },
    lifts: [
      { label: "ゴンドラ", count: 1 },
      { label: "クワッドリフト", count: 3 },
    ],
    access: [
      { label: "車", value: "磐越道 猪苗代磐梯高原ICから約30分" },
      { label: "電車", value: "JR猪苗代駅から無料シャトルバス" },
    ],
    source: {
      label: "グランデコ 公式サイト",
      url: "https://grandecoresort.co.jp/snow/course/",
    },
    checkedAt: "2026-12-13",
  },
  inawashiro: {
    description:
      "磐梯山の南斜面にあり、猪苗代湖を見下ろしながら滑れるスキー場。中央とミネロの2エリアに18コース。土曜のナイターでは毎回ゲレンデ花火が上がります。",
    specs: [
      { label: "コース数", value: "18" },
      { label: "最大斜度", value: "42°" },
    ],
    source: {
      label: "絶景・猪苗代スキー場 公式サイト",
      url: "https://www.inawashiro-ski.com/gelande/",
    },
    checkedAt: "2026-12-13",
  },
  urabandai: {
    specs: [
      { label: "山頂標高", value: "1,200 m" },
      { label: "コース数", value: "3" },
      { label: "最長滑走距離", value: "1,400 m" },
    ],
    levels: { beginner: 50, intermediate: 30, advanced: 20 },
    lifts: [{ label: "リフト", count: 3 }],
    source: {
      label: "裏磐梯スキー場 公式サイト",
      url: "https://www.urabandai-ski.jp/business/",
    },
    checkedAt: "2026-12-12",
  },
  numajiri: {
    description:
      "安達太良山の西側、沼尻温泉の近くにあるスキー場。7コースはどれも最大斜度22°までと穏やかで、キッズパークやドッグランもあります。駐車場は無料で1,000台。",
    specs: [
      { label: "コース数", value: "7" },
      { label: "最長滑走距離", value: "1,300 m" },
      { label: "最大斜度", value: "22°" },
    ],
    source: {
      label: "沼尻スキー場 公式サイト",
      url: "https://www.numajiri-ski.jp/gelande.html",
    },
    checkedAt: "2026-12-13",
  },
  minowa: {
    description:
      "ベース1,050m・山頂1,500mと、猪苗代エリアで標高の高いスキー場。ゲレンデの8割に人工降雪機があり、初級コースが75%を占めます。",
    specs: [
      { label: "標高", value: "1,050–1,500 m" },
      { label: "標高差", value: "450 m" },
      { label: "コース数", value: "8" },
      { label: "最長滑走距離", value: "3,120 m" },
      { label: "最大斜度", value: "25°" },
    ],
    levels: { beginner: 75, intermediate: 25, advanced: 0 },
    lifts: [{ label: "クワッドリフト", count: 2 }],
    source: {
      label: "イナワシロ箕輪スキー場 公式サイト",
      url: "https://www.inawashiro-minowa.com/gelande/",
    },
    checkedAt: "2026-12-13",
  },
  adatara: {
    description:
      "安達太良山の中腹にある、コンパクトで滑りやすいスキー場。5コースを目的に合わせて選べます。ゲレンデの隣に日帰り温泉「奥岳の湯」があります。",
    specs: [
      { label: "コース数", value: "5" },
      { label: "最長滑走距離", value: "1,150 m" },
      { label: "最大斜度", value: "28°" },
    ],
    lifts: [{ label: "リフト", count: 3 }],
    source: {
      label: "あだたら高原リゾート 公式サイト",
      url: "https://www.adatara-resort.com/ski/guide/index.html",
    },
    checkedAt: "2026-12-13",
  },
  takahata: {
    description:
      "南会津の内陸にあり、軽いパウダースノーと3.5kmのダウンヒルが楽しめるスキー場。全10コースで、緩斜面から最大34°の急斜面までそろいます。",
    specs: [
      { label: "コース数", value: "10" },
      { label: "最長滑走距離", value: "3,500 m" },
      { label: "最大斜度", value: "34°" },
    ],
    source: {
      label: "北日光高畑スキー場 公式サイト",
      url: "https://www.takahata-ski.net/gelande/",
    },
    checkedAt: "2026-12-13",
  },
  nango: {
    description:
      "パークとハーフパイプで知られる南会津のスキー場。来場者の7割がスノーボーダーです。最長3,000mのコースもあり、駐車場は無料。",
    specs: [
      { label: "標高", value: "510–1,000 m" },
      { label: "標高差", value: "490 m" },
      { label: "コース数", value: "12" },
      { label: "最長滑走距離", value: "3,000 m" },
      { label: "最大斜度", value: "37°" },
    ],
    levels: { beginner: 40, intermediate: 40, advanced: 20 },
    lifts: [{ label: "ペアリフト", count: 3 }],
    source: {
      label: "会津高原南郷スキー場 公式サイト",
      url: "https://www.nango-ski.com/management/",
    },
    checkedAt: "2026-12-12",
  },
};
