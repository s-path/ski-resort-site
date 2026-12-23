// スノーボードの試乗会（来季モデルを雪上で試せるイベント）。主催者・スキー場の公式サイトで確かめたものだけ入れる。
// - 今季の日程が発表されたら CURRENT に足し、同じ会の LAST_SEASON の行を消す（終わった会は画面に出なくなる）
// - LAST_SEASON は昨季の実績。ページでは「昨季」と明記し、今季の日程としては扱わない
// - まとめ記事・エントリー代行サイトは出典にしない。公式ページが消えた会は載せない

export type TestRide = {
  /** サイトで扱うスキー場の id（扱っていないスキー場は venue だけ） */
  resortId?: string;
  venue: string;
  prefecture: string;
  name: string;
  host: string;
  /** 開催日（YYYY-MM-DD）。1日だけなら end は start と同じ */
  start: string;
  end: string;
  fee?: string;
  /** 申し込み・参加の条件 */
  entry?: string;
  note?: string;
  source: { label: string; url: string };
};

/** 内容を確かめた日 */
export const TEST_RIDES_CHECKED_AT = "2026-12-23";

const SBJ = {
  label: "日本スノーボード産業振興会（SBJ）",
  url: "https://sbj.org/sbj-on-snowfes/",
};
const ALPEN = {
  label: "アルペングループ",
  url: "https://store.alpen-group.jp/campaign/sportsdepo_alpen/category/winter/ski-snowboard/news/testdrive-snowboard/",
};
const kawaba = (id: number) => ({
  label: "川場スキー場",
  url: `https://www.kawaba.co.jp/topics/${id}/`,
});

/** 今季（2027年）の日程が公式に発表されている試乗会 */
export const CURRENT: TestRide[] = [
  {
    venue: "スプリングバレー仙台泉スキー場",
    prefecture: "宮城",
    name: "EXTREME 試乗受注会（1回目）",
    host: "EXTREME",
    start: "2027-02-20",
    end: "2027-02-21",
    fee: "1回120分 1,100円",
    entry: "事前申し込み制（各回80名）",
    source: {
      label: "EXTREME",
      url: "https://extreme.theshop.jp/items/163201039",
    },
  },
  {
    resortId: "oze-iwakura",
    venue: "ホワイトワールド尾瀬岩鞍",
    prefecture: "群馬",
    name: "SBJ ON SNOW FESTIVAL",
    host: "日本スノーボード産業振興会",
    start: "2027-02-26",
    end: "2027-02-28",
    fee: "未発表（昨季は500〜1,500円）",
    entry: "申し込めば誰でも参加できる。方法は2027年1月に発表",
    note: "国内外のブランドが集まる合同試乗会。関東から行きやすい会場です",
    source: SBJ,
  },
  {
    venue: "スプリングバレー仙台泉スキー場",
    prefecture: "宮城",
    name: "EXTREME 試乗受注会（2回目）",
    host: "EXTREME",
    start: "2027-02-27",
    end: "2027-02-28",
    fee: "1回120分 1,100円",
    entry: "事前申し込み制（各回80名）",
    source: {
      label: "EXTREME",
      url: "https://extreme.theshop.jp/items/163201039",
    },
  },
  {
    venue: "ホワイトピアたかす",
    prefecture: "岐阜",
    name: "モリスポ大試乗会",
    host: "モリヤマスポーツ",
    start: "2027-03-06",
    end: "2027-03-07",
    fee: "未発表",
    entry: "詳細は後日発表",
    source: {
      label: "モリヤマスポーツ",
      url: "https://morispo.co.jp/info_morispo/sizyokaimorispo2728/",
    },
  },
  {
    venue: "めいほうスキー場",
    prefecture: "岐阜",
    name: "SBJ ON SNOW FESTIVAL",
    host: "日本スノーボード産業振興会",
    start: "2027-03-12",
    end: "2027-03-14",
    fee: "未発表（昨季は500〜1,500円）",
    entry: "申し込めば誰でも参加できる。方法は2027年1月に発表",
    source: SBJ,
  },
];

/** 昨季（2026年）に関東から行けるスキー場で開かれた試乗会。今季の日程はまだ確かめられていない */
export const LAST_SEASON: TestRide[] = [
  {
    resortId: "kawaba",
    venue: "川場スキー場",
    prefecture: "群馬",
    name: "デウス スノーボード試乗会",
    host: "デウス エクス マキナ",
    start: "2026-01-12",
    end: "2026-01-12",
    fee: "無料",
    entry: "身分証明書とビンディングを持参",
    source: kawaba(7824),
  },
  {
    resortId: "kawaba",
    venue: "川場スキー場",
    prefecture: "群馬",
    name: "合同試乗会（サロモン・リブテックなど）",
    host: "川場スキー場で開催",
    start: "2026-02-07",
    end: "2026-02-08",
    entry: "身分証明書とビンディングを持参",
    source: kawaba(8266),
  },
  {
    resortId: "kawaba",
    venue: "川場スキー場",
    prefecture: "群馬",
    name: "Victoria 試乗会",
    host: "ヴィクトリア",
    start: "2026-03-07",
    end: "2026-03-08",
    entry: "ウェブで事前登録",
    source: kawaba(8819),
  },
  {
    resortId: "tsugaike",
    venue: "つがいけマウンテンリゾート",
    prefecture: "長野",
    name: "アルペン 試乗受注会",
    host: "アルペングループ",
    start: "2026-03-20",
    end: "2026-03-22",
    fee: "無料",
    entry: "会員限定・ウェブ予約制（各日100名）",
    source: ALPEN,
  },
  {
    resortId: "kandatsu",
    venue: "神立スノーリゾート",
    prefecture: "新潟",
    name: "NEW MODEL スノーボード大試乗会",
    host: "神立スノーリゾートで開催",
    start: "2026-03-27",
    end: "2026-03-29",
    entry: "事前エントリー",
    source: {
      label: "神立スノーリゾート",
      url: "https://www.kandatsu.com/news/%E4%B8%96%E7%95%8C%E6%9C%80%E5%A4%A7%E7%B4%9A2027%E3%80%80new-model%E3%82%B9%E3%83%8E%E3%83%BC%E3%83%9C%E3%83%BC%E3%83%89%E5%A4%A7%E8%A9%A6%E4%B9%97%E4%BC%9A/",
    },
  },
  {
    resortId: "nekoma",
    venue: "ネコマ マウンテン 北エリア",
    prefecture: "福島",
    name: "アルペン 試乗受注会",
    host: "アルペングループ",
    start: "2026-03-28",
    end: "2026-03-30",
    fee: "無料",
    entry: "会員限定・ウェブ予約制（各日100名）",
    source: ALPEN,
  },
  {
    resortId: "tambara",
    venue: "たんばらスキーパーク",
    prefecture: "群馬",
    name: "アルペン 試乗受注会",
    host: "アルペングループ",
    start: "2026-04-04",
    end: "2026-04-05",
    fee: "無料",
    entry: "会員限定・ウェブ予約制（各日100名）",
    source: ALPEN,
  },
  {
    resortId: "tambara",
    venue: "たんばらスキーパーク",
    prefecture: "群馬",
    name: "グラトリ合同試乗会",
    host: "ムラサキスポーツ",
    start: "2026-04-11",
    end: "2026-04-12",
    fee: "1,000円",
    entry: "事前申し込みか当日受付",
    note: "ビンディングとドライバーを持参",
    source: {
      label: "ムラサキスポーツ",
      url: "https://www.murasaki.jp/Page/Feature/FeaturePage432.aspx",
    },
  },
];
