import { POSTPONED_TBD, sightseeingOnly } from "@/lib/opening-labels";
import { NO_VALUE, type Resort, type ResortStatus } from "@/lib/resort-types";
import { SNOW } from "./helpers";

const SHIGA_NAV = "https://skg.jcld.jp/app/shigakogen_navigator/#/ski/";
const SHIGA_LIFT = "https://shigakogen-ski.or.jp/lift/";

/** 志賀高原の各スキー場。全山共通リフト券で18スキー場を滑れる */
function shiga(o: {
  id: string;
  name: string;
  zone: string;
  nav?: number;
  lift?: string;
  url?: string;
  status: ResortStatus;
  openingDate?: string;
  openingLabel?: string;
  top?: string;
  tags?: string[];
  updatedAt?: string;
}): Resort {
  const links = [
    ...(o.nav
      ? [{ label: "志賀高原NAVIGATOR", url: `${SHIGA_NAV}${o.nav}` }]
      : []),
    ...(o.lift
      ? [{ label: "リフト運行状況", url: `${SHIGA_LIFT}${o.lift}/` }]
      : []),
  ];
  return {
    id: o.id,
    name: o.name,
    prefecture: "長野",
    areaKey: "shiga",
    areaLabel: `志賀高原・${o.zone}`,
    status: o.status,
    openingDate: o.openingDate,
    openingLabel: o.openingLabel,
    stats: [
      SNOW,
      { label: "エリア", value: o.zone },
      { label: "共通リフト券", value: "18スキー場" },
      { label: "最高地点", value: o.top ?? NO_VALUE },
    ],
    tags: [...(o.tags ?? []), "志賀高原全山共通券"],
    url: o.url,
    links: links.length > 0 ? links : undefined,
    group: "志賀高原",
    updatedAt: o.updatedAt,
  };
}

// 志賀高原の中央エリアのうち、一の瀬ファミリー・高天ヶ原（12/5〜）以外は 12/19 から営業予定だった
// （公式 shigakogen.co.jp/lift-price/ の各スキー場の営業期間。2026-12-09 確認）が、積雪が少なく 12/19 は開いていない。
// 12/18 の公式のお知らせで営業しているのは一の瀬ファミリー（第2ペアA線）・高天ヶ原（第2トリプル）だけで、
// 志賀高原索道協会のリフト運行情報でも各スキー場のリフトは運休（公式 shigakogen.co.jp「志賀高原中央エリア・営業についてのお知らせ」、
// shigakogen-ski.or.jp/lift/。2026-12-19 確認）。新しいオープン日は出ていない
// 2026-12-26 朝も、公式のリフト運行情報（https://shigakogen-ski.or.jp/lift/index.php 12/26更新）でコースはすべて閉鎖中
// 2026-12-28 朝も、丸池・発哺ブナ平（12/27〜）のほかは営業開始を延期中（公式 https://shigakogen.co.jp/news/ 2026-12-27付「志賀高原中央エリア 滑走エリア拡大のお知らせ」）
// 2026-12-30 朝：西館山（12/29〜）・一の瀬ダイヤモンド・一の瀬山の神（12/30〜）が営業開始。ほかの中央エリアは延期のまま
// （公式 https://shigakogen.co.jp/news/ 12/30の営業状況と2026-12-29付のお知らせ、志賀高原索道協会のリフト運行情報 12/30更新）
// 2026-12-31 朝：サンバレー（12/31〜）が営業開始。ほかの中央エリアは延期のまま。東館山はゴンドラの観光営業だけ
// （公式 https://shigakogen.co.jp/news/ 12/31 8:00更新の営業状況、志賀高原索道協会のリフト運行情報 12/31更新）
// 2027-01-01 朝：寺小屋（1/1〜）が営業開始。蓮池・ジャイアント・東館山・タンネの森オコジョは延期のまま（東館山はゴンドラだけ運行、スキー場内は滑走不可）
// （公式 https://shigakogen.co.jp/news/ 2026-12-31付「滑走エリア拡大のお知らせ」、志賀高原索道協会のリフト運行情報 2027/01/01更新）
// 2027-01-02 朝：蓮池（1/2〜）が営業開始。タンネの森オコジョはリフトが準備中、ジャイアントは七曲りコースとゴンドラだけでジャイアントペアは運休、東館山は全コース閉鎖。3つとも営業開始のお知らせはまだない
// （志賀高原索道協会のリフト運行情報 2027/01/02更新、公式 https://shigakogen.co.jp/news/）
const CENTRAL_LATER = {
  status: "planned",
  openingLabel: POSTPONED_TBD,
  updatedAt: "2027-01-02",
} as const;
const SHIGA_URL = "https://shigakogen.co.jp/winter/snow-slope/";

