import type { Resort } from "@/lib/resort-types";
import { more } from "./helpers";

/** 長野・白馬と北信（2026-11 追加） */
export const MORE_HAKUBA_HOKUSHIN: Resort[] = [
  more({
    id: "cortina",
    name: "白馬コルチナスキー場",
    prefecture: "長野",
    areaKey: "hakuba",
    areaLabel: "小谷",
    status: "planned",
    // 12/12予定のオープンは積雪不足で延期、休場は12/12〜25に延長（公式 hgp.co.jp/cortina/ski/。2026-12-22 確認）
    updatedAt: "2026-12-28",
    // 12/26（土）オープン（公式 https://www.hgp.co.jp/cortina/ski/ 「【本日12/26（土）OPEN】決定！」。2026-12-26 朝に確認）
    openingDate: "2026-12-26",
    // 2026-27から白馬乗鞍温泉と「HAKUBA NORTH」として連携。リフト券は共通（公式 nori-cor.com。2026-12-09 確認）
    url: "https://www.nori-cor.com/",
    group: "HAKUBA NORTH",
    tags: ["非圧雪パウダー", "ナイター", "キッズパーク"],
  }),
  more({
    id: "sanosaka",
    name: "White Resort 白馬さのさか",
    prefecture: "長野",
    areaKey: "hakuba",
    areaLabel: "白馬",
    status: "planned",
    // 12/18 予定の営業開始は積雪状況により延期。オープン日は降雪とゲレンデの状況を見て発表（レストランなど一部施設は 12/19 から営業）
    // （公式 sanosaka.jp「スキー場営業延期のお知らせ」「12月19日からの営業について」2026-12-18。2026-12-19 確認）
    // 12/23（水）から限定オープン。第2クワッドリフト 9:00〜15:30、滑れるのはパラダイス〜パラダイスダウンヒルだけ。積雪が少なくブッシュ・石の露出あり（公式 sanosaka.jp 2026-12-22付「12月23日（水）からの限定オープン営業について」。2026-12-22 夜に確認）
    openingDate: "2026-12-23",
    tags: ["ナイター"],
    url: "https://sanosaka.jp/",
    // 2026-12-23 朝、公式トップのリフト運行情報で営業を確認（パラダイス・パラダイスダウンヒルが営業中、積雪15cm）
    // 12/25のクローズを終えて、12/26（土）から営業再開。第2クワッドリフトを運行（公式 https://sanosaka.jp/ 12/26 8:45現在。2026-12-26 朝に確認）
    updatedAt: "2026-12-29",
  }),
  more({
    id: "iwatake",
    name: "白馬岩岳スノーフィールド",
    prefecture: "長野",
    areaKey: "hakuba",
    areaLabel: "白馬",
    status: "planned",
    // 12/27（日）からスキー場の営業を開始。イースト・ノースが滑走可（公式 https://iwatake-mountain-resort.com/news 2026-12-26付「12月27日（日）～ ゲレンデオープン」。2026-12-26 午後に確認）
    // 12/27（日）の営業を確認。ゴンドラと第3ノース・第4イースト・第5サウスの各リフトを運行（公式 https://iwatake-mountain-resort.com/ 12/27 9:05更新。2026-12-27 朝に確認）
    openingDate: "2026-12-27",
    url: "https://iwatake-mountain-resort.com/",
    // オープン日は公式サイトで確認（2026-12-09）
    updatedAt: "2026-12-27",
    stats: [{ label: "コース数", value: "26" }],
    tags: ["ゴンドラ", "スノーパーク"],
  }),
  more({
    id: "norikura-hakuba",
    name: "白馬乗鞍温泉スキー場",
    prefecture: "長野",
    areaKey: "hakuba",
    areaLabel: "小谷",
    status: "planned",
    // 12/12予定のオープンは延期、新しい日は確認できず（公式 hakunori.com/news/ 2026-12-09「2027スキー場OPEN延期のお知らせ」。2026-12-14 確認）
    // 12/26（土）オープン。アルプス第1ペアリフトを運行（公式 https://www.nori-cor.com/news/ 2026-12-26付「HAKUBA NORTH シーズン開始！」、https://www.hakunori.com/guide/ の運行状況。2026-12-26 朝に確認）
    openingDate: "2026-12-26",
    url: "https://www.hakunori.com/",
    updatedAt: "2026-12-26",
    // 2026-27から白馬コルチナと「HAKUBA NORTH」として連携。リフト券は共通
    group: "HAKUBA NORTH",
    tags: ["温泉"],
  }),
  more({
    id: "kashimayari",
    name: "HAKUBA VALLEY 鹿島槍スキー場",
    prefecture: "長野",
    areaKey: "hakuba",
    areaLabel: "大町",
    status: "planned",
    // 12/24（木）から営業開始。一部エリア限定（第2ペア・第6クワッド。下山コースはクローズ）
    // （公式 https://www.kashimayari.net/snow/topics/1854/ 2026-12-22付「12月24日（木）オープンのお知らせ」。2026-12-23 夕方に確認）
    openingDate: "2026-12-24",
    // 12/12予定から積雪不足で延期し12/19（土）予定（公式 kashimayari.net/snow/ 2026-12-08 のお知らせ。2026-12-10 確認）
    // 2026-12-24 夕方、公式で営業開始を確認（第2ペア・第6クワッドが運行。https://www.kashimayari.net/snow/fields/ リフト運行情報 12/24 14:20更新）
    updatedAt: "2026-12-24",
    url: "https://www.kashimayari.net/snow/",
    tags: ["キッズパーク"],
    newsUrl: "https://www.kashimayari.net/snow/topics/",
  }),
  more({
    id: "jigatake",
    name: "爺ガ岳スキー場",
    prefecture: "長野",
    areaKey: "hakuba",
    areaLabel: "大町",
    status: "planned",
    // 12/23（水）から営業開始。初日は第1ペアリフト・エコーゲレンデ（一部）
    // （公式 https://jiigatake.com/news/26-27-open/ 2026-12-21付。2026-12-21 午後に確認）
    // 2026-12-23 朝、公式トップで営業を確認（7:37更新「一部滑走可」）
    updatedAt: "2026-12-29",
    openingDate: "2026-12-23",
    url: "https://jiigatake.com/",
  }),
  more({
    id: "madarao",
    name: "斑尾高原スキー場",
    prefecture: "長野",
    areaKey: "madarao",
    areaLabel: "斑尾",
    status: "planned",
    // 12/12予定のオープンは積雪不足で延期、新しい日は未定（公式 madarao.jp/14324 2026-12-09 のお知らせ。2026-12-14 確認）
    updatedAt: "2026-12-27",
    // 12/26（土）オープン。第1リフトを運行、パラダイス・初心者A・初心者B・ユートピアの4コース。ナイターは積雪不足で中止（公式 https://www.madarao.jp/14460 2026-12-26付。2026-12-26 午後に確認）
    // 12/27（日）は第1リフト・第2クワッドの2基、10コース。ナイターは中止（公式 https://www.madarao.jp/ski/conditions 12/27 6:53発表。2026-12-27 朝に確認）
    openingDate: "2026-12-26",
    stats: [{ label: "コース数", value: "32" }],
    tags: ["非圧雪パウダー", "ナイター", "キッズパーク"],
    url: "https://www.madarao.jp/",
  }),
  more({
    id: "tangram",
    name: "タングラムスキーサーカス",
    prefecture: "長野",
    areaKey: "madarao",
    areaLabel: "斑尾",
    status: "planned",
    // 12/24・25は滑走を休止、12/26（土）10時に営業再開。第3リフト・ハートランドのみ（公式 https://www.tangram.jp/ski/news/index.php 2026-12-26。2026-12-26 午後に確認）
    openingDate: "2026-12-22",
    url: "https://www.tangram.jp/",
    // 2026-12-21 午後に公式サイトで確認：「12月22日（火）より一部オープンいたします」。
    // キッズパーク・観光リフトは営業中
    updatedAt: "2026-12-28",
    tags: ["キッズパーク"],
  }),
  more({
    id: "romance",
    name: "スノーリゾートロマンスの神様",
    prefecture: "長野",
    areaKey: "madarao",
    areaLabel: "木島平",
    status: "planned",
    // 12/12予定のオープンは延期、新しい日は未定（公式 kijimadaira-ski.com 2026-12-11 のお知らせ https://kijimadaira-ski.com/information/241 。2026-12-14 確認）
    updatedAt: "2026-12-27",
    // 12/27（日）のオープンが決定（公式 https://kijimadaira-ski.com/information/242 2026-12-26付。2026-12-26 午後に確認）
    // 12/27（日）の営業を確認。8:00〜16:30（公式 https://kijimadaira-ski.com/ 12/27 7:43更新。2026-12-27 朝に確認）
    openingDate: "2026-12-27",
    url: "https://kijimadaira-ski.com/",
  }),
  more({
    id: "togari",
    name: "戸狩温泉スキー場",
    prefecture: "長野",
    areaKey: "madarao",
    areaLabel: "飯山",
    status: "planned",
    // 12/28（月）のオープンを目指して準備中。可否は12/27（日）のゲレンデ状況などで最終判断（公式 https://togari.jp/winter/1363/ 。2026-12-24 夕方に確認）
    // 12/27（日）10:00から営業開始と発表。全山営業の予定だが、積雪不足で滑れないコースがある（公式 https://togari.jp/winter/1375/ 2026-12-26付。2026-12-27 朝に確認）
    // 営業開始を公式で確認。リフト4本すべて「運行中」（公式 https://togari.jp/winter/ 2026-12-27表示。2026-12-27 14時すぎに確認）
    openingDate: "2026-12-27",
    tags: ["ナイター", "温泉"],
    url: "https://togari.jp/winter/",
    updatedAt: "2026-12-27",
  }),
  more({
    id: "x-jam",
    name: "X-JAM高井富士",
    prefecture: "長野",
    areaKey: "shiga",
    areaLabel: "北志賀",
    status: "planned",
    // 12/23予定のオープンは積雪がないため延期、12/26（土）予定に（公式 2026-12-19付「オープン延期のお知らせ」。2026-12-20 確認）
    // 12/26予定のオープンを再延期、新しい日は未定（公式 x-jam.jp 2026-12-22付「オープン再延期」。2026-12-22 夜に確認）
    // 全コースがクローズのまま（公式 https://x-jam.jp/ 12/26 9:19更新。2026-12-26 午後に確認）
    // 12/28（月）の営業開始を確認。第1ペアリフトと3コース（公式 https://x-jam.jp/ 12/28 7:44更新。2026-12-28 夜に確認）
    openingDate: "2026-12-28",
    tags: ["スノーパーク", "キッズパーク"],
    url: "https://x-jam.jp/",
    updatedAt: "2026-12-28",
  }),
  more({
    id: "yomase",
    name: "よませ温泉スキー場",
    prefecture: "長野",
    areaKey: "shiga",
    areaLabel: "北志賀",
    status: "planned",
    // 12/23予定のオープンは積雪がないため延期、12/26（土）予定に（公式 2026-12-19付「オープン延期のお知らせ」。2026-12-20 確認）
    // 12/26予定のオープンを再延期、新しい日は未定（公式 x-jam.jp 2026-12-22付「オープン再延期」。2026-12-22 夜に確認）
    // 全コースがクローズのまま（公式 https://x-jam.jp/ 12/26 9:19更新。2026-12-26 午後に確認）
    // 12/28（月）の営業開始を確認。第1・第5ペアリフトと2コース（公式 https://x-jam.jp/ 12/28 7:44更新。2026-12-28 夜に確認）
    openingDate: "2026-12-28",
    tags: ["温泉"],
    url: "https://x-jam.jp/",
    updatedAt: "2026-12-28",
  }),
  more({
    id: "komaruyama",
    name: "北志賀小丸山スキー場",
    prefecture: "長野",
    areaKey: "shiga",
    areaLabel: "北志賀",
    status: "planned",
    // 12/27（日）に営業開始。12/30は第1〜第3リフトが運行予定で全コース開放（雪は少なめ）。公式サイトに載っている公式Facebookの12/22・27・30の投稿と、リフト・コース情報の表で確認
    // （公式 https://www.komaruyama.jp/komaruyama/ 2026-12-30 朝に確認）
    openingDate: "2026-12-27",
    updatedAt: "2026-12-30",
    url: "https://www.komaruyama.jp/komaruyama-ski/",
  }),
  more({
    id: "kurohime",
    // 12/24（木）オープン。第3リフトとファミリーパークのみ。圧雪できず「スキー・スノーボードでの滑走には適さない」と案内、レンタルは休止
    // （公式 https://kurohime-kogen.co.jp/winter/ 。2026-12-24 朝に確認）
    // 12/27（日）に営業を再開。第2リフトを除く全リフトを運行中（公式 https://kurohime-kogen.co.jp/winter/ 「12月27日(日)：営業中」。2026-12-27 14時すぎに確認）
    updatedAt: "2026-12-27",
    name: "黒姫高原スノーパーク",
    prefecture: "長野",
    areaKey: "togakushi",
    areaLabel: "黒姫",
    status: "planned",
    openingDate: "2026-12-24",
    url: "https://kurohime-kogen.co.jp/winter/",
    stats: [
      { label: "コース数", value: "13" },
      { label: "リフト数", value: "6" },
      { label: "標高", value: "770〜1,200 m" },
    ],
    tags: ["ペット同伴OK", "キッズパーク"],
  }),
  more({
    id: "togakushi",
    name: "戸隠スキー場",
    prefecture: "長野",
    areaKey: "togakushi",
    areaLabel: "戸隠",
    status: "planned",
    openingDate: "2026-12-22",
    // 12/22（火）から営業開始。初日の運行は越水第二ペアリフトのみ
    // （公式 https://www.togakusi.com/ski/information/2026/open2026/ 12/21更新「オープン日決定のお知らせ」。2026-12-21 午後に確認）
    updatedAt: "2026-12-22",
    stats: [{ label: "コース数", value: "19" }],
    tags: ["キッズパーク", "非圧雪パウダー"],
    url: "https://www.togakusi.com/ski/",
    newsUrl: "https://www.togakusi.com/ski/information/",
  }),
  more({
    id: "iizuna",
    name: "いいづなリゾートスキー場",
    prefecture: "長野",
    areaKey: "togakushi",
    areaLabel: "飯綱",
    status: "planned",
    // 12/24（木）予定のオープンは延期。滑走に必要な積雪を確保できていないため。新しい日は準備が整い次第発表（公式 iizunaresort.com/news/1358/ 2026-12-21 のお知らせ。2026-12-21 確認）
    // 12/30（水）に営業開始。第2高速ペアリフトだけの運行で、滑れるのはフォレストコースとファミリーゲレンデ（公式 https://iizunaresort.com/news/1370/ 2026-12-28付、トップの「本日のゲレンデ情報 2026/12/30」。2026-12-30 朝に確認）
    openingDate: "2026-12-30",
    stats: [{ label: "コース数", value: "12" }],
    url: "https://iizunaresort.com/",
    updatedAt: "2026-12-30",
  }),
];
