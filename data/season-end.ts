// 今季（2026-27）の営業終了（予定）日。各スキー場の公式サイトで確かめたものだけ入れる。
// - endDate：公式に書かれている営業期間の最終日（予定）。日付が書かれていなければ入れず、endLabel に公式の書き方を入れる
// - 一部のエリア・ゲレンデだけ長く営業する場合は、その範囲を area に書く
// - 雪の状況で早く終わったり延びたりするので、ページでは必ず「予定」と書く

export type SeasonEnd = {
  resortId: string;
  /** 営業開始（予定）日（YYYY-MM-DD）。公式の営業期間に書かれているときだけ */
  startDate?: string;
  /** 営業終了（予定）日（YYYY-MM-DD） */
  endDate?: string;
  /** 日付が書かれていないときの公式の書き方（例：「ゴールデンウィークまで」） */
  endLabel?: string;
  /** その日まで営業するエリア（例：「かぐら・みつまたエリア」） */
  area?: string;
  note?: string;
  source: { label: string; url: string };
  /** 公式サイトで確かめた日（YYYY-MM-DD） */
  checkedAt: string;
};

const CHECKED = "2026-12-15";

const src = (label: string, url: string) => ({ label, url });
const PRINCE_20 = src(
  "プリンススノーリゾーツ（平日20才リフト無料・各スキー場の営業期間）",
  "https://www.princehotels.co.jp/ski/20lift/",
);

const SHIGA_CENTRAL = src(
  "志賀高原 中央エリア リフト料金・営業時間",
  "https://shigakogen.co.jp/lift-price/",
);

