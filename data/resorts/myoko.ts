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
    // 12/28（月）に正式オープン。膳棚エリアは準備でき次第（公式 https://www.lottehotel.com/arai-resort/ja 2026-12-27付「スキー場正式オープンのお知らせ」。12/30 7:00更新の表示で滑走の案内を2026-12-30 朝に確認）
    openingDate: "2026-12-28",
    updatedAt: "2026-12-30",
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
    // 12/25（金）予定のプレオープンは積雪不足で延期、新しい日は未定（公式 https://akakura-ski.com/ 「プレオープン延期のお知らせ」2026-12-25 7:50更新。2026-12-25 昼に確認）
    updatedAt: "2026-12-27",
    // 延期・日程未定のまま（公式 https://akakura-ski.com/ 12/26 8:10更新。2026-12-26 午後に確認）
    // 営業を公式で確認。リフト5本・5コース、「一部滑走不可」（公式 https://akakura-ski.com/gelande/ 12/27 13:40更新。2026-12-27 14時すぎに確認）
    openingDate: "2026-12-27",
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
    // 12/26（土）12:00にオープン。妙高高原スカイケーブルとホテル第5リフトを運行、ホテルA・ホテルCコース（公式 https://akr-ski.com/news/ 12/26 12:00更新。2026-12-26 午後に確認）
    openingDate: "2026-12-26",
    url: "https://akr-ski.com/",
    // オープン日は公式サイトで確認（2026-12-09）
    updatedAt: "2026-12-26",
    tags: ["春スキー"],
    newsUrl: "https://akr-ski.com/news/",
  }),
  more({
    id: "ikenotaira",
    name: "池の平温泉アルペンブリックスキー場",
    prefecture: "新潟",
    areaKey: "myoko",
    areaLabel: "妙高",
    updatedAt: "2026-12-29",
    status: "planned",
    // 12/26（土）プレオープン予定。リフト3本・3コースの予定で、天候や積雪で変わる場合あり（公式 https://alpenblick-resort.com/eventcampaign/26-27preopen 2026-12-24のお知らせ。2026-12-25 昼に確認）
    // 2026-12-26 朝、公式で営業を確認（公式 https://alpenblick-resort.com/ski 「本日の営業 OPEN」8:30〜16:00）
    openingDate: "2026-12-26",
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
    // 12/27（日）の杉ノ原ゴンドラの営業開始を発表。コースA1・A3・A5（公式 https://www.princehotels.co.jp/ski/myoko/winter/ 12/26 13:00。2026-12-26 午後に確認）
    // 12/27（日）の営業を確認。杉ノ原ゴンドラが「運行」（公式 https://www.princehotels.co.jp/ski/myoko/winter/coursemap/?tab=lift 。2026-12-27 朝に確認）
    openingDate: "2026-12-27",
    stats: [{ label: "最長滑走", value: "8.5 km" }],
    tags: ["ゴンドラ", "小学生リフト無料"],
    url: "https://www.princehotels.co.jp/ski/myoko/winter/",
    // 2026-12-26 朝も、公式の営業開始予定は12/27（日）のまま
    updatedAt: "2026-12-27",
  }),
  more({
    id: "charmant-hiuchi",
    name: "シャルマン火打スキー場",
    prefecture: "新潟",
    areaKey: "myoko",
    areaLabel: "糸魚川",
    status: "planned",
    // 12/27（日）オープン予定。状況により変わる場合あり（公式 https://charmant-hiuchi.jp/ 2026-12-24のお知らせ。2026-12-26 朝に確認）
    // 12/27（日）オープンが確定。少雪で夏の地形のまま、段差がある（公式 https://charmant-hiuchi.jp/ 12/26 13:05更新。2026-12-26 午後に確認）
    // 12/27（日）オープンを確認。第2・第3ペアリフトを運行、第1クワッドは運休（公式 https://charmant-hiuchi.jp/ 12/27 8:01更新。2026-12-27 朝に確認）
    openingDate: "2026-12-27",
    url: "https://charmant-hiuchi.jp/",
    // オープン日は公式サイトで確認（2026-12-09）
    updatedAt: "2026-12-27",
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
    updatedAt: "2026-12-29",
    // 12/26（土）オープン。妙高山麓ペアリフトを運行、初心者コースが滑走可（公式 https://www.qkamura.or.jp/myoukou/ski/index.asp 。2026-12-26 午後に確認）
    openingDate: "2026-12-26",
    tags: ["初心者ゲレンデ"],
    url: "https://www.qkamura.or.jp/myoukou/ski/index.asp",
  }),
];
