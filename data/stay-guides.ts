import type { IconName } from "@/components/Icons";

// スキー場ごとの「宿泊ガイド」（/resorts/<id>/stay）。
// - 載せるのは、スキー場・ホテル・施設の公式サイトで確かめたことだけ（出典のURLを必ず付ける）
// - 料金・営業時間は載せない（変わりやすいので、公式へのリンクで見てもらう）
// - ページを作るのは、下の7つの区分のうち3つ以上を公式で確かめられたスキー場だけ。
//   そろわないスキー場は入れない（中身の薄いページを作らないため）
// - 宿を1軒ずつ並べない。「どこに泊まると便利か」が分かる説明にして、宿さがしは楽天トラベルのボタンに任せる

export type StaySectionKind =
  | "lodging"
  | "plan"
  | "access"
  | "pre"
  | "onsen"
  | "activity"
  | "food";

export const STAY_SECTIONS: Record<
  StaySectionKind,
  { heading: string; icon: IconName }
> = {
  lodging: { heading: "ゲレンデの近くに泊まれる宿", icon: "hotel" },
  plan: { heading: "宿泊する人向けのリフト券・プラン", icon: "ticket" },
  access: { heading: "宿・駅からの行き方", icon: "bus" },
  pre: { heading: "前の夜から行く人向け", icon: "moon" },
  onsen: { heading: "滑ったあとの温泉", icon: "sparkle" },
  activity: { heading: "滑る以外の楽しみ", icon: "snow" },
  food: { heading: "食事と買い物", icon: "shop" },
};

export type StayPoint = {
  title: string;
  text: string;
  source: { label: string; url: string };
};

export type StayGuide = {
  resortId: string;
  /** タイトルの後ろに付ける、このスキー場の泊まり方の特徴（例：「ゲレンデ前の宿・温泉・送迎バス」） */
  titleTail: string;
  /** ページのリード文に入れる、このスキー場の泊まり方のまとめ（1〜2文） */
  summary: string;
  sections: { kind: StaySectionKind; points: StayPoint[] }[];
  /** 公式サイトで確かめた日（YYYY-MM-DD） */
  checkedAt: string;
};

const NAEBA_HOTEL = "苗場プリンスホテル 公式サイト";

