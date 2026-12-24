// 複数のスキー場で使える共通シーズン券・回数券（2026-27シーズン）。
// 2026-12-10 に販売ページ・公式サイト・プレスリリースで確認した値だけを入れる。

export const SEASON_PASSES_CHECKED_AT = "2026-12-11";

export type PassTarget = {
  name: string;
  /** このサイトに載っているスキー場なら、その id */
  resortId?: string;
  /** 県（サイトに載っていないスキー場の表示用） */
  pref: string;
};

export type PassPrice = { label: string; price: string };

export type SeasonPass = {
  id: string;
  name: string;
  /** 一覧の見出しの下に出す短い説明 */
  summary: string;
  /** 販売中・受付終了など */
  status: "on-sale" | "closed";
  statusLabel: string;
  prices: PassPrice[];
  /** 買い方・使い方の注意（出典に書かれていること） */
  points: string[];
  targets: PassTarget[];
  /** シーズン中何回でも使えるシーズン券（元が取れる回数を出す） */
  unlimitedYen?: number;
  source: { label: string; url: string };
  buy?: { label: string; url: string };
};

/** 全国16スキー場共通シーズン券・共通回数券（スノーリゾートクラブ） */
export const NATIONAL_PASS_TARGETS: PassTarget[] = [
  { name: "函館七飯スノーパーク", pref: "北海道" },
  { name: "岩手高原スノーパーク", pref: "岩手" },
  { name: "黒伏高原スノーパーク ジャングル・ジャングル", pref: "山形" },
  { name: "会津高原だいくらスキー場", resortId: "daikura", pref: "福島" },
  { name: "会津高原南郷スキー場", resortId: "nango", pref: "福島" },
  { name: "奥利根スノーパーク", resortId: "okutone", pref: "群馬" },
  { name: "赤倉温泉スキー場", resortId: "akakura-onsen", pref: "新潟" },
  { name: "いいづなリゾートスキー場", resortId: "iizuna", pref: "長野" },
  {
    name: "シャトレーゼスキーバレー野辺山",
    resortId: "chateraise-nobeyama",
    pref: "長野",
  },
  { name: "タングラムスキーサーカス", resortId: "tangram", pref: "長野" },
  { name: "黒姫高原スノーパーク", resortId: "kurohime", pref: "長野" },
  {
    name: "シャトレーゼスキーバレー小海",
    resortId: "chateraise-koumi",
    pref: "長野",
  },
  { name: "白樺湖ROYAL HILLスキー場", resortId: "royal-hill", pref: "長野" },
  { name: "竜王スキーパーク", resortId: "ryuo", pref: "長野" },
  { name: "八千穂高原スキー場", resortId: "yachiho", pref: "長野" },
  {
    name: "車山高原スカイパークスキー場",
    resortId: "kurumayama",
    pref: "長野",
  },
];

/** 全国共通シーズン券の価格（大人・小人共通） */
export const NATIONAL_PASS_YEN = 75000;
/** 共通回数券（15回）の価格 */
export const NATIONAL_TICKETS_YEN = 60000;
export const NATIONAL_TICKETS_COUNT = 15;

