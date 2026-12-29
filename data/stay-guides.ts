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
  sections: {
    kind: StaySectionKind;
    points: StayPoint[];
    /** 一覧に出す特徴の言葉。区分ごとの決まった言葉（FEATURE_LABEL）が合わないときだけ入れる */
    feature?: string;
  }[];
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
  {
    resortId: "happo",
    titleTail: "宿の探し方・無料シャトル・温泉",
    summary:
      "白馬八方尾根は、スキー場の公式サイトに宿泊施設の案内があり、白馬村内の宿から無料のシャトルバスで通えます。公式サイトでは白馬八方温泉も案内されています。",
    sections: [
      {
        kind: "lodging",
        points: [
          {
            title: "公式サイトの宿泊施設案内",
            text: "スキー場の公式サイトに、ホテルやペンションなどの宿泊施設の案内ページがあります。宿の名前から、それぞれの宿のページへ進めます。",
            source: {
              label: "白馬八方尾根スキー場 公式サイト（宿泊施設案内）",
              url: "https://www.happo-one.jp/association/accommodation/",
            },
          },
        ],
      },
      {
        kind: "access",
        points: [
          {
            title: "白馬村内を走る無料シャトルバス",
            text: "八方・岩岳・栂池を結ぶ無料のシャトルバスが、白馬村内を走っています（今季は2026年12月18日〜2027年3月28日。スキー場を利用する人が対象）。土日祝は第3駐車場と八方バスターミナルからも乗れます。",
            source: {
              label: "白馬八方尾根スキー場 公式サイト（シャトルバス）",
              url: "https://www.happo-one.jp/access/shuttle-bus/",
            },
          },
        ],
      },
      {
        kind: "onsen",
        points: [
          {
            title: "白馬八方温泉",
            text: "スキー場の公式サイトから、白馬八方温泉の公式サイトが案内されています。入れる施設と場所は、白馬八方温泉のサイトで確かめてください。",
            source: {
              label: "白馬八方尾根スキー場 公式サイト",
              url: "https://www.happo-one.jp/",
            },
          },
        ],
      },
      {
        kind: "food",
        points: [
          {
            title: "ゲレンデのレストランと周辺の飲食店",
            text: "ゲレンデのレストラン・ショップと、周辺の飲食店の紹介ページが公式サイトにあります。",
            source: {
              label: "白馬八方尾根スキー場 公式サイト（飲食店紹介）",
              url: "https://www.happo-one.jp/diner",
            },
          },
        ],
      },
    ],
    checkedAt: "2026-12-21",
  },
  {
    resortId: "kusatsu",
    titleTail: "温泉街の宿・無料シャトル・ゴンドラ",
    summary:
      "草津温泉スキー場は、草津温泉の温泉街に泊まって、バスターミナルからの無料シャトルバスで通えます。ゴンドラやジップラインなど、滑らない人が楽しめるアクティビティもあります。",
    sections: [
      {
        kind: "lodging",
        points: [
          {
            title: "草津温泉の宿",
            text: "スキー場の公式サイトから、草津温泉の宿泊情報のサイトが案内されています。温泉街の宿を探すときの入口になります。",
            source: {
              label: "草津温泉スキー場 公式サイト",
              url: "https://www.932-onsen.com/winter/",
            },
          },
        ],
      },
      {
        kind: "access",
        points: [
          {
            title: "草津温泉バスターミナルから無料シャトルバス",
            text: "草津温泉バスターミナルとスキー場のあいだを、無料のシャトルバスが走っています（今季は2026年12月18日〜2027年4月4日）。温泉街に泊まれば、車を出さずに通えます。",
            source: {
              label:
                "草津温泉スキー場 公式サイト（無料シャトルバスのお知らせ）",
              url: "https://www.932-onsen.com/winter/news/310.php",
            },
          },
        ],
      },
      {
        kind: "activity",
        points: [
          {
            title: "ゴンドラ・ジップライン・空中ブランコ",
            text: "山頂まで上がる「パルスゴンドラ天狗」、ワイヤーで滑空する「バンジップ天狗」、「SKY SWING」、子ども向けのキッズパークが公式で案内されています。ゴンドラの山頂からは草津の温泉街を見渡せます。",
            source: {
              label: "草津温泉スキー場 公式サイト（アクティビティ情報）",
              url: "https://www.932-onsen.com/winter/activity/",
            },
          },
        ],
      },
      {
        kind: "food",
        points: [
          {
            title: "スキー場のレストラン",
            text: "スキー場の中のレストランは、公式サイトのグルメのページで確かめられます。",
            source: {
              label: "草津温泉スキー場 公式サイト（グルメ）",
              url: "https://www.932-onsen.com/winter/restaurant/",
            },
          },
        ],
      },
    ],
    checkedAt: "2026-12-21",
  },
  {
    resortId: "manza",
    titleTail: "ゲレンデ直結のホテル・にごり湯の温泉",
    summary:
      "万座温泉は、ゲレンデに直結する万座プリンスホテルと、4種類の源泉がある万座高原ホテルに泊まれます。標高1,800mの乳白色の温泉が、泊まりで行くいちばんの理由になります。",
    sections: [
      {
        kind: "lodging",
        points: [
          {
            title: "万座プリンスホテル（ゲレンデ直結）",
            text: "スキー場の公式サイトで「ゲレンデまで徒歩0分！ゲレンデ直結！」と案内されているホテルです。部屋を出てすぐ滑れます。",
            source: {
              label: "万座温泉スキー場 公式サイト",
              url: "https://www.princehotels.co.jp/ski/manza/winter/",
            },
          },
          {
            title: "万座高原ホテル",
            text: "泉質も湯の色も違う4種類の源泉を使った露天風呂があるホテルです。スキー場の公式サイトで、万座プリンスホテルと並んで案内されています。",
            source: {
              label: "万座高原ホテル 公式サイト",
              url: "https://www.princehotels.co.jp/manza-kogen/",
            },
          },
        ],
      },
      {
        kind: "onsen",
        points: [
          {
            title: "標高1,800mの乳白色の温泉",
            text: "万座プリンスホテルには、乳白色の温泉と、景色のよい露天風呂、貸切温泉があります。万座プリンスホテルに泊まる人は、万座高原ホテルの温泉にも無料で入れます。万座高原ホテルは、8つの湯船に4つの源泉を使っています。",
            source: {
              label: "万座プリンスホテル 公式サイト",
              url: "https://www.princehotels.co.jp/manza/",
            },
          },
        ],
      },
      {
        kind: "activity",
        points: [
          {
            title: "星空観賞会とキッズパーク",
            text: "万座高原ホテルでは、泊まる人を対象にした星空観賞会が案内されています。スキー場にはキッズパークがあります。",
            source: {
              label: "万座高原ホテル 公式サイト",
              url: "https://www.princehotels.co.jp/manza-kogen/",
            },
          },
        ],
      },
    ],
    checkedAt: "2026-12-21",
  },
  {
    resortId: "karuizawa-prince",
    titleTail: "徒歩圏内のホテル・温泉・ショッピングプラザ",
    summary:
      "軽井沢プリンスホテルスキー場は、ゲレンデまで歩ける範囲にプリンスのホテルがあります。同じ敷地に軽井沢・プリンスショッピングプラザがあり、滑る日と買い物の日を分ける泊まり方ができます。",
    sections: [
      {
        kind: "lodging",
        points: [
          {
            title: "ゲレンデまで徒歩圏内のホテル",
            text: "スキー場の公式サイトで、プリンスグランドリゾート軽井沢のホテルが「ゲレンデまでは徒歩圏内」と案内されています。軽井沢プリンスホテルなど、同じリゾートの中のホテルに泊まれます。",
            source: {
              label: "軽井沢プリンスホテルスキー場 公式サイト",
              url: "https://www.princehotels.co.jp/ski/karuizawa/winter/",
            },
          },
        ],
      },
      {
        kind: "onsen",
        points: [
          {
            title: "軽井沢千ヶ滝温泉と、温泉めぐりの入浴チケット",
            text: "スキー場の公式サイトから、軽井沢千ヶ滝温泉が案内されています。リゾートの公式サイトには、軽井沢エリアの温泉をめぐれる入浴チケットが付くプランの案内があります。",
            source: {
              label: "プリンスグランドリゾート軽井沢 公式サイト",
              url: "https://www.princehotels.co.jp/karuizawa-area/",
            },
          },
        ],
      },
      {
        kind: "activity",
        points: [
          {
            title: "軽井沢・プリンスショッピングプラザ",
            text: "同じリゾートの中に、軽井沢・プリンスショッピングプラザがあります。滑らない家族がいるときや、滑らない日の過ごし方になります。",
            source: {
              label: "プリンスグランドリゾート軽井沢 公式サイト",
              url: "https://www.princehotels.co.jp/karuizawa-area/",
            },
          },
        ],
      },
    ],
    checkedAt: "2026-12-21",
  },
  {
    resortId: "kagura",
    titleTail: "山の上の和田小屋・みつまたの宿・苗場からのバス",
    summary:
      "かぐらは、ゲレンデの中にある和田小屋、ふもとのみつまた周辺の宿、苗場プリンスホテルの3つから泊まる場所を選べます。苗場プリンスホテルからは路線バスと急行バスで行き来できます。",
    sections: [
      {
        kind: "lodging",
        points: [
          {
            title: "和田小屋（ゲレンデの中の山小屋）",
            text: "スキー場の公式サイトに、和田小屋の宿泊の案内があります。冬期の宿泊は予約制です。山の上に泊まるので、朝いちばんから滑れます。",
            source: {
              label: "かぐらスキー場 公式サイト（宿泊施設）",
              url: "https://www.princehotels.co.jp/ski/kagura/winter/stay/",
            },
          },
          {
            title: "みつまた周辺の宿",
            text: "「スキー場近隣の宿泊施設」として、かぐら・みつまた観光協会と、みつまた旅館組合が公式サイトで案内されています。みつまたステーションの近くで宿を探すときの入口になります。",
            source: {
              label: "かぐらスキー場 公式サイト（宿泊施設）",
              url: "https://www.princehotels.co.jp/ski/kagura/winter/stay/",
            },
          },
        ],
      },
      {
        kind: "access",
        points: [
          {
            title: "苗場プリンスホテルからバスで行き来",
            text: "公式サイトで「苗場プリンスホテルからは、路線バス・急行バスで行き来が可能」と案内されています。苗場に泊まって、かぐらを滑る日を作れます。",
            source: {
              label: "かぐらスキー場 公式サイト（宿泊施設）",
              url: "https://www.princehotels.co.jp/ski/kagura/winter/stay/",
            },
          },
        ],
      },
      {
        kind: "onsen",
        points: [
          {
            title: "道の駅みつまたの隣の温浴施設",
            text: "スキー場の公式サイトで、国道17号の道の駅みつまたと、その隣の温浴施設が案内されています。みつまたステーションから帰る前に立ち寄れます。",
            source: {
              label: "かぐらスキー場 公式サイト",
              url: "https://www.princehotels.co.jp/ski/kagura/winter/",
            },
          },
        ],
      },
    ],
    checkedAt: "2026-12-21",
  },
  {
    resortId: "kurumayama",
    titleTail: "スキー場に近い宿・温泉・上野からの直行バス",
    summary:
      "車山高原は、リフト乗り場まで歩ける小さな宿と、巡回バスで通うスキー場直営のスカイパークホテルから、泊まる場所を選べます。直営ホテルにはリフト券付きのプランがあり、上野からの直行バスはホテルまで行きます。",
    sections: [
      {
        kind: "lodging",
        points: [
          {
            title: "リフト乗り場のすぐ近く（ネーベルハウゼ）",
            text: "観光協会の宿の紹介で「ゲレンデ（リフト乗り場）に一番近い宿泊施設」と案内されています。バス停の裏から宿へ下りる階段があり、玄関まで1分です。大浴場はなく、客室のお風呂を使います。",
            source: {
              label: "車山高原観光協会 公式サイト（ネーベルハウゼ）",
              url: "https://kurumayama.com/tourism/hotellist/67",
            },
          },
          {
            title: "リフト乗り場まで徒歩3分の温泉付きの宿（ホテルローザンヌ）",
            text: "全10室の小さな宿で、リフト乗り場まで約200m、歩いて3分です。天然温泉の貸切風呂と、スキー用のチューンナップルームがあります。",
            source: {
              label: "ホテルローザンヌ 公式サイト",
              url: "https://www.kurumayama-hotel.com/",
            },
          },
          {
            title: "スキー場の直営ホテル（車山高原スカイパークホテル）",
            text: "ゲレンデまで車で約5分の場所にあり、スキー場とのあいだを巡回バスが走っています。部屋を出てすぐには滑れませんが、リフト券付きのプランと駅からの無料送迎があります。",
            source: {
              label: "車山高原スカイパークホテル 公式サイト",
              url: "https://www.sph.jp/",
            },
          },
          {
            title: "ペンションやロッジから探す",
            text: "観光協会の宿一覧に、車山高原のペンション、リゾートイン、ホテル・ロッジが24件載っています（2026年12月時点）。ゲレンデまでの距離は宿によって違うので、予約の前に確かめてください。",
            source: {
              label: "車山高原観光協会 公式サイト（おすすめ宿一覧）",
              url: "https://kurumayama.com/tourism/hotellist/",
            },
          },
        ],
      },
      {
        kind: "plan",
        points: [
          {
            title: "リフト1日券・2日券が付く宿泊プラン",
            text: "スカイパークホテルに、リフトの1日券か2日券を選べる宿泊プランがあります。30日前までに予約すると、リフト1日券付きのプランが安くなる早割もあります。",
            source: {
              label: "車山高原スカイパークホテル 公式サイト",
              url: "https://www.sph.jp/",
            },
          },
          {
            title: "公式サイトの予約でリフト券が10%引き",
            text: "スカイパークホテルの冬の基本プランは、公式サイトから予約すると、リフト券の10%引き、温水プールの無料券、星空観測会のチケットが付きます。",
            source: {
              label: "車山高原スカイパークホテル 公式サイト",
              url: "https://www.sph.jp/",
            },
          },
        ],
      },
      {
        kind: "access",
        points: [
          {
            title: "上野からの直行バスがホテルまで行く",
            text: "上野から乗り換えなしの直行バスが、スキー場を通ってスカイパークホテルまで行きます（2027年3月28日までの金土日祝と年末年始）。片道ずつ買えるので、次の日以降の運行日に帰れます。帰りの便はスキー場のバス停から出ます。Webで3日前までの予約制で、予約が10名に満たない便は運休です。乗り場は、京成上野駅のそばの上野公園前交番の前です。",
            source: {
              label: "車山高原SKYPARKスキー場 公式サイト（上野からの直行バス）",
              url: "https://winter.kurumayama-skypark.com/access-ueno/",
            },
          },
          {
            title: "茅野駅・佐久平駅から宿泊者の無料送迎バス",
            text: "スカイパークホテルに個人で泊まる人は、JR茅野駅とJR佐久平駅からの無料送迎バスに乗れます（2026年12月〜2027年3月）。使えるのはチェックインの日とチェックアウトの日だけで、前の日までに予約します。定員になると締め切られます。",
            source: {
              label: "車山高原スカイパークホテル 公式サイト（交通案内）",
              url: "https://www.sph.jp/access/",
            },
          },
          {
            title: "ホテルとゲレンデを結ぶ巡回バス",
            text: "スカイパークホテルとスキー場のあいだを巡回バスが走っています（2026年12月12日〜2027年3月28日）。昼前後の便は予約が必要なので、早めに切り上げたい日は先にホテルへ連絡してください。",
            source: {
              label: "車山高原スカイパークホテル 公式サイト（交通案内）",
              url: "https://www.sph.jp/access/",
            },
          },
          {
            title: "ほかの宿に泊まるなら茅野駅から路線バス",
            text: "JR茅野駅から諏訪バスの車山高原行きに乗り、「車山高原」で降ります。約60分です。",
            source: {
              label: "車山高原SKYPARKスキー場 公式サイト（アクセス）",
              url: "https://winter.kurumayama-skypark.com/access",
            },
          },
        ],
      },
      {
        kind: "pre",
        feature: "車中泊できる駐車場",
        points: [
          {
            title: "第2駐車場の車中泊（申込制・有料）",
            text: "スキー場の第2駐車場で車中泊ができます。先に公式サイトのフォームから申し込み、利用料は当日、スカイプラザ1階のインフォメーションで払います。フォームで選べるチェックインの時間には限りがあるので、夜遅くに着く人は先にスキー場へ確かめてください。",
            source: {
              label:
                "車山高原SKYPARKスキー場 公式サイト（第2駐車場 車中泊申込み）",
              url: "https://winter.kurumayama-skypark.com/shachuhaku-form",
            },
          },
        ],
      },
      {
        kind: "onsen",
        points: [
          {
            title: "ホテルローザンヌの貸切の天然温泉",
            text: "芹が沢温泉の湯を使った貸切風呂が2つあります。部屋ごとの貸切で、入る時間はチェックインのときに決めます。",
            source: {
              label: "ホテルローザンヌ 公式サイト（貸切風呂・温泉）",
              url: "https://www.kurumayama-hotel.com/bath.html",
            },
          },
          {
            title: "オーベルジュ ボヌールの温泉ジャグジー",
            text: "芹ケ沢温泉から引いた天然温泉の、約12畳の広いジャグジーがある宿です。夕食は本格フレンチです。",
            source: {
              label: "車山高原観光協会 公式サイト（オーベルジュ ボヌール）",
              url: "https://kurumayama.com/tourism/hotellist/54",
            },
          },
          {
            title: "スカイパークホテルの露天風呂「びゅう湯」",
            text: "蓼科から八ヶ岳へ続く山並みを見渡せる露天風呂と、サウナ付きの大浴場があります。お湯は湧き水の「天狗水」で、公式の案内に温泉とは書かれていません。温泉に入りたい人は、上の2軒が候補になります。",
            source: {
              label: "車山高原スカイパークホテル 公式サイト（絶景の湯）",
              url: "https://www.sph.jp/bath/",
            },
          },
        ],
      },
      {
        kind: "activity",
        points: [
          {
            title: "スカイパークホテルの星空ナイトツアー",
            text: "泊まる人だけが参加できるツアーです。送迎バスで星の見える場所へ行き、ガイドが星座を解説します。予約はできず、泊まる日にフロントで整理券を受け取ります。星が見えない天気の日は、室内のセミナーに変わります。",
            source: {
              label:
                "車山高原スカイパークホテル 公式サイト（星空ナイトツアー）",
              url: "https://www.sph.jp/hoshizora/",
            },
          },
          {
            title: "スノーシューのツアーとレンタル",
            text: "スキー場の裏手に広がる雪原を歩くツアーが、半日コースと1日コースで案内されています。スノーシューだけを借りることもできます。",
            source: {
              label: "車山高原SKYPARKスキー場 公式サイト（スノーシュー）",
              url: "https://winter.kurumayama-skypark.com/snowshoe",
            },
          },
          {
            title: "子どものそり遊び「アドベンチャーランド」",
            text: "ファミリーゲレンデの下に、そりやチュービングで遊べる子ども向けのエリアがあります。雪の状況で営業が変わるので、行く日の営業を公式サイトで確かめてください。",
            source: {
              label:
                "車山高原SKYPARKスキー場 公式サイト（アドベンチャーランド）",
              url: "https://winter.kurumayama-skypark.com/kidspark",
            },
          },
        ],
      },
      {
        kind: "food",
        points: [
          {
            title: "スカイパークホテルの夕食・朝食バイキング",
            text: "レストラン「YOHO」の夕食と朝食は、和洋中のバイキングです。夕食は予約制です。フランス料理、鉄板焼き、中華のコースが付くプランもあります。",
            source: {
              label: "車山高原スカイパークホテル 公式サイト",
              url: "https://www.sph.jp/",
            },
          },
          {
            title: "ゲレンデのレストラン",
            text: "スカイプラザ2階のメインレストランでは、信州名物の山賊焼きを食べられます。リフト「スカイライナー」の終点には「TOP'S360°」があります。",
            source: {
              label: "車山高原SKYPARKスキー場 公式サイト（レストラン）",
              url: "https://winter.kurumayama-skypark.com/restaurant",
            },
          },
        ],
      },
    ],
    checkedAt: "2026-12-29",
  },
  {
    resortId: "tsugaike",
    titleTail: "栂池高原のゲレンデ前の宿・温泉・割引リフト券",
    summary:
      "栂池高原は、玄関を出てすぐ滑れる宿と、ゴンドラ乗り場まで歩ける宿から選べます。泊まる人だけが安く買えるリフト券を用意している宿や、天然温泉のあるホテルがあります。長野駅からは特急バスで行けます。",
    sections: [
      {
        kind: "lodging",
        points: [
          {
            title: "鐘の鳴る丘ゲレンデの目の前（ひらた）",
            text: "鐘の鳴る丘ゲレンデの前にある小さな民宿です。玄関前でスキーを履くと、すぐそこがリフト乗り場です。雪の日も安心な屋内駐車場と、ブーツの乾燥室があります。",
            source: {
              label: "ひらた 公式サイト",
              url: "https://www.t-hirata.com/",
            },
          },
          {
            title: "部屋とゲレンデを行き来できるホテル（白馬ベルグハウス）",
            text: "公式サイトで「ゲレンデまで0m」と案内されているホテルです。滑っている途中で部屋に戻って休めます。宿ではリフト券を売っていないので、先にスキー場の公式サイトで買っておくとスムーズです。",
            source: {
              label: "ホテル白馬ベルグハウス 公式サイト",
              url: "https://www.tsugaike.jp/",
            },
          },
          {
            title: "親の原ゲレンデに出やすい宿（ゲレンデイン幸雪）",
            text: "玄関を出るとゲレンデで、乾燥室とロッカーからもすぐに出られます。チェックインの前でも、朝7時から館内に入って着替えられます。",
            source: {
              label: "ゲレンデイン幸雪 公式サイト（施設）",
              url: "https://www.kohsetsu.jp/shisetsu.html",
            },
          },
          {
            title: "ゴンドラ乗り場まで歩いて約2分（ホテルサンプラザ栂池）",
            text: "親の原ゲレンデまで約1分、バスターミナルまで約5分で歩けるので、車なしで行く人にも便利です。館内に温泉があります。12月〜3月末は夕食付きのプランがないので、夕食は外で食べます。",
            source: {
              label: "ホテルサンプラザ栂池 公式サイト",
              url: "https://sptsugaike.com/",
            },
          },
          {
            title: "ホテルやペンションから探す",
            text: "観光協会の宿一覧に、ホテル、ペンション、ロッジなどが56件載っています（2026年12月時点）。泊まる日と人数から空室も探せます。ゲレンデまでの距離は宿によって違うので、予約の前に確かめてください。",
            source: {
              label: "栂池高原観光協会 公式サイト（宿泊）",
              url: "https://www.tsugaike-resort.com/stay/",
            },
          },
        ],
      },
      {
        kind: "plan",
        points: [
          {
            title: "ひらたの宿泊者限定の割引リフト券",
            text: "泊まる人は、1日券と2日券を通常より安く買えます。1日と翌日の午前に使える1.5日券など、スキー場の窓口では売っていない券もあります。宿を予約するときに申し込み、現金で払います。",
            source: {
              label: "ひらた 公式サイト（宿泊者割引リフト料金）",
              url: "https://www.t-hirata.com/yadowari.html",
            },
          },
          {
            title: "ひよどり山荘の割引リフト券とリフト券付きパック",
            text: "鐘の鳴る丘ゲレンデまで歩いて30秒の宿です。泊まる人は1日券から2.5日券までを安く買えます（予約が必要）。リフト券付きのパックもあります。",
            source: {
              label: "ひよどり山荘 公式サイト",
              url: "https://www.hiyodorisansou.com/",
            },
          },
        ],
      },
      {
        kind: "access",
        feature: "無料シャトルバス",
        points: [
          {
            title: "長野駅から特急バスで約1時間25分〜1時間35分",
            text: "長野駅の東口から、アルピコ交通の特急バスが「栂池高原」まで行きます（2026年12月12日〜2027年3月26日）。栂池高原まで行く便はすべて予約制なので、新幹線の時間が決まったら先に予約してください。",
            source: {
              label: "アルピコ交通 公式サイト（長野-白馬線 冬ダイヤ）",
              url: "https://www.alpico.co.jp/traffic/express/nagano_hakuba/",
            },
          },
          {
            title: "白馬駅とバス停から宿泊者の無料送迎（白馬ベルグハウス）",
            text: "白馬ベルグハウスに泊まる人は、冬のあいだ、白馬駅と栂池のバス停から無料の送迎に乗れます。便の時刻は決まっていて、利用する2日前までに予約します。",
            source: {
              label: "ホテル白馬ベルグハウス 公式サイト",
              url: "https://www.tsugaike.jp/",
            },
          },
          {
            title: "八方・岩岳とを結ぶ無料シャトルバス",
            text: "栂池高原、白馬岩岳、白馬八方尾根を回る無料のシャトルバスがあります（2026年12月18日〜2027年3月28日）。乗れるのは、3つのスキー場のどれかを利用する当日だけです。栂池に泊まって別のスキー場へ行く日にも使えます。",
            source: {
              label: "つがいけマウンテンリゾート 公式サイト（アクセス）",
              url: "https://www.tsugaike.gr.jp/snow/access/",
            },
          },
          {
            title: "南小谷駅からのバスは朝の1便だけ",
            text: "JR大糸線の南小谷駅から栂池高原へ行く村営バスは、朝の1便だけです（2026年12月1日〜2027年3月31日）。昼や夕方に着く人は、長野駅からの特急バスのほうが便を選べます。",
            source: {
              label: "小谷村観光連盟 公式サイト（アクセス）",
              url: "https://info-otari.jp/acsess/",
            },
          },
        ],
      },
      {
        kind: "pre",
        feature: "24時間の無料駐車場",
        points: [
          {
            title: "第2駐車場は24時間・無料",
            text: "ゴンドラ乗り場まで約500mの第2駐車場は、24時間使えて無料です（200台）。キャンピングカーも停められます。夜に停めると、除雪のために車の移動を頼まれることがあります。車中泊ができるかは公式サイトに書かれていないので、泊まるつもりの人は先にスキー場へ確かめてください。",
            source: {
              label: "つがいけマウンテンリゾート 公式サイト（駐車場のご案内）",
              url: "https://www.tsugaike.gr.jp/snow/access/",
            },
          },
        ],
      },
      {
        kind: "onsen",
        points: [
          {
            title: "日帰りでも入れるホテルサンプラザ栂池の温泉",
            text: "ゴンドラ乗り場の近くで、泊まらなくても入れる温泉です。宿の貸切などで入れない日があり、受付の時間も変わるので、行く日に公式サイトで確かめてください。支払いは現金だけです。",
            source: {
              label: "ホテルサンプラザ栂池 公式サイト（日帰り入浴）",
              url: "https://sptsugaike.com/spa/dayuse.html",
            },
          },
          {
            title: "ホテル ベルハートの温泉大浴場",
            text: "鐘の鳴る丘ゲレンデまで歩いて30秒のホテルです。男女別の天然温泉の大浴場に、スチームサウナが付いています。",
            source: {
              label: "ホテル ベルハート 公式サイト（温泉・その他施設）",
              url: "https://www.tsugaike-bellheart.com/facility.php",
            },
          },
          {
            title: "丘の上ホテルの天然温泉",
            text: "スキー場のすぐ前にあるホテルで、内風呂の大浴場で白馬姫川温泉に入れます。露天風呂は改修中で使えません（2026年12月29日に確認）。冬は朝の入浴もありません。",
            source: {
              label: "栂池高原 丘の上ホテル 公式サイト（温泉）",
              url: "https://hpdsp.jp/okanouehotel/hot_spring",
            },
          },
        ],
      },
      {
        kind: "activity",
        points: [
          {
            title: "バギーやそりで遊べる「SNOW WOW!」",
            text: "5人乗りの四輪バギー、ハンドル付きのそり、雪の上を走るEスノーバイク、スノーモービルが引くそりのツアーなどがあります。スキーやスノーボードをしない人も楽しめます。",
            source: {
              label:
                "つがいけマウンテンリゾート 公式サイト（スノーアクティビティ）",
              url: "https://www.tsugaike.gr.jp/snow/activity/",
            },
          },
          {
            title: "親子の雪遊びは「かねなるスノーランド」",
            text: "70m四方の雪の広場に、50mの動く歩道とたくさんの遊具があります。営業は2026年12月28日〜2027年3月22日で、水曜日は休みです。",
            source: {
              label:
                "つがいけマウンテンリゾート 公式サイト（スノーアクティビティ）",
              url: "https://www.tsugaike.gr.jp/snow/activity/",
            },
          },
          {
            title: "つがいけ横丁の足湯",
            text: "ゴンドラ乗り場の近くの飲食店街「つがいけ横丁」に足湯があります。",
            source: {
              label: "つがいけマウンテンリゾート 公式サイト（施設紹介）",
              url: "https://www.tsugaike.gr.jp/snow/facility/",
            },
          },
        ],
      },
      {
        kind: "food",
        points: [
          {
            title: "ゴンドラ乗り場の近くの「つがいけ横丁」",
            text: "プルドポークバーガー、和牛串、ホットサンド、クラフトビールなどの店が集まっています。夕方まで開いている店もあり、滑り終わってから寄れます。",
            source: {
              label: "つがいけマウンテンリゾート 公式サイト（お食事・お土産）",
              url: "https://www.tsugaike.gr.jp/snow/shop/",
            },
          },
          {
            title: "ゲレンデの中のレストラン",
            text: "ゴンドラ中間駅の「雪の広場」に、ラーメン、オムライス、窯焼きピザ、バーガーキングなどがあります。山頂駅には「キッチン栂の森」があります。",
            source: {
              label: "つがいけマウンテンリゾート 公式サイト（お食事・お土産）",
              url: "https://www.tsugaike.gr.jp/snow/shop/",
            },
          },
          {
            title: "栂池高原の飲食店を探す",
            text: "夕食なしで泊まる人は、観光協会のサイトから店を探せます。居酒屋、そば、焼肉などの店が載っています。夜の営業は店ごとに確かめてください。",
            source: {
              label: "栂池高原観光協会 公式サイト",
              url: "https://www.tsugaike-resort.com/",
            },
          },
        ],
      },
    ],
    checkedAt: "2026-12-29",
  },
  {
    resortId: "houdaigi",
    titleTail: "宝台樹の民宿・スキー場の中の宿・無料バス",
    summary:
      "ほうだいぎ（宝台樹）は、スキー場の中にある新しい宿と、近くの民宿やペンションから選べます。リフト券を割引で買える民宿や、リフト券と道具が料金に含まれる宿があります。上毛高原駅と水上駅からは無料のシャトルバスで行けます。",
    sections: [
      {
        kind: "lodging",
        feature: "スキー場の中の宿",
        points: [
          {
            title: "スキー場の中の新しい宿（BUB RESORT Minakami）",
            text: "ほうだいぎスキー場の中に、2026年12月24日オープンと案内されている宿です。宿泊に食事、リフト券、道具とウェアのレンタル、体験が含まれるので、手持ちの道具が少ない家族でも行きやすい宿です。2027年夏のグランドオープンまでは部屋の数が限られ、大浴場のある棟などはこれから公開される予定です。使える施設は予約の前に確かめてください。",
            source: {
              label: "BUB RESORT Minakami 公式サイト",
              url: "https://bub-resort.com/minakami/hodaigi/",
            },
          },
          {
            title: "ゲレンデの途中で泊まれる（Earthboat）",
            text: "標高約1,000m、ゲレンデの中腹にある3名までの宿です。部屋ごとに薪サウナが付いています。12月〜3月末は宿までリフトで移動するので、荷物は少なめが安心です。公式サイトに食事の案内はなく、部屋にIHコンロと冷蔵庫があります。食事とリフトの時間は、予約のときに確かめてください。",
            source: {
              label: "Earthboat 公式サイト（みなかみ ほうだいぎ）",
              url: "https://earthboat.jp/minakami_hodaigi",
            },
          },
          {
            title: "第8クワッドリフトのすぐ横（シャレー・ラ・ネージュ）",
            text: "公式サイトで、スキー場は宿の目の前、第8クワッドリフトのすぐ横と案内されているペンションです。リフトが近いので、板を持って歩く距離を短くできます。",
            source: {
              label:
                "シャレー・ラ・ネージュ 公式サイト（スキー・スノーボード）",
              url: "https://la-neige.com/outdoor/ski.html",
            },
          },
          {
            title: "ゲレンデまで無料で送ってくれる民宿（吉野屋）",
            text: "スキー場まで車で約2〜3分の民宿で、冬はメインゲレンデまで無料で送迎しています。朝8時から駐車場、更衣室、荷物置き場を使えます。板やウェアを乾かせる乾燥室もあります。",
            source: {
              label: "民宿 吉野屋 公式サイト（よくある質問）",
              url: "https://e-yoshinoya.com/qa/",
            },
          },
          {
            title: "民宿・ロッジ・ペンションから探す",
            text: "宝台樹民宿組合のサイトに、民宿、ロッジ、ペンションが10軒載っています（2026年12月時点）。スキー場までの距離や送迎は宿によって違うので、予約の前に確かめてください。",
            source: {
              label: "宝台樹民宿組合 公式サイト",
              url: "https://houdaigi.com/",
            },
          },
        ],
      },
      {
        kind: "plan",
        points: [
          {
            title: "民宿 吉野屋の宿泊者向け割引リフト券「すべろーパック」",
            text: "吉野屋に泊まる人は、ほうだいぎの1日券を割引で買えます（2026-27シーズン）。割引の幅は、平日より土日祝のほうが大きめです。2日券はなく、滑る日ごとに1日券を買います。",
            source: {
              label: "民宿 吉野屋 公式サイト（プラン）",
              url: "https://e-yoshinoya.com/plan/",
            },
          },
          {
            title: "リフト券と道具が最初から付くBUB RESORT",
            text: "BUB RESORTは、すべてのプランにリフト券と、スキーの道具・ウェアのレンタルが付きます。ゴーグル、手袋、ニット帽も借りられ、スノーブーツだけは持っていきます。貸し出しの板はロングスキーのみです。",
            source: {
              label: "BUB RESORT Minakami 公式サイト",
              url: "https://bub-resort.com/minakami/hodaigi/",
            },
          },
        ],
      },
      {
        kind: "access",
        feature: "無料シャトルバス",
        points: [
          {
            title: "上毛高原駅・水上駅から無料シャトルバス",
            text: "上越新幹線の上毛高原駅から約1時間25分、水上駅から約45分です（2026年12月12日〜2027年3月28日の毎日）。1日2往復の日と1往復の日があり、1往復の日は予約が必要です。予約した人が優先ですが、席の保証はありません。",
            source: {
              label:
                "群馬みなかみほうだいぎスキー場 公式サイト（無料シャトルバス）",
              url: "https://hodaigi.jp/shuttle-bus/",
            },
          },
          {
            title: "ホテル松乃井に泊まって、シャトルバスで通う",
            text: "無料シャトルバスは、上牧駅、道の駅みなかみ水紀行館、ホテル松乃井にも停まります。松乃井に泊まれば、乗り換えなしでスキー場まで行けます。",
            source: {
              label:
                "群馬みなかみほうだいぎスキー場 公式サイト（無料シャトルバス）",
              url: "https://hodaigi.jp/shuttle-bus/",
            },
          },
          {
            title: "BUB RESORTは上毛高原駅から無料の送迎",
            text: "BUB RESORTに泊まる人は、上毛高原駅から無料の送迎に乗れます（約50分・予約制）。便の時刻は決まっているので、新幹線を取る前に確かめてください。",
            source: {
              label: "BUB RESORT Minakami 公式サイト",
              url: "https://bub-resort.com/minakami/hodaigi/",
            },
          },
          {
            title: "路線バスで行く民宿は、バス停まで迎えを頼める",
            text: "吉野屋は「宝川入口」か「上の原入口」のバス停まで迎えに来てくれます。水上駅と上毛高原駅への送迎はありません。バスの着く時刻を先に宿へ伝えてください。",
            source: {
              label: "民宿 吉野屋 公式サイト（よくある質問）",
              url: "https://e-yoshinoya.com/qa/",
            },
          },
          {
            title: "車は水上ICから約30分",
            text: "関越道の水上ICから19kmです。2WDでも4WDでも、スタッドレスタイヤを4本履いたうえで、チェーンも積んでいくよう案内されています。",
            source: {
              label: "群馬みなかみほうだいぎスキー場 公式サイト（アクセス）",
              url: "https://hodaigi.jp/access/",
            },
          },
        ],
      },
      {
        kind: "pre",
        feature: "早朝の駐車場",
        points: [
          {
            title: "朝6時より前に着いたら第5駐車場へ",
            text: "第1・第2駐車場は、係の人が誘導を始める朝6時まで閉まっています。それより早く着いた車は、第5駐車場に停めます。前の夜から停められるか、車中泊ができるかは公式サイトに書かれていないので、泊まるつもりの人は先にスキー場へ確かめてください。",
            source: {
              label: "群馬みなかみほうだいぎスキー場 公式サイト（アクセス）",
              url: "https://hodaigi.jp/access/",
            },
          },
        ],
      },
      {
        kind: "onsen",
        points: [
          {
            title: "大きな露天風呂に日帰りで入れる宝川温泉",
            text: "スキー場と同じ、みなかみ町藤原にある温泉です。日帰りの人は「宝川山荘」で受付をして、大きな露天風呂に入れます。露天風呂は男女とも専用の湯浴み着を着て入り、入浴料に借りる分が含まれています。夕方早くに受付が終わるので、早めに滑り終える日に向いています。日帰りの人の送迎はありません。",
            source: {
              label: "宝川温泉 汪泉閣 公式サイト（日帰り）",
              url: "https://www.takaragawa.com/daytrip/",
            },
          },
          {
            title: "温泉に泊まるなら宝川温泉 汪泉閣",
            text: "泊まる人は、上毛高原駅と水上駅から無料の送迎に乗れます（予約制）。スキー場への送迎は公式の案内にないので、車で行く人に向いています。",
            source: {
              label: "宝川温泉 汪泉閣 公式サイト（アクセス）",
              url: "https://www.takaragawa.com/access/",
            },
          },
        ],
      },
      {
        kind: "activity",
        points: [
          {
            title: "小さな子のそり遊びはキッズランド",
            text: "柵で囲まれた、小さな子ども専用のそりと雪遊びのエリアです。上までは専用のスノーエスカレーターで上がれます。リフトの1日券では入れないので、キッズランドの入場券を別に買います。",
            source: {
              label:
                "群馬みなかみほうだいぎスキー場 公式サイト（ゲレンデガイド）",
              url: "https://hodaigi.jp/gelande-guide/",
            },
          },
          {
            title: "親だけで滑りたい日の保育室",
            text: "スキー場の「スノーフェアリー保育室」で、1歳半から預かってもらえます（もっと小さい子は相談）。予約制で、開くのは土日が中心です。",
            source: {
              label:
                "群馬みなかみほうだいぎスキー場 公式サイト（レストラン・施設）",
              url: "https://hodaigi.jp/restaurant-facilities/",
            },
          },
          {
            title: "BUB RESORTに泊まる人の雪遊びと体験",
            text: "そり大会、雪合戦、だるまの絵付け、星空のナイトウォークなどの体験が宿泊に含まれます。リフトの営業が終わったあとのゲレンデは、泊まる人の貸切になります。",
            source: {
              label: "BUB RESORT Minakami 公式サイト",
              url: "https://bub-resort.com/minakami/hodaigi/",
            },
          },
        ],
      },
      {
        kind: "food",
        points: [
          {
            title: "ゲレンデの食堂とカレー、そば",
            text: "400席の「ほうだいぎ食堂」のほか、土日祝だけ開く「カレーハウス ほたか」、そばの「SUIGEN」（2027年1月2日から、水・木曜は休み）などがあります。標高1,400mの山頂にも小さな店があります。",
            source: {
              label:
                "群馬みなかみほうだいぎスキー場 公式サイト（レストラン・施設）",
              url: "https://hodaigi.jp/restaurant-facilities/",
            },
          },
          {
            title: "夕食がコース料理のシャレー・ラ・ネージュ",
            text: "定番のステーキに、魚料理やスープ、デザートが付くコースです。2泊目からはメニューが変わるので、連泊にも向いています。",
            source: {
              label: "シャレー・ラ・ネージュ 公式サイト（お料理）",
              url: "https://la-neige.com/dish.html",
            },
          },
          {
            title: "夕食が付かない宿もある（ペンション パル）",
            text: "ペンション パルは、今シーズンから朝食付きの宿になりました。夕食をどうするかは、予約の前に考えておくと安心です。",
            source: {
              label: "ペンション パル 公式サイト",
              url: "https://www.pension-pal.com/",
            },
          },
        ],
      },
    ],
    checkedAt: "2026-12-29",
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
  return g.sections.flatMap((s) => s.feature ?? FEATURE_LABEL[s.kind] ?? []);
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
