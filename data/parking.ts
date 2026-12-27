// スキー場の駐車場料金（日帰り・普通車）。各スキー場の公式サイト（アクセス・駐車場のページ）で確かめたものだけ入れる。
// - free：全日無料 / weekday-free：平日は無料で、土日祝・年末年始などは有料 / paid：平日も有料
// - 料金は普通車1台・1日。公式の書き方どおりに短く書き、細かい条件は note に入れる

export type ParkingKind = "free" | "weekday-free" | "paid";

export type Parking = {
  resortId: string;
  kind: ParkingKind;
  /** 有料の日の普通車1台の料金（円）。いくつかの駐車場で違うときは、案内の最初の駐車場の料金。書かれていなければ入れない */
  fee?: number;
  /** 料金の書き方（例：「平日無料・土日祝 1,000円」） */
  summary: string;
  /** 収容台数（公式の書き方どおり） */
  capacity?: string;
  note?: string;
  source: { label: string; url: string };
  /** 公式サイトで確かめた日（YYYY-MM-DD） */
  checkedAt: string;
};

const CHECKED = "2026-12-15";

const src = (label: string, url: string) => ({ label, url });

export const PARKING: Parking[] = [
  // ---- 全日無料 ----
  {
    resortId: "kandatsu",
    kind: "free",
    summary: "全日無料",
    capacity: "約2,000台",
    note: "Webで申し込む優先駐車場（1台2,000円）もある",
    source: src(
      "神立スノーリゾート 公式サイト（アクセス）",
      "https://www.kandatsu.com/access/",
    ),
    checkedAt: CHECKED,
  },
  {
    resortId: "gala",
    kind: "free",
    summary: "全日無料",
    capacity: "400台",
    source: src(
      "GALA湯沢 公式サイト（アクセス）",
      "https://gala.co.jp/winter/access/",
    ),
    checkedAt: CHECKED,
  },
  {
    resortId: "naspa",
    kind: "free",
    summary: "全日無料",
    capacity: "2,000台",
    source: src(
      "NASPAニューオータニ 公式サイト（アクセス）",
      "https://www.naspa.co.jp/access/",
    ),
    checkedAt: CHECKED,
  },
  {
    resortId: "yuzawa-park",
    kind: "free",
    summary: "全日無料",
    capacity: "3か所・最大400台",
    source: src(
      "湯沢パークリゾート 公式サイト（アクセス）",
      "https://www.park-resort.com/access/",
    ),
    checkedAt: CHECKED,
  },
  {
    resortId: "muika",
    kind: "free",
    summary: "全日無料",
    capacity: "500台",
    source: src(
      "ムイカスノーリゾート 公式サイト（アクセス）",
      "https://www.muikamachi.com/access.php",
    ),
    checkedAt: CHECKED,
  },
  {
    resortId: "okutone",
    kind: "free",
    summary: "毎日無料（24時間開放）",
    capacity: "600台",
    source: src(
      "奥利根スノーパーク 公式サイト（アクセス）",
      "https://okutone.jp/access/",
    ),
    checkedAt: CHECKED,
  },
  {
    resortId: "minakami-kogen",
    kind: "free",
    summary: "日帰りスキーセンター駐車場は無料",
    note: "日帰りスキーセンターの営業日（12/26〜1/5、1/9〜3/22の土日祝・2/12）。それ以外の日は宿泊者専用駐車場",
    source: src(
      "水上高原スキーリゾート 公式サイト（アクセス）",
      "https://www.minakami-ski.jp/access/",
    ),
    checkedAt: CHECKED,
  },
  {
    resortId: "manza",
    kind: "free",
    summary: "無料（24時間利用可）",
    capacity: "400台",
    source: src(
      "万座温泉スキー場 公式サイト（アクセス）",
      "https://www.princehotels.co.jp/ski/manza/winter/access/",
    ),
    checkedAt: CHECKED,
  },
  {
    resortId: "karuizawa-snowpark",
    kind: "free",
    summary: "無料",
    capacity: "約400台",
    source: src(
      "軽井沢スノーパーク 公式サイト（アクセス）",
      "https://karuizawa-snowpark.com/access/",
    ),
    checkedAt: CHECKED,
  },
  {
    resortId: "yeti",
    kind: "free",
    summary: "全日無料",
    capacity: "1,350台",
    source: src(
      "スノーパーク イエティ 公式サイト（アクセス）",
      "https://www.yeti-resort.com/access/",
    ),
    checkedAt: CHECKED,
  },
  // ---- 平日無料・土日祝は有料 ----
  {
    resortId: "yuzawa-nakazato",
    kind: "weekday-free",
    fee: 500,
    summary: "平日無料・土日祝 500円",
    note: "12/29〜31は土日祝扱い。アプリかキャッシュレス精算機で支払い",
    source: src(
      "湯沢中里スノーリゾート 公式サイト（アクセス）",
      "https://www.yuzawa-nakazato.com/winter/access/",
    ),
    checkedAt: CHECKED,
  },
  {
    resortId: "ishiuchi",
    kind: "weekday-free",
    summary: "冬季の平日は無料・休日特定日は有料",
    source: src(
      "石打丸山スキー場 公式サイト（アクセス）",
      "https://ishiuchi.or.jp/winter/access/",
    ),
    checkedAt: CHECKED,
  },
  {
    resortId: "iwappara",
    kind: "weekday-free",
    summary: "平日は全駐車場無料・土休日と年末年始はP1・P2が有料",
    note: "ほかの駐車場（P3・P4・山麓第一など）の土休日の扱いと料金は公式サイトで",
    source: src(
      "岩原スキー場 公式サイト（アクセス）",
      "https://iwa-ppara.com/access/",
    ),
    checkedAt: CHECKED,
  },
  {
    resortId: "joetsu-kokusai",
    kind: "weekday-free",
    fee: 1000,
    summary: "平日無料・土日祝と年末年始 1,000円（アネックス・共同）",
    note: "15時以降は無料。大沢駐車場は土日祝・年末年始に無料で開く（平日はクローズ）",
    source: src(
      "上越国際スキー場 公式サイト（アクセス）",
      "https://jkokusai.co.jp/ski/access/",
    ),
    checkedAt: CHECKED,
  },
  {
    resortId: "kagura",
    kind: "weekday-free",
    fee: 1500,
    summary: "平日無料・土休日 1,500円",
    source: src(
      "かぐらスキー場 公式サイト（アクセス）",
      "https://www.princehotels.co.jp/ski/kagura/winter/access/",
    ),
    checkedAt: CHECKED,
  },
  {
    resortId: "norn",
    kind: "weekday-free",
    fee: 1000,
    summary: "平日無料・土日祝と年末年始 1,000円",
    note: "シーズン券を見せると無料",
    source: src(
      "ノルンみなかみスキー場 公式サイト（駐車料金のお知らせ）",
      "https://norn.co.jp/winter/news/post-6075/",
    ),
    checkedAt: CHECKED,
  },
  {
    resortId: "tambara",
    kind: "weekday-free",
    fee: 1000,
    summary: "平日無料・土日祝と12/28〜31 1,000円",
    capacity: "2,000台",
    note: "第2駐車場は500円、第3駐車場は無料",
    source: src(
      "たんばらスキーパーク 公式サイト（アクセス）",
      "https://www.tambara.co.jp/winter/access/",
    ),
    checkedAt: CHECKED,
  },
  {
    resortId: "oze-iwakura",
    kind: "weekday-free",
    fee: 1000,
    summary: "平日無料・土日祝と年末年始 1,000円",
    note: "4人以上で乗ってきた車は無料。14時以降と3/15以降は全日無料",
    source: src(
      "ホワイトワールド尾瀬岩鞍 公式サイト（アクセス）",
      "https://www.oze-iwakura.co.jp/ski/access/",
    ),
    checkedAt: CHECKED,
  },
  {
    resortId: "kawaba",
    kind: "weekday-free",
    fee: 1500,
    summary: "平日無料・土日祝 立体1,500円／第1屋外1,000円",
    capacity: "立体900台・屋外400台",
    note: "土日祝は立体・第1屋外が満車になると、無料の第2〜5屋外駐車場（シャトルバスで送迎）へ案内",
    source: src(
      "川場スキー場 公式サイト（アクセス）",
      "https://www.kawaba.co.jp/access/",
    ),
    checkedAt: CHECKED,
  },
  {
    resortId: "marunuma",
    kind: "weekday-free",
    fee: 1000,
    summary: "平日無料・土日祝と特定日 1,000円",
    note: "有料なのは中央P・早着P・高駅P・第1P。第2〜4駐車場（場外）は無料",
    source: src(
      "丸沼高原 公式サイト（駐車場のご案内）",
      "https://www.marunuma.jp/winter/parking/",
    ),
    checkedAt: CHECKED,
  },
  {
    resortId: "hunter",
    kind: "weekday-free",
    fee: 1000,
    summary: "平日無料・土日祝と年末年始 1,000円",
    capacity: "2,000台",
    source: src(
      "ハンターマウンテン塩原 公式サイト（アクセス）",
      "https://www.hunter.co.jp/winter/access/",
    ),
    checkedAt: CHECKED,
  },
  {
    resortId: "fujiten",
    kind: "weekday-free",
    fee: 1000,
    summary: "平日・ナイター（15時以降）無料・土日祝と年末年始 1,000円",
    capacity: "2,500台",
    note: "ふじてんメンバーズ（スマホ）を見せると無料",
    source: src(
      "ふじてんスノーリゾート 公式サイト（料金）",
      "https://www.fujiten.net/charges/",
    ),
    checkedAt: CHECKED,
  },
  // ---- 平日も有料 ----
  {
    resortId: "karuizawa-prince",
    kind: "paid",
    fee: 2000,
    summary: "平日1,000円・土休日2,000円",
    capacity: "約800台",
    note: "送迎・タクシーは最初の30分無料",
    source: src(
      "軽井沢プリンスホテルスキー場 公式サイト（アクセス）",
      "https://www.princehotels.co.jp/ski/karuizawa/winter/access/",
    ),
    checkedAt: CHECKED,
  },
  {
    resortId: "suginohara",
    kind: "paid",
    fee: 1000,
    summary: "全日有料・第2駐車場 当日1,000円",
    capacity: "約370台",
    note: "第1駐車場は日付指定のWeb事前購入のみ（2,000円）",
    source: src(
      "妙高杉ノ原スキー場 公式サイト（アクセス）",
      "https://www.princehotels.co.jp/ski/myoko/winter/access/",
    ),
    checkedAt: CHECKED,
  },
  {
    resortId: "yuzawa-kogen",
    kind: "paid",
    fee: 1000,
    summary: "町営滝沢駐車場 1日1,000円",
    note: "スキー場の駐車場ではなく、近くの町営駐車場の案内",
    source: src("湯沢高原スキー場 公式サイト", "https://www.yuzawakogen.com/"),
    checkedAt: CHECKED,
  },
  {
    resortId: "inawashiro",
    kind: "free",
    summary: "無料",
    note: "はやま中央・はやま西・さんすいなどの駐車場が無料。土日祝と12/30〜1/3は「世界のガラス館」の駐車場も使え、スキー場まで送迎バスが約10分間隔で走る（雪道に不慣れな人向けに公式が案内）",
    source: src(
      "猪苗代スキー場 公式サイト（駐車場）",
      "https://www.inawashiro-ski.com/parking/",
    ),
    checkedAt: "2026-12-27",
  },
  {
    resortId: "edelweiss",
    kind: "free",
    summary: "全日無料",
    capacity: "1,500台",
    source: src(
      "エーデルワイススキーリゾート 公式サイト（インフォメーション）",
      "https://edelsnow.com/information/",
    ),
    checkedAt: "2026-12-16",
  },
  {
    resortId: "ryuo",
    kind: "free",
    summary: "無料",
    note: "ロープウェイ山麓駅の前に無料駐車場",
    source: src(
      "竜王マウンテンリゾート よくある質問",
      "https://ryuoo.com/faq/",
    ),
    checkedAt: "2026-12-16",
  },
  {
    resortId: "fujimi-panorama",
    kind: "free",
    summary: "無料",
    capacity: "1,300台",
    source: src(
      "富士見パノラマリゾート アクセス",
      "https://www.fujimipanorama.com/snow/access/",
    ),
    checkedAt: "2026-12-16",
  },
  {
    resortId: "maiko",
    kind: "weekday-free",
    fee: 1000,
    summary: "土曜と指定日は1台1,000円（ほかの日は無料）",
    note: "有料日は土曜・12/29〜1/3・1/10・3/21",
    source: src(
      "舞子リゾート アクセス",
      "https://www.maiko-resort.com/corporate/access.html",
    ),
    checkedAt: "2026-12-16",
  },
  {
    resortId: "numajiri",
    kind: "free",
    summary: "全日無料",
    capacity: "1,000台",
    note: "24時間利用できる",
    source: src("沼尻スキー場 公式サイト", "https://www.numajiri-ski.jp/"),
    checkedAt: "2026-12-16",
  },
  {
    resortId: "togakushi",
    kind: "free",
    summary: "無料",
    source: src(
      "戸隠スキー場 公式サイト（アクセス）",
      "https://www.togakusi.com/ski/access/",
    ),
    checkedAt: "2026-12-16",
  },
  {
    resortId: "kurumayama",
    kind: "free",
    summary: "無料",
    source: src(
      "車山高原SKYPARKスキー場 駐車場案内",
      "https://winter.kurumayama-skypark.com/parking",
    ),
    checkedAt: "2026-12-16",
  },
  {
    resortId: "chateraise-nobeyama",
    kind: "free",
    summary: "全日無料",
    source: src(
      "シャトレーゼスキーバレー野辺山 アクセス",
      "https://nobeyama.chateraiseski.jp/access/",
    ),
    checkedAt: "2026-12-16",
  },
  {
    resortId: "kashimayari",
    kind: "weekday-free",
    fee: 1000,
    summary: "中央駐車場は土日祝・年末年始 1,000円",
    note: "黒沢駐車場・中綱駐車場は無料。年末年始は12/29〜1/3",
    source: src(
      "鹿島槍スキー場 公式サイト（アクセス）",
      "https://www.kashimayari.net/snow/access/",
    ),
    checkedAt: "2026-12-16",
  },
  {
    resortId: "grandeco",
    kind: "weekday-free",
    fee: 1000,
    summary: "平日無料・土日祝と12/29〜1/3 1,000円",
    note: "普通車の料金",
    source: src(
      "グランデコ アクセス",
      "https://www.grandecoresort.co.jp/snow/access/",
    ),
    checkedAt: "2026-12-16",
  },
  {
    resortId: "minowa",
    kind: "free",
    summary: "全日無料",
    source: src(
      "イナワシロ箕輪スキー場 公式サイト",
      "https://www.inawashiro-minowa.com/",
    ),
    checkedAt: "2026-12-16",
  },
  {
    resortId: "adatara",
    kind: "free",
    summary: "全日無料",
    source: src(
      "あだたら高原スキー場 料金",
      "https://www.adatara-resort.com/ski/fee/index.html",
    ),
    checkedAt: "2026-12-16",
  },
  {
    resortId: "royal-hill",
    kind: "free",
    summary: "毎日無料",
    capacity: "900台",
    note: "24時間開放",
    source: src("白樺湖ロイヤルヒル 公式サイト", "https://royalhill.co.jp/"),
    checkedAt: "2026-12-16",
  },
  {
    resortId: "oze-tokura",
    kind: "free",
    summary: "全日無料",
    capacity: "900台",
    source: src("スノーパーク尾瀬戸倉 公式サイト", "https://ozetokura.co.jp/"),
    checkedAt: "2026-12-16",
  },
  {
    resortId: "nango",
    kind: "free",
    summary: "全日無料",
    note: "24時間開放",
    source: src(
      "会津高原南郷スキー場 アクセス",
      "https://www.nango-ski.com/access/",
    ),
    checkedAt: "2026-12-16",
  },
  {
    resortId: "goryu",
    kind: "free",
    summary: "無料",
    capacity: "1,500台",
    source: src(
      "エイブル白馬五竜 よくある質問",
      "https://www.hakubagoryu.jp/faq/",
    ),
    checkedAt: "2026-12-16",
  },
  {
    resortId: "iwatake",
    kind: "free",
    summary: "無料",
    note: "無料駐車場が4か所",
    source: src(
      "白馬岩岳 アクセス",
      "https://iwatake-mountain-resort.com/access",
    ),
    checkedAt: "2026-12-16",
  },
  {
    resortId: "happo",
    kind: "free",
    summary: "無料",
    capacity: "約1,100台（6か所）",
    note: "ゴンドラリフト近くには1日1,000円の有料駐車場もある",
    source: src(
      "白馬八方尾根 駐車場案内",
      "https://www.happo-one.jp/access/parking/",
    ),
    checkedAt: "2026-12-16",
  },
  {
    resortId: "shiga-yokoteyama",
    kind: "free",
    summary: "無料",
    note: "志賀高原の駐車場は原則無料。横手山スキー場周辺（陽坂・硯川）に無料駐車場",
    source: src(
      "志賀高原横手山・渋峠スキー場 アクセス",
      "https://yokoteyama2307.com/access/",
    ),
    checkedAt: "2026-12-16",
  },
  {
    resortId: "shiga-shibutoge",
    kind: "free",
    summary: "無料",
    note: "志賀高原の駐車場は原則無料。渋峠の駐車場は春・夏・秋だけで、横手山スキー場周辺（陽坂・硯川）に無料駐車場",
    source: src(
      "志賀高原横手山・渋峠スキー場 アクセス",
      "https://yokoteyama2307.com/access/",
    ),
    checkedAt: "2026-12-16",
  },
];