export const STAY_GUIDES: StayGuide[] = [
  {
    resortId: "naeba",
    titleTail: "ゲレンデ前の宿・温泉・送迎バス",
    summary:
      "苗場は、ゲレンデに隣接する苗場プリンスホテルに泊まれば、朝いちばんから部屋を出てすぐ滑れます。館内に天然温泉とレストランがあり、越後湯沢駅からは宿泊者専用の無料送迎バスが出ています。",
    sections: [
      {
        kind: "lodging",
        points: [
          {
            title: "苗場プリンスホテル（ゲレンデに隣接）",
            text: "公式サイトで「ゲレンデと隣接するホテル」と案内されています。ホテルを出るとすぐゲレンデなので、板や荷物を持って移動する手間がほとんどありません。2026年12月に4号館の客室がリニューアルオープンしています。",
            source: {
              label: NAEBA_HOTEL,
              url: "https://www.princehotels.co.jp/naeba/",
            },
          },
        ],
      },
      {
        kind: "plan",
        points: [
          {
            title: "宿泊者専用のリフト前売券",
            text: "苗場プリンスホテルに泊まる人だけが買える前売りのリフト券があります。買い方と種類は公式の案内で確かめてください。",
            source: {
              label: `${NAEBA_HOTEL}（宿泊者専用リフト券の販売について）`,
              url: "https://www.princehotels.co.jp/naeba/informations/lift/information/",
            },
          },
          {
            title: "リフト券・レンタル・食事がそろった宿泊プラン",
            text: "リフト券、レンタル、夕食・朝食、ラウンジ、アクティビティがまとめて付く「オールインクルーシブプラン」が公式で案内されています。道具を持っていない人や、現地での支払いを減らしたい人に向いています。",
            source: {
              label: NAEBA_HOTEL,
              url: "https://www.princehotels.co.jp/naeba/",
            },
          },
        ],
      },
      {
        kind: "access",
        points: [
          {
            title: "越後湯沢駅から宿泊者専用の無料送迎バス",
            text: "JR越後湯沢駅の東口と苗場プリンスホテルのあいだを、宿泊者専用のバスが走っています（所要時間は約40分・予約制）。駅を出る便はWebで事前に予約し、ホテルを出る便はホテルのベルカウンターで予約します。新幹線で行く人は、車や雪道の運転なしで着けます。",
            source: {
              label: `${NAEBA_HOTEL}（冬期シーズン 宿泊者専用バス）`,
              url: "https://www.princehotels.co.jp/naeba/informations/hotelguestbus_winter/",
            },
          },
        ],
      },
      {
        kind: "onsen",
        points: [
          {
            title: "ホテルの中に天然温泉が2か所",
            text: "「苗場の湯」（内風呂・サウナ）と、冬期の「火打の湯」（内風呂・露天風呂）があります。公式の施設案内で天然温泉と案内されています。滑ったあと、外に出ずに温泉に入れます。",
            source: {
              label: `${NAEBA_HOTEL}（施設案内）`,
              url: "https://www.princehotels.co.jp/naeba/facility/",
            },
          },
        ],
      },
      {
        kind: "activity",
        points: [
          {
            title: "スノーモービル・雪遊びエリア・ゴンドラの観光乗車",
            text: "公式の「雪山で遊べるアクティビティ」で、スノーモービル体験、スノーATV（四輪バギー・事前予約制）、子ども向けの「わくわくファミリースノーランド」、屋内あそびホール、苗場ドラゴンドラの観光乗車などが案内されています。滑らない家族や、滑らない日がある連泊でも過ごせます。",
            source: {
              label: `${NAEBA_HOTEL}（雪山で遊べるアクティビティ）`,
              url: "https://www.princehotels.co.jp/naeba/snowactivity/",
            },
          },
        ],
      },
      {
        kind: "food",
        points: [
          {
            title: "ホテルの中にレストランと売店",
            text: "ブッフェの「レストラン アゼリア」などのレストラン・バーと、売店、冬季限定のスポーツショップがホテルの中にあります。夕食のために車で出かける必要がありません。営業する店と時間は日によって変わるので、公式の営業予定で確かめてください。",
            source: {
              label: `${NAEBA_HOTEL}（レストラン・バー）`,
              url: "https://www.princehotels.co.jp/naeba/restaurant/",
            },
          },
        ],
      },
    ],
    checkedAt: "2026-12-21",
  },
  {
    resortId: "nozawa",
    titleTail: "温泉街の宿・無料シャトル・日帰り温泉",
    summary:
      "野沢温泉は、温泉街の宿に泊まって無料のシャトルバスでゲレンデへ通う泊まり方が基本です。宿で買える宿泊者割引のリフト券があり、滑ったあとは日帰り温泉施設のスパリーナにも入れます。",
    sections: [
      {
        kind: "plan",
        points: [
          {
            title: "宿で買える宿泊者割引のリフト券",
            text: "野沢温泉マウンテンリゾート観光局に加盟している宿泊施設で、宿泊者向けの割引リフト券を買えます。取り扱いのない宿もあるので、予約のときに宿へ確かめてください。",
            source: {
              label: "野沢温泉スキー場 公式サイト（特別料金・割引チケット）",
              url: "https://nozawaski.com/winter/lift_price/specialseason/",
            },
          },
        ],
      },
      {
        kind: "access",
        points: [
          {
            title: "村内とスキー場を結ぶ無料シャトルバス",
            text: "温泉街や駐車場とスキー場のあいだを、無料のシャトルバスが回っています（今季の運行は2026年12月12日〜2027年3月28日）。バスがいまどこを走っているかを公式サイトで確かめられるので、宿を出る時間を決めやすいです。",
            source: {
              label:
                "野沢温泉スキー場 公式サイト（村内からスキー場までの無料シャトルバス）",
              url: "https://nozawaski.com/winter/access/bus/",
            },
          },
        ],
      },
      {
        kind: "onsen",
        points: [
          {
            title: "日帰り温泉施設「スパリーナ」",
            text: "水着で入る大露天風呂、源泉かけ流しの展望露天風呂、男女別の内風呂とサウナがある温泉施設です。レストランと売店、仮眠ができる休憩室もあります。",
            source: {
              label: "野沢温泉スキー場 公式サイト（日帰り温泉施設 スパリーナ）",
              url: "https://nozawaski.com/spa/",
            },
          },
        ],
      },
      {
        kind: "activity",
        points: [
          {
            title: "スノーシュー・ジップライン・雪上バイク",
            text: "公式のスノーアクティビティとして、スノーシューイング、ジップ・スカイライド、e-スノーバイクが案内されています。子ども向けのキッズパークもあり、滑らない日や滑らない家族がいる旅行でも過ごせます。",
            source: {
              label: "野沢温泉スキー場 公式サイト（スノーアクティビティ）",
              url: "https://nozawaski.com/winter/facilities/activity/",
            },
          },
        ],
      },
      {
        kind: "food",
        points: [
          {
            title: "スキー場内のレストラン",
            text: "ゲレンデの中にあるレストランは、公式サイトの「スキー場内レストラン」で一覧できます。スパリーナのレストラン「シャンテル」では、野沢菜を使ったメニューが案内されています。",
            source: {
              label: "野沢温泉スキー場 公式サイト（スキー場内レストラン）",
              url: "https://nozawaski.com/restaurant/",
            },
          },
        ],
      },
    ],
    checkedAt: "2026-12-21",
  },
  {
    resortId: "goryu",
    titleTail: "仮眠スペース・温泉・シャトルバス",
    summary:
      "白馬五竜は、ベースセンターのエスカルプラザに夜間の仮眠スペースと日帰り温泉があり、前の夜に着いて朝いちばんから滑る行き方ができます。白馬村内の宿からは、HAKUBA VALLEY のシャトルバスで通えます。",
    sections: [
      {
        kind: "pre",
        points: [
          {
            title: "エスカルプラザの夜間仮眠オープンスペース",
            text: "ベースセンターのエスカルプラザに、夜間に仮眠できるオープンスペースがあります。車で来る人は、第3駐車場（P3）の決められた場所に停めるよう案内されています。使える時間や決まりは公式の案内で確かめてください。",
            source: {
              label: "エイブル白馬五竜 公式サイト（夜間仮眠オープンスペース）",
              url: "https://www.hakubagoryu.jp/facilities/escal-plaza/night-time-resting-hall/",
            },
          },
        ],
      },
      {
        kind: "access",
        points: [
          {
            title: "白馬村内の宿からはシャトルバス",
            text: "白馬村内を走る HAKUBA VALLEY シャトルで通えます。乗り場と時刻、運賃は公式のアクセス案内で確かめてください。",
            source: {
              label: "エイブル白馬五竜 公式サイト（交通アクセス）",
              url: "https://www.hakubagoryu.jp/getting-here/",
            },
          },
        ],
      },
      {
        kind: "onsen",
        points: [
          {
            title: "ベースセンターの中の日帰り温泉「竜神の湯」",
            text: "エスカルプラザの地下1階に、日帰りで入れる白馬姫川温泉「竜神の湯」があります。滑り終わってすぐ、同じ建物の中で温泉に入れます。",
            source: {
              label: "エイブル白馬五竜 公式サイト（白馬姫川温泉 竜神の湯）",
              url: "https://www.hakubagoryu.jp/facilities/escal-plaza/hotsprings-onsen/",
            },
          },
        ],
      },
      {
        kind: "activity",
        points: [
          {
            title: "ナイター・サンライズ営業とキッズスノーエリア",
            text: "夜のナイター営業と、朝早くのサンライズ営業が公式で案内されています。泊まりなら、日帰りでは滑りにくい時間帯も滑れます。子ども向けのキッズスノーエリアもあります。",
            source: {
              label: "エイブル白馬五竜 公式サイト（ナイター営業）",
              url: "https://www.hakubagoryu.jp/ski/gelande/night-skiing/",
            },
          },
        ],
      },
      {
        kind: "food",
        points: [
          {
            title: "山頂とベースのレストラン",
            text: "山頂のレストラン「ALPS360」のほか、エスカルプラザといいもりベースセンターにレストラン・カフェがあります。",
            source: {
              label: "エイブル白馬五竜 公式サイト（山頂レストランALPS360）",
              url: "https://www.hakubagoryu.jp/facilities/restaurants-and-cafes/category/alps360/",
            },
          },
        ],
      },
    ],
    checkedAt: "2026-12-21",
  },
  {
    resortId: "oze-iwakura",
    titleTail: "ゲレンデ近くの宿・天然温泉",
    summary:
      "尾瀬岩鞍は、スキー場の公式サイトが案内する尾瀬岩鞍リゾートホテルと、ゲレンデの近くに点在する旅館・ペンション・ロッジに泊まれます。ホテルには源泉「市山の湯」の天然温泉があり、日帰りでも入れます。",
    sections: [
      {
        kind: "lodging",
        points: [
          {
            title: "尾瀬岩鞍リゾートホテル",
            text: "スキー場の公式サイトで案内されているリゾートホテルです。源泉から引いた温泉があり、宿泊のほか日帰り温泉としても使えます。",
            source: {
              label: "尾瀬岩鞍リゾートホテル 公式サイト",
              url: "https://www.oze-iwakura.co.jp/hotel/",
            },
          },
          {
            title: "ゲレンデ近くの旅館・ペンション・ロッジ",
            text: "スキー場の周りには、岩鞍高原旅館組合に加盟する旅館・ペンション・ロッジが多数あります。公式サイトで「ゲレンデに近く、アットホームなおもてなしが自慢の宿」と紹介されています。",
            source: {
              label: "ホワイトワールド尾瀬岩鞍 公式サイト（岩鞍高原旅館組合）",
              url: "https://www.oze-iwakura.co.jp/ski/stay/",
            },
          },
        ],
      },
      {
        kind: "onsen",
        points: [
          {
            title: "源泉「市山の湯」の天然温泉",
            text: "尾瀬岩鞍リゾートホテルの温泉は、片品 土出温泉の源泉「市山の湯」を引いた天然温泉です。天然温泉の風呂とサウナ、水風呂があります。泊まらない人も日帰りで入れます。",
            source: {
              label: "尾瀬岩鞍リゾートホテル 公式サイト（温泉）",
              url: "https://www.oze-iwakura.co.jp/hotel/hotspring/",
            },
          },
        ],
      },
      {
        kind: "food",
        points: [
          {
            title: "ゲレンデのレストラン",
            text: "ゲレンデの中のレストランは、公式サイトのスロープガイドで一覧できます。",
            source: {
              label: "ホワイトワールド尾瀬岩鞍 公式サイト（レストラン）",
              url: "https://www.oze-iwakura.co.jp/ski/slopeguide/restaurant/",
            },
          },
        ],
      },
    ],
    checkedAt: "2026-12-21",
  },
];

export function stayGuideFor(resortId: string): StayGuide | undefined {
  return STAY_GUIDES.find((g) => g.resortId === resortId);
}

const FEATURE_LABEL: Partial<Record<StaySectionKind, string>> = {
  lodging: "ゲレンデ近くの宿",
  plan: "宿泊者向けリフト券",
  access: "バスで行ける",
  pre: "仮眠スペース",
  onsen: "温泉",
  activity: "滑る以外の楽しみ",
};

/** 一覧に出す、そのスキー場の泊まり方の特徴（載せている区分から作る） */
export function stayFeatures(g: StayGuide): string[] {
  return g.sections.flatMap((s) => FEATURE_LABEL[s.kind] ?? []);
}

/** ほかのスキー場の宿泊ガイド（同じ県のものを先に） */
export function otherStayGuides(
  resortId: string,
  prefOf: (id: string) => string | undefined,
): StayGuide[] {
  const pref = prefOf(resortId);
  const rest = STAY_GUIDES.filter((g) => g.resortId !== resortId);
  return [
    ...rest.filter((g) => prefOf(g.resortId) === pref),
    ...rest.filter((g) => prefOf(g.resortId) !== pref),
  ];
}
