// スキー場のゲレンデ内・すぐ隣で入れる日帰り温泉と、スキー場がリフト券の割引を出している温泉。
// 特集 /onsen に出す。
// - スキー場・温泉施設・ホテル・運営する自治体（公社）の公式サイトで確かめたものだけ入れる
// - place（場所）は公式の書き方に合わせる。ゲレンデからの距離が公式に書かれていないものは書かない
// - 料金は大人1人の入浴料（公式の表記どおり）。公式で確かめられないものは入れない
// - 宿泊者しか入れないお風呂、温泉ではないお風呂（シャワーだけなど）は入れない

export type OnsenKind =
  /** ゲレンデのセンターハウス・スキーセンターの中 */
  | "inside"
  /** ゲレンデ直結・隣のホテルの温泉（日帰りで入れるもの）、徒歩1〜2分の温泉 */
  | "next"
  /** 温泉街のスキー場、リフト券で割引になる近くの温泉 */
  | "town";

export type ResortOnsen = {
  resortId: string;
  /** 施設名（公式の表記） */
  name: string;
  kind: OnsenKind;
  /** 場所（公式の書き方。例：「センターステーション2階」） */
  place?: string;
  /** 大人の入浴料（例：「大人1,000円」） */
  adult?: string;
  /** 日帰り入浴の時間 */
  hours?: string;
  /** リフト券・シーズン券の特典（公式に書かれているものだけ） */
  perk?: string;
  /** 休館日・注意 */
  note?: string;
  sources: { label: string; url: string }[];
  /** 公式サイトで確かめた日（YYYY-MM-DD） */
  checkedAt: string;
};

