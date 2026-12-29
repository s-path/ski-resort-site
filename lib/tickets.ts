import {
  SHIGA_TICKET_DAYS,
  TICKET_DAYS,
  type TicketDays,
} from "@/data/ticket-days";
import { dayOfWeek, isHoliday } from "./holidays";
import { resorts } from "./resorts";
import type { DataSeason } from "./season";
import { todayInTokyo } from "./site";
// リフト券の料金・お得な買い方・購入ページ。
// 2026-11-22 に公式サイト・プレスリリース・チケット販売サイトで確認した値。
// 今季の料金が見つからなかったスキー場は、昨季の料金や公式掲載の料金を載せ、そのことを seasonNote に書く。

export type TicketRow = {
  /** 例：「平日」「土日祝」「特定日」 */
  label: string;
  adult: string;
  child?: string;
  /** 初滑り料金など、期間が終わる料金の最終日（YYYY-MM-DD）。この日を過ぎたら表示しない */
  until?: string;
};

export type Deal = {
  title: string;
  detail: string;
  /** 販売・利用の締め切り（この日を過ぎたら表示しない） */
  until?: string;
  url?: string;
};

export type TicketInfo = {
  /** current: 2026-27の料金を確認済み / previous: 昨季の料金 / unverified: 公式掲載だが今季分か未確認 */
  season: DataSeason;
  /** 大人1日券の最安・最高（カードの表示用） */
  adultMin: number;
  adultMax: number;
  /** 大人・こどもの区分（例：「大人＝中学生以上、こども＝小学生」） */
  ageNote?: string;
  rows: TicketRow[];
  /** 料金表の下に出す注記 */
  notes?: string[];
  deals: Deal[];
  buy?: { label: string; url: string };
  source: { label: string; url: string };
  /** このスキー場だけ別の日に確かめたときの日付（YYYY-MM-DD）。なければ TICKETS_CHECKED_AT */
  checkedAt?: string;
};

export const TICKETS_CHECKED_AT = "2026-11-26";

/** 志賀高原の全山共通リフト券（18スキー場共通） */
const SHIGA_TICKET: TicketInfo = {
  season: "current",
  adultMin: 7500,
  adultMax: 9500,
  ageNote: "全18スキー場共通。こども＝小学生、中高生6,500円",
  rows: [
    { label: "共通1日券（窓口）", adult: "9,500円", child: "4,000円" },
    { label: "共通1日券（オンライン）", adult: "8,500円", child: "3,500円" },
    {
      label: "初すべり（〜12/18）・春スキー（4/1〜）",
      adult: "7,500円",
      child: "3,000円",
    },
  ],
  deals: [
    {
      title: "オンライン購入",
      detail: "窓口より1日1,000円安い",
      url: "https://shigakogen-ski.or.jp/winter/ticket/online.html",
    },
  ],
  buy: {
    label: "公式オンライン",
    url: "https://shigakogen-ski.or.jp/winter/ticket/online.html",
  },
  source: {
    label: "公式サイト",
    url: "https://shigakogen-ski.or.jp/ticket/",
  },
};

/** X-JAM高井富士・よませ温泉の共通券（2026-12-18 に公式サイトで確認） */
const XJAM_YOMASE_TICKET: TicketInfo = {
  season: "current",
  adultMin: 5200,
  adultMax: 5200,
  ageNote:
    "X-JAM高井富士・よませ温泉の共通券。大人＝中学生以上、こども＝小学生、未就学児は無料",
  rows: [
    { label: "1日券", adult: "5,200円", child: "2,500円" },
    { label: "2日券（連続）", adult: "10,000円", child: "4,800円" },
    { label: "午前券・午後券", adult: "3,800円", child: "2,000円" },
  ],
  notes: [
    "シニア（50〜64歳）1日券4,600円、Gシニア（65歳〜）3,600円",
    "長野県民は平日限定1日券4,000円（年末年始・土日祝を除く、県民証明が必要）",
  ],
  deals: [],
  source: { label: "公式サイト", url: "https://x-jam.jp/liftpass/" },
};

function shigaTickets(): Record<string, TicketInfo> {
  return Object.fromEntries(
    resorts
      .filter((r) => r.group === "志賀高原")
      .map((r) => [r.id, SHIGA_TICKET]),
  );
}

