// 大人1日券（窓口）が、期間や曜日で変わるスキー場の「その日の料金」。
// 金額は lib/tickets.ts の料金表（rows・notes）にあるものだけを使う（ないと build が失敗する）。
// - 上から順に見て、最初に当てはまる期間の料金を使う。どれにも当てはまらない日は adultMin を使う
// - 特定日など、日付を公式で確かめていない高い料金は入れない（画面では「〜」を付けて出す）

export type TicketDays = {
  /** この日から（YYYY-MM-DD）。なければシーズンの初めから */
  from?: string;
  /** この日まで（YYYY-MM-DD）。なければシーズンの終わりまで */
  until?: string;
  /** 平日（曜日で変わらなければ、これだけ書く） */
  weekday: number;
  /** 土日祝 */
  holiday?: number;
  /** 土曜だけ違うとき */
  saturday?: number;
  /** 平日でも土日祝の料金になる期間（年末年始など。公式に日付があるものだけ） */
  holidayPeriod?: { from: string; until: string };
};

/** 志賀高原の共通券：春スキー料金は4/1から（2026-12-25に公式サイトで確認） */
export const SHIGA_TICKET_DAYS: TicketDays[] = [
  { until: "2027-03-31", weekday: 9500 },
];

const NEW_YEAR = { from: "2026-12-26", until: "2027-01-03" };

/** 白馬乗鞍温泉・白馬コルチナの共通券（2026-12-29に公式サイトで確認） */
const HAKUBA_NORTH: TicketDays[] = [
  { until: "2026-12-18", weekday: 5500 },
  { until: "2027-03-14", weekday: 6500 },
  { weekday: 5500 },
];

/** 白樺高原国際・しらかば2in1の共通券（2026-12-29に公式サイトで確認） */
const SHIRAKABA: TicketDays[] = [
  {
    until: "2027-03-28",
    weekday: 5760,
    holiday: 6400,
    holidayPeriod: { from: "2026-12-29", until: "2027-01-03" },
  },
];