export const RESORT_ONSEN: ResortOnsen[] = [
  // ゲレンデの中
  {
    resortId: "marunuma",
    name: "座禅温泉",
    kind: "inside",
    place: "センターステーション2階",
    adult: "大人1,000円",
    hours: "13:00〜17:00（受付16:30まで）",
    note: "不定休。貸切営業や点検で休むことがあります",
    sources: [
      {
        label: "丸沼高原スキー場 公式サイト（センターステーション）",
        url: "https://www.marunuma.jp/winter/center-station/",
      },
    ],
    checkedAt: "2026-12-29",
  },
  {
    resortId: "palcall",
    name: "日帰り温泉 四阿山の湯",
    kind: "inside",
    place: "センターハウス3階",
    adult: "大人800円",
    hours: "12:00〜17:00（受付16:00まで）",
    note: "公式ページの冬の営業開始日に年の表記がないので、行く日の営業は公式で確かめてください",
    sources: [
      {
        label: "パルコール嬬恋リゾート 公式サイト（日帰り温泉）",
        url: "https://palcallresort.com/onsen/",
      },
    ],
    checkedAt: "2026-12-29",
  },
  {
    resortId: "gala",
    name: "SPA ガーラの湯",
    kind: "inside",
    place: "スキーセンター「カワバンガ」の中",
    adult: "大人1,200円（15時から1,500円。タオルセット付き）",
    hours: "12:00〜19:00（2026/12/12〜2027/4/4）",
    note: "温泉のほか、水着で入るプールもあります",
    sources: [
      {
        label: "GALA湯沢 公式サイト（SPA ガーラの湯）",
        url: "https://gala.co.jp/facilities/001/",
      },
    ],
    checkedAt: "2026-12-29",
  },
  {
    resortId: "maiko",
    name: "スパ舞子温泉",
    kind: "inside",
    place: "日帰りスキーセンター4階",
    adult: "大人1,000円",
    hours: "土日祝 14:00〜18:00・平日 14:30〜17:30（受付は30分前まで）",
    note: "舞子高原ホテルの「飯士の湯」も日帰りで入れます（混んでいると断られることがあります）",
    sources: [
      {
        label: "舞子スノーリゾート 公式サイト（温泉）",
        url: "https://www.maiko-resort.com/winter/spa.html",
      },
    ],
    checkedAt: "2026-12-29",
  },
  {
    resortId: "iwappara",
    name: "日帰り温泉 いわっぱらの湯",
    kind: "inside",
    place: "リゾートセンター2の中",
    adult: "大人600円",
    hours: "13:00〜17:00",
    perk: "プリファードシーズンパスを見せると半額",
    sources: [
      {
        label: "岩原スキー場 公式サイト（ゲレンデ）",
        url: "https://iwa-ppara.com/gelande/",
      },
      {
        label: "岩原スキー場 公式サイト（プリファードシーズンパス）",
        url: "https://iwa-ppara.com/topics/2026-2027_preferredsp/",
      },
    ],
    checkedAt: "2026-12-29",
  },
  {
    resortId: "joetsu-kokusai",
    name: "日帰り温泉 縄文の湯",
    kind: "inside",
    place: "日帰りセンター「アネックス」2階（ゲレンデに隣接）",
    adult: "大人1,000円（タオル付き）",
    hours: "15:00〜19:00（土曜は20:00まで。最終入場は30分前）",
    note: "日によって営業内容が変わります",
    sources: [
      {
        label: "上越国際スキー場 公式サイト（縄文の湯）",
        url: "https://jkokusai.co.jp/ski/jomonnoyu/",
      },
    ],
    checkedAt: "2026-12-29",
  },

  // ゲレンデのすぐ隣
  {
    resortId: "manza",
    name: "万座プリンスホテル",
    kind: "next",
    place: "ゲレンデ直結（ゲレンデまで徒歩0分）",
    adult: "大人1,500円",
    hours: "11:00〜16:00（受付15:00まで）",
    note: "日によって入れないことや、混雑時に断られることがあります",
    sources: [
      {
        label: "万座プリンスホテル 公式サイト（日帰り入浴）",
        url: "https://www.princehotels.co.jp/manza/onsen/ticket/",
      },
    ],
    checkedAt: "2026-12-29",
  },
  {
    resortId: "fujiwara",
    name: "ホテルサンバード（天然温泉）",
    kind: "next",
    place: "ゲレンデに隣接する直営ホテル",
    adult: "大人1,100円",
    perk: "リフト券を買った人は大人800円",
    sources: [
      {
        label: "藤原スキー場 公式サイト（施設）",
        url: "https://fujiwaraski.com/facility/",
      },
      {
        label: "藤原スキー場 公式サイト（料金）",
        url: "https://fujiwaraski.com/charge/",
      },
    ],
    checkedAt: "2026-12-29",
  },
  {
    resortId: "grandeco",
    name: "デコ平温泉 ぶなの湯",
    kind: "next",
    place: "ゲレンデから滑って出入りできるホテルの中",
    adult: "大人（中学生以上）1,100円",
    hours: "12:00〜16:00（最終受付）",
    perk: "シーズン券を見せると平日は半額",
    note: "公式の時間・料金は季節の書き分けがないので、行く前に確かめてください",
    sources: [
      {
        label: "グランデコリゾート 公式サイト（ホテルのよくある質問）",
        url: "https://grandecoresort.co.jp/hotel/faq/",
      },
      {
        label: "グランデコスノーリゾート 公式サイト（リフト券）",
        url: "https://grandecoresort.co.jp/snow/ticket/",
      },
    ],
    checkedAt: "2026-12-29",
  },
  {
    resortId: "shirakaba-kokusai",
    name: "しらかば温泉（白樺高原ホテル）",
    kind: "next",
    place: "ホテルの目の前がスキー場",
    adult: "大人800円",
    hours: "11:00〜23:00（受付22:00まで）",
    note: "1月は日帰り入浴ができない日が多くあります（6〜8・13〜15・19〜22・24〜29・31日）",
    sources: [
      {
        label: "白樺高原ホテル 公式サイト（温泉）",
        url: "https://kogen.ikenotaira-resort.co.jp/hot-spring/",
      },
      {
        label: "白樺高原ホテル 公式サイト（12月・1月の日帰り入浴のお知らせ）",
        url: "https://kogen.ikenotaira-resort.co.jp/info/2026/8289.html",
      },
    ],
    checkedAt: "2026-12-29",
  },
  {
    resortId: "togari",
    name: "暁の湯",
    kind: "next",
    place: "アースドラゴンフィールドから徒歩1分",
    adult: "大人1,000円",
    hours: "11:00〜20:00（最終入場19:30）",
    sources: [
      {
        label: "戸狩温泉スキー場 公式サイト（温泉）",
        url: "https://togari.jp/winter/spa/",
      },
    ],
    checkedAt: "2026-12-29",
  },

  // 温泉街・リフト券で割引になる温泉
  {
    resortId: "nozawa",
    name: "外湯（共同浴場）13か所",
    kind: "town",
    place: "野沢温泉の温泉街。「秋葉の湯」はスキーエリアの近く",
    adult: "無料（賽銭箱への寸志をお願いしています）",
    hours: "12〜3月は6:00〜23:00（22時までの湯もあります）",
    sources: [
      {
        label: "野沢温泉スキー場 公式サイト（温泉）",
        url: "https://nozawaski.com/winter/charm/onsen/",
      },
    ],
    checkedAt: "2026-12-29",
  },
  {
    resortId: "kusatsu",
    name: "大滝乃湯・西の河原露天風呂・御座之湯",
    kind: "town",
    place: "草津温泉の温泉街にある町の日帰り温泉",
    perk: "その日に使ったリフト券を見せると入浴料が20%引き（2026/12/18〜2027/4/4）",
    sources: [
      {
        label: "草津温泉スキー場 公式サイト（使用済みリフト券でお得？）",
        url: "https://www.932-onsen.com/winter/event/68.php",
      },
    ],
    checkedAt: "2026-12-29",
  },
  {
    resortId: "adatara",
    name: "あだたら山 奥岳の湯",
    kind: "town",
    adult: "大人800円",
    hours: "10:00〜18:00（受付は30分前まで）",
    perk: "リフト1日券・5時間券・午後券を見せると100円引き",
    note: "12〜3月は水曜定休（12/30は営業）",
    sources: [
      {
        label: "あだたら高原リゾート 公式サイト（奥岳の湯）",
        url: "https://www.adatara-resort.com/spa/index.html",
      },
    ],
    checkedAt: "2026-12-29",
  },
  {
    resortId: "oguna-hotaka",
    name: "花の駅片品 花咲の湯",
    kind: "town",
    adult: "大人900〜1,000円",
    hours: "10:00〜20:00",
    perk: "リフト券・シーズン券で入浴料が安くなります（平日・土日祝と券の種類で内容が変わります）",
    note: "金曜休み（祝日・行楽シーズンは営業）",
    sources: [
      {
        label: "オグナほたかスキー場 公式サイト（料金）",
        url: "https://k-hotaka.jp/ogna/price/",
      },
      {
        label: "オグナほたかスキー場 公式サイト（レストラン・周辺施設）",
        url: "https://k-hotaka.jp/ogna/restaurant/",
      },
    ],
    checkedAt: "2026-12-29",
  },
];