export const tickets: Record<string, TicketInfo> = {
  "karuizawa-prince": {
    season: "current",
    adultMin: 8000,
    adultMax: 13000,
    ageNote: "こども＝小学生まで",
    rows: [
      {
        label: "初滑り（〜12/18）",
        adult: "8,000円",
        child: "無料",
        until: "2026-12-18",
      },
      { label: "シーズン", adult: "10,000円", child: "無料" },
      {
        label: "トップシーズン（1月の週末など）",
        adult: "12,000円",
        child: "無料",
      },
      {
        label: "ハイトップ（年末年始・3連休など）",
        adult: "13,000円",
        child: "無料",
      },
      { label: "春スキー（3/23〜）", adult: "8,000円", child: "無料" },
    ],
    deals: [
      {
        title: "Web事前購入",
        detail: "どの期間も窓口より500円安い（こどもは手数料100円）",
        url: "https://www.princehotels.co.jp/ski/karuizawa/winter/lift/advance_tickets/",
      },
    ],
    buy: {
      label: "公式Web購入",
      url: "https://www.princehotels.co.jp/ski/karuizawa/winter/lift/advance_tickets/",
    },
    source: {
      label: "公式サイト",
      url: "https://www.princehotels.co.jp/ski/karuizawa/winter/lift/",
    },
  },
  yeti: {
    season: "current",
    adultMin: 4300,
    adultMax: 5300,
    ageNote: "こども＝3歳〜小学生（シニア60歳以上も同額）",
    rows: [
      { label: "平日", adult: "4,300円", child: "3,300円" },
      { label: "土日祝", adult: "5,300円", child: "4,300円" },
      { label: "ナイター（金土日祝）", adult: "3,200円", child: "2,700円" },
    ],
    notes: ["1日券は22:00まで使えます（ナイター営業日）"],
    deals: [],
    source: {
      label: "公式サイト",
      url: "https://www.yeti-resort.com/service/",
    },
  },
  sayama: {
    season: "current",
    adultMin: 4000,
    adultMax: 4800,
    ageNote: "大人＝中学生以上、こども＝3歳〜小学生",
    rows: [
      { label: "ワンデー", adult: "4,000円", child: "1,000円" },
      { label: "ワンデー（特定日）", adult: "4,800円" },
      { label: "アフタヌーン（14時〜）", adult: "3,000円", child: "1,000円" },
    ],
    deals: [
      {
        title: "学割ワンデー半額",
        detail: "中学生〜大学院生は2,000円（アソビューか当日窓口）",
        until: "2026-11-30",
      },
    ],
    notes: ["チケットはアソビューか西武線アプリで事前購入できます"],
    source: {
      label: "公式サイト",
      url: "https://sayamaski.jp/price/",
    },
  },
  hunter: {
    season: "current",
    adultMin: 6000,
    adultMax: 7500,
    ageNote: "大人＝中学生以上、こども＝小学生",
    rows: [
      { label: "平日", adult: "6,000円（Web 5,000円）", child: "無料" },
      { label: "休日", adult: "6,500円（Web 5,800円）", child: "5,500円" },
      { label: "特定日", adult: "7,500円（Web 6,800円）", child: "6,000円" },
    ],
    notes: ["小学生以下は平日無料、未就学児は全日無料"],
    deals: [
      {
        title: "早割リフト1日券",
        detail: "大人4,200円・全営業日OK",
        until: "2026-11-27",
        url: "https://smartclub.tokyu-rs.co.jp/ski/ticket/1/detail/199",
      },
      {
        title: "Web限定リフト券",
        detail: "窓口より700〜1,000円安い",
        url: "https://www.hunter.co.jp/winter/ticket/buy/",
      },
    ],
    buy: {
      label: "公式Web購入",
      url: "https://www.hunter.co.jp/winter/ticket/buy/",
    },
    source: {
      label: "公式サイト",
      url: "https://www.hunter.co.jp/winter/ticket/",
    },
  },
  tambara: {
    season: "current",
    adultMin: 5300,
    adultMax: 7000,
    ageNote: "大人＝中学生以上、こども＝小学生",
    rows: [
      {
        label: "通常（日により3区分）",
        adult: "5,500 / 6,300 / 7,000円",
        child: "無料 / 3,900 / 4,000円",
      },
      { label: "春料金", adult: "5,300円", child: "無料 / 3,700円" },
    ],
    notes: ["小学生以下は平日無料（年末年始などの特定日を除く）"],
    deals: [
      {
        title: "早割リフト1日券",
        detail: "大人4,300円・全営業日OK",
        until: "2026-11-27",
      },
    ],
    source: {
      label: "公式サイト",
      url: "https://www.tambara.co.jp/winter/ticket/",
    },
  },
  "oze-iwakura": {
    season: "current",
    adultMin: 5800,
    adultMax: 7000,
    ageNote: "こども＝小学生",
    rows: [
      { label: "平日", adult: "5,800円", child: "3,800円" },
      { label: "土日祝", adult: "6,500円", child: "4,500円" },
      {
        label: "特定日（12/29〜1/2、1/9・10、1〜2月の土曜の一部）",
        adult: "7,000円",
        child: "5,000円",
      },
    ],
    notes: ["未就学児は無料（保証金500円）"],
    deals: [
      {
        title: "いわくらぶファミリー",
        detail: "家族で登録すると1日券・レンタルが割引",
        url: "https://www.oze-iwakura.co.jp/ski/plan/iwaclub/",
      },
    ],
    source: {
      label: "公式サイト",
      url: "https://www.oze-iwakura.co.jp/ski/price/",
    },
  },
  katashina: {
    season: "current",
    adultMin: 3700,
    adultMax: 5400,
    ageNote: "こども＝小学生",
    rows: [
      { label: "平日（12〜2月）", adult: "4,200円", child: "3,000円" },
      { label: "平日（3月）", adult: "3,700円", child: "2,600円" },
      { label: "土日祝", adult: "5,400円", child: "3,800円" },
    ],
    deals: [
      {
        title: "クラブ会員料金",
        detail: "会員になると1日券が割引。今季は平日シーズン券（33,000円〜）も",
        url: "https://katashinakogen.co.jp/20260907service/",
      },
    ],
    buy: {
      label: "公式の事前購入（土日祝）",
      url: "https://katashinakogen.co.jp/payment-lift-ticket/",
    },
    source: {
      label: "公式サイト",
      url: "https://katashinakogen.co.jp/price/",
    },
    checkedAt: "2026-12-25",
  },
  palcall: {
    // 2026-12-23 公式（https://palcallresort.com/lifttickets/）で確認
    season: "current",
    adultMin: 6000,
    adultMax: 6800,
    ageNote: "大人＝中学生以上、こども＝小学生以下（6〜12歳）。未就学児は無料",
    rows: [
      { label: "通常価格（現地）", adult: "6,800円", child: "3,500円" },
      { label: "シーズン中Web割", adult: "6,000円", child: "2,500円" },
    ],
    notes: [
      "リフト・ゴンドラ乗り放題。通常価格はICカード発行手数料込み（登録済みのICカードを持参すると500円引き）",
      "サンライズゴンドラ（早朝・6:30〜8:00）は別料金で、大人3,500円・こども2,500円",
    ],
    deals: [
      {
        title: "Web割（公式）",
        detail: "シーズン中もWebで買うと、現地の通常価格より大人800円安い",
        url: "https://palcallresort.com/lifttickets/",
      },
    ],
    buy: {
      label: "公式サイト",
      url: "https://palcallresort.com/lifttickets/",
    },
    source: {
      label: "パルコール嬬恋リゾート 公式サイト（リフト券・シーズン券）",
      url: "https://palcallresort.com/lifttickets/",
    },
    checkedAt: "2026-12-23",
  },
  kawaba: {
    season: "current",
    adultMin: 7600,
    adultMax: 8400,
    rows: [
      { label: "平日", adult: "7,600円" },
      { label: "休日", adult: "7,900円" },
      { label: "特定日", adult: "8,400円" },
    ],
    notes: ["ICカード保証金500円が別途必要"],
    deals: [
      {
        title: "早割リフト1日券",
        detail: "大人5,800円・全日OK（公式オンライン、17時まで）",
        until: "2026-11-30",
        url: "https://kawaba.nippon-ski.com/ja/earlybird.html",
      },
    ],
    buy: {
      label: "公式オンラインストア",
      url: "https://kawaba.nippon-ski.com/ja/earlybird.html",
    },
    source: {
      label: "ソトビヨリ（公式料金の転載）",
      url: "https://sotobiyori.jp/ski/kawaba/",
    },
  },
  marunuma: {
    season: "current",
    adultMin: 5300,
    adultMax: 7000,
    ageNote: "大人＝高校生以上、こども＝小・中学生",
    rows: [
      {
        label: "初滑り（〜12/18）",
        adult: "5,200円",
        child: "2,500円",
        until: "2026-12-18",
      },
      { label: "平日", adult: "6,000円", child: "3,000円" },
      { label: "土日祝", adult: "6,700円", child: "3,000円" },
      { label: "特定日", adult: "7,000円", child: "3,000円" },
      {
        label: "春シーズン（開始日はゲレンデの状況しだい）",
        adult: "平日5,300円・土日祝6,000円",
        child: "2,500円",
      },
    ],
    deals: [
      {
        title: "早割大人1日券",
        detail: "5,000円・ICカードでそのままリフトへ",
        until: "2026-11-30",
      },
      {
        title: "コンビニ前売り券",
        detail: "沼田IC〜丸沼の国道120号沿いのコンビニで400円引き",
        url: "https://www.marunuma.jp/winter/convenience-ticket/",
      },
    ],
    source: {
      label: "公式サイト",
      url: "https://www.marunuma.jp/winter/ticket/",
    },
  },
  okutone: {
    season: "current",
    adultMin: 6500,
    adultMax: 6500,
    ageNote: "小学生以下は全日無料",
    rows: [
      {
        label: "1dayパスポート（〜ナイター終了）",
        adult: "8,000円",
        child: "無料",
      },
      { label: "1日券（〜17時）", adult: "6,500円", child: "無料" },
      { label: "5時間券", adult: "6,000円", child: "無料" },
    ],
    notes: ["中学生・60歳以上はシニア料金（1日券5,200円）"],
    deals: [
      {
        title: "11月限定 早割1日券",
        detail: "大人5,500円・全日OK",
        until: "2026-11-30",
        url: "https://www.lift-ticket.jp/view/item/002003000001",
      },
    ],
    source: {
      label: "公式サイト",
      url: "https://okutone.jp/#ticket",
    },
  },
  kusatsu: {
    season: "current",
    adultMin: 3500,
    adultMax: 6000,
    ageNote: "ジュニア＝4歳〜小学生",
    rows: [
      {
        label: "オープニング（12/18〜25）",
        adult: "3,500円",
        child: "1,500円",
        until: "2026-12-25",
      },
      { label: "シーズン", adult: "6,000円", child: "2,000円" },
      { label: "春スキー（3/23〜）", adult: "3,500円", child: "1,500円" },
    ],
    notes: ["中高生・60歳以上は5,200円"],
    deals: [],
    source: {
      label: "公式サイト",
      url: "https://www.932-onsen.com/winter/ryokin/",
    },
  },
  manza: {
    season: "current",
    adultMin: 6300,
    adultMax: 6300,
    ageNote: "大人＝中学生以上、小学生以下は無料",
    rows: [{ label: "1日券", adult: "6,300円", child: "無料" }],
    deals: [
      {
        title: "早割リフト1日券（Web）",
        detail: "11/30まで4,500円、12/18まで5,000円、それ以降5,500円",
        url: "https://webket.jp/pc/ticket/index?fc=00238&ac=9101",
      },
    ],
    buy: {
      label: "公式Web購入",
      url: "https://webket.jp/pc/ticket/index?fc=00238&ac=9101",
    },
    source: {
      label: "公式サイト",
      url: "https://www.princehotels.co.jp/ski/manza/informations/hayawari/",
    },
  },
  kazawa: {
    season: "unverified",
    adultMin: 4800,
    adultMax: 5100,
    ageNote: "ジュニア＝小学生",
    rows: [
      { label: "平日", adult: "4,800円", child: "3,000円" },
      { label: "土日祝", adult: "5,100円", child: "3,000円" },
    ],
    notes: ["シニア・SAJ/JAF/アプリ会員は300円引き"],
    deals: [],
    source: {
      label: "公式サイト",
      url: "http://www.kazawa.com/13922619850915",
    },
  },
  "karuizawa-snowpark": {
    season: "current",
    adultMin: 4000,
    adultMax: 5500,
    ageNote: "こども＝4歳〜小学生（シニア60歳以上も同額）",
    rows: [
      { label: "平日", adult: "4,000円", child: "3,000円" },
      { label: "土日祝", adult: "5,000円", child: "4,000円" },
      { label: "特定日", adult: "5,500円", child: "4,500円" },
    ],
    notes: ["大人1名＋こどものファミリーパックあり"],
    deals: [
      {
        title: "早割リフト1日券（スマリフ）",
        detail: "平日3,500円・土日祝4,500円",
        until: "2026-12-11",
      },
    ],
    source: {
      label: "公式サイト",
      url: "https://karuizawa-snowpark.com/ticket-rental/",
    },
  },
  "yuzawa-kogen": {
    season: "current",
    adultMin: 4200,
    adultMax: 7500,
    ageNote: "こども＝小学生",
    rows: [
      {
        label: "初滑り（12/18）",
        adult: "4,200円",
        child: "2,500円",
        until: "2026-12-18",
      },
      { label: "シーズン", adult: "7,500円", child: "3,500円" },
      { label: "春スキー（3/29〜）", adult: "4,200円", child: "2,500円" },
    ],
    deals: [
      {
        title: "事前WEB購入",
        detail: "1日券が5,000〜6,800円（日によって変わる。窓口は7,500円）",
      },
      {
        title: "スキーこどもの日",
        detail: "1/17・2/21・3/21は小学生以下のリフト券が無料",
      },
    ],
    source: {
      label: "公式サイト",
      url: "https://www.yuzawakogen.com/winter/tickets/",
    },
  },
  edelweiss: {
    season: "current",
    adultMin: 3500,
    adultMax: 6000,
    ageNote: "こども＝3歳〜小学生",
    rows: [
      { label: "平日", adult: "3,500円", child: "3,000円" },
      { label: "休日", adult: "6,000円", child: "4,300円" },
    ],
    notes: [
      "休日は土日祝と年末年始（12/26〜1/3）。シニア（55歳以上）は平日3,000円・休日5,300円",
    ],
    deals: [],
    source: {
      label: "公式サイト",
      url: "https://edelsnow.com/information/fee.php",
    },
  },
  happo: {
    season: "current",
    adultMin: 6400,
    adultMax: 9800,
    ageNote: "大人＝18〜64歳、こども＝6〜17歳",
    rows: [
      {
        label: "シーズンイン（12/1〜18）",
        adult: "6,400円",
        child: "3,200円",
        until: "2026-12-18",
      },
      { label: "ハイシーズン（12/19〜3/22）", adult: "9,800円" },
      { label: "スプリング（3/23〜）", adult: "6,400円", child: "3,200円" },
    ],
    notes: ["手持ちのICチケットにチャージすると少し安くなります"],
    deals: [
      {
        title: "マイナンバーカード早割",
        detail: "1日券6,400円（オンライン限定・1人1回）",
        until: "2026-11-30",
        url: "https://www.happo-one.jp/ticket/",
      },
    ],
    buy: { label: "公式サイト", url: "https://www.happo-one.jp/ticket/" },
    source: { label: "公式サイト", url: "https://www.happo-one.jp/ticket/" },
  },
  sunmeadows: {
    season: "current",
    adultMin: 5000,
    adultMax: 6900,
    ageNote: "こども＝小学生",
    rows: [
      {
        label: "オープニング（12/24・25）",
        adult: "5,000円",
        child: "4,000円",
        until: "2026-12-25",
      },
      { label: "シーズン", adult: "6,900円", child: "5,500円" },
      { label: "春スキー（3/29〜）", adult: "5,000円", child: "4,000円" },
    ],
    deals: [
      {
        title: "Web前売り券",
        detail: "平日5,500円・土日祝6,000円",
        url: "https://www.sunmeadows.co.jp/winter/ticket/lift/",
      },
    ],
    buy: {
      label: "公式Web前売り",
      url: "https://www.sunmeadows.co.jp/winter/ticket/lift/",
    },
    source: {
      label: "公式サイト",
      url: "https://www.sunmeadows.co.jp/winter/ticket/",
    },
    checkedAt: "2026-12-25",
  },
  fujiten: {
    season: "current",
    adultMin: 5800,
    adultMax: 7300,
    ageNote: "ジュニア＝4歳〜小学生",
    rows: [
      { label: "平日", adult: "5,800円", child: "4,000円" },
      { label: "土日祝・年末年始", adult: "6,800円", child: "5,500円" },
      { label: "特定日", adult: "7,300円", child: "6,000円" },
    ],
    notes: [
      "ICカード保証金500円",
      "ふじてんメンバーズは1日券500円引き",
      "12/26はスラロームコースだけの営業で、1日券3,500円",
    ],
    deals: [
      {
        title: "オンラインリフト券",
        detail: "Webで買うと窓口より安く、窓口に並ばずに乗れる",
        url: "https://www.fujiten.net/charges/webstores/",
      },
    ],
    buy: {
      label: "公式Web購入",
      url: "https://www.fujiten.net/charges/webstores/",
    },
    source: { label: "公式サイト", url: "https://www.fujiten.net/charges/" },
  },
  "kamui-misaka": {
    season: "current",
    adultMin: 4500,
    adultMax: 4500,
    ageNote: "こども＝小学生以下",
    rows: [
      { label: "1日券", adult: "4,500円", child: "3,000円" },
      { label: "ショート1日券（11:00〜）", adult: "4,000円", child: "2,700円" },
      { label: "午前券・午後券", adult: "2,500円", child: "2,500円" },
    ],
    deals: [],
    source: {
      label: "公式サイト",
      url: "https://misaka.kamuisp.com/price/",
    },
  },
  kagura: {
    season: "current",
    adultMin: 8500,
    adultMax: 8500,
    ageNote: "大人＝中学生以上、小学生以下は無料",
    rows: [
      { label: "かぐら1日券", adult: "8,500円", child: "無料" },
      {
        label: "Mt.Naeba共通1日券（苗場・ドラゴンドラ込み）",
        adult: "11,800円",
        child: "無料",
      },
    ],
    notes: ["初滑り期間（〜12/18）は正規1日券に場内利用券1,000円分付き"],
    deals: [],
    source: {
      label: "公式サイト",
      url: "https://www.princehotels.co.jp/ski/kagura/winter/lift/",
    },
  },
  naeba: {
    season: "current",
    adultMin: 9800,
    adultMax: 11800,
    ageNote: "大人＝中学生以上、小学生以下は無料",
    rows: [
      { label: "苗場1日券", adult: "9,800円", child: "無料" },
      {
        label: "Mt.Naeba共通1日券（かぐら・ドラゴンドラ込み）",
        adult: "11,800円",
        child: "無料",
      },
    ],
    notes: ["SEIBU PRINCE CLUB 会員は苗場エリア1日券9,000円"],
    deals: [],
    source: {
      label: "公式サイト",
      url: "https://www.princehotels.co.jp/ski/naeba/winter/lift/",
    },
  },
  kandatsu: {
    season: "current",
    adultMin: 4400,
    adultMax: 6800,
    ageNote: "こども＝小学生、未就学児は無料",
    rows: [
      { label: "平日・日祝・正月", adult: "5,800円", child: "3,500円" },
      { label: "土曜・特定日", adult: "6,800円", child: "4,000円" },
      {
        label: "40周年料金（1/12〜15・3/23〜26）",
        adult: "4,400円",
        child: "3,000円",
      },
    ],
    notes: [
      "金・土・祝前日は翌2時までナイター（12/18〜3/27）",
      "12/27〜29は一部のコースだけの営業で、1日券 大人4,000円・こども3,000円",
    ],
    deals: [
      {
        title: "早割1日券",
        detail: "大人4,500円・全日OK（公式サイトのみ）",
        until: "2026-12-10",
        url: "https://www.kandatsu.com/earlybird-ticket/",
      },
      {
        title: "スキーこどもの日",
        detail: "12/20・1/17・2/21・3/21は小学生のリフト券が無料",
      },
    ],
    buy: {
      label: "公式Web購入",
      url: "https://www.kandatsu.com/earlybird-ticket/",
    },
    source: {
      label: "公式サイト",
      url: "https://www.kandatsu.com/price/",
    },
  },
  ishiuchi: {
    season: "current",
    adultMin: 8500,
    adultMax: 9400,
    ageNote:
      "こども＝小・中学生（6〜15歳）、シニア（65歳以上）はフレックス1日券6,800円",
    rows: [
      {
        label: "フレックス1日券（8.5時間）",
        adult: "8,500円",
        child: "4,200円",
      },
      {
        label: "オールデイ1日券（8:30〜20:00）",
        adult: "9,400円",
        child: "4,700円",
      },
    ],
    deals: [
      {
        title: "早割リフト1日券",
        detail: "大人・シニア5,800円・全日OK（ICカードで直接リフトへ）",
        until: "2026-11-30",
        url: "https://www.lift-ticket.jp/view/item/000000000222",
      },
    ],
    source: {
      label: "公式サイト",
      url: "https://ishiuchi.or.jp/winter/price/",
    },
  },
  gala: {
    season: "current",
    adultMin: 8000,
    adultMax: 8000,
    ageNote: "未就学児は大人1人につき2人まで無料",
    rows: [
      {
        label: "ゴンドラ＆リフト1日券",
        adult: "8,000円（Web 7,000円）",
        child: "4,000円",
      },
      { label: "4時間券", adult: "7,500円（Web 6,000円）", child: "3,500円" },
    ],
    notes: ["12/12〜18は観光営業のみで滑走不可", "今季は南エリアが休止"],
    deals: [
      {
        title: "早割リフト1日券",
        detail: "4,800円・12/19〜3/31の全日OK",
        until: "2026-11-30",
        url: "https://www.lift-ticket.jp/view/item/000000000307",
      },
    ],
    source: {
      label: "公式サイト",
      url: "https://gala.co.jp/winter/hours-pricing/",
    },
  },
  maiko: {
    season: "current",
    adultMin: 7300,
    adultMax: 7300,
    ageNote: "中高生6,300円、未就学児は保護者1人につき2人まで無料",
    rows: [
      { label: "1dayパス", adult: "7,300円", child: "3,600円" },
      { label: "5時間券", adult: "6,800円", child: "3,400円" },
    ],
    deals: [
      {
        title: "早割1dayパス（セブンチケット）",
        detail: "大人4,600円・小学生2,800円",
        until: "2026-12-18",
      },
    ],
    source: {
      label: "公式サイト",
      url: "https://www.maiko-resort.com/winter/lift.html",
    },
  },
  goryu: {
    season: "current",
    adultMin: 10000,
    adultMax: 10000,
    ageNote: "ICカード保証金500円込み（返却で返金）",
    rows: [
      { label: "1日券（窓口）", adult: "10,000円" },
      { label: "1日券（オンライン新規）", adult: "9,500円" },
      {
        label: "1日券（手持ちICにオンラインチャージ）",
        adult: "8,200円",
        child: "3,600円",
      },
    ],
    deals: [
      {
        title: "早割リフト1日券",
        detail: "大人7,000円・小学生3,300円（別途保証金500円）",
        until: "2026-12-15",
      },
    ],
    buy: {
      label: "公式オンライン",
      url: "https://www.hakuba47.co.jp/winter/ticket/lift_ticket/entry-487.html",
    },
    source: {
      label: "公式サイト",
      url: "https://www.hakuba47.co.jp/winter/ticket/lift_ticket/entry-487.html",
    },
  },
  tsugaike: {
    season: "current",
    adultMin: 9800,
    adultMax: 9800,
    ageNote: "こども＝小学生、シニア（60歳以上）8,000円、中高生8,000円",
    rows: [
      { label: "1日券", adult: "9,800円", child: "7,000円" },
      { label: "午前券・午後券", adult: "7,800円", child: "5,500円" },
    ],
    notes: [
      "初滑り（〜12/11）と春（3/23〜）は割引1日券8,000円。今季はナイター営業なし",
    ],
    deals: [],
    source: {
      label: "公式サイト",
      url: "https://www.tsugaike.gr.jp/snow/price",
    },
  },
  ...shigaTickets(),
  norn: {
    season: "current",
    adultMin: 6300,
    adultMax: 6300,
    ageNote: "こども＝小学生、シニア（55歳以上）5,300円、未就学児は無料",
    rows: [
      { label: "1日券（12/21〜3/22）", adult: "6,300円", child: "4,000円" },
      { label: "4時間券", adult: "5,800円", child: "3,600円" },
      {
        label: "ナイター券（金土日 16:30〜22:00）",
        adult: "3,000円",
        child: "2,200円",
      },
      {
        label: "オープニング1日券（12/18〜20）",
        adult: "3,800円",
        child: "2,300円",
        until: "2026-12-20",
      },
    ],
    deals: [],
    source: {
      label: "公式サイト",
      url: "https://norn.co.jp/winter/lift/",
    },
  },
  "minakami-kogen": {
    season: "current",
    adultMin: 5500,
    adultMax: 5500,
    ageNote: "大人＝中学生以上、こども＝小学生。未就学児は無料",
    rows: [
      { label: "1日券（12/26〜3/28）", adult: "5,500円", child: "3,600円" },
      { label: "半日券（12/26〜3/28）", adult: "4,500円", child: "3,100円" },
    ],
    notes: [
      "オープニングウィーク（12/18〜25）とファイナルウィーク（3/29〜4/4）は、日帰りの1日券2,500円",
    ],
    deals: [
      {
        title: "ファミリーリフト1日券",
        detail: "大人4,200円＋小学生2,800円から（2人目以降は割引）",
      },
    ],
    source: {
      label: "公式サイト",
      url: "https://www.minakami-ski.jp/price/",
    },
  },
  houdaigi: {
    season: "unverified",
    adultMin: 7100,
    adultMax: 7400,
    ageNote:
      "こども＝小学生、中高生は平日5,400円・土日祝5,700円、シニア（55歳以上）6,500円〜",
    rows: [
      { label: "1日券（平日）", adult: "7,100円", child: "4,400円" },
      {
        label: "1日券（土日祝・年末年始）",
        adult: "7,400円",
        child: "4,700円",
      },
      { label: "5時間券（当日限り）", adult: "6,900円" },
    ],
    deals: [],
    source: {
      label: "公式サイト",
      url: "https://hodaigi.jp/lift-price/",
    },
    checkedAt: "2026-12-29",
  },
  iwappara: {
    season: "current",
    adultMin: 5500,
    adultMax: 5500,
    ageNote: "こども（ジュニア）＝3歳〜小学生、マスター（60歳以上）1日4,300円",
    rows: [
      { label: "1日入場券（8:00〜17:00）", adult: "5,500円", child: "3,500円" },
      {
        label: "1日入場券＋（ナイター付き）",
        adult: "5,800円",
        child: "3,800円",
      },
      {
        label: "午後＆ナイター入場券（13:00〜）",
        adult: "4,500円",
        child: "2,800円",
      },
      {
        label: "ナイター入場券（17:00〜）",
        adult: "1,500円",
        child: "1,000円",
      },
    ],
    notes: [
      "前シーズンから据え置き。上越国際スキー場と1日単位で相互利用できます",
    ],
    deals: [],
    source: {
      label: "公式サイト",
      url: "https://iwa-ppara.com/price/",
    },
  },
  "joetsu-kokusai": {
    season: "current",
    adultMin: 5500,
    adultMax: 5500,
    ageNote: "こども（ジュニア）＝3歳〜小学生、マスター（60歳以上）1日4,300円",
    rows: [
      { label: "1日入場券（8:00〜17:00）", adult: "5,500円", child: "3,500円" },
      {
        label: "1日入場券＋（ナイター付き）",
        adult: "5,800円",
        child: "3,800円",
      },
      {
        label: "午後＆ナイター入場券（13:00〜）",
        adult: "4,500円",
        child: "2,800円",
      },
    ],
    notes: ["前シーズンから据え置き。オープン週（12/12〜18）は1日券2,000円"],
    deals: [],
    source: {
      label: "公式サイト",
      url: "https://jkokusai.co.jp/ski/lift/",
    },
  },
  naspa: {
    season: "current",
    adultMin: 7000,
    adultMax: 7000,
    ageNote: "こども＝小学生以下",
    rows: [
      { label: "1日券（8:30〜17:00）", adult: "7,000円", child: "4,800円" },
      { label: "5時間券", adult: "5,800円", child: "3,800円" },
    ],
    notes: ["NASPAニューオータニの宿泊者はリフト券がサービス"],
    deals: [],
    source: {
      label: "公式サイト",
      url: "https://www.naspa.co.jp/ski/lift/",
    },
  },
  iwatake: {
    season: "current",
    adultMin: 7500,
    adultMax: 7500,
    ageNote: "こども＝小学生",
    rows: [
      { label: "岩岳1日券", adult: "7,500円", child: "4,300円" },
      { label: "前売1日券（オンライン）", adult: "6,800円", child: "3,900円" },
      {
        label: "シーズンイン割引1日券（12/18〜25）",
        adult: "5,500円",
        child: "2,800円",
        until: "2026-12-25",
      },
    ],
    notes: [
      "シニア7,100円",
      "ICカード保証金1,000円（返却で返金）",
      "12/27のオープンから特別料金で、1日券 大人・シニア6,000円、こども4,300円（終わる日は公式に記載なし）",
    ],
    deals: [
      {
        title: "スキーこどもの日",
        detail: "12/20・1/17・2/21・3/21は小学生の1日券が無料",
      },
    ],
    source: {
      label: "公式サイト",
      url: "https://iwatake-mountain-resort.com/winter/rates",
    },
  },
  madarao: {
    season: "current",
    adultMin: 9000,
    adultMax: 9000,
    ageNote: "こども＝6〜12歳、5歳以下は1,000円",
    rows: [
      {
        label: "マウンテンパス1日券（タングラム共通）",
        adult: "9,000円",
        child: "6,000円",
      },
    ],
    notes: ["シニア（55歳以上）8,500円"],
    deals: [],
    source: {
      label: "公式サイト",
      url: "https://www.madarao.jp/ski/price",
    },
  },
  tangram: {
    season: "current",
    adultMin: 7000,
    adultMax: 9000,
    ageNote: "こども＝小学生、シニア（55歳以上）1日券6,500円",
    rows: [
      { label: "タングラム1日券", adult: "7,000円", child: "4,500円" },
      { label: "4時間券", adult: "6,000円", child: "4,200円" },
      {
        label: "マウンテンパス1日券（斑尾共通）",
        adult: "9,000円",
        child: "6,000円",
      },
    ],
    notes: ["ICカード預り金500円が必要な券種あり（返却で返金）"],
    deals: [],
    source: {
      label: "公式サイト",
      url: "https://www.tangram.jp/ski/ski/ticket.php",
    },
  },
  romance: {
    season: "current",
    adultMin: 5500,
    adultMax: 6200,
    ageNote: "こども＝小学生、未就学児は無料",
    rows: [
      { label: "1日券（平日）", adult: "5,500円", child: "3,000円" },
      { label: "1日券（土日祝）", adult: "6,200円", child: "3,000円" },
      { label: "午後券（12:00〜）", adult: "5,000円", child: "3,000円" },
    ],
    notes: [
      "シニアは平日5,000円・土日祝5,700円",
      "ICカード保証料500円（返却で返金）",
    ],
    deals: [],
    source: {
      label: "公式サイト",
      url: "https://kijimadaira-ski.com/charge/",
    },
  },
  yunomaru: {
    season: "current",
    adultMin: 4500,
    adultMax: 5600,
    ageNote:
      "こども＝小学生以下（3歳以下は無料）、シニア（60歳以上）・中高生4,600円",
    rows: [
      { label: "1日券", adult: "5,600円", child: "3,000円" },
      { label: "4時間券", adult: "4,600円", child: "2,400円" },
      { label: "春スキー（3/23〜4/4）", adult: "4,500円", child: "2,000円" },
    ],
    notes: ["リフト1日券＋食事券1,000円のセット券あり（大人6,000円）"],
    deals: [],
    source: {
      label: "公式サイト",
      url: "https://yunomaru.co.jp/lift/",
    },
  },
  suginohara: {
    season: "current",
    adultMin: 9000,
    adultMax: 9000,
    ageNote: "小学生まではリフト券無料",
    rows: [
      {
        label: "リフト・ゴンドラ1日券",
        adult: "9,000円",
        child: "無料（小学生まで）",
      },
      {
        label: "4時間券（10時から使える）",
        adult: "8,000円",
        child: "無料（小学生まで）",
      },
    ],
    notes: [
      "シニア（55歳以上）・中高生の1日券は8,400円",
      "12/27は一部のコースだけの営業で、1日券 大人6,800円・シニアと中高生6,300円",
    ],
    deals: [],
    source: {
      label: "公式サイト",
      url: "https://www.princehotels.co.jp/ski/myoko/winter/lift/",
    },
    checkedAt: "2026-12-25",
  },
  "akakura-kanko": {
    season: "current",
    adultMin: 7000,
    adultMax: 7000,
    ageNote:
      "こども＝小学生、未就学児は無料。中学生・シニア（60歳以上）6,000円",
    rows: [
      { label: "リゾート1日券", adult: "7,000円", child: "5,200円" },
      { label: "4時間券", adult: "5,400円", child: "3,800円" },
      {
        label: "赤倉温泉スキー場との共通1日券",
        adult: "10,000円",
        child: "8,000円",
      },
    ],
    deals: [
      {
        title: "ファミリーパック",
        detail: "大人1名＋小人1名で9,400円（リゾート1日券）",
      },
    ],
    source: {
      label: "公式サイト",
      url: "https://akr-ski.com/slope/",
    },
  },
  "nikko-yumoto": {
    season: "unverified",
    adultMin: 4000,
    adultMax: 4000,
    ageNote: "こども＝小学生、未就学児は無料。シニア（55〜69歳）2,900円",
    rows: [
      { label: "1日券", adult: "4,000円", child: "2,900円" },
      { label: "半日券", adult: "3,200円", child: "2,300円" },
    ],
    deals: [],
    source: {
      label: "公式サイト",
      url: "https://nikkoyumoto-ski.com/info.html",
    },
  },
  ryuo: {
    season: "current",
    adultMin: 6000,
    adultMax: 6200,
    ageNote: "大人＝中学生以上、こども＝4歳〜小学生、4歳未満は無料",
    rows: [
      { label: "1日券（平日）", adult: "6,000円", child: "3,000円" },
      { label: "1日券（土日祝）", adult: "6,200円", child: "3,200円" },
    ],
    notes: [
      "初滑り（〜12/18）と春スキー（3/23〜）は平日4,700円・土日祝4,900円",
      "ICカード保証金500円",
    ],
    deals: [],
    source: {
      label: "公式サイト",
      url: "https://ryuoo.com/winter/price_w/",
    },
  },
  nozawa: {
    season: "current",
    adultMin: 6100,
    adultMax: 7800,
    ageNote: "こども＝中学生以下、未就学児は大人1人につき1人無料",
    rows: [
      {
        label: "初滑り（〜12/18）",
        adult: "5,600円",
        child: "3,400円",
        until: "2026-12-18",
      },
      { label: "通常（12/19〜3/28）", adult: "7,800円", child: "4,700円" },
      { label: "春山（3/29〜）", adult: "6,100円", child: "3,600円" },
    ],
    notes: [
      "ICカード保証金500円",
      "12/26の営業再開から、上ノ平ゲレンデと日影ゴンドラの営業が始まるまでは、1日券 大人5,600円・こども3,400円",
    ],
    deals: [
      {
        title: "春休みファミリーパック",
        detail: "大人1枚＋小中学生1枚で10,000円（3/1〜28）",
        url: "https://nozawaski.com/winter/lift_price/specialseason/",
      },
    ],
    source: {
      label: "公式サイト",
      url: "https://nozawaski.com/winter/lift_price/",
    },
  },
  "fujimi-panorama": {
    season: "current",
    adultMin: 6000,
    adultMax: 6000,
    ageNote: "中高生4,000円（今季新設）、シニア5,700円",
    rows: [
      { label: "ゴンドラ・リフト1日券", adult: "6,000円", child: "2,000円" },
    ],
    deals: [],
    source: {
      label: "公式サイト",
      url: "https://www.fujimipanorama.com/snow/2026-2027%E3%82%B7%E3%83%BC%E3%82%BA%E3%83%B3%E3%80%81%E3%83%AA%E3%83%95%E3%83%88%E5%88%B8%E4%BE%A1%E6%A0%BC%E3%81%AE%E3%81%8A%E7%9F%A5%E3%82%89%E3%81%9B/",
    },
  },
  kurumayama: {
    season: "current",
    adultMin: 5500,
    adultMax: 5500,
    ageNote: "大人＝中学生以上、シニア（60歳以上）4,500円",
    rows: [
      { label: "1日券", adult: "5,500円", child: "3,500円" },
      { label: "半日券", adult: "4,500円", child: "2,500円" },
    ],
    notes: ["19〜22歳は「雪マジ」で1日券無料"],
    deals: [
      {
        title: "公式Web早割",
        detail: "1日券 大人4,600円・小学生2,900円",
        until: "2026-12-11",
        url: "https://winter.kurumayama-skypark.com/ticket",
      },
    ],
    buy: {
      label: "公式Web購入",
      url: "https://winter.kurumayama-skypark.com/ticket",
    },
    source: {
      label: "公式サイト",
      url: "https://winter.kurumayama-skypark.com/ticket",
    },
  },
  "chateraise-nobeyama": {
    season: "current",
    adultMin: 3300,
    adultMax: 5300,
    ageNote: "大人＝高校生〜59歳、こども＝小中学生、シニア（60歳以上）4,300円",
    rows: [
      { label: "1日券", adult: "5,300円（Web 5,200円）", child: "3,800円" },
      { label: "春スキー（3/23〜）", adult: "3,300円", child: "2,300円" },
    ],
    deals: [
      {
        title: "早割リフト1日券（野辺山・小海共通）",
        detail: "3,500円・どちらのスキー場でも使える（webket）",
        until: "2026-12-14",
        url: "https://webket.jp/pc/ticket/index?fc=80110&ac=9000",
      },
    ],
    buy: {
      label: "webket",
      url: "https://webket.jp/pc/ticket/index?fc=80110&ac=9000",
    },
    source: {
      label: "公式サイト",
      url: "https://nobeyama.chateraiseski.jp/fee/lift/",
    },
    checkedAt: "2026-12-25",
  },
  "chateraise-koumi": {
    season: "current",
    adultMin: 3300,
    adultMax: 5300,
    ageNote: "大人＝高校生〜59歳、こども＝小中学生、シニア（60歳以上）4,300円",
    rows: [
      {
        label: "初滑り（〜12/26）",
        adult: "3,300円",
        child: "2,300円",
        until: "2026-12-26",
      },
      { label: "1日券", adult: "5,300円（Web 5,200円）", child: "3,800円" },
      { label: "春スキー（3/15〜）", adult: "3,300円", child: "2,300円" },
    ],
    notes: [
      "滑れるのがEコースだけのあいだは、初滑り期間を延長と公式で発表",
      "平日は住んでいる都県ごとの曜日に500円引き（東京・千葉は水曜、神奈川・埼玉は火曜）",
    ],
    deals: [
      {
        title: "早割リフト1日券（野辺山・小海共通）",
        detail: "3,500円・どちらのスキー場でも使える（webket）",
        until: "2026-12-14",
        url: "https://webket.jp/pc/ticket/index?fc=80110&ac=9000",
      },
    ],
    buy: {
      label: "webket",
      url: "https://webket.jp/pc/ticket/index?fc=80110&ac=9000",
    },
    source: {
      label: "公式サイト",
      url: "https://koumi.chateraiseski.jp/fee/lift/",
    },
  },
  // ---- 福島（2026-12-12 に各公式サイトで確認） ----
  nekoma: {
    season: "current",
    adultMin: 6500,
    adultMax: 6500,
    ageNote: "中高生・小学生は別料金",
    rows: [
      {
        label: "窓口 1日券",
        adult: "6,500円",
        child: "中高生 4,500円・小学生 3,000円",
      },
      {
        label: "WEB割 1日券（12/14〜）",
        adult: "5,900円",
        child: "中高生 4,200円・小学生 2,700円",
      },
      {
        label: "午後券",
        adult: "4,900円",
        child: "中高生 3,700円・小学生 2,200円",
      },
    ],
    notes: [
      "シニア（60歳以上）の窓口1日券は6,000円。未就学児は無料",
      "ICカード保証金500円（返却で返金）",
      "初心者リフト限定1日券は大人2,500円",
    ],
    deals: [
      {
        title: "早割1日券・3日分券・5日分券",
        detail: "大人1日券4,400円、5日分券なら1日あたり4,000円",
        until: "2026-12-13",
        url: "https://www.nekoma.co.jp/price/",
      },
    ],
    source: { label: "公式サイト", url: "https://www.nekoma.co.jp/price/" },
  },
  grandeco: {
    season: "current",
    adultMin: 4300,
    adultMax: 5500,
    ageNote: "大人＝13〜49歳、小人＝6〜12歳",
    rows: [
      { label: "平日", adult: "4,300円", child: "3,000円" },
      {
        label: "土日祝（12/26〜1/3を含む）",
        adult: "5,500円",
        child: "3,800円",
      },
    ],
    notes: [
      "オンシーズン（12/12〜3/22）の料金。シニア（50歳以上）は平日3,800円・土日祝4,800円",
      "WEBで事前に買うと500円引き",
      "土日祝・年末年始は駐車場が普通車1,000円",
    ],
    deals: [],
    source: {
      label: "公式サイト",
      url: "https://grandecoresort.co.jp/snow/ticket/",
    },
  },
  inawashiro: {
    season: "current",
    adultMin: 6600,
    adultMax: 6600,
    ageNote: "こども＝小学生",
    rows: [
      { label: "1日券（平日・土日祝）", adult: "6,600円", child: "3,200円" },
      { label: "4時間券", adult: "5,600円", child: "2,700円" },
      { label: "ナイター付ロング", adult: "10,200円", child: "5,000円" },
    ],
    notes: [
      "ビジター料金。未就学児は無料（リフト券は必要）",
      "駐車場は無料",
      "シーズン券は大人30,000円・小学生20,000円（12/1からの定価。早割は11/30で終了）",
    ],
    deals: [
      {
        title:
          "いなスキ！クラブ会員（登録無料）は平日無料・土日祝半額（12/26〜1/3は半額）",
        detail:
          "会員登録すると1日券が平日無料、土日祝は大人3,300円・小学生1,600円。12/26〜1/3は平日も土日祝の料金。無料の日もリフト券は必要",
        url: "https://www.inawashiro-ski.com/lift/",
      },
    ],
    source: {
      label: "公式サイト",
      url: "https://www.inawashiro-ski.com/lift/",
    },
  },
  urabandai: {
    season: "previous",
    adultMin: 4500,
    adultMax: 4500,
    ageNote: "大人＝中学生以上、こども＝小学生",
    rows: [
      { label: "1日券", adult: "4,500円", child: "4,000円" },
      { label: "4時間券", adult: "4,000円", child: "3,500円" },
    ],
    notes: ["料金表に「2025-26シーズン」とあり、昨季の料金", "未就学児は無料"],
    deals: [],
    source: { label: "公式サイト", url: "https://www.urabandai-ski.jp/lift/" },
  },
  numajiri: {
    season: "current",
    adultMin: 2500,
    adultMax: 4500,
    ageNote: "小学生以上は同じ料金",
    rows: [
      { label: "平日", adult: "2,500円", child: "2,500円" },
      {
        label: "土日祝・年末年始（12/26〜1/3）",
        adult: "4,500円",
        child: "4,500円",
      },
    ],
    notes: [
      "4時間券は平日2,300円・土日祝4,300円。未就学児は無料（チケットは必要）",
      "月曜定休。駐車場は無料",
    ],
    deals: [],
    source: {
      label: "公式サイト",
      url: "https://www.numajiri-ski.jp/price.html",
    },
  },
  listel: {
    season: "current",
    adultMin: 4800,
    adultMax: 4800,
    ageNote: "大人＝中学生以上、こども＝3歳〜小学生",
    rows: [
      { label: "1日券", adult: "4,800円", child: "3,800円" },
      { label: "4時間券", adult: "3,000円", child: "2,400円" },
    ],
    notes: [
      "シニア（60歳以上）はこどもと同じ料金",
      "ホテルリステル猪苗代の宿泊者は1日券が500円引き",
    ],
    deals: [],
    source: {
      label: "公式サイト",
      url: "https://www.listel-inawashiro.jp/snow_season/price.php",
    },
  },
  minowa: {
    season: "current",
    adultMin: 5400,
    adultMax: 5400,
    ageNote: "大人＝中学生以上、こども＝小学生",
    rows: [
      { label: "1日券", adult: "5,400円", child: "3,000円" },
      { label: "4時間券", adult: "4,000円", child: "2,400円" },
    ],
    notes: ["未就学児は無料（リフト乗車券は必要）。キッズパークは無料"],
    deals: [],
    source: {
      label: "公式サイト",
      url: "https://www.inawashiro-minowa.com/lift/price/",
    },
  },
  adatara: {
    season: "current",
    adultMin: 3600,
    adultMax: 4500,
    ageNote: "大人＝中学生以上、こども＝小学生以下",
    rows: [
      { label: "平日", adult: "3,600円", child: "2,300円" },
      { label: "土日祝・12/30〜1/5", adult: "4,500円", child: "2,800円" },
    ],
    notes: [
      "シニア（60歳以上）は平日3,200円・土日祝4,000円",
      "リフトに乗る未就学児もこども料金",
    ],
    deals: [],
    source: {
      label: "公式サイト",
      url: "https://www.adatara-resort.com/ski/fee/index.html",
    },
  },
  "nihonmatsu-shiozawa": {
    season: "unverified",
    adultMin: 3500,
    adultMax: 3500,
    ageNote: "大人＝中学生以上、こども＝小学生",
    rows: [
      { label: "1日券", adult: "3,500円", child: "2,200円" },
      { label: "4時間券", adult: "2,800円", child: "1,800円" },
    ],
    notes: [
      "公式の料金ページに年度の記載なし",
      "今シーズンは第1ペアリフトのみ運行。未就学児は無料",
    ],
    deals: [],
    source: {
      label: "公式サイト",
      url: "http://tohoku-safaripark.co.jp/ski/time/",
    },
  },
  takatsue: {
    season: "unverified",
    adultMin: 6000,
    adultMax: 6000,
    ageNote: "大人＝中学生以上、こども＝5歳〜小学生",
    rows: [
      { label: "1日券", adult: "6,000円", child: "4,300円" },
      { label: "4時間券", adult: "5,500円", child: "4,000円" },
    ],
    notes: [
      "公式の料金ページに年度の記載なし",
      "シニア（60歳以上）の1日券は5,000円。親子券（大人1名＋こども1名）7,000円",
    ],
    deals: [],
    source: { label: "公式サイト", url: "https://takatsue.jp/lift-ticket/" },
  },
  takahata: {
    season: "current",
    adultMin: 5300,
    adultMax: 5300,
    ageNote: "こども＝小学生",
    rows: [
      { label: "1日券", adult: "5,300円", child: "3,000円" },
      { label: "4時間券", adult: "4,800円", child: "2,600円" },
    ],
    notes: [
      "中高校生は1日券3,500円、シニア（60歳以上）は4,800円。未就学児は無料",
      "水・木定休（12/23・24と1/13以降の水・木が休み。2/11は営業）",
    ],
    deals: [],
    source: { label: "公式サイト", url: "https://www.takahata-ski.net/lift/" },
  },
  daikura: {
    season: "unverified",
    adultMin: 5500,
    adultMax: 5500,
    rows: [
      { label: "1日券", adult: "5,500円", child: "3,500円" },
      { label: "4時間券", adult: "5,000円", child: "3,000円" },
    ],
    notes: [
      "公式の料金ページに今季の料金かどうかの記載なし",
      "シニアの1日券は4,500円。ファミリー1日券（大人1名＋小人1名）7,000円",
    ],
    deals: [],
    source: { label: "公式サイト", url: "https://daikura.net/price/" },
  },
  nango: {
    season: "current",
    adultMin: 4500,
    adultMax: 5500,
    ageNote: "大人は年齢で3区分、こども＝小学生",
    rows: [
      { label: "1日券（30〜49歳）", adult: "5,500円", child: "2,500円" },
      { label: "1日券（50歳以上）", adult: "5,000円" },
      { label: "1日券（19〜29歳）", adult: "4,500円" },
      { label: "4時間券（30〜49歳）", adult: "4,500円", child: "2,000円" },
    ],
    notes: [
      "中学生・高校生の1日券は3,000円。19〜29歳・50歳以上は年齢の証明が必要",
    ],
    deals: [],
    source: { label: "公式サイト", url: "https://www.nango-ski.com/lift/" },
  },
  hinoemata: {
    season: "current",
    adultMin: 3000,
    adultMax: 3000,
    ageNote: "こども＝中学生以下",
    rows: [{ label: "1日券", adult: "3,000円", child: "2,500円" }],
    notes: ["高校生は大人料金。回数券は大人1回400円", "土日祝・冬休みのみ営業"],
    deals: [],
    source: {
      label: "公式サイト",
      url: "https://www.oze-info.jp/ozh_shop/ski/",
    },
  },
  tadami: {
    season: "current",
    adultMin: 1550,
    adultMax: 2850,
    ageNote: "こども＝幼児〜中学生",
    rows: [
      { label: "平日", adult: "1,550円", child: "750円" },
      { label: "休日", adult: "2,850円", child: "1,550円" },
    ],
    notes: ["1回券210円"],
    deals: [],
    source: {
      label: "公式サイト（只見町観光公社）",
      url: "https://tadamikousya.sakura.ne.jp/ski/",
    },
  },
  sannokura: {
    season: "current",
    adultMin: 2500,
    adultMax: 2500,
    rows: [
      { label: "1日券（8時間券）", adult: "2,500円", child: "1,800円" },
      { label: "4時間券", adult: "1,500円", child: "1,000円" },
    ],
    notes: ["障がい者手帳をお持ちの方は免除制度あり。駐車場は無料"],
    deals: [],
    source: {
      label: "喜多方市 公式サイト（市営スキー場）",
      url: "https://www.city.kitakata.fukushima.jp/soshiki/sangyo-a/59284.html",
    },
  },
  // 2026-12-15 に公式サイトで確認
  "yuzawa-nakazato": {
    season: "current",
    adultMin: 6700,
    adultMax: 6700,
    ageNote: "こども＝小学生。中高生5,500円、未就学児は保護者1人につき1人無料",
    rows: [
      { label: "1日券", adult: "6,700円", child: "3,400円" },
      { label: "5時間券", adult: "5,400円", child: "2,600円" },
    ],
    notes: [
      "中高生料金は年齢を証明できるもの（生徒手帳など）が必要",
      "12/27は一部だけの営業で、1日券 大人3,500円・小学生2,500円（当日窓口のみ）",
    ],
    deals: [],
    buy: {
      label: "公式オンライン",
      url: "https://www.yuzawa-nakazato.com/smile-ticket/language.html",
    },
    source: {
      label: "公式サイト",
      url: "https://www.yuzawa-nakazato.com/winter/fee/",
    },
  },
  // 2026-12-15 に公式サイトで確認
  kurohime: {
    season: "current",
    adultMin: 5900,
    adultMax: 6400,
    ageNote:
      "一般＝中学生〜59歳、シニア＝60歳以上、こども（ジュニア）＝3歳〜小学生。わんちゃんもジュニア料金",
    rows: [
      {
        label: "1日券（土日祝・年末年始）",
        adult: "6,400円",
        child: "3,500円",
      },
      { label: "1日券（平日）", adult: "5,900円", child: "3,200円" },
      {
        label: "3時間券（土日祝・年末年始）",
        adult: "5,400円",
        child: "2,900円",
      },
      { label: "3時間券（平日）", adult: "4,900円", child: "2,600円" },
    ],
    notes: [
      "シニア1日券は土日祝5,800円・平日5,300円",
      "年末年始は2026年12月29日〜2027年1月3日",
    ],
    deals: [],
    source: {
      label: "公式サイト",
      url: "https://kurohime-kogen.co.jp/winter/fee-guide/",
    },
  },
  // 2026-12-15 に公式サイトで確認
  parada: {
    season: "current",
    adultMin: 5600,
    adultMax: 5900,
    ageNote:
      "大人＝高校生以上、こども＝小中学生。シニア（60歳〜）平日4,800円・土日祝5,100円、小学生未満2,200円・2,500円",
    rows: [
      // 公式は12/27（日）の営業予定で案内。終わる日の記載がないため、確かめた日だけ出す
      {
        label: "初滑り（12/27）",
        adult: "2,500円",
        child: "2,500円",
        until: "2026-12-27",
      },
      { label: "1日券（平日）", adult: "5,600円", child: "3,200円" },
      { label: "1日券（土日祝）", adult: "5,900円", child: "3,500円" },
      { label: "午後券（11:30〜・平日）", adult: "5,200円", child: "3,000円" },
      {
        label: "午後券（11:30〜・土日祝）",
        adult: "5,500円",
        child: "3,300円",
      },
      {
        label: "ナイター券（17:00〜22:00）",
        adult: "2,300円",
        child: "1,500円",
      },
    ],
    deals: [
      {
        title: "スキーこどもの日（毎月第3日曜）",
        detail: "小学生・未就学児の当日リフト券が半額",
      },
    ],
    source: {
      label: "公式サイト",
      url: "https://saku-parada.jp/ski/",
    },
  },
  // 2026-12-15 に公式サイトで確認
  sugadaira: {
    season: "current",
    adultMin: 6200,
    adultMax: 6200,
    ageNote:
      "ダボス・太郎エリアの料金。こども＝4歳〜小学生、シニア（60歳以上）5,600円",
    rows: [
      { label: "1日券", adult: "6,200円", child: "3,800円" },
      {
        label: "半日券（12:30で切り替え）",
        adult: "5,100円",
        child: "3,000円",
      },
      {
        label: "初滑り1日券（〜12/11）",
        adult: "4,200円",
        child: "2,000円",
        until: "2026-12-11",
      },
    ],
    notes: [
      "パインビークエリアとは別料金（乗り換え不可）",
      "ICカード保証金500円",
    ],
    deals: [
      {
        title: "WEB前売り1日券",
        detail: "大人5,800円（ダボス・太郎エリア）",
        until: "2027-03-31",
        url: "https://sugadaira-snowresort.com/ticket/",
      },
      {
        title: "スキーこどもの日",
        detail: "毎月第3日曜日は小学生以下のリフト料金が無料",
      },
    ],
    source: {
      label: "公式サイト",
      url: "https://sugadaira-snowresort.com/ticket/",
    },
  },
  // 以下は 2026-12-18 に公式サイトで確認
  "x-jam": XJAM_YOMASE_TICKET,
  yomase: XJAM_YOMASE_TICKET,
  "chateau-shiozawa": {
    season: "current",
    adultMin: 4800,
    adultMax: 4800,
    ageNote: "こども＝小学生、未就学児は無料（日帰りのみ）",
    rows: [
      { label: "1日券", adult: "4,800円", child: "2,500円" },
      { label: "2日券", adult: "6,500円", child: "3,500円" },
      { label: "午前券（8:30〜13:00）", adult: "3,500円", child: "2,000円" },
      { label: "午後券（12:00〜16:30）", adult: "3,000円", child: "2,000円" },
    ],
    notes: [
      "シニア（60歳以上）1日券3,000円、親子ペア（大人＋小学生以下）1日券6,500円",
      "新潟県民・群馬県民は大人1日券4,000円、南魚沼市民は3,500円（身分証明が必要）",
    ],
    deals: [],
    source: {
      label: "公式サイト",
      url: "https://chateau-shiozawa.jp/lift-rental-price/",
    },
  },
  sanosaka: {
    season: "current",
    adultMin: 5700,
    adultMax: 5700,
    ageNote:
      "大人＝中学生以上、こども＝小学生、未就学児は無料（リフト券は必要）",
    rows: [
      { label: "1日券（窓口）", adult: "5,700円", child: "1,500円" },
      { label: "1日券（Web）", adult: "5,300円" },
      { label: "5時間券（窓口）", adult: "5,200円" },
      { label: "3時間券（窓口）", adult: "4,400円" },
    ],
    notes: ["Webで買うと1日券が400円安い（QRコードを自動発券機で引き換え）"],
    deals: [
      {
        title: "Web購入",
        detail: "大人1日券5,300円（窓口より400円安い）",
      },
    ],
    source: { label: "公式サイト", url: "https://sanosaka.jp/lift/" },
  },
  // ここから 2026-12-29 に公式サイトで確認して足した分
  fujiwara: {
    season: "unverified",
    adultMin: 4500,
    adultMax: 4500,
    ageNote: "こども＝小学生、未就学児は無料（保護者同伴）",
    rows: [
      { label: "1日券", adult: "4,500円", child: "2,800円" },
      { label: "シニア1日券（55歳〜）", adult: "4,200円" },
    ],
    deals: [],
    source: { label: "公式サイト", url: "https://fujiwaraski.com/charge/" },
    checkedAt: "2026-12-29",
  },
  "mt-t": {
    season: "current",
    adultMin: 6000,
    adultMax: 14000,
    ageNote: "こども＝小学生",
    rows: [
      {
        label: "1Day券（〜1/8・3/1〜3/9）",
        adult: "9,000円",
        child: "2,000円",
      },
      { label: "アルティメット券（1/9〜2/28）", adult: "14,000円" },
      { label: "スプリング券（3/10〜4/4）", adult: "6,000円" },
      { label: "午後券（〜4/4）", adult: "6,000円" },
    ],
    notes: ["1/9〜2/28のアルティメット券は1日150名までで、予約が必要"],
    deals: [],
    source: { label: "公式サイト", url: "https://tanigawadake-joch.com/mt-t/" },
    checkedAt: "2026-12-29",
  },
  "oze-tokura": {
    season: "current",
    adultMin: 4700,
    adultMax: 5400,
    ageNote: "こども＝小学生、小学生未満は保護者同伴で不要",
    rows: [
      { label: "1日券（平日）", adult: "4,700円", child: "3,900円" },
      {
        label: "1日券（土日祝・年末年始）",
        adult: "5,400円",
        child: "3,900円",
      },
    ],
    notes: [
      "シニア（60歳以上）は平日4,200円・土日祝4,700円",
      "動いているリフトが少ない間は、特別料金になることがある",
    ],
    deals: [],
    source: { label: "公式サイト", url: "https://ozetokura.co.jp/" },
    checkedAt: "2026-12-29",
  },
  muika: {
    season: "current",
    adultMin: 5600,
    adultMax: 5600,
    ageNote: "こども＝小学生、中高生は4,300円、未就学児は無料",
    rows: [{ label: "1日券", adult: "5,600円", child: "2,900円" }],
    deals: [],
    source: {
      label: "公式サイト",
      url: "https://www.muikamachi.com/ski/lift.php",
    },
    checkedAt: "2026-12-29",
  },
  okutadami: {
    season: "unverified",
    adultMin: 5500,
    adultMax: 5500,
    ageNote: "こども＝小学生、中高生は4,200円、未就学児は無料",
    rows: [
      { label: "1日券（窓口）", adult: "5,500円", child: "2,000円" },
      { label: "シニア（55歳〜・窓口）", adult: "4,700円" },
      { label: "オンライン（平日）", adult: "5,000円" },
      { label: "オンライン（土日祝・特定日）", adult: "5,500円" },
    ],
    deals: [
      {
        title: "オンライン購入",
        detail: "平日の大人1日券が5,000円（窓口より500円安い）",
      },
    ],
    source: {
      label: "公式サイト",
      url: "https://www.okutadami.co.jp/ski/price.html",
    },
    checkedAt: "2026-12-29",
  },
  "akakura-onsen": {
    season: "current",
    adultMin: 7000,
    adultMax: 7000,
    ageNote: "こども＝小学生まで、未就学児は無料",
    rows: [
      { label: "1日券（8:30〜17:00）", adult: "7,000円", child: "2,500円" },
      { label: "シニア（60歳〜）・中学生", adult: "5,600円" },
      { label: "1日＋ナイター（〜21:00）", adult: "8,500円" },
    ],
    notes: ["12/12〜3/31の料金"],
    deals: [],
    source: { label: "公式サイト", url: "https://akakura-ski.com/" },
    checkedAt: "2026-12-29",
  },
  ikenotaira: {
    season: "current",
    adultMin: 7400,
    adultMax: 7400,
    ageNote: "こども＝小学生、未就学児は無料",
    rows: [
      { label: "1日券", adult: "7,400円", child: "4,400円" },
      { label: "シニア（60歳〜）・中学生", adult: "6,200円" },
    ],
    deals: [
      {
        title: "マイナンバーカード割引",
        detail: "カードを見せると大人1日券6,900円（500円引き）",
      },
    ],
    source: { label: "公式サイト", url: "https://alpenblick-resort.com/ski" },
    checkedAt: "2026-12-29",
  },
  "charmant-hiuchi": {
    season: "unverified",
    adultMin: 4500,
    adultMax: 5000,
    ageNote: "こども＝3歳〜中学生",
    rows: [
      { label: "1日券", adult: "5,000円", child: "3,500円" },
      { label: "シニア1日券（60歳〜）", adult: "4,000円" },
      { label: "春の1日券（4/1〜）", adult: "4,500円", child: "3,300円" },
    ],
    deals: [],
    source: { label: "公式サイト", url: "https://charmant-hiuchi.jp/price/" },
    checkedAt: "2026-12-29",
  },
  "myoko-runrun": {
    season: "current",
    adultMin: 2500,
    adultMax: 2500,
    ageNote: "こども＝小学生、未就学児は無料",
    rows: [
      { label: "1日券", adult: "2,500円", child: "2,000円" },
      {
        label: "1日券（休暇村に泊まる人）",
        adult: "2,000円",
        child: "1,500円",
      },
    ],
    deals: [],
    source: {
      label: "公式サイト",
      url: "https://www.qkamura.or.jp/myoukou/ski/",
    },
    checkedAt: "2026-12-29",
  },
  "norikura-hakuba": {
    season: "current",
    adultMin: 5500,
    adultMax: 6500,
    ageNote:
      "白馬乗鞍温泉・白馬コルチナの共通券。こども＝小学生、未就学児は無料",
    rows: [
      { label: "共通1日券", adult: "6,500円", child: "3,800円" },
      {
        label: "初すべり（〜12/18）・春（3/15〜4/4）",
        adult: "5,500円",
        child: "3,300円",
      },
    ],
    deals: [],
    source: { label: "公式サイト", url: "https://www.hakunori.com/ticket/" },
    checkedAt: "2026-12-29",
  },
  cortina: {
    season: "current",
    adultMin: 5500,
    adultMax: 6500,
    ageNote:
      "白馬乗鞍温泉・白馬コルチナの共通券。こども＝小学生、未就学児は無料",
    rows: [
      { label: "共通1日券", adult: "6,500円", child: "3,800円" },
      {
        label: "初すべり（〜12/18）・春（3/15〜4/4）",
        adult: "5,500円",
        child: "3,300円",
      },
    ],
    deals: [
      {
        title: "Web購入",
        detail:
          "共通1日券が大人6,100円・小学生3,600円（窓口より安い）。カードに入れる形なら5,800円・3,300円",
        url: "https://www.nori-cor.com/",
      },
    ],
    source: {
      label: "白馬乗鞍温泉スキー場（共通券の料金表）",
      url: "https://www.hakunori.com/ticket/",
    },
    checkedAt: "2026-12-29",
  },
  kashimayari: {
    season: "current",
    adultMin: 6200,
    adultMax: 6200,
    ageNote: "こども＝小学生、中高生は5,000円、未就学児は無料",
    rows: [{ label: "1日券", adult: "6,200円", child: "3,500円" }],
    deals: [],
    source: {
      label: "公式サイト",
      url: "https://www.kashimayari.net/snow/tickets/",
    },
    checkedAt: "2026-12-29",
  },
  jigatake: {
    season: "current",
    adultMin: 4900,
    adultMax: 5500,
    ageNote: "こども＝3歳〜中学生",
    rows: [
      { label: "1日券（土日祝）", adult: "5,500円", child: "3,300円" },
      { label: "1日券（平日）", adult: "4,900円", child: "2,900円" },
    ],
    notes: ["学生・シニア（60歳以上）は土日祝4,500円・平日3,900円"],
    deals: [],
    source: { label: "公式サイト", url: "https://jiigatake.com/beginner/" },
    checkedAt: "2026-12-29",
  },
  togari: {
    season: "unverified",
    adultMin: 5800,
    adultMax: 5800,
    ageNote: "大人＝中学生以上、こども＝小学生",
    rows: [
      { label: "1日券", adult: "5,800円", child: "3,500円" },
      { label: "シニア1日券（55歳〜）", adult: "5,300円" },
    ],
    deals: [],
    source: { label: "公式サイト", url: "https://togari.jp/winter/price/" },
    checkedAt: "2026-12-29",
  },
  togakushi: {
    season: "current",
    adultMin: 7000,
    adultMax: 7000,
    ageNote: "こども＝中学生以下、未就学児は無料",
    rows: [
      { label: "1日券（窓口）", adult: "7,000円", child: "4,500円" },
      { label: "1日券（Web）", adult: "6,500円", child: "4,000円" },
      { label: "シニア1日券（60歳〜）", adult: "6,000円" },
    ],
    deals: [
      {
        title: "Web購入",
        detail: "大人1日券6,500円・こども4,000円（窓口より500円安い）",
      },
    ],
    source: {
      label: "公式サイト",
      url: "https://www.togakusi.com/ski/charge/",
    },
    checkedAt: "2026-12-29",
  },
  minenohara: {
    season: "unverified",
    adultMin: 4900,
    adultMax: 4900,
    ageNote: "こども＝4歳〜小学生、中高生は3,500円",
    rows: [
      { label: "1日券（窓口）", adult: "4,900円", child: "2,500円" },
      { label: "1日券（Web前売り）", adult: "4,600円" },
      { label: "シニア1日券（60歳〜・窓口）", adult: "4,300円" },
    ],
    deals: [
      { title: "Web前売り", detail: "大人1日券4,600円（窓口より300円安い）" },
    ],
    source: { label: "公式サイト", url: "https://minenoharakogen.com/price/" },
    checkedAt: "2026-12-29",
  },
  takamine: {
    season: "current",
    adultMin: 4800,
    adultMax: 5500,
    ageNote:
      "こども＝小学生。中高生は4,300円、シニアは4,800円（レギュラー期間）",
    rows: [
      { label: "1日券（12/5〜3/28）", adult: "5,500円", child: "3,500円" },
      { label: "1日券（〜12/4・3/29〜）", adult: "4,800円", child: "3,000円" },
    ],
    deals: [],
    source: { label: "公式サイト", url: "https://asama2000.com/lift.html" },
    checkedAt: "2026-12-29",
  },
  yachiho: {
    season: "current",
    adultMin: 4300,
    adultMax: 4800,
    ageNote: "大人＝18〜49歳、こども＝小中学生、幼児は1,000円",
    rows: [
      { label: "1日券（平日）", adult: "4,300円", child: "2,000円" },
      {
        label: "1日券（土日祝・12/29〜1/3）",
        adult: "4,800円",
        child: "2,000円",
      },
      { label: "高校生・50歳以上", adult: "平日3,800円・土日祝4,300円" },
    ],
    notes: ["春（3/23〜）は料金が変わる"],
    deals: [],
    source: {
      label: "公式サイト",
      url: "https://yachiho-kogen.com/ski/charge.html",
    },
    checkedAt: "2026-12-29",
  },
  "shirakaba-kokusai": {
    season: "current",
    adultMin: 5760,
    adultMax: 6400,
    ageNote: "白樺高原国際・しらかば2in1の共通券。こども＝12歳以下",
    rows: [
      {
        label: "1日券（土日祝・12/29〜1/3）",
        adult: "6,400円",
        child: "3,520円",
      },
      { label: "1日券（平日）", adult: "5,760円", child: "3,160円" },
    ],
    notes: [
      "12/12〜3/28の料金",
      "ユース（13〜22歳）は土日祝5,570円・平日5,010円",
      "60〜69歳は土日祝5,760円・平日5,180円、70歳以上は4,800円・4,320円",
    ],
    deals: [],
    source: {
      label: "公式サイト",
      url: "https://whitebirch.co.jp/winter-season/ski-price2023-24/",
    },
    checkedAt: "2026-12-29",
  },
  "shirakaba-2in1": {
    season: "current",
    adultMin: 5760,
    adultMax: 6400,
    ageNote: "白樺高原国際・しらかば2in1の共通券。こども＝12歳以下",
    rows: [
      {
        label: "1日券（土日祝・12/29〜1/3）",
        adult: "6,400円",
        child: "3,520円",
      },
      { label: "1日券（平日）", adult: "5,760円", child: "3,160円" },
    ],
    notes: [
      "12/12〜3/28の料金",
      "ユース（13〜22歳）は土日祝5,570円・平日5,010円",
      "60〜69歳は土日祝5,760円・平日5,180円、70歳以上は4,800円・4,320円",
    ],
    deals: [],
    source: {
      label: "公式サイト",
      url: "https://whitebirch.co.jp/winter-season/ski-price2023-24/",
    },
    checkedAt: "2026-12-29",
  },
  "royal-hill": {
    season: "unverified",
    adultMin: 6000,
    adultMax: 6000,
    ageNote: "こども＝小学生まで",
    rows: [
      { label: "1日券（8:30〜16:45）", adult: "6,000円", child: "1,300円" },
      { label: "シニア（60歳〜）・中学生", adult: "4,800円" },
      { label: "1日＋ナイター（〜21:30）", adult: "7,500円" },
    ],
    deals: [],
    source: { label: "公式サイト", url: "https://royalhill.co.jp/" },
    checkedAt: "2026-12-29",
  },
  blanche: {
    season: "current",
    adultMin: 6000,
    adultMax: 6000,
    ageNote: "大人＝中学生以上、こども＝小学生、幼児は無料",
    rows: [
      { label: "1日券", adult: "6,000円", child: "3,500円" },
      { label: "シニア1日券（55〜69歳）", adult: "5,000円" },
      { label: "シニア1日券（70歳〜）", adult: "4,500円" },
    ],
    deals: [],
    source: { label: "公式サイト", url: "https://blanche-ski.com/winter/fee/" },
    checkedAt: "2026-12-29",
  },
  "tateshina-tokyu": {
    season: "unverified",
    adultMin: 4600,
    adultMax: 4600,
    ageNote: "大人＝中学生以上、こども＝小学生、4歳〜未就学児は1,700円",
    rows: [
      { label: "1日券", adult: "4,600円", child: "3,800円" },
      { label: "シニア1日券（60歳〜）", adult: "3,800円" },
    ],
    deals: [],
    source: {
      label: "公式サイト",
      url: "https://www.tateshina-tokyu.com/ski/ski-slope/",
    },
    checkedAt: "2026-12-29",
  },
};