export const TICKET_DAYS: Record<string, TicketDays[]> = {
  "karuizawa-prince": [{ until: "2027-03-22", weekday: 10000 }],
  yeti: [{ weekday: 4300, holiday: 5300 }],
  hunter: [{ weekday: 6000, holiday: 6500 }],
  // 春料金の開始日は公式で未確認なので、2月までにする
  tambara: [{ until: "2027-02-28", weekday: 5500 }],
  "oze-iwakura": [
    { from: "2026-12-29", until: "2027-01-02", weekday: 7000 },
    { from: "2027-01-09", until: "2027-01-10", weekday: 7000 },
    { weekday: 5800, holiday: 6500 },
  ],
  katashina: [
    // 12/26（土）・27（日）はリフト1本だけの運行で、平日料金（公式 https://katashinakogen.co.jp/2027today/ 2026-12-26付。同日朝に確認）
    { from: "2026-12-26", until: "2026-12-27", weekday: 4200 },
    { until: "2027-02-28", weekday: 4200, holiday: 5400 },
    { weekday: 3700, holiday: 5400 },
  ],
  palcall: [{ weekday: 6800 }],
  kawaba: [{ weekday: 7600, holiday: 7900 }],
  // 春シーズンの開始日はゲレンデの状況しだいなので、2月までにする
  marunuma: [
    { until: "2027-02-28", weekday: 6000, holiday: 6700 },
    { weekday: 5300, holiday: 6000 },
  ],
  kusatsu: [
    { until: "2026-12-25", weekday: 3500 },
    { until: "2027-03-22", weekday: 6000 },
  ],
  kazawa: [{ weekday: 4800, holiday: 5100 }],
  "karuizawa-snowpark": [{ weekday: 4000, holiday: 5000 }],
  "yuzawa-kogen": [{ until: "2027-03-28", weekday: 7500 }],
  edelweiss: [{ weekday: 3500, holiday: 6000, holidayPeriod: NEW_YEAR }],
  happo: [{ until: "2027-03-22", weekday: 9800 }],
  sunmeadows: [
    { until: "2026-12-25", weekday: 5000 },
    { until: "2027-03-28", weekday: 6900 },
  ],
  fujiten: [
    // 12/26（土）はスラロームコースだけの営業で特別料金（公式 https://www.fujiten.net/slopeguide/condition/ 。2026-12-26 午後に確認）。確かめた日だけ入れる
    { from: "2026-12-26", until: "2026-12-26", weekday: 3500 },
    { weekday: 5800, holiday: 6800 },
  ],
  // 12/27（日）は一部だけの営業で特別料金（公式 https://www.princehotels.co.jp/ski/myoko/winter/ 、https://www.yuzawa-nakazato.com/winter-season/2026.12.26_27689/ 。2026-12-26 午後に確認）。確かめた日だけ入れる
  suginohara: [
    { from: "2026-12-27", until: "2026-12-27", weekday: 6800 },
    { weekday: 9000 },
  ],
  "yuzawa-nakazato": [
    { from: "2026-12-27", until: "2026-12-27", weekday: 3500 },
    { weekday: 6700 },
  ],
  kandatsu: [
    // オープンからの特別料金（公式 https://www.kandatsu.com/ 2026-12-26のお知らせ。同日午後に確認）
    { from: "2026-12-27", until: "2026-12-29", weekday: 4000 },
    { from: "2027-01-12", until: "2027-01-15", weekday: 4400 },
    { from: "2027-03-23", until: "2027-03-26", weekday: 4400 },
    { weekday: 5800, saturday: 6800 },
  ],
  tsugaike: [{ until: "2027-03-22", weekday: 9800 }, { weekday: 8000 }],
  "minakami-kogen": [
    { until: "2026-12-25", weekday: 2500 },
    { until: "2027-03-28", weekday: 5500 },
    { weekday: 2500 },
  ],
  houdaigi: [{ weekday: 7100, holiday: 7400 }],
  iwatake: [
    { until: "2026-12-25", weekday: 5500 },
    // オープンからの特別料金（公式 https://iwatake-mountain-resort.com/news 2026-12-26付。同日午後に確認）。終わる日が書かれていないので、27日だけ入れる
    { from: "2026-12-27", until: "2026-12-27", weekday: 6000 },
    { weekday: 7500 },
  ],
  romance: [{ weekday: 5500, holiday: 6200 }],
  yunomaru: [{ until: "2027-03-22", weekday: 5600 }],
  ryuo: [
    { until: "2027-03-22", weekday: 6000, holiday: 6200 },
    { weekday: 4700, holiday: 4900 },
  ],
  nozawa: [
    // 12/26（土）はやまびこDコースだけの営業で特別料金。上ノ平ゲレンデ・日影ゴンドラの営業開始まで続く（公式 https://nozawaski.com/report/41877/ 。2026-12-26 朝に確認）。
    // 終わる日が書かれていないので、確かめた日だけ入れる
    { from: "2026-12-26", until: "2026-12-26", weekday: 5600 },
    { until: "2027-03-28", weekday: 7800 },
  ],
  "chateraise-nobeyama": [{ until: "2027-03-22", weekday: 5300 }],
  "chateraise-koumi": [
    // Eコースだけの営業のあいだは初滑り期間を延長。12/26（土）はEコースのみ（公式 https://koumi.chateraiseski.jp/news/4127.html 、4120.html。2026-12-26 朝に確認）
    { until: "2026-12-26", weekday: 3300 },
    { until: "2027-03-14", weekday: 5300 },
  ],
  grandeco: [{ weekday: 4300, holiday: 5500, holidayPeriod: NEW_YEAR }],
  numajiri: [{ weekday: 2500, holiday: 4500, holidayPeriod: NEW_YEAR }],
  adatara: [
    {
      weekday: 3600,
      holiday: 4500,
      holidayPeriod: { from: "2026-12-30", until: "2027-01-05" },
    },
  ],
  tadami: [{ weekday: 1550, holiday: 2850 }],
  kurohime: [
    {
      weekday: 5900,
      holiday: 6400,
      holidayPeriod: { from: "2026-12-29", until: "2027-01-03" },
    },
  ],
  parada: [
    // 12/27（日）は一部だけの営業で初滑り特別料金（公式 https://saku-parada.jp/ski/news/detail.php?CN=451916 。2026-12-27 朝に確認）。確かめた日だけ入れる
    { from: "2026-12-27", until: "2026-12-27", weekday: 2500 },
    { weekday: 5600, holiday: 5900 },
  ],
  "mt-t": [
    { until: "2027-01-08", weekday: 9000 },
    { until: "2027-02-28", weekday: 14000 },
    { until: "2027-03-09", weekday: 9000 },
    { weekday: 6000 },
  ],
  // 年末年始の日付は公式にないので入れない
  "oze-tokura": [{ weekday: 4700, holiday: 5400 }],
  "charmant-hiuchi": [{ until: "2027-03-31", weekday: 5000 }],
  "norikura-hakuba": HAKUBA_NORTH,
  cortina: HAKUBA_NORTH,
  jigatake: [{ weekday: 4900, holiday: 5500 }],
  takamine: [{ until: "2027-03-28", weekday: 5500 }],
  yachiho: [
    {
      until: "2027-03-22",
      weekday: 4300,
      holiday: 4800,
      holidayPeriod: { from: "2026-12-29", until: "2027-01-03" },
    },
  ],
  "shirakaba-kokusai": SHIRAKABA,
  "shirakaba-2in1": SHIRAKABA,
};
