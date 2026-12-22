// リフトの営業時間（今季のメインの期間）。各スキー場の公式サイト（営業時間・リフト料金のページ）で確かめたものだけ入れる。
// - holidayStart：土日祝の営業開始。weekdayStart：平日の営業開始（同じなら同じ値）
// - リフトや期間で違うときは、いちばん長く動くリフト・期間の時間を入れ、違いは note に書く

export type LiftHours = {
  resortId: string;
  /** 土日祝の営業開始（例："8:00"） */
  holidayStart: string;
  /** 平日の営業開始 */
  weekdayStart: string;
  /** 営業終了（例："16:00"）。平日と違うときは note に書く */
  end: string;
  /** その時間が当てはまる期間（例：「トップシーズン（12/19〜3/28）」） */
  period?: string;
  note?: string;
  source: { label: string; url: string };
  /** 公式サイトで確かめた日（YYYY-MM-DD） */
  checkedAt: string;
};

const CHECKED = "2026-12-16";
const src = (label: string, url: string) => ({ label, url });

const SHIGA_CENTRAL = src(
  "志賀高原 中央エリア リフト料金・営業時間",
  "https://shigakogen.co.jp/lift-price/",
);

export const LIFT_HOURS: LiftHours[] = [
  {
    resortId: "kandatsu",
    holidayStart: "7:00",
    weekdayStart: "8:00",
    end: "16:00",
    period: "トップシーズン（12/19〜3/28）",
    note: "プレシーズン（〜12/18）は全日8:00〜16:00",
    source: src(
      "神立スノーリゾート 営業時間・料金",
      "https://www.kandatsu.com/price/",
    ),
    checkedAt: CHECKED,
  },
  {
    resortId: "karuizawa-prince",
    holidayStart: "8:00",
    weekdayStart: "8:00",
    end: "17:00",
    period: "シーズン・トップシーズン（12/19〜）",
    note: "初滑り期間（〜12/18）は8:30〜16:30",
    source: src(
      "軽井沢プリンスホテルスキー場 リフト料金",
      "https://www.princehotels.co.jp/ski/karuizawa/winter/lift/",
    ),
    checkedAt: CHECKED,
  },
  {
    resortId: "kawaba",
    holidayStart: "8:00",
    weekdayStart: "8:30",
    end: "16:00",
    period: "レギュラーシーズン",
    source: src(
      "川場スキー場 リフト料金・運行時間",
      "https://www.kawaba.co.jp/lift-prices/",
    ),
    checkedAt: CHECKED,
  },
  {
    resortId: "tambara",
    holidayStart: "8:00",
    weekdayStart: "8:30",
    end: "16:00",
    period: "TOPシーズン（12/12〜4/4）",
    note: "8:00からの特定日は土日祝と12/30〜1/3",
    source: src(
      "たんばらスキーパーク よくある質問",
      "https://www.tambara.co.jp/winter/faq/",
    ),
    checkedAt: CHECKED,
  },
  {
    resortId: "hunter",
    holidayStart: "8:00",
    weekdayStart: "8:30",
    end: "16:00",
    note: "土日祝と年末年始は8:00から",
    source: src(
      "ハンターマウンテン塩原 リフトチケット",
      "https://www.hunter.co.jp/winter/ticket/",
    ),
    checkedAt: CHECKED,
  },
  {
    resortId: "maiko",
    holidayStart: "8:00",
    weekdayStart: "8:30",
    end: "15:30",
    note: "舞子ゴンドラの時間（平日は15:00まで）。リフトによって時間が違う",
    source: src(
      "舞子スノーリゾート リフト営業時間",
      "https://www.maiko-resort.com/winter/lift.html",
    ),
    checkedAt: CHECKED,
  },
  {
    resortId: "oze-iwakura",
    holidayStart: "8:30",
    weekdayStart: "8:30",
    end: "16:45",
    period: "通常営業（12/12〜4/4）",
    note: "最終乗車は16:30",
    source: src(
      "尾瀬岩鞍 営業時間",
      "https://www.oze-iwakura.co.jp/ski/price/hours/",
    ),
    checkedAt: CHECKED,
  },
  {
    resortId: "marunuma",
    holidayStart: "8:30",
    weekdayStart: "8:30",
    end: "16:00",
    note: "いちばん長いリフトの時間。リフトによって営業時間・営業日が違う",
    source: src("丸沼高原 チケット", "https://www.marunuma.jp/winter/ticket/"),
    checkedAt: CHECKED,
  },
  {
    resortId: "houdaigi",
    holidayStart: "8:30",
    weekdayStart: "8:30",
    end: "16:30",
    source: src(
      "ほうだいぎスキー場 リフト料金",
      "https://hodaigi.jp/lift-price/",
    ),
    checkedAt: CHECKED,
  },
  {
    resortId: "yuzawa-nakazato",
    holidayStart: "8:30",
    weekdayStart: "8:30",
    end: "16:30",
    source: src(
      "湯沢中里スノーリゾート 料金",
      "https://www.yuzawa-nakazato.com/winter/fee/",
    ),
    checkedAt: CHECKED,
  },
  {
    resortId: "fujiten",
    holidayStart: "9:00",
    weekdayStart: "9:00",
    end: "16:30",
    source: src(
      "ふじてんスノーリゾート ゲレンデコンディション",
      "https://www.fujiten.net/slopeguide/condition/",
    ),
    checkedAt: CHECKED,
  },
  {
    resortId: "kamui-misaka",
    holidayStart: "9:00",
    weekdayStart: "9:00",
    end: "16:30",
    note: "リフトとキッズタウン共通の営業時間",
    source: src(
      "カムイみさかスキー場 料金",
      "https://misaka.kamuisp.com/price/",
    ),
    checkedAt: CHECKED,
  },
  {
    resortId: "karuizawa-snowpark",
    holidayStart: "8:30",
    weekdayStart: "9:00",
    end: "16:30",
    note: "平日は16:20まで。一部のリフトは営業時間が違う",
    source: src(
      "軽井沢スノーパーク エリアガイド",
      "https://karuizawa-snowpark.com/areaguide/",
    ),
    checkedAt: CHECKED,
  },
  {
    resortId: "fujimi-panorama",
    holidayStart: "8:00",
    weekdayStart: "8:30",
    end: "16:30",
    note: "土日祝は8:00から",
    source: src(
      "富士見パノラマリゾート リフト券",
      "https://www.fujimipanorama.com/snow/ticket/",
    ),
    checkedAt: CHECKED,
  },
  {
    resortId: "numajiri",
    holidayStart: "8:30",
    weekdayStart: "8:30",
    end: "16:00",
    source: src("沼尻スキー場 料金", "https://www.numajiri-ski.jp/price.html"),
    checkedAt: CHECKED,
  },
  {
    resortId: "parada",
    holidayStart: "8:30",
    weekdayStart: "9:00",
    end: "16:30",
    note: "土休日は8:30から",
    source: src(
      "佐久スキーガーデンパラダ 公式サイト",
      "https://saku-parada.jp/ski/",
    ),
    checkedAt: CHECKED,
  },
  {
    resortId: "kashimayari",
    holidayStart: "8:30",
    weekdayStart: "8:30",
    end: "16:00",
    source: src(
      "鹿島槍スキー場 リフト券",
      "https://www.kashimayari.net/snow/tickets/",
    ),
    checkedAt: CHECKED,
  },
  {
    resortId: "nekoma",
    holidayStart: "8:30",
    weekdayStart: "8:30",
    end: "15:30",
    note: "春の営業期間はリフトの時間が変わる",
    source: src(
      "ネコマ マウンテン リフトガイド",
      "https://www.nekoma.co.jp/liftguide/",
    ),
    checkedAt: CHECKED,
  },
  {
    resortId: "urabandai",
    holidayStart: "8:30",
    weekdayStart: "8:30",
    end: "16:00",
    source: src(
      "裏磐梯スキー場 営業案内",
      "https://www.urabandai-ski.jp/business/",
    ),
    checkedAt: CHECKED,
  },
  {
    resortId: "kurumayama",
    holidayStart: "8:30",
    weekdayStart: "8:30",
    end: "16:30",
    source: src(
      "車山高原SKYPARKスキー場 チケット",
      "https://winter.kurumayama-skypark.com/ticket",
    ),
    checkedAt: CHECKED,
  },
  {
    resortId: "chateraise-nobeyama",
    holidayStart: "8:30",
    weekdayStart: "8:30",
    end: "16:30",
    note: "バレー1コース（バレーリフト）の時間",
    source: src(
      "シャトレーゼスキーバレー野辺山 料金",
      "https://nobeyama.chateraiseski.jp/fee/",
    ),
    checkedAt: CHECKED,
  },
  {
    resortId: "minowa",
    holidayStart: "8:30",
    weekdayStart: "8:30",
    end: "16:00",
    note: "Bリフト・Cリフトの時間",
    source: src(
      "イナワシロ箕輪スキー場 リフト料金",
      "https://www.inawashiro-minowa.com/lift/price/",
    ),
    checkedAt: CHECKED,
  },
  {
    resortId: "adatara",
    holidayStart: "8:30",
    weekdayStart: "9:00",
    end: "16:30",
    note: "平日は9:00〜16:00。年末年始（12/30〜1/5）は土日祝と同じ",
    source: src(
      "あだたら高原スキー場 公式サイト",
      "https://www.adatara-resort.com/ski/",
    ),
    checkedAt: CHECKED,
  },
  {
    resortId: "royal-hill",
    holidayStart: "8:30",
    weekdayStart: "8:30",
    end: "16:45",
    source: src("白樺湖ロイヤルヒル 公式サイト", "https://royalhill.co.jp/"),
    checkedAt: CHECKED,
  },
  {
    resortId: "shirakaba-kokusai",
    holidayStart: "8:30",
    weekdayStart: "8:30",
    end: "16:30",
    source: src(
      "白樺高原国際スキー場 公式サイト",
      "https://whitebirch.co.jp/winter-season/kokusai/",
    ),
    checkedAt: CHECKED,
  },
  {
    resortId: "takahata",
    holidayStart: "8:30",
    weekdayStart: "8:30",
    end: "16:00",
    note: "ブラックラインの時間",
    source: src("高畑スキー場 リフト", "https://www.takahata-ski.net/lift/"),
    checkedAt: CHECKED,
  },
  {
    resortId: "nango",
    holidayStart: "8:30",
    weekdayStart: "8:30",
    end: "16:00",
    note: "第1ペアリフト・第3ペアリフトの時間",
    source: src(
      "会津高原南郷スキー場 リフト",
      "https://www.nango-ski.com/lift/",
    ),
    checkedAt: CHECKED,
  },
  {
    resortId: "shiga-sunvalley",
    holidayStart: "8:30",
    weekdayStart: "8:30",
    end: "16:30",
    source: SHIGA_CENTRAL,
    checkedAt: CHECKED,
  },
  {
    resortId: "shiga-hasuike",
    holidayStart: "8:30",
    weekdayStart: "8:30",
    end: "16:20",
    source: SHIGA_CENTRAL,
    checkedAt: CHECKED,
  },
  {
    resortId: "shiga-higashitateyama",
    holidayStart: "9:00",
    weekdayStart: "9:00",
    end: "16:10",
    source: SHIGA_CENTRAL,
    checkedAt: CHECKED,
  },
  {
    resortId: "shiga-terakoya",
    holidayStart: "9:10",
    weekdayStart: "9:10",
    end: "15:50",
    source: SHIGA_CENTRAL,
    checkedAt: CHECKED,
  },
  {
    resortId: "shiga-takamagahara",
    holidayStart: "8:30",
    weekdayStart: "8:30",
    end: "16:30",
    source: SHIGA_CENTRAL,
    checkedAt: CHECKED,
  },
  {
    resortId: "shiga-ichinose-yamanokami",
    holidayStart: "9:00",
    weekdayStart: "9:00",
    end: "16:30",
    source: SHIGA_CENTRAL,
    checkedAt: CHECKED,
  },
  {
    resortId: "shiga-ichinose-family",
    holidayStart: "8:30",
    weekdayStart: "8:30",
    end: "16:30",
    source: SHIGA_CENTRAL,
    checkedAt: CHECKED,
  },
  {
    resortId: "shiga-ichinose-diamond",
    holidayStart: "8:30",
    weekdayStart: "8:30",
    end: "16:30",
    source: SHIGA_CENTRAL,
    checkedAt: CHECKED,
  },
  {
    resortId: "shiga-tanne",
    holidayStart: "8:30",
    weekdayStart: "8:30",
    end: "16:30",
    source: SHIGA_CENTRAL,
    checkedAt: CHECKED,
  },
  {
    resortId: "shiga-giant",
    holidayStart: "8:30",
    weekdayStart: "8:30",
    end: "16:30",
    source: SHIGA_CENTRAL,
    checkedAt: CHECKED,
  },
  {
    resortId: "shiga-nishitateyama",
    holidayStart: "8:30",
    weekdayStart: "8:30",
    end: "16:30",
    source: SHIGA_CENTRAL,
    checkedAt: CHECKED,
  },
  {
    resortId: "shiga-hoppo-bunadaira",
    holidayStart: "8:45",
    weekdayStart: "8:45",
    end: "16:30",
    source: SHIGA_CENTRAL,
    checkedAt: CHECKED,
  },
  {
    resortId: "yunomaru",
    holidayStart: "8:30",
    weekdayStart: "8:30",
    end: "16:30",
    source: src("湯の丸スキー場 公式サイト", "https://yunomaru.co.jp/"),
    checkedAt: "2026-12-22",
  },
  {
    resortId: "kurohime",
    holidayStart: "8:30",
    weekdayStart: "8:30",
    end: "16:30",
    note: "第1リフトの時間。平日は16:00まで。ほかのリフトは9:00から（平日の第2リフトは9:30から）で、終わりも少し早い",
    source: src(
      "黒姫高原スノーパーク 営業時間",
      "https://kurohime-kogen.co.jp/winter/business-hours/",
    ),
    checkedAt: "2026-12-21",
  },
  {
    resortId: "shiga-maruike",
    holidayStart: "8:30",
    weekdayStart: "8:30",
    end: "16:30",
    source: SHIGA_CENTRAL,
    checkedAt: CHECKED,
  },
];
