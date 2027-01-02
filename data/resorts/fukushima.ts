import { POSTPONED_TBD } from "@/lib/opening-labels";
import type { Resort } from "@/lib/resort-types";
import { more } from "./helpers";

// 福島（2026-12 追加）。オープン日・コース数などは各スキー場の公式サイトで 2026-12-12 に確かめた値だけを入れる。
// 公式サイトで今季の営業が確かめられなかったスキー場は載せていない：
//   ・ばんだいスキー場群（公式サイトで「営業を休止しております」）
//   ・グランディ羽鳥湖スキーリゾート（運営会社の「営業休止のお知らせ」）
//   ・フェアリーランドかねやまスキー場（公式サイトの移転先にスキー場の情報がない）
export const MORE_FUKUSHIMA: Resort[] = [
  // ---- 猪苗代・磐梯・裏磐梯 ----
  more({
    id: "nekoma",
    name: "星野リゾート ネコマ マウンテン",
    prefecture: "福島",
    areaKey: "bandai",
    areaLabel: "磐梯・猪苗代",
    status: "open",
    // 北エリアは営業中（12/9 営業再開）。南エリアは積雪不足でクローズ、積雪量に達し次第オープン（公式 nekoma.co.jp。2026-12-22 確認）
    updatedAt: "2026-12-22",
    stats: [
      { label: "コース数", value: "33" },
      { label: "リフト数", value: "13" },
      { label: "滑走面積", value: "189 ha" },
    ],
    tags: ["ナイター（指定日）"],
    url: "https://www.nekoma.co.jp/",
  }),
  more({
    id: "grandeco",
    name: "グランデコスノーリゾート",
    prefecture: "福島",
    areaKey: "bandai",
    areaLabel: "裏磐梯",
    status: "open",
    // 12/7 からゴンドラ・第2クワッド沿いのコースで一部営業中（公式 grandecoresort.co.jp/snow/。2026-12-12 確認）
    openingDate: "2026-12-07",
    updatedAt: "2026-12-29",
    stats: [
      { label: "最長滑走", value: "4.5 km" },
      { label: "標高差", value: "580 m" },
      { label: "リフト数", value: "4" },
    ],
    tags: ["ゴンドラ"],
    url: "https://www.grandecoresort.co.jp/",
  }),
  more({
    id: "inawashiro",
    name: "絶景・猪苗代スキー場",
    prefecture: "福島",
    areaKey: "bandai",
    areaLabel: "猪苗代",
    status: "planned",
    openingDate: "2026-12-30",
    // 営業予定 2026/12/18〜2027/3/22。ナイトゲレンデは 12/19〜3/13 の土曜と指定日（公式 inawashiro-ski.com/information/113/。2026-12-12 確認）
    // 12/15の公式のお知らせ（information/117）「12/30までに営業を開始できるよう準備」から変わりなし（2026-12-27 夕方に確認）。期日の表示は data/opening-outlook.ts
    // 12/30（水）に営業開始。ベース第2クワッド（8:30〜16:30）と西ゲレンデの一部だけ（公式 information/120 2026-12-29付、トップの「本日12月30日オープン」。2026-12-30 朝に確認）
    updatedAt: "2026-12-30",
    stats: [
      { label: "コース数", value: "18" },
      { label: "最大斜度", value: "42°" },
    ],
    tags: ["ナイター", "キッズパーク", "駐車場無料"],
    url: "https://www.inawashiro-ski.com/",
    newsUrl: "https://www.inawashiro-ski.com/information/",
  }),
  more({
    id: "urabandai",
    name: "裏磐梯スキー場",
    prefecture: "福島",
    areaKey: "bandai",
    areaLabel: "裏磐梯",
    status: "planned",
    // 3コース・リフト3基・最長1,400m（公式 urabandai-ski.jp/business/。2026-12-12 確認）
    // 12/18予定の営業開始は積雪不足で延期（公式 urabandai-ski.jp 2026-12-15「2026-2027シーズン 営業開始延期のお知らせ」。新しい日程は確認できず。2026-12-16 確認）
    // 新しい日程の発表なし。リフト3基とも延期の表示（公式 https://www.urabandai-ski.jp/ 2026-12-29 午後の表示で確認）
    // 12/31（木）に営業開始。第1・第2リフトの運行（公式 https://www.urabandai-ski.jp/ 2026-12-30付「【12月31日（木）OPEN！】営業開始のお知らせ」、12/31の最新ゲレンデ情報。2026-12-31 朝に確認）
    openingDate: "2026-12-31",
    updatedAt: "2026-12-31",
    stats: [
      { label: "コース数", value: "3" },
      { label: "リフト数", value: "3" },
      { label: "最長滑走", value: "1.4 km" },
    ],
    url: "https://www.urabandai-ski.jp/",
  }),
  more({
    id: "numajiri",
    name: "沼尻スキー場",
    prefecture: "福島",
    areaKey: "bandai",
    areaLabel: "猪苗代",
    status: "planned",
    // 臨時休業中。営業カレンダーは12/29まで「臨時休業」（公式 https://www.numajiri-ski.jp/gelande.html 2026-12-28 夜に確認）
    openingLabel: POSTPONED_TBD,
    // 営業期間 12/19〜3/22、月曜定休（公式 numajiri-ski.jp/price.html。2026-12-12 確認）
    updatedAt: "2026-12-28",
    stats: [
      { label: "コース数", value: "7" },
      { label: "最長滑走", value: "1.3 km" },
    ],
    tags: ["キッズパーク", "スノーパーク", "駐車場無料"],
    url: "https://www.numajiri-ski.jp/",
  }),
  more({
    id: "listel",
    name: "リステルスキーファンタジア",
    prefecture: "福島",
    areaKey: "bandai",
    areaLabel: "猪苗代",
    status: "planned",
    // 雪不足でオープンを延期。12/28（月）のオープンに向けて準備中（公式 listel-inawashiro.jp トップ。2026-12-22 夜に確認）
    // 12/28から12/29（火）に変わった（公式 https://www.listel-inawashiro.jp/ トップ。2026-12-27 14時すぎに確認）
    // 12/28 も「12月29日（火）を目標に準備」、リフトは運休中（公式 https://www.listel-inawashiro.jp/snow_season/ 12/28付。2026-12-28 夜に確認）
    // 12/29（火）オープン。「営業中」、第一ペアリフトA・Bが運行中、ロイヤルクリスティーコースが滑走可、積雪20cm（公式 https://www.listel-inawashiro.jp/snow_season/ 12/29付。2026-12-29 10時すぎに確認）
    openingDate: "2026-12-29",
    // 12/19 オープン予定（公式 listel-inawashiro.jp/snow_season/。2026-12-12 確認）
    updatedAt: "2026-12-29",
    url: "https://www.listel-inawashiro.jp/",
  }),
  more({
    id: "minowa",
    name: "イナワシロ箕輪スキー場",
    prefecture: "福島",
    areaKey: "bandai",
    areaLabel: "猪苗代",
    status: "planned",
    // 12/10 予定のオープンは延期、新しい日は未定（公式 inawashiro-minowa.com/information/10/ 2026-12-08 のお知らせ。2026-12-14 確認）
    // 12/26（土）オープン。Bリフトを運行（公式 https://www.inawashiro-minowa.com/information/12/ 2026-12-25付。2026-12-26 朝に確認）
    openingDate: "2026-12-26",
    updatedAt: "2026-12-26",
    stats: [
      { label: "コース数", value: "8" },
      { label: "リフト数", value: "2" },
      { label: "最長滑走", value: "3.12 km" },
    ],
    tags: ["人工降雪機", "キッズパーク"],
    url: "https://www.inawashiro-minowa.com/",
  }),

  // ---- 二本松・安達太良 ----
  more({
    id: "adatara",
    name: "あだたら高原スキー場",
    prefecture: "福島",
    areaKey: "nakadori",
    areaLabel: "安達太良",
    status: "planned",
    // 12/19 オープン予定だったが、12/17 の降雨による融雪でオープン延期。営業開始の目途が立ち次第ホームページで発表（公式 adatara-resort.com/ski/。2026-12-19 確認）
    // 5コース・リフト3基（公式 adatara-resort.com/ski/。2026-12-12 確認）
    // 12/24（木）にオープン（営業開始は9時予定）（公式 https://www.adatara-resort.com/ski/ 2026-12-23更新「スキー場オープンのお知らせ」。2026-12-23 夕方に確認）
    openingDate: "2026-12-24",
    // 2026-12-24 朝、公式で営業開始を確認（ブルーラインとペガサスの一部。https://www.adatara-resort.com/ski/ ）
    updatedAt: "2026-12-28",
    stats: [
      { label: "コース数", value: "5" },
      { label: "リフト数", value: "3" },
      { label: "最長滑走", value: "1.15 km" },
    ],
    tags: ["温泉"],
    url: "https://www.adatara-resort.com/ski/",
  }),
  more({
    id: "nihonmatsu-shiozawa",
    name: "二本松塩沢スキー場",
    prefecture: "福島",
    areaKey: "nakadori",
    areaLabel: "二本松",
    status: "planned",
    // 12/26（土）オープン予定。リフト2基・ゲレンデ3つ（公式 tohoku-safaripark.co.jp/ski/ 2026-12-01 のお知らせ。2026-12-12 確認）
    // 12/26（土）のオープンは積雪不足で延期、新しい日は未定（公式 http://tohoku-safaripark.co.jp/ski/ 2026-12-25付「オープン延期のお知らせ」。2026-12-25 夕方に確認）
    openingLabel: POSTPONED_TBD,
    updatedAt: "2026-12-25",
    // 今シーズンは第1ペアリフトのみ運行（公式 tohoku-safaripark.co.jp/ski/time/。2026-12-13 確認）
    stats: [{ label: "リフト数", value: "1（今季）" }],
    url: "http://tohoku-safaripark.co.jp/ski/",
  }),

  // ---- 南会津・檜枝岐 ----
  more({
    id: "takatsue",
    name: "北日光たかつえスキー場",
    prefecture: "福島",
    areaKey: "minamiaizu",
    areaLabel: "南会津",
    status: "planned",
    // 12/18予定の営業開始は延期（公式 takatsue.jp 2026-12-15「2026-2027シーズン 営業開始延期のお知らせ」。新しい日程は確認できず。2026-12-16 確認）。旧称「会津高原たかつえスキー場」
    // リフトはすべて運休中（公式 https://takatsue.jp/gelande/ 12/28。2026-12-28 夜に確認）
    // オープン予定日は1/2（土）（公式 https://takatsue.jp/ 2026-12-29付「2026-2027シーズン オープン予定日のお知らせ（1月2日予定）」。2026-12-30 朝に確認）
    // 1/2（土）の予定のまま（公式 https://takatsue.jp/ 2026-12-31 朝に確認）
    // 1/2（土）の予定のまま（公式 https://takatsue.jp/ 2027-01-01 朝に確認）
    // 1/2（土）に営業開始。第1・第2・第3ペアリフトが運行中（公式 https://takatsue.jp/ の1/2 9:32の稼働状況。2027-01-02 朝に確認）
    openingDate: "2027-01-02",
    updatedAt: "2027-01-02",
    // リフトはトップページの稼働状況に8基（2026-12-13 確認）
    stats: [{ label: "リフト数", value: "8" }],
    tags: ["ハーフパイプ", "パウダー"],
    url: "https://takatsue.jp/",
  }),
  more({
    id: "takahata",
    name: "北日光高畑スキー場",
    prefecture: "福島",
    areaKey: "minamiaizu",
    areaLabel: "南会津",
    status: "planned",
    // リフト・コースとも休止中（公式 https://www.takahata-ski.net/ 12/28付。2026-12-28 夜に確認）
    // 雪不足のためコース・リフトとも休止中（公式 https://www.takahata-ski.net/ 1/2の表示。2027-01-02 朝に確認）
    openingLabel: POSTPONED_TBD,
    // 今シーズンの営業 12/19〜3/22、水・木定休（祝日と 1/1〜1/12 は営業）。全10コース（公式 takahata-ski.net。2026-12-12 確認）
    updatedAt: "2027-01-02",
    stats: [
      { label: "コース数", value: "10" },
      { label: "最長滑走", value: "3.5 km" },
    ],
    url: "https://www.takahata-ski.net/",
    newsUrl: "https://www.takahata-ski.net/information/",
  }),
  more({
    id: "daikura",
    name: "会津高原だいくらスキー場",
    prefecture: "福島",
    areaKey: "minamiaizu",
    areaLabel: "南会津",
    status: "planned",
    // 12/30（水）のオープンを目指して準備中。降雪状況で変わる場合あり（公式 https://daikura.net/ 2026-12-27付「2026-2027シーズン オープン予定」。2026-12-27 14時すぎに確認）
    // 12/30のオープンは積雪が少なく延期。次のオープン予定日は1/2（土）、降雪状況で変わる場合あり（公式 https://daikura.net/news/ 2026-12-30付「2026-2027シーズン オープン予定 修正」。2026-12-30 朝に確認）
    // 1/2（土）オープンのお知らせ（公式 https://daikura.net/ 2026-12-31付「2026-2027シーズン オープン日のお知らせ」。2026-12-31 朝に確認）
    // 1/2（土）オープンのお知らせのまま（公式 https://daikura.net/news/ 2026-12-31付 2027-01-01 朝に確認）
    // 1/2（土）にオープン。リフト6基中4基、12コース中9コース（公式 https://daikura.net/ 2027-01-02付「１月２日 オープン！」。2027-01-02 朝に確認）
    openingDate: "2027-01-02",
    // 12コース・リフト6基（公式 daikura.net）。今季のオープン日は公式サイトに見当たらない（2026-12-12 確認）
    updatedAt: "2027-01-02",
    stats: [
      { label: "コース数", value: "12" },
      { label: "リフト数", value: "6" },
    ],
    url: "https://daikura.net/",
  }),
  more({
    id: "nango",
    name: "会津高原南郷スキー場",
    prefecture: "福島",
    areaKey: "minamiaizu",
    areaLabel: "南会津",
    status: "planned",
    // 12/30（水）のオープンを目指して準備中。降雪の状況で変わる場合あり（公式 https://www.nango-ski.com/information/3802/ 2026-12-28付。2026-12-28 夜に確認）
    // 12/30のオープンは積雪が少なく延期。次のオープン予定日は1/2（土）、降雪状況で変わる場合あり（公式 https://www.nango-ski.com/information/3802/ 2026-12-29付「2026-2027シーズン オープン予定 修正」。2026-12-30 朝に確認）
    // 1/2（土）から営業開始の予定のまま（公式 https://www.nango-ski.com/information/ 2026-12-31 朝に確認）
    // 1/2（土）から営業開始の予定のまま（公式 https://www.nango-ski.com/information/ 2027-01-01 朝に確認）
    // 1/2（土）に営業開始。第1・第3・第5ペアリフト 9:00〜15:00（公式 https://www.nango-ski.com/ のゲレンデコンディション「2027年1月2日」。2027-01-02 朝に確認）
    openingDate: "2027-01-02",
    // 12コース・ペアリフト3基・最長3,000m（公式 nango-ski.com/management/）。
    // 同じページの開場期間「12月20日〜3月22日」は年の記載がなく今季の値か分からないため入れていない（2026-12-12 確認）
    updatedAt: "2027-01-02",
    stats: [
      { label: "コース数", value: "12" },
      { label: "リフト数", value: "3" },
      { label: "最長滑走", value: "3 km" },
    ],
    tags: ["ハーフパイプ", "スノーパーク", "駐車場無料"],
    url: "https://www.nango-ski.com/",
    newsUrl: "https://www.nango-ski.com/information/",
  }),
  more({
    id: "hinoemata",
    name: "尾瀬檜枝岐温泉スキー場",
    prefecture: "福島",
    areaKey: "minamiaizu",
    areaLabel: "檜枝岐",
    status: "planned",
    // 延期のまま（公式 https://www.oze-info.jp/ozh_shop/ski/ 2026-12-30 朝に確認）
    // 延期のまま、オープン日は未定（公式 https://www.oze-info.jp/ozh_shop/ski/ 2026-12-31 朝に確認）
    // 延期のまま（公式 https://www.oze-info.jp/ozh_shop/ski/ 2027-01-01 朝に確認）
    // 延期のまま（公式 https://www.oze-info.jp/ozh_shop/ski/ 2027-01-02 朝に確認）
    openingLabel: POSTPONED_TBD,
    // 2026/12/19〜2027/3/22（予定）、土日祝・冬休みのみ営業。2コースの上級者向け（公式 oze-info.jp/ozh_shop/ski/。2026-12-12 確認）
    updatedAt: "2027-01-02",
    stats: [{ label: "コース数", value: "2" }],
    url: "https://www.oze-info.jp/ozh_shop/ski/",
  }),

  // ---- 只見・喜多方 ----
  more({
    id: "tadami",
    name: "只見スキー場",
    prefecture: "福島",
    areaKey: "okuaizu",
    areaLabel: "只見",
    status: "planned",
    // 公式は「ゲレンデオープンは 12/19（土）を予定」のままで、当日オープンしたかは出ていない（公式 tadamikousya.sakura.ne.jp/ski/。2026-12-19 確認）
    // 雪不足でゲレンデ閉鎖のまま（公式 https://tadamikousya.sakura.ne.jp/ski/ 2026-12-30 朝に確認）
    // 雪不足でゲレンデ閉鎖のまま（公式 https://tadamikousya.sakura.ne.jp/ski/ 2026-12-31 の表示で確認）
    // 雪不足でゲレンデ閉鎖のまま（公式 https://tadamikousya.sakura.ne.jp/ski/ 2027-01-02 朝に確認）
    openingLabel: POSTPONED_TBD,
    // 雪不足のためゲレンデ閉鎖中。積雪がありゲレンデ整備が整い次第オープン（公式 https://tadamikousya.sakura.ne.jp/ski/ 。2026-12-24 朝に確認）
    updatedAt: "2027-01-02",
    url: "https://tadamikousya.sakura.ne.jp/ski/",
  }),
  more({
    id: "sannokura",
    name: "三ノ倉スキー場",
    prefecture: "福島",
    areaKey: "okuaizu",
    areaLabel: "喜多方",
    status: "planned",
    // 12/19 オープン予定だったが、ゲレンデに十分な積雪がなくオープン延期。今季のリフト運行は第2リフトのみ（公式 sites.google.com/view/sannokura-area/。2026-12-19 確認）
    // ナイター営業あり（喜多方市 city.kitakata.fukushima.jp/soshiki/sangyo-a/59284.html。2026-12-12 確認）
    // 12/30はクローズ、12/31は未定（公式 https://sites.google.com/view/sannokura-area/ 12/29 17時発表。2026-12-30 朝に確認）
    // 12/31・1/1はクローズ、1/2（土）にオープン予定。1/1に発表される（公式 https://sites.google.com/view/sannokura-area/ 「1日降雪予報ですので2日にはオープン予定です」。2026-12-31 朝に確認）
    // 1/2（土）の予定のまま。1/1の発表は朝の時点でまだ（公式 https://sites.google.com/view/sannokura-area/ 2027-01-01 朝に確認）
    // 1/2は「オープン予定、リフト運行9時～（暴風雪等により営業時間変更やクローズとなる場合があります）」とあるだけで、営業を始めたかは朝の時点で確かめられない（公式 https://sites.google.com/view/sannokura-area/ 2027-01-02 朝に確認）。確かめられるまで updatedAt は進めない
    openingDate: "2027-01-02",
    updatedAt: "2027-01-01",
    tags: ["ナイター"],
    url: "https://sites.google.com/view/sannokura-area/",
    mapQuery: "三ノ倉スキー場 喜多方",
  }),
];