export const SEASON_END: SeasonEnd[] = [
  {
    resortId: "kagura",
    startDate: "2026-11-28",
    endDate: "2027-05-16",
    area: "かぐら・みつまたエリア",
    note: "田代エリアは2027年5月5日まで",
    source: src(
      "かぐらスキー場 公式サイト",
      "https://www.princehotels.co.jp/ski/kagura/winter/",
    ),
    checkedAt: CHECKED,
  },
  {
    resortId: "shiga-yakebitaiyama",
    startDate: "2026-12-04",
    endDate: "2027-05-05",
    source: PRINCE_20,
    checkedAt: CHECKED,
  },
  {
    resortId: "gala",
    startDate: "2026-12-19",
    endDate: "2027-05-05",
    note: "3月23日からは春期営業",
    source: src(
      "ガーラ湯沢 営業期間・リフト料金",
      "https://gala.co.jp/winter/hours-pricing/",
    ),
    checkedAt: CHECKED,
  },
  {
    resortId: "happo",
    startDate: "2026-12-19",
    endDate: "2027-05-05",
    note: "3月23日〜5月5日はスプリングシーズン料金",
    source: src("白馬八方尾根 リフト券", "https://www.happo-one.jp/ticket"),
    checkedAt: CHECKED,
  },
  {
    resortId: "shiga-okushiga",
    endDate: "2027-05-05",
    note: "営業開始は降雪状況しだい",
    source: src(
      "奥志賀高原リゾート スキー情報",
      "https://okushigakogenresort.com/winter/ski/",
    ),
    checkedAt: CHECKED,
  },
  {
    resortId: "tambara",
    startDate: "2026-11-28",
    endDate: "2027-05-05",
    source: src(
      "たんばらスキーパーク 営業情報",
      "https://www.tambara.co.jp/winter/information/",
    ),
    checkedAt: CHECKED,
  },
  {
    resortId: "marunuma",
    startDate: "2026-12-03",
    endDate: "2027-05-05",
    source: src("丸沼高原 チケット", "https://www.marunuma.jp/winter/ticket/"),
    checkedAt: CHECKED,
  },
  {
    resortId: "hunter",
    startDate: "2026-11-28",
    endDate: "2027-05-05",
    source: src(
      "ハンターマウンテン塩原 リフトチケット",
      "https://www.hunter.co.jp/winter/ticket/",
    ),
    checkedAt: CHECKED,
  },
  {
    resortId: "goryu",
    endLabel: "ゴールデンウィークまで",
    area: "山頂のアルプス平ゲレンデ",
    note: "山麓のとおみゲレンデは4月の第1週ごろまで",
    source: src(
      "エイブル白馬五竜 よくある質問",
      "https://www.hakubagoryu.jp/faq/",
    ),
    checkedAt: CHECKED,
  },
  {
    resortId: "kandatsu",
    startDate: "2026-12-11",
    endDate: "2027-04-11",
    note: "3月29日からは春シーズン",
    source: src(
      "神立スノーリゾート 営業時間・料金",
      "https://www.kandatsu.com/price/",
    ),
    checkedAt: CHECKED,
  },
  {
    resortId: "naeba",
    startDate: "2026-12-18",
    endDate: "2027-04-04",
    note: "苗場ドラゴンドラは3月22日まで",
    source: PRINCE_20,
    checkedAt: CHECKED,
  },
  {
    resortId: "yuzawa-kogen",
    startDate: "2026-12-18",
    endDate: "2027-04-04",
    note: "山ろくエリアは3月28日まで",
    source: src(
      "湯沢高原 2026-27シーズン券のご案内",
      "https://www.yuzawakogen.com/topics/2627_seasonpass_w/",
    ),
    checkedAt: CHECKED,
  },
  {
    resortId: "ishiuchi",
    startDate: "2026-12-18",
    endDate: "2027-04-04",
    note: "北口は3月28日まで",
    source: src("石打丸山 料金", "https://ishiuchi.or.jp/winter/price"),
    checkedAt: CHECKED,
  },
  {
    resortId: "oze-iwakura",
    startDate: "2026-12-12",
    endDate: "2027-04-04",
    source: src(
      "尾瀬岩鞍 営業時間",
      "https://www.oze-iwakura.co.jp/ski/price/hours/",
    ),
    checkedAt: CHECKED,
  },
  {
    resortId: "karuizawa-prince",
    startDate: "2026-10-31",
    endDate: "2027-03-31",
    source: PRINCE_20,
    checkedAt: CHECKED,
  },
  {
    resortId: "iwatake",
    startDate: "2026-12-18",
    endDate: "2027-03-28",
    source: src("白馬岩岳 料金", "https://iwatake-mountain-resort.com/rates/"),
    checkedAt: CHECKED,
  },
  {
    resortId: "suginohara",
    startDate: "2026-12-19",
    endDate: "2027-03-28",
    source: src(
      "妙高杉ノ原スキー場 公式サイト",
      "https://www.princehotels.co.jp/ski/myoko/winter/",
    ),
    checkedAt: CHECKED,
  },
  {
    resortId: "muikamachi-hakkaisan",
    startDate: "2026-12-19",
    endDate: "2027-03-28",
    source: PRINCE_20,
    checkedAt: CHECKED,
  },
  {
    resortId: "manza",
    startDate: "2026-12-19",
    endDate: "2027-03-22",
    source: PRINCE_20,
    checkedAt: CHECKED,
  },
  {
    resortId: "inawashiro",
    startDate: "2026-12-18",
    endDate: "2027-03-22",
    source: src(
      "猪苗代スキー場 よくある質問",
      "https://www.inawashiro-ski.com/faq/",
    ),
    checkedAt: "2026-12-27",
  },
  {
    resortId: "ryuo",
    startDate: "2026-12-05",
    endDate: "2027-04-04",
    source: src(
      "竜王マウンテンリゾート 料金・営業時間",
      "https://ryuoo.com/winter/price_w/",
    ),
    checkedAt: "2026-12-16",
  },
  {
    resortId: "fujimi-panorama",
    startDate: "2026-12-19",
    endDate: "2027-04-04",
    source: src(
      "富士見パノラマリゾート リフト券",
      "https://www.fujimipanorama.com/snow/ticket/",
    ),
    checkedAt: "2026-12-16",
  },
  {
    resortId: "kamui-misaka",
    startDate: "2026-12-19",
    endDate: "2027-03-28",
    source: src(
      "カムイみさかスキー場 料金",
      "https://misaka.kamuisp.com/price/",
    ),
    checkedAt: "2026-12-16",
  },
  {
    resortId: "iwappara",
    startDate: "2026-12-19",
    endDate: "2027-03-28",
    source: src("岩原スキー場 料金", "https://iwa-ppara.com/price/"),
    checkedAt: "2026-12-16",
  },
  {
    resortId: "yuzawa-nakazato",
    startDate: "2026-12-19",
    endDate: "2027-03-28",
    source: src(
      "湯沢中里スノーリゾート 料金",
      "https://www.yuzawa-nakazato.com/winter/fee/",
    ),
    checkedAt: "2026-12-16",
  },
  {
    resortId: "kurohime",
    startDate: "2026-12-24",
    endDate: "2027-03-22",
    source: src(
      "黒姫高原スノーパーク 公式サイト",
      "https://kurohime-kogen.co.jp/winter/",
    ),
    checkedAt: "2026-12-16",
  },
  {
    resortId: "nekoma",
    startDate: "2026-11-28",
    endDate: "2027-05-09",
    area: "北エリア",
    note: "南エリアは積雪しだいで営業を始め、4月4日まで",
    source: src(
      "ネコマ マウンテン リフトガイド",
      "https://www.nekoma.co.jp/liftguide/",
    ),
    checkedAt: "2026-12-16",
  },
  {
    resortId: "sunmeadows",
    startDate: "2026-12-19",
    endDate: "2027-04-04",
    source: src(
      "サンメドウズ清里 公式サイト",
      "https://www.sunmeadows.co.jp/winter/",
    ),
    checkedAt: "2026-12-16",
  },
  {
    resortId: "kurumayama",
    startDate: "2026-12-12",
    endDate: "2027-03-31",
    source: src(
      "車山高原SKYPARKスキー場 チケット",
      "https://winter.kurumayama-skypark.com/ticket",
    ),
    checkedAt: "2026-12-16",
  },
  {
    resortId: "numajiri",
    startDate: "2026-12-19",
    endDate: "2027-03-22",
    note: "定休日は月曜（日程は公式の営業カレンダーで）",
    source: src("沼尻スキー場 料金", "https://www.numajiri-ski.jp/price.html"),
    checkedAt: "2026-12-16",
  },
  {
    resortId: "urabandai",
    startDate: "2026-12-18",
    endDate: "2027-03-22",
    source: src(
      "裏磐梯スキー場 営業案内",
      "https://www.urabandai-ski.jp/business/",
    ),
    checkedAt: "2026-12-16",
  },
  {
    resortId: "kashimayari",
    startDate: "2026-12-12",
    endDate: "2027-03-22",
    source: src(
      "鹿島槍スキー場 リフト券",
      "https://www.kashimayari.net/snow/tickets/",
    ),
    checkedAt: "2026-12-16",
  },
  {
    resortId: "chateraise-nobeyama",
    startDate: "2026-12-19",
    endDate: "2027-03-28",
    note: "3月23日からは春スキー期間",
    source: src(
      "シャトレーゼスキーバレー野辺山 料金",
      "https://nobeyama.chateraiseski.jp/fee/",
    ),
    checkedAt: "2026-12-16",
  },
  {
    resortId: "joetsu-kokusai",
    startDate: "2026-12-12",
    endDate: "2027-04-04",
    note: "12月12日のオープンは延期",
    source: src("上越国際スキー場 リフト", "https://jkokusai.co.jp/ski/lift/"),
    checkedAt: "2026-12-16",
  },
  {
    resortId: "royal-hill",
    startDate: "2026-12-12",
    endDate: "2027-03-31",
    source: src("白樺湖ロイヤルヒル 公式サイト", "https://royalhill.co.jp/"),
    checkedAt: "2026-12-16",
  },
  {
    resortId: "minowa",
    startDate: "2026-12-10",
    endDate: "2027-03-22",
    source: src(
      "イナワシロ箕輪スキー場 営業案内",
      "https://www.inawashiro-minowa.com/business/",
    ),
    checkedAt: "2026-12-16",
  },
  {
    resortId: "adatara",
    startDate: "2026-12-19",
    endDate: "2027-03-07",
    note: "休業日あり（公式の営業カレンダーで）",
    source: src(
      "あだたら高原スキー場 公式サイト",
      "https://www.adatara-resort.com/ski/",
    ),
    checkedAt: "2026-12-16",
  },
  {
    resortId: "shiga-sunvalley",
    startDate: "2026-12-19",
    endDate: "2027-03-31",
    source: SHIGA_CENTRAL,
    checkedAt: "2026-12-16",
  },
  {
    resortId: "shiga-hasuike",
    startDate: "2026-12-19",
    endDate: "2027-03-31",
    source: SHIGA_CENTRAL,
    checkedAt: "2026-12-16",
  },
  {
    resortId: "shiga-higashitateyama",
    startDate: "2026-12-19",
    endDate: "2027-03-31",
    source: SHIGA_CENTRAL,
    checkedAt: "2026-12-16",
  },
  {
    resortId: "shiga-terakoya",
    startDate: "2026-12-19",
    endDate: "2027-05-05",
    note: "4月以降は土日と4/29〜5/5だけ営業",
    source: SHIGA_CENTRAL,
    checkedAt: "2026-12-16",
  },
  {
    resortId: "shiga-takamagahara",
    startDate: "2026-12-05",
    endDate: "2027-05-05",
    note: "4月以降は土日と4/29〜5/5だけ営業",
    source: SHIGA_CENTRAL,
    checkedAt: "2026-12-16",
  },
  {
    resortId: "shiga-ichinose-yamanokami",
    startDate: "2026-12-19",
    endDate: "2027-03-31",
    source: SHIGA_CENTRAL,
    checkedAt: "2026-12-16",
  },
  {
    resortId: "shiga-ichinose-family",
    startDate: "2026-12-05",
    endDate: "2027-05-05",
    source: SHIGA_CENTRAL,
    checkedAt: "2026-12-16",
  },
  {
    resortId: "shiga-ichinose-diamond",
    startDate: "2026-12-19",
    endDate: "2027-03-31",
    source: SHIGA_CENTRAL,
    checkedAt: "2026-12-16",
  },
  {
    resortId: "shiga-tanne",
    startDate: "2026-12-19",
    endDate: "2027-03-31",
    source: SHIGA_CENTRAL,
    checkedAt: "2026-12-16",
  },
  {
    resortId: "shiga-giant",
    startDate: "2026-12-19",
    endDate: "2027-03-31",
    source: SHIGA_CENTRAL,
    checkedAt: "2026-12-16",
  },
  {
    resortId: "shiga-nishitateyama",
    startDate: "2026-12-19",
    endDate: "2027-03-31",
    source: SHIGA_CENTRAL,
    checkedAt: "2026-12-16",
  },
  {
    resortId: "shiga-hoppo-bunadaira",
    startDate: "2026-12-19",
    endDate: "2027-03-31",
    source: SHIGA_CENTRAL,
    checkedAt: "2026-12-16",
  },
  {
    resortId: "shiga-maruike",
    startDate: "2026-12-19",
    endDate: "2027-03-31",
    source: SHIGA_CENTRAL,
    checkedAt: "2026-12-16",
  },
];
