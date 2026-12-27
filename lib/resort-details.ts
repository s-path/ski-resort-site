import type { ResortDetail } from "./resort-types";

/**
 * スキー場の詳しい情報（ゲレンデのデータ・アクセス・ひとこと解説）。
 * スキー場の公式サイトで確かめた値だけを入れ、source と checkedAt を必ず付ける。
 * 出典の中で数字が食い違っているもの（最大斜度・コース割合など）は載せない。
 * 解説文は出典の内容をもとに自分の言葉で書く。
 */

export const RESORT_DETAILS: Record<string, ResortDetail> = {
  naeba: {
    description:
      "総面積約134haのゲレンデに24コースと2つのスノーパーク、3つのゴンドラがあるスキー場。日本最長5,481mの苗場ドラゴンドラで、かぐらスキー場とつながっています。",
    specs: [{ label: "コース数", value: "24" }],
    source: {
      label: "苗場スキー場 公式サイト（プリンスホテルズ＆リゾーツ）",
      url: "https://www.princehotels.co.jp/ski/naeba/winter/coursemap/",
    },
    checkedAt: "2026-12-15",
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
      "北エリア6・中央エリア5・南エリア4の3つのエリアと下山コースを合わせて16コース。ゲレンデ面積は70haで、初級35%・中級45%・上級20%とバランスのよい構成です。最長2,500m、最大斜度33°のコースがあります。今季（2026-27）は南エリアが休みで、滑れるのは中央・北エリアと下山コースです。",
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
      url: "https://gala.co.jp/winter/gelande/",
    },
    checkedAt: "2026-12-06",
  },

  kandatsu: {
    description:
      "関越道 湯沢ICから約1km・車で3分のスキー場。越後湯沢駅の東口から無料シャトルバスで約7分と、車でも電車でも行きやすい場所にあります。",
    specs: [
      { label: "コース数", value: "16" },
      { label: "最大斜度", value: "45°" },
    ],
    access: [
      { label: "車", value: "関越道 湯沢ICから約1km・約3分" },
      {
        label: "電車",
        value: "上越新幹線 越後湯沢駅（東口）から無料シャトルバスで約7分",
      },
    ],
    source: {
      label: "神立スノーリゾート 公式サイト",
      url: "https://www.kandatsu.com/access/",
    },
    checkedAt: "2026-12-15",
  },
  ishiuchi: {
    description:
      "南魚沼市のスキー場。GALA湯沢・湯沢高原とあわせて3つのスキー場で使える「三山チケット」があります。越後湯沢駅からは冬の営業期間中、毎日無料シャトルバスが出ています。",
    access: [
      {
        label: "車",
        value: "関越道 塩沢石打ICから約5分（湯沢ICからは約12分）",
      },
      {
        label: "電車",
        value: "上越新幹線 越後湯沢駅から無料シャトルバス・タクシーで約10分",
      },
    ],
    source: {
      label: "石打丸山スキー場 公式サイト",
      url: "https://ishiuchi.or.jp/winter/access/",
    },
    checkedAt: "2026-12-15",
  },
  maiko: {
    description:
      "全26コース、最長滑走距離約6,000mのスキー場。未就学児は保護者同伴でリフトが無料です。",
    specs: [
      { label: "コース数", value: "26" },
      { label: "最長滑走距離", value: "約6,000 m" },
      { label: "最大斜度", value: "32°" },
    ],
    source: {
      label: "舞子スノーリゾート 公式サイト",
      url: "https://www.maiko-resort.com/winter/lift.html",
    },
    checkedAt: "2026-12-15",
  },
  "joetsu-kokusai": {
    description:
      "22コース・最長6,000mの広いスキー場で、JR上越線の上越国際スキー場前駅の目の前にあります。岩原スキー場と1日単位で相互利用できます。",
    specs: [
      { label: "コース数", value: "22" },
      { label: "最長滑走距離", value: "6,000 m" },
      { label: "最大斜度", value: "38°" },
    ],
    access: [{ label: "電車", value: "JR上越線 上越国際スキー場前駅の目の前" }],
    source: {
      label: "上越国際スキー場 公式サイト",
      url: "https://jkokusai.co.jp/ski/gelande_course/",
    },
    checkedAt: "2026-12-15",
  },
  "muikamachi-hakkaisan": {
    description:
      "山頂から麓まで続く全長5,280mの初級コース（山頂ゲレンデ〜ポプラ平ゲレンデ）があり、初級者でも眺めを楽しみながら長く滑れます。",
    specs: [
      { label: "コース数", value: "11" },
      { label: "最長滑走距離", value: "5,280 m" },
      { label: "最大斜度", value: "38°" },
    ],
    source: {
      label: "六日町八海山スキー場 公式サイト（プリンスホテルズ＆リゾーツ）",
      url: "https://www.princehotels.co.jp/ski/hakkaisan/winter/coursemap/",
    },
    checkedAt: "2026-12-15",
  },
  happo: {
    description:
      "1998年の長野冬季オリンピックの会場になったスキー場。山頂（1,831m）からは白馬三山などの北アルプスを一望できます。ゲレンデ入口には、子どもや初心者向けの「なきやまスノーランド」があります。",
    specs: [
      { label: "標高", value: "760–1,831 m" },
      { label: "コース数", value: "16" },
      { label: "最長滑走距離", value: "8,000 m" },
      { label: "最大斜度", value: "37°" },
    ],
    source: {
      label: "白馬八方尾根スキー場 公式サイト",
      url: "https://www.happo-one.jp/gelande/",
    },
    checkedAt: "2026-12-15",
  },
  nozawa: {
    description:
      "野沢温泉村のスキー場。コースの一覧と、その日のゲレンデ・リフトの状況は公式サイトで確認できます。",
    source: {
      label: "野沢温泉スキー場 公式サイト",
      url: "https://nozawaski.com/winter/course/",
    },
    checkedAt: "2026-12-15",
  },
  marunuma: {
    description:
      "日光白根山ロープウェイの山頂駅が標高2,000mにあるスキー場。センターステーションには日帰り温泉があります。",
    specs: [{ label: "ロープウェイ山頂の標高", value: "2,000 m" }],
    access: [{ label: "車", value: "関越道 練馬ICから約2時間30分" }],
    source: {
      label: "丸沼高原 公式サイト",
      url: "https://www.marunuma.jp/winter/",
    },
    checkedAt: "2026-12-15",
  },
  kurohime: {
    description:
      "黒姫山のふもとの、家族連れと犬連れに向いたスキー場。そり・雪遊びの「黒姫ファミリーパーク」と、犬と一緒に入れる「スノードッグエリア」があります。コースは全長約1,000mの中斜面が中心で、最大斜度33度の Mouse コースや、上部がコブ斜面の Rabbit コースもあります。",
    specs: [
      { label: "最長のコース", value: "約1,000 m" },
      { label: "最大斜度", value: "33°" },
    ],
    lifts: [
      { label: "4人乗りリフト", count: 1 },
      { label: "2人乗りリフト", count: 5 },
    ],
    facilities: [
      { label: "レンタル", available: true },
      { label: "更衣室・コインロッカー", available: true },
      { label: "レストラン", available: true },
      { label: "売店", available: true },
      { label: "キッズパーク・そり", available: true },
      { label: "室内ドッグラン", available: true },
      { label: "スキー・スノーボードスクール", available: true },
    ],
    access: [
      { label: "車", value: "上信越道 信濃町ICから5 km（約6分）" },
      { label: "電車", value: "しなの鉄道 黒姫駅からタクシーで約10分" },
    ],
    source: {
      label:
        "黒姫高原スノーパーク 公式サイト（エリアガイド・営業時間・アクセス）",
      url: "https://kurohime-kogen.co.jp/winter/area-guide/",
    },
    checkedAt: "2026-12-21",
  },
  tambara: {
    description:
      "8コースのスキー場。初級のファミリーコースは長さ750m・平均斜度5度のゆるやかな斜面で、子どものスキーデビューにも向いています。",
    specs: [
      { label: "コース数", value: "8" },
      { label: "最長滑走距離", value: "2,000 m" },
      { label: "最大斜度", value: "25°" },
    ],
    source: {
      label: "たんばらスキーパーク 公式サイト",
      url: "https://www.tambara.co.jp/winter/course/",
    },
    checkedAt: "2026-12-15",
  },
  fujiten: {
    description:
      "富士山のふもとのスキー場。ファミリーコースやスラロームコースは、滑り降りて振り返ると富士山が見えます。ソリや雪遊びができる「ちびっこ愛ランド」もあります。",
    specs: [{ label: "コース数", value: "8" }],
    source: {
      label: "ふじてんスノーリゾート 公式サイト",
      url: "https://www.fujiten.net/slopeguide/",
    },
    checkedAt: "2026-12-15",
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
          "道の駅 川場田園プラザ（第4駐車場）から無料シャトルバス（2027年3月22日まで）",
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
      "磐梯山の南斜面にあり、猪苗代湖を見下ろしながら滑れるスキー場。スカイ・ベース・ミネロの3エリアに18コース。土曜のナイターでは毎回ゲレンデ花火が上がります。",
    specs: [
      { label: "コース数", value: "18" },
      { label: "最大斜度", value: "42°" },
    ],
    levels: { beginner: 50, intermediate: 35, advanced: 15 },
    lifts: [
      { label: "クワッドリフト", count: 3 },
      { label: "ペアリフト", count: 6 },
    ],
    source: {
      label: "絶景・猪苗代スキー場 公式サイト（営業案内）",
      url: "https://www.inawashiro-ski.com/business/",
    },
    checkedAt: "2026-12-27",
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
      url: "https://www.takahata-ski.net/",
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