export const SHIGA_RESORTS: Resort[] = [
  shiga({
    id: "shiga-yokoteyama",
    name: "横手山スキー場",
    zone: "横手山・渋峠",
    nav: 17,
    lift: "yokoteyama-shibutoge",
    url: "https://yokoteyama2307.com/course/",
    status: "open",
    openingDate: "2026-11-21",
    top: "2,307 m",
    tags: ["春スキー"],
  }),
  shiga({
    id: "shiga-shibutoge",
    name: "渋峠スキー場",
    zone: "横手山・渋峠",
    nav: 18,
    lift: "yokoteyama-shibutoge",
    url: "https://yokoteyama2307.com/course/",
    // 営業中。渋峠第1ロマンスリフトが運行中（志賀高原索道協会 https://shigakogen-ski.or.jp/lift/index.php 2027/01/01更新。2027-01-01 朝に確認）。営業を始めた日は公式で確かめられないので openingDate は入れていない
    status: "open",
    updatedAt: "2027-01-01",
    tags: ["スノーパーク", "春スキー"],
  }),
  shiga({
    id: "shiga-kumanoyu",
    name: "熊の湯スキー場",
    zone: "熊の湯",
    nav: 16,
    lift: "kumanoyu",
    url: "https://www.kumanoyu.co.jp/lift/",
    status: "open",
    openingDate: "2026-11-21",
  }),
  shiga({
    id: "shiga-yakebitaiyama",
    name: "焼額山スキー場",
    zone: "焼額山",
    nav: 14,
    lift: "yakebitaiyama",
    url: "https://www.princehotels.co.jp/ski/shiga/winter/",
    status: "planned",
    openingDate: "2026-12-04",
    tags: ["ゴンドラ", "ナイター"],
  }),
  shiga({
    id: "shiga-okushiga",
    name: "奥志賀高原スキー場",
    zone: "奥志賀高原",
    nav: 15,
    lift: "okushigakogen",
    url: "https://okushigakogenresort.com/winter/ski/",
    status: "planned",
    // 12/12予定のオープンは延期、新しい日は未定（公式 okushigakogenresort.com 2026-12-08 のお知らせ。2026-12-14 確認）
    updatedAt: "2026-12-28",
    // 12/28（月）オープン予定。第3・第4ゲレンデ、下山はゴンドラ（公式 https://okushigakogenresort.com/winter/information/571 2026-12-26付。2026-12-27 14時すぎに確認）
    // 12/28（月）の営業を確認。ゴンドラ・第3高速ペア・第4ペアが運行中（公式 志賀高原索道協会 https://shigakogen-ski.or.jp/lift/okushigakogen/ 12/28更新。2026-12-28 朝に確認）
    openingDate: "2026-12-28",
  }),
  shiga({
    id: "shiga-ichinose-family",
    name: "一の瀬ファミリースキー場",
    zone: "一の瀬",
    nav: 11,
    lift: "ichinosefamily",
    url: `${SHIGA_URL}ichinose-family-ski/`,
    status: "planned",
    openingDate: "2026-12-05",
    top: "1,940 m",
  }),
  shiga({
    id: "shiga-takamagahara",
    name: "高天ヶ原マンモススキー場",
    zone: "中央",
    nav: 9,
    lift: "takamagahara",
    url: `${SHIGA_URL}takamahara-ski/`,
    status: "planned",
    openingDate: "2026-12-05",
  }),
  shiga({
    id: "shiga-sunvalley",
    name: "サンバレースキー場",
    zone: "中央",
    nav: 1,
    lift: "sunvalley",
    url: `${SHIGA_URL}sunvalley-ski/`,
    status: "planned",
    // 12/31（木）に法坂第1クワッドリフトが運行開始（公式 https://shigakogen.co.jp/news/ 12/31 8:00更新の営業状況、志賀高原索道協会 https://shigakogen-ski.or.jp/lift/index.php でも12/31の運行を確認。2026-12-31 朝に確認）
    openingDate: "2026-12-31",
    updatedAt: "2026-12-31",
  }),
  shiga({
    id: "shiga-maruike",
    name: "丸池スキー場",
    zone: "中央",
    nav: 2,
    lift: "maruike",
    url: `${SHIGA_URL}maruike-ski/`,
    status: "planned",
    // 12/27（日）に営業開始。第1トリプルリフトとCコースのみ（公式 https://shigakogen.co.jp/ 12/28 8:00更新、志賀高原索道協会 https://shigakogen-ski.or.jp/lift/maruike/ で12/28の運行も確認。2026-12-28 朝に確認）
    openingDate: "2026-12-27",
    updatedAt: "2026-12-28",
  }),
  shiga({
    id: "shiga-hasuike",
    name: "蓮池スキー場",
    zone: "中央",
    nav: 3,
    lift: "hasuike",
    url: `${SHIGA_URL}hasuike-ski/`,
    status: "planned",
    // 1/2（土）にオープン。蓮池トリプルが運行中、3コースとも全面滑走可（志賀高原索道協会 https://shigakogen-ski.or.jp/lift/hasuike/ 2027/01/02更新「1月2日オープン！」。2027-01-02 朝に確認）
    openingDate: "2027-01-02",
    updatedAt: "2027-01-02",
  }),
  shiga({
    id: "shiga-giant",
    name: "ジャイアントスキー場",
    zone: "中央",
    nav: 4,
    lift: "giant",
    url: `${SHIGA_URL}giant-ski/`,
    ...CENTRAL_LATER,
  }),
  shiga({
    id: "shiga-hoppo-bunadaira",
    name: "発哺ブナ平スキー場",
    zone: "中央",
    nav: 5,
    lift: "hoppobunadaira",
    url: `${SHIGA_URL}happo-bunadaira-ski/`,
    status: "planned",
    // 12/27（日）12時から滑走できる。ブナ平ゴンドラとブナ平ゲレンデ（公式 https://shigakogen.co.jp/news/ 2026-12-27付「志賀高原中央エリア 滑走エリア拡大のお知らせ」、志賀高原索道協会 https://shigakogen-ski.or.jp/lift/hoppobunadaira/ で12/28の運行も確認。2026-12-28 朝に確認）
    openingDate: "2026-12-27",
    updatedAt: "2026-12-28",
  }),
  shiga({
    id: "shiga-higashitateyama",
    name: "東館山スキー場",
    zone: "中央",
    nav: 7,
    lift: "higashitateyama",
    url: `${SHIGA_URL}higashitateyama-ski/`,
    ...CENTRAL_LATER,
    // 東館山ゴンドラは 12/19 から観光ゴンドラとして営業。山頂駅からゲレンデへは滑れない（同じお知らせ）
    openingLabel: sightseeingOnly("12/19"),
    tags: ["ゴンドラ"],
  }),
  shiga({
    id: "shiga-nishitateyama",
    name: "西館山スキー場",
    zone: "中央",
    nav: 6,
    lift: "nishitateyma",
    url: `${SHIGA_URL}nishitateyama-ski/`,
    status: "planned",
    // 12/29（火）13時に西館山クワッドリフトが運行開始。滑れるのは下部コースだけ（公式 https://shigakogen.co.jp/news/ 2026-12-29付「西館山スキー場 滑走エリア拡大のお知らせ」、志賀高原索道協会 https://shigakogen-ski.or.jp/lift/index.php で12/30の運行も確認。2026-12-30 朝に確認）
    openingDate: "2026-12-29",
    updatedAt: "2026-12-30",
  }),
  shiga({
    id: "shiga-terakoya",
    name: "寺小屋スキー場",
    zone: "中央",
    nav: 8,
    lift: "terakoya",
    url: `${SHIGA_URL}terakoya-ski/`,
    status: "planned",
    // 1/1（金）に営業開始。寺小屋クワッドと第1ペアの運行（公式 https://shigakogen.co.jp/news/ 2026-12-31付「滑走エリア拡大のお知らせ（１月１日（金）からオープンエリア）」、志賀高原索道協会 https://shigakogen-ski.or.jp/lift/terakoya/ で1/1 9:36に2基とも運行中、4コースとも一部滑走可を確認。2027-01-01 朝に確認）
    openingDate: "2027-01-01",
    updatedAt: "2027-01-01",
  }),
  shiga({
    id: "shiga-tanne",
    name: "タンネの森オコジョスキー場",
    zone: "一の瀬",
    nav: 10,
    lift: "tannenomoriokojo",
    url: `${SHIGA_URL}tanne-ski/`,
    ...CENTRAL_LATER,
  }),
  shiga({
    id: "shiga-ichinose-diamond",
    name: "一の瀬ダイヤモンドスキー場",
    zone: "一の瀬",
    nav: 12,
    lift: "ichinosediamond",
    url: `${SHIGA_URL}ichinose-diamond-ski/`,
    status: "planned",
    // 12/30（水）に営業開始。一の瀬ダイヤモンドのクワッドとペアリフト（公式 https://shigakogen.co.jp/news/ 2026-12-29付「一の瀬ダイヤモンド・山の神スキー場 オープンのお知らせ」、志賀高原索道協会 https://shigakogen-ski.or.jp/ で12/30の運行も確認。2026-12-30 朝に確認）
    openingDate: "2026-12-30",
    updatedAt: "2026-12-30",
  }),
  shiga({
    id: "shiga-ichinose-yamanokami",
    name: "一の瀬山の神スキー場",
    zone: "一の瀬",
    url: "https://shigakogen.co.jp/lift-price/",
    status: "planned",
    // 12/30（水）に営業開始。一の瀬山の神第2リフト（公式 https://shigakogen.co.jp/news/ 2026-12-29付「一の瀬ダイヤモンド・山の神スキー場 オープンのお知らせ」、志賀高原索道協会 https://shigakogen-ski.or.jp/ で12/30の運行も確認。2026-12-30 朝に確認）
    openingDate: "2026-12-30",
    updatedAt: "2026-12-30",
  }),
];
