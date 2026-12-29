import type { Resort } from "@/lib/resort-types";
import { more } from "./helpers";

/** 長野・東信（2026-11 追加） */
export const MORE_TOSHIN: Resort[] = [
  more({
    id: "sugadaira",
    name: "菅平高原スノーリゾート",
    prefecture: "長野",
    areaKey: "sugadaira",
    areaLabel: "菅平",
    status: "planned",
    // 公式発表：11/28（土）オープン
    openingDate: "2026-11-28",
    stats: [{ label: "コース数", value: "60" }],
    tags: ["ナイター", "キッズパーク", "駐車場無料"],
  }),
  more({
    id: "minenohara",
    name: "峰の原高原スキー場",
    prefecture: "長野",
    areaKey: "sugadaira",
    areaLabel: "菅平",
    // 12/12・12/19予定から雪不足で再延期し、新しいオープン予定日は12/26（土）（公式 minenoharakogen.com「【オープン再延期のお詫び】」2026-12-16 のお知らせ。2026-12-19 確認）
    // 土日祝と12/28〜1/5、一部の平日のみ営業（公式 minenoharakogen.com/news26110102/）
    updatedAt: "2026-12-28",
    status: "planned",
    // 2026-12-26 朝、公式で営業を確認。リフト1基・1コース、8:30から予定どおり運行（公式 https://minenoharakogen.com/ 2026-12-26付「【営業情報】本日のリフト運行は8:30より予定通り」）
    openingDate: "2026-12-26",
    url: "https://minenoharakogen.com/",
  }),
  more({
    id: "yunomaru",
    name: "湯の丸スキー場",
    prefecture: "長野",
    areaKey: "sugadaira",
    areaLabel: "東御",
    status: "open",
    // 11/21予定から延期し11/27（金）オープン（公式 yunomaru.co.jp 2026-11-26 のお知らせ。2026-12-10 確認）
    updatedAt: "2026-12-10",
    openingDate: "2026-11-27",
    url: "https://yunomaru.co.jp/",
    tags: ["キッズパーク"],
  }),
  more({
    id: "takamine",
    name: "高峰マウンテンパーク",
    prefecture: "長野",
    areaKey: "saku",
    areaLabel: "小諸",
    // 11/23（月祝）プレオープン、11/28（土）グランドオープン（公式 asama2000.com 2026-11-26 のお知らせ。2026-12-04 確認）
    updatedAt: "2026-12-28",
    status: "open",
    openingDate: "2026-11-23",
    url: "https://asama2000.com/",
    tags: ["キッズパーク"],
  }),
  more({
    id: "parada",
    name: "佐久スキーガーデン パラダ",
    prefecture: "長野",
    areaKey: "saku",
    areaLabel: "佐久",
    status: "planned",
    // 12/26（土）のオープンを目標に準備中。整い次第、平日でもオープンする予定。正式な日は決まり次第発表
    // （公式 https://saku-parada.jp/ski/ 12/20現在。2026-12-20 確認）
    // 12/26の目標をさらに延期。見通しは12/27（日）午後か12/28（月）、正式な日時は後日発表（公式 https://saku-parada.jp/ski/ 2026-12-24付「オープン再延期のお知らせ」。2026-12-24 夕方に確認）
    // 12/27（日）10:00にオープン。北パラダの第1リフト・ラルゴコースと北キッズランド（公式 https://saku-parada.jp/ski/news/detail.php?CN=451916 2026-12-26付。2026-12-27 朝に確認）
    openingDate: "2026-12-27",
    url: "https://saku-parada.jp/ski/",
    tags: ["キッズパーク", "初心者ゲレンデ"],
    updatedAt: "2026-12-27",
  }),
  more({
    id: "yachiho",
    updatedAt: "2026-12-28",
    name: "八千穂高原スキー場",
    prefecture: "長野",
    areaKey: "saku",
    areaLabel: "佐久穂",
    status: "planned",
    // 当初11/30予定 → 人工降雪が進み11/27に前倒し（公式発表）
    openingDate: "2026-11-27",
    newsUrl: "https://yachiho-kogen.com/ski/manage25-26/index5_1-2.shtml",
    url: "https://yachiho-kogen.com/ski/",
  }),
  more({
    id: "shirakaba-2in1",
    updatedAt: "2026-12-28",
    name: "しらかば2in1スキー場",
    prefecture: "長野",
    areaKey: "yatsu",
    areaLabel: "白樺湖",
    status: "planned",
    // 公式発表：11/21予定から延期し11/27（金）オープン
    openingDate: "2026-11-27",
    stats: [
      { label: "コース数", value: "9" },
      { label: "リフト数", value: "6" },
      { label: "標高", value: "1,565〜1,834 m" },
    ],
    tags: ["キッズパーク"],
    url: "https://8peaks-resort.com/shirakaba2in1/",
  }),
  more({
    id: "shirakaba-kokusai",
    name: "白樺高原国際スキー場",
    prefecture: "長野",
    areaKey: "yatsu",
    areaLabel: "白樺湖",
    status: "planned",
    // 12/26（土）をオープン予定日に設定（メインコース1本・クワッドリフト1本から）。正式な決定は 12/24（木）ごろ
    // （公式 whitebirch.co.jp「白樺高原国際スキー場のオープンについて」2026-12-21付。2026-12-22 確認）
    updatedAt: "2026-12-28",
    // 2026-12-26 朝、公式で営業を確認。クワッドリフト、メインコースの下部のみ（公式 https://whitebirch.co.jp/winter-season/kokusai/ ）
    openingDate: "2026-12-26",
    url: "https://whitebirch.co.jp/winter-season/kokusai/",
  }),
  more({
    id: "royal-hill",
    name: "白樺湖ロイヤルヒルスキー場",
    prefecture: "長野",
    areaKey: "yatsu",
    areaLabel: "白樺湖",
    status: "planned",
    // 12/12のオープンを雪不足で延期、安全に滑れる積雪がそろい次第オープン（新しい日は未定）（公式 https://royalhill.co.jp/ 。2026-12-14 確認）
    // 12/25（金）プレオープン予定。アルペンコース・第1クワッドのみ（公式 https://royalhill.co.jp/ 2026-12-23 08:50更新。2026-12-24 朝に確認）
    // 予定どおり12/25（金）にプレオープン、一部滑走可（公式 https://royalhill.co.jp/ 2026-12-25 08:45更新。2026-12-25 夕方に確認）
    updatedAt: "2026-12-28",
    openingDate: "2026-12-25",
    url: "https://royalhill.co.jp/",
  }),
  more({
    id: "blanche",
    name: "ブランシュたかやまスキーリゾート",
    prefecture: "長野",
    areaKey: "yatsu",
    areaLabel: "長和",
    status: "planned",
    // 2026-12-26 朝、公式で営業を確認。クワッドリフト1本、ロマンチック〜ファンタジー（公式 https://blanche-ski.com/winter/ 「【速報】12月26日 オープン決定！」）
    openingDate: "2026-12-26",
    // 12/19予定から積雪不足で 12/26（土）に再延期（公式 blanche-ski.com/winter/ 2026-12-16「オープン再延期のお知らせ」。2026-12-22 確認）
    updatedAt: "2026-12-26",
    url: "https://blanche-ski.com/winter/",
  }),
  more({
    id: "echo-valley",
    name: "エコーバレースキー場",
    prefecture: "長野",
    areaKey: "yatsu",
    areaLabel: "白樺湖",
    // 2020-21シーズンから休業が続いている（運営者の判断で 2026-12-18 に変更。公式サイトなし）
    updatedAt: "2026-12-18",
    status: "closed",
    longClosed: true,
  }),
  more({
    id: "tateshina-tokyu",
    name: "蓼科東急スキー場",
    prefecture: "長野",
    areaKey: "yatsu",
    areaLabel: "蓼科",
    status: "planned",
    // 12/27（日）の午後にオープンの予定。スノーエスカレーター横のアゼリアコースだけで、リフトは運休（公式 https://www.tateshina-tokyu.com/ski/info/info-244/ 2026-12-26付。2026-12-27 朝に確認）
    // 12/27（日）13:00にオープン、「本日の営業：営業中」。アゼリアコースとスノーエスカレーターだけで、リフトは運休（公式 https://www.tateshina-tokyu.com/ski/info/247/ 2026-12-27付。2026-12-27 14時すぎに確認）
    openingDate: "2026-12-27",
    // 12/25 にオープンできるかは 12/23（水）に判断（公式 https://www.tateshina-tokyu.com/ski/info/info-230/ 2026-12-21付。2026-12-22 確認）
    tags: ["キッズパーク", "初心者ゲレンデ"],
    url: "https://www.tateshina-tokyu.com/ski/",
    // 12/25予定から再延期。12/27（日）にオープンできるかは12/26（土）に判断（公式 https://www.tateshina-tokyu.com/ski/info/info-239/ 2026-12-23付。2026-12-24 朝に確認）
    updatedAt: "2026-12-27",
    newsUrl: "https://www.tateshina-tokyu.com/ski/info/",
  }),
];
