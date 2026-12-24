import { POSTPONED_TBD } from "@/lib/opening-labels";
import type { Resort } from "@/lib/resort-types";
import { more } from "./helpers";

/** 新潟・妙高（2026-11 追加） */
export const MORE_MYOKO: Resort[] = [
  more({
    id: "arai",
    name: "アライマウンテンリゾート",
    prefecture: "新潟",
    areaKey: "myoko",
    areaLabel: "妙高",
    status: "planned",
    // 12/12予定の営業開始は積雪不足で延期、新しい日は未定（公式 lottehotel.com/arai-resort/ja のお知らせ https://www.lottehotel.com/arai-resort/ja/promotion/notice/20261113-1 の追記。2026-12-14 確認）
    updatedAt: "2026-12-23",
    openingLabel: POSTPONED_TBD,
    url: "https://www.lottehotel.com/arai-resort/ja",
    tags: ["非圧雪パウダー", "ゴンドラ", "春スキー"],
  }),
  more({
    id: "akakura-onsen",
    name: "赤倉温泉スキー場",
    prefecture: "新潟",
    areaKey: "myoko",
    areaLabel: "妙高",
    status: "planned",
    // 12/12予定のオープンは積雪不足で延期、新しい日は未定（公式 akakura-ski.com「本日の営業」2026-12-11 13:00更新。2026-12-14 確認）
    updatedAt: "2026-12-24",
    // 12/25（金）にプレオープン予定。ほかのゲレンデは積雪に応じて順次オープン（公式 https://akakura-ski.com/ 12/23 9:40更新「12月25日（金）プレオープンのお知らせ」。2026-12-23 夕方に確認）
    openingDate: "2026-12-25",
    tags: ["温泉"],
    url: "https://akakura-ski.com/",
  }),
  more({
    id: "akakura-kanko",
    name: "赤倉観光リゾートスキー場",
    prefecture: "新潟",
    areaKey: "myoko",
    areaLabel: "妙高",
    status: "planned",
    // 12/26（土）オープン予定（公式 akr-ski.com トップ「延期しておりましたスキー場の営業は12/26（土）オープンを予定」。2026-12-22 夜に確認）
    // 12/26の予定は変わらず。積雪が不足していて、最終判断が当日になる可能性あり（公式 https://akr-ski.com/ 12/24更新。2026-12-24 夕方に確認）
    openingDate: "2026-12-26",
    url: "https://akr-ski.com/",
    // オープン日は公式サイトで確認（2026-12-09）
    updatedAt: "2026-12-24",
    tags: ["春スキー"],
    newsUrl: "https://akr-ski.com/news/",
  }),
  more({
    id: "ikenotaira",
    name: "池の平温泉アルペンブリックスキー場",
    prefecture: "新潟",
    areaKey: "myoko",
    areaLabel: "妙高",
    // 積雪が十分でないため 12/19（土）の営業開始を見送り。最短で 12/20（日）のオープンを目指すが確定ではない（公式 alpenblick-resort.com/ski/26-27open 2026-12-15 更新。2026-12-19 確認）
    updatedAt: "2026-12-24",
    status: "planned",
    // 積雪が足りず営業開始日は未定（公式 https://alpenblick-resort.com/ski/26-27open 12/18更新。2026-12-20 確認）
    openingLabel: POSTPONED_TBD,
    tags: ["キッズパーク", "温泉"],
    url: "https://alpenblick-resort.com/",
  }),
  more({
    id: "suginohara",
    name: "妙高杉ノ原スキー場",
    prefecture: "新潟",
    areaKey: "myoko",
    areaLabel: "妙高",
    status: "planned",
    // 12/26（土）予定のオープンを再延期、営業開始予定は12/27（日）（公式 https://www.princehotels.co.jp/ski/myoko/winter/ 2026-12-24付「オープン日再延期のお知らせ」。2026-12-24 夕方に確認）
    openingDate: "2026-12-27",
    stats: [{ label: "最長滑走", value: "8.5 km" }],
    tags: ["ゴンドラ", "小学生リフト無料"],
    url: "https://www.princehotels.co.jp/ski/myoko/winter/",
    updatedAt: "2026-12-24",
  }),
  more({
    id: "charmant-hiuchi",
    name: "シャルマン火打スキー場",
    prefecture: "新潟",
    areaKey: "myoko",
    areaLabel: "糸魚川",
    status: "planned",
    openingLabel: POSTPONED_TBD,
    url: "https://charmant-hiuchi.jp/",
    // オープン日は公式サイトで確認（2026-12-09）
    updatedAt: "2026-12-24",
    tags: ["非圧雪パウダー", "春スキー"],
  }),
  more({
    id: "myoko-runrun",
    name: "休暇村妙高ルンルンスキー場",
    prefecture: "新潟",
    areaKey: "myoko",
    areaLabel: "妙高",
    status: "planned",
    // 12/19予定だったが、暖冬による雪不足の見込みで12/26(土)に変更。営業期間は12/26〜2027/3/22（公式 https://www.qkamura.or.jp/myoukou/ski/index.asp 2026-12-12 告知。2026-12-13 確認）
    updatedAt: "2026-12-24",
    openingDate: "2026-12-26",
    tags: ["初心者ゲレンデ"],
    url: "https://www.qkamura.or.jp/myoukou/ski/index.asp",
  }),
];
