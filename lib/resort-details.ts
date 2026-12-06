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

const GLTJP = (id: number) => ({
  label: "Good Luck Trip（掲載施設が確認した情報）",
  url: `https://www.gltjp.com/ja/directory/item/${id}/`,
});

/** 「公式情報」の表示がない Good Luck Trip のページ */
const GLTJP_PLAIN = (id: number, note?: string) => ({
  label: note ? `Good Luck Trip（${note}）` : "Good Luck Trip",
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
      "初級から上級者向けまでそろい、スカイラインやダウンヒルのコースが滑りがいのあるスキー場。講習を受けた人だけが入れる樹林の非圧雪エリア「OFF THE PISTE」では、川場ならではの軽いパウダーを楽しめます。営業前に雪上車で山頂へ上がる「FIRST TRACK CAT SERVICE」（要予約）もあります。約1,800台の立体駐車場からそのままゲレンデへ出られます。",
    access: [{ label: "電車", value: "JR沼田駅から車で約40分" }],
    source: GLTJP(15285),
    checkedAt: "2026-12-06",
  },
  hunter: {
    description:
      "首都圏から近い大きなスキー場で、12コースと最長3,000mのダウンヒルがあります。初心者向けのゆるやかなコースもあり、ソリやチュービングで遊べるキッズパークも。夏はゲレンデがオートキャンプ場になります。",
    specs: [
      { label: "コース数", value: "12" },
      { label: "最長滑走距離", value: "3,000 m" },
    ],
    access: [
      {
        label: "電車",
        value: "JR那須塩原駅から無料シャトルバスで約60分（予約制）",
      },
    ],
    source: GLTJP_PLAIN(15898, "運営会社の東急リゾーツ&ステイが監修"),
    checkedAt: "2026-12-06",
  },
  goryu: {
    description:
      "北アルプスを一望できる白馬のスキー場で、となりのHakuba47と共通のリフト券で行き来でき、合わせて24コース。ゴンドラで標高1,500mを超える「アルプス平ゲレンデ」へ上がれます。とおみ・いいもりゲレンデの一部ではナイター営業もあり、ベースセンター「エスカルプラザ」にはレストランや温泉があります。",
    specs: [{ label: "コース数", value: "24（Hakuba47と合わせて）" }],
    access: [{ label: "電車", value: "JR大糸線 神城駅から無料シャトルバス" }],
    source: GLTJP(17754),
    checkedAt: "2026-12-06",
  },
  tsugaike: {
    description:
      "広くなだらかな「鐘の鳴る丘ゲレンデ」から、急斜面とコブが続く「馬の背コース」まで10コース。最長5,000mのロングランを楽しめます。親子で雪遊びができる「SNOW WOW!」や、食事と足湯の「つがいけ横丁」もあります。",
    specs: [
      { label: "コース数", value: "10" },
      { label: "最長滑走距離", value: "5,000 m" },
    ],
    access: [
      {
        label: "バス",
        value: "JR長野駅から特急バス（アルピコ交通）で約1時間50分",
      },
    ],
    source: GLTJP_PLAIN(16919),
    checkedAt: "2026-12-06",
  },
  yeti: {
    description:
      "富士山の2合目、フジヤマリゾートの中にあるスキー場。A〜Dの4つのゲレンデのほか、YETI PARK、ソリ用のゲレンデや雪遊び広場があり、初めての子どもから上級者まで楽しめます。近くには遊園地「ぐりんぱ」や日帰り温泉もあります。",
    source: GLTJP(15313),
    checkedAt: "2026-12-06",
  },
};
