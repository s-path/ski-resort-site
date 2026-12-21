import type { IconName } from "@/components/Icons";

// スキー場ごとの「宿泊ガイド」（/resorts/<id>/stay）。
// - 載せるのは、スキー場・ホテル・施設の公式サイトで確かめたことだけ（出典のURLを必ず付ける）
// - 料金・営業時間は載せない（変わりやすいので、公式へのリンクで見てもらう）
// - ページを作るのは、下の6つの区分のうち3つ以上を公式で確かめられたスキー場だけ。
//   そろわないスキー場は入れない（中身の薄いページを作らないため）
// - 宿を1軒ずつ並べない。「どこに泊まると便利か」が分かる説明にして、宿さがしは楽天トラベルのボタンに任せる

export type StaySectionKind =
  | "lodging"
  | "plan"
  | "access"
  | "onsen"
  | "activity"
  | "food";

export const STAY_SECTIONS: Record<
  StaySectionKind,
  { heading: string; icon: IconName }
> = {
  lodging: { heading: "ゲレンデの近くに泊まれる宿", icon: "hotel" },
  plan: { heading: "宿泊する人向けのリフト券・プラン", icon: "ticket" },
  access: { heading: "宿までの行き方", icon: "bus" },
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
];

export function stayGuideFor(resortId: string): StayGuide | undefined {
  return STAY_GUIDES.find((g) => g.resortId === resortId);
}
