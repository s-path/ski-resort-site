/**
 * スキー場の現地レンタル料金（大人・こどもの1日、スキーまたはスノーボードのセット）。
 * 公式サイトで確認できたスキー場だけを載せる。2025-26の料金のままのものは season で区別する。
 */
export const RENTAL_CHECKED_AT = "2026-12-10";

export type RentalSeason = "current" | "previous";

export type Rental = {
  resortId: string;
  /** 大人1日：スキー（板・ブーツ・ストック）またはスノーボード（板・ブーツ）のセット */
  adultSet: number;
  childSet?: number;
  /** ウェア上下（大人1日） */
  wear?: number;
  /** セットにウェアが含まれる */
  wearIncluded?: boolean;
  /** 「〜」付きの料金（いちばん安いプランの料金） */
  from?: boolean;
  note?: string;
  season: RentalSeason;
  source: string;
};

export const RENTALS: Rental[] = [
  {
    resortId: "karuizawa-prince",
    adultSet: 7000,
    childSet: 6000,
    wear: 5000,
    note: "事前Web決済なら500円引き（セット6,500円・ウェア4,500円）",
    season: "current",
    source: "https://www.princehotels.co.jp/ski/karuizawa/winter/info/",
  },
  {
    resortId: "naeba",
    adultSet: 6500,
    childSet: 5000,
    note: "5時間・16時以降の料金もあり",
    season: "previous",
    source: "https://www.princehotels.co.jp/ski/naeba/winter/info/",
  },
  {
    resortId: "kagura",
    adultSet: 10000,
    childSet: 6000,
    wearIncluded: true,
    note: "ウェア上下込みのセット。グローブ・ゴーグル・帽子の貸し出しなし",
    season: "previous",
    source: "https://www.princehotels.co.jp/ski/kagura/winter/info/",
  },
  {
    resortId: "suginohara",
    adultSet: 5500,
    childSet: 4000,
    note: "4時間4,500円。こども料金はシニア（55歳以上）と同じ",
    season: "previous",
    source: "https://www.princehotels.co.jp/ski/myoko/winter/info/",
  },
  {
    resortId: "muikamachi-hakkaisan",
    adultSet: 5500,
    childSet: 4000,
    note: "ゴーグル・手袋の貸し出しなし（販売あり）",
    season: "previous",
    source: "https://www.princehotels.co.jp/ski/hakkaisan/winter/info/",
  },
  {
    resortId: "gala",
    adultSet: 6500,
    childSet: 4000,
    wear: 5500,
    note: "Web申込で受付がスムーズ。事前決済の「PICK UP BOX」なら待ち時間なし（＋1,000円）",
    season: "current",
    source: "https://gala.co.jp/winter/rental/",
  },
  {
    resortId: "hunter",
    adultSet: 6500,
    childSet: 4500,
    wear: 6000,
    note: "Web申込ならセット5,700円・ウェア5,200円。スノーボードはSTEP ON®のセットあり",
    season: "current",
    source: "https://www.hunter.co.jp/winter/rental/",
  },
  {
    resortId: "yuzawa-kogen",
    adultSet: 5500,
    childSet: 3500,
    wear: 5200,
    note: "ウェア付きセットは大人9,700円・こども6,000円",
    season: "current",
    source: "https://www.yuzawakogen.com/winter/rental/",
  },
  {
    resortId: "goryu",
    adultSet: 6800,
    childSet: 3000,
    wear: 4700,
    note: "五竜レンタルの料金。こども料金は18歳以下",
    season: "current",
    source: "https://www.hakubagoryu.jp/ski/rental/goryu-rentals/price-list/",
  },
];

export function getRental(resortId: string) {
  return RENTALS.find((r) => r.resortId === resortId);
}

export const rentalYen = (n: number, from?: boolean) =>
  `${n.toLocaleString("ja-JP")}円${from ? "〜" : ""}`;

/** 料金がわからないときは「—」にする */
export const rentalYenOrDash = (n: number | undefined, from?: boolean) =>
  n === undefined ? "—" : rentalYen(n, from);

/** 表の「ウェア」欄：セットに込みなら「込み」 */
export const wearPriceText = (r: Rental) =>
  r.wearIncluded ? "込み" : rentalYenOrDash(r.wear, r.from);

/** 「セット＋ウェア」を両方借りたときの大人1日の合計 */
export function fullSetPrice(r: Rental) {
  if (r.wearIncluded) return r.adultSet;
  if (r.wear === undefined) return undefined;
  return r.adultSet + r.wear;
}