export function getTickets(id: string): TicketInfo | undefined {
  const t = tickets[id];
  if (!t) return undefined;
  // 期間の終わった初滑り料金などは出さない
  const today = todayInTokyo();
  return { ...t, rows: t.rows.filter((r) => !r.until || r.until >= today) };
}

export const SEASON_NOTE: Record<TicketInfo["season"], string | null> = {
  current: null,
  previous: "今季の料金は未発表のため、昨季の料金です",
  unverified: "公式に載っている料金です（今季分かは未確認）",
};

export const yen = (n: number) => n.toLocaleString("ja-JP");

function ticketDaysOf(id: string): TicketDays[] {
  return tickets[id] === SHIGA_TICKET
    ? SHIGA_TICKET_DAYS
    : (TICKET_DAYS[id] ?? []);
}

/** data/ticket-days.ts の金額が料金表にない（書き間違い・片方だけの更新）ときは build を止める */
(function assertTicketDays() {
  const bad = [...Object.keys(TICKET_DAYS), ...Object.keys(tickets)].filter(
    (id) => {
      const t = tickets[id];
      if (!t) return true;
      const text = [...t.rows.map((r) => r.adult), ...(t.notes ?? [])].join();
      const listed = new Set(text.match(/\d[\d,]*(?=円| \/)/g));
      return ticketDaysOf(id).some((d) =>
        [d.weekday, d.holiday, d.saturday].some(
          (n) => n !== undefined && !listed.has(yen(n)),
        ),
      );
    },
  );
  if (bad.length > 0) {
    throw new Error(`data/ticket-days.ts の誤り：${bad.join(", ")}`);
  }
})();

/** その日の大人1日券（窓口）。期間・平日と土日祝で変わる所は、その日にあたる料金を返す */
export function adultPriceOn(id: string, day: string): number | undefined {
  const t = tickets[id];
  if (!t) return undefined;
  const d = ticketDaysOf(id).find(
    (x) => (!x.from || x.from <= day) && (!x.until || day <= x.until),
  );
  if (!d) return t.adultMin;
  if (d.saturday !== undefined && dayOfWeek(day) === 6) return d.saturday;
  const p = d.holidayPeriod;
  const holiday = isHoliday(day) || (p && p.from <= day && day <= p.until);
  return holiday ? (d.holiday ?? d.weekday) : d.weekday;
}

/** カード用の短い表示。例：「6,000〜7,500円」 */
export function adultPriceLabel(t: TicketInfo) {
  return t.adultMin === t.adultMax
    ? `${yen(t.adultMin)}円`
    : `${yen(t.adultMin)}〜${yen(t.adultMax)}円`;
}

/** 締め切りを過ぎていないお得情報だけを返す */
export function activeDeals(t: TicketInfo, today: string) {
  return t.deals.filter((d) => !d.until || d.until >= today);
}