export const SEASON_PASSES: SeasonPass[] = [
  {
    id: "national",
    name: "16スキー場共通シーズン券・共通回数券",
    summary:
      "北海道から長野まで16か所で使える共通券。関東から行きやすい長野・群馬・新潟のスキー場が11か所入っています。",
    status: "on-sale",
    statusLabel: "販売中",
    prices: [
      {
        label: "共通シーズン券（大人・小人共通）",
        price: "75,000円（〜2027/3/15販売）",
      },
      {
        label: "共通回数券 15回（大人・小人共通）",
        price: "60,000円（〜2027/1/31販売）",
      },
    ],
    points: [
      "シーズン券は購入した本人だけが使えます",
      "回数券は、本人が一緒なら同行者も使えます（1回あたり4,000円）",
      "ローソン・ミニストップのLoppiで引換券を買い、会員登録してから使います",
      "対象スキー場の数は変わることがあります（2026年9月時点の一覧）",
    ],
    targets: NATIONAL_PASS_TARGETS,
    unlimitedYen: NATIONAL_PASS_YEN,
    source: {
      label: "公式サイト（スノーリゾートクラブ）",
      url: "https://snowresortclub.com/",
    },
    buy: {
      label: "公式サイトで見る",
      url: "https://snowresortclub.com/",
    },
  },
  {
    id: "mt3",
    name: "Mt.3パス（焼額山・奥志賀高原・斑尾全山共通シーズン券）",
    summary:
      "志賀高原の焼額山・奥志賀高原と、斑尾全山（斑尾高原・タングラム）で使えるシーズン券。パウダーやツリーランが好きな人向けです。",
    status: "on-sale",
    statusLabel: "販売中",
    prices: [
      { label: "おとな", price: "95,000円" },
      { label: "中高生・シニア", price: "85,000円" },
      { label: "こども（小学生）", price: "45,000円" },
    ],
    points: [
      "いまは通常料金（11/30までの早割は終了）",
      "シニアは60歳以上、中高生は13〜18歳",
      "中高生・シニアは引換えのときに年齢の確認があります",
    ],
    targets: [
      {
        name: "焼額山スキー場（志賀高原）",
        resortId: "shiga-yakebitaiyama",
        pref: "長野",
      },
      {
        name: "奥志賀高原スキー場",
        resortId: "shiga-okushiga",
        pref: "長野",
      },
      { name: "斑尾高原スキー場", resortId: "madarao", pref: "長野" },
      { name: "タングラムスキーサーカス", resortId: "tangram", pref: "長野" },
    ],
    unlimitedYen: 95000,
    source: {
      label: "公式サイト（志賀高原 焼額山スキー場「Mt.3 PASS」）",
      url: "https://www.princehotels.co.jp/ski/shiga/winter/mt-3pass/",
    },
    buy: {
      label: "公式サイトで見る",
      url: "https://www.princehotels.co.jp/ski/shiga/winter/mt-3pass/",
    },
  },
  {
    id: "nagano7",
    name: "NAGANO7 Powder Dream Pass（長野県北部7スキー場共通シーズン券）",
    summary:
      "志賀高原・野沢温泉など長野県北部の7つのスキー場で使えるシーズン券。昨季のNAGANO6に「ロマンスの神様」が加わりました。7か所はつながっていないので、1日1か所が目安です。",
    status: "on-sale",
    statusLabel: "1/31まで販売",
    prices: [
      { label: "大人", price: "160,000円" },
      { label: "高校生以下", price: "120,000円" },
    ],
    points: [
      "いまは通常価格（12/1〜1/31）。超早割（10月・大人140,000円）と早割（11月・大人150,000円）は終了",
      "志賀高原は窓口販売がなくWEBのみで、発送で受け取り（発送料1枚1,000円）",
      "ほかのスキー場は12/1から窓口でも買える（本人の顔写真付き身分証明書が必要）",
      "本人のみ利用可。購入後の取消・払い戻しはできず、天候などによる営業変更の補償もなし",
    ],
    targets: [
      {
        name: "志賀高原（18スキー場）",
        resortId: "shiga-ichinose-family",
        pref: "長野",
      },
      { name: "野沢温泉スキー場", resortId: "nozawa", pref: "長野" },
      { name: "斑尾高原スキー場", resortId: "madarao", pref: "長野" },
      { name: "竜王スキーパーク", resortId: "ryuo", pref: "長野" },
      { name: "タングラムスキーサーカス", resortId: "tangram", pref: "長野" },
      { name: "戸隠スキー場", resortId: "togakushi", pref: "長野" },
      {
        name: "スノーリゾートロマンスの神様",
        resortId: "romance",
        pref: "長野",
      },
    ],
    unlimitedYen: 160000,
    source: {
      label: "NAGANO7 Powder Dream Pass 公式サイト",
      url: "https://powderdreampass.com/",
    },
    buy: { label: "公式サイトで見る", url: "https://powderdreampass.com/" },
  },
  {
    id: "4pref",
    name: "長野・新潟・富山・石川スキー場共通リフトシーズンパス",
    summary:
      "北陸信越山岳観光索道協会の70周年記念で初めて出た、4県の対象スキー場で使えるパス。抽選販売で、今季の受付は終わっています。",
    status: "closed",
    statusLabel: "受付終了",
    prices: [
      { label: "大人パス（中学生以上・150枚）", price: "150,000円" },
      { label: "小人パス（小学生以下・100枚）", price: "30,000円" },
    ],
    points: [
      "先着ではなく抽選（2026年4月に受付）",
      "来季も出るかは未定。出る場合は春に告知される見込みです",
    ],
    targets: [],
    source: {
      label: "公式サイト（北陸信越山岳観光索道協会）",
      url: "https://hs-sakudo.com/season_pass/",
    },
  },
  {
    id: "nagano",
    name: "長野県全スキー場共通リフトシーズン券",
    summary:
      "長野県内の全スキー場で使えるシーズン券。Go NAGANOの抽選販売で、2026-27シーズンの受付は終わっています。",
    status: "closed",
    statusLabel: "受付終了",
    prices: [
      { label: "大人券（150枚）", price: "30,000円" },
      { label: "小人券（50枚）", price: "15,000円" },
      {
        label: "親子セット券（大人1枚＋小人1枚・50セット）",
        price: "45,000円",
      },
    ],
    points: [
      "春（2026年は5月）にGo NAGANOスマートパスでエントリーする抽選販売",
      "使えるのは2026/10/31〜2027/5/5のうち、県内各スキー場の営業終了日まで",
      "応募には Go NAGANOスマートパスの会員登録が必要",
    ],
    targets: [],
    source: {
      label: "公式サイト（Go NAGANO・長野県観光機構）",
      url: "https://www.go-nagano.net/skiresort-season-liftticket2026-27",
    },
  },
];
