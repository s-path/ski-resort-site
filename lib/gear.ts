/**
 * 「ゲレンデに持っていく小物」特集のデータ。
 * 個別の商品ではなく、種類ごとに選び方を書き、Amazonの検索結果へリンクする。
 * アソシエイトのID（AMAZON_ASSOCIATE_TAG）が入っていないあいだはリンクを出さない。
 */
export type GearItem = {
  id: string;
  name: string;
  /** 必須＝スキー場で借りられないことが多く、ないと困るもの */
  priority: "must" | "nice";
  why: string;
  tips: string[];
  /** Amazonで検索するキーワード */
  keyword: string;
};

export const GEAR: GearItem[] = [
  {
    id: "goggles",
    name: "ゴーグル",
    priority: "must",
    why: "レンタルしていないスキー場が多い小物の代表。雪や風で目を開けていられないので、サングラスで代わりにするのはおすすめしません。",
    tips: [
      "ヘルメットをかぶるなら、ヘルメット対応のものを",
      "メガネの人はメガネの上からかけられるタイプ（OTG）を",
      "曇りにくいダブルレンズが安心",
    ],
    keyword: "スキー ゴーグル ダブルレンズ",
  },
  {
    id: "gloves",
    name: "グローブ",
    priority: "must",
    why: "雪に手をつく場面が多く、軍手や普段の手袋だとすぐにぬれて冷えます。こちらも貸し出しがないスキー場が多いです。",
    tips: [
      "防水のもの。インナー付きだと温かい",
      "手首まで覆える長さだと雪が入りにくい",
      "予備がひと組あると、ぬれたときに替えられる",
    ],
    keyword: "スノーボード グローブ 防水",
  },
  {
    id: "beanie",
    name: "ニット帽・ヘルメット",
    priority: "must",
    why: "帽子も貸し出していないことが多いもの。転んだときに頭を守るなら、ヘルメットがいちばん安心です。",
    tips: [
      "こどもや初めての人はヘルメットを",
      "ヘルメットはゴーグルとの相性を店で確かめると確実",
    ],
    keyword: "スキー ヘルメット",
  },
  {
    id: "neck",
    name: "ネックウォーマー",
    priority: "nice",
    why: "リフトに乗っているあいだがいちばん冷えます。首と顔の下半分を覆えると、体感がかなり変わります。",
    tips: [
      "鼻まで上げられる長めのもの",
      "フリースや速乾素材だと息で湿りにくい",
    ],
    keyword: "ネックウォーマー スキー",
  },
  {
    id: "baselayer",
    name: "インナー（肌着）",
    priority: "nice",
    why: "滑ると汗をかき、止まると冷えます。綿の肌着は乾きにくいので、汗冷えしにくい素材を。",
    tips: ["化繊かウールの長袖・タイツ", "ウェアの下は厚着より重ね着で調節"],
    keyword: "スキー インナー 上下",
  },
  {
    id: "socks",
    name: "スキー用ソックス",
    priority: "nice",
    why: "靴下が合わないと、ブーツで足が痛くなることがあります。厚すぎる靴下やくるぶし丈は避けましょう。",
    tips: ["ひざ下までの長さで、ブーツ用のもの", "厚さはふつう〜やや薄手"],
    keyword: "スキー ソックス",
  },
  {
    id: "protector",
    name: "ヒップ・ひざプロテクター",
    priority: "nice",
    why: "スノーボードの初日は、お尻とひざから何度も転びます。ウェアの下に着けるだけで痛さがまるで違います。",
    tips: ["パンツ型のヒッププロテクター", "ひざ用はずれにくいサポーター型"],
    keyword: "スノーボード ヒッププロテクター",
  },
  {
    id: "wax",
    name: "塗るだけの簡易ワックス",
    priority: "nice",
    why: "春の重い雪や気温の高い日は、板が急に滑らなくなります。ポケットに入る簡易ワックスがあると安心です。",
    tips: ["液体やスティックの塗るだけタイプ", "自分の板を持っている人向け"],
    keyword: "スノーボード 簡易ワックス",
  },
  {
    id: "battery",
    name: "モバイルバッテリー",
    priority: "nice",
    why: "寒いとスマホの電池が早く減ります。リフト券や地図をスマホで使うなら、予備の電源を。",
    tips: [
      "胸ポケットなど体に近いところに入れる",
      "小さめで軽いものが邪魔にならない",
    ],
    keyword: "モバイルバッテリー 小型",
  },
];

export const GEAR_CHECKED_AT = "2026-12-01";

/** アソシエイトのID。未設定ならリンクを出さない */
export function amazonTag() {
  const t = process.env.AMAZON_ASSOCIATE_TAG?.trim();
  // 例: yourname-22。想定外の文字が入っていたら使わない
  return t && /^[A-Za-z0-9-]{1,64}$/.test(t) ? t : undefined;
}

export function amazonSearchUrl(keyword: string, tag: string) {
  const u = new URL("https://www.amazon.co.jp/s");
  u.searchParams.set("k", keyword);
  u.searchParams.set("tag", tag);
  return u.toString();
}
