import type { Resort } from "@/lib/resort-types";
import { more } from "./helpers";

/** 新潟・湯沢と魚沼（2026-11 追加） */
export const MORE_YUZAWA: Resort[] = [
  more({
    id: "iwappara",
    name: "岩原スキー場",
    prefecture: "新潟",
    areaKey: "yuzawa",
    areaLabel: "湯沢",
    status: "planned",
    // 12/26も滑走できる雪がなく延期のまま、日程未定（公式 https://iwa-ppara.com/ 12/26。2026-12-26 午後に確認）
    // 12/28（月）に中腹エリアでオープン（公式 https://iwa-ppara.com/ トップの案内。2026-12-27 14時すぎに確認）
    // 12/28（月）の営業を確認。中腹エリアの6コース、リフト3本、17:00まで（公式 https://iwa-ppara.com/gelandecond/20261228/ 。2026-12-28 朝に確認）
    openingDate: "2026-12-28",
    url: "https://iwa-ppara.com/",
    tags: ["キッズパーク", "ナイター", "駅から無料バス"],
    updatedAt: "2026-12-28",
  }),
  more({
    id: "yuzawa-nakazato",
    name: "湯沢中里スノーリゾート",
    prefecture: "新潟",
    areaKey: "yuzawa",
    areaLabel: "湯沢",
    status: "planned",
    // 12/27（日）か28日（月）のオープンを目指し、26日の状況を見て判断（公式 https://www.yuzawa-nakazato.com/winter-season/2026.12.25_27685/ 2026-12-25付。2026-12-26 朝に確認）
    // 12/27（日）オープン。第3リフトとスノーエスカレーター、11:00〜16:30（公式 https://www.yuzawa-nakazato.com/winter-season/2026.12.26_27689/ 2026-12-26付。2026-12-26 午後に確認）
    // 営業開始を公式で確認（公式トップ https://www.yuzawa-nakazato.com/winter/ に出ている公式Instagramの12/27の投稿「本日より営業を開始いたします」。2026-12-27 14時すぎに確認）
    openingDate: "2026-12-27",
    url: "https://www.yuzawa-nakazato.com/winter/",
    // オープン日は公式サイトで確認（2026-12-09）
    updatedAt: "2026-12-27",
    tags: ["キッズパーク", "新幹線で行ける"],
  }),
  more({
    id: "yuzawa-park",
    name: "湯沢パークスキー場",
    prefecture: "新潟",
    areaKey: "yuzawa",
    areaLabel: "湯沢",
    status: "planned",
    // 公式の予定表は「12/19 スキー場オープン」のままだが、当日の営業案内・リフト運行情報は出ていない（公式 park-resort.com/ski/。2026-12-19 確認）
    // 12/28（月）オープン決定。大源太第7シングルリフトのみ（公式 https://www.park-resort.com/notice/notice-805/ 2026-12-27付。2026-12-28 朝に確認）
    // 12/28・29 に営業しているかの案内は公式に出ていない（お知らせは12/27付が最新）。確かめられるまで updatedAt は進めない（公式 https://www.park-resort.com/notice/ 2026-12-29 10時すぎに確認）
    // 12/30 朝も同じ。お知らせは12/27付が最新で、当日の営業は確かめられない（公式 https://www.park-resort.com/ski/ 2026-12-30 朝に確認）
    openingDate: "2026-12-28",
    stats: [{ label: "コース数", value: "11" }],
    tags: ["駅から無料バス"],
    url: "https://www.park-resort.com/ski/",
    updatedAt: "2026-12-27",
  }),
  more({
    id: "naspa",
    name: "NASPAスキーガーデン",
    prefecture: "新潟",
    areaKey: "yuzawa",
    areaLabel: "湯沢",
    status: "planned",
    // 12/24（木）のオープンは少雪で延期。新しい日は未定（整い次第、公式サイト・SNSで案内）
    // （公式 https://www.naspa.co.jp/ski/news/news/entry-1162.html 2026-12-21付。2026-12-21 午後に確認）
    // 12/27（日）12:00時点のゲレンデの状況を見て、オープンを判断（公式 https://www.naspa.co.jp/ski/news/news/entry-1162.html 2026-12-26更新。2026-12-26 午後に確認）
    // 12/27の判断で、ゲレンデのオープンは引き続き見合わせ。新しい日は未定。キッズガーデン（雪あそび）だけ12/28（月）から（公式 https://www.naspa.co.jp/ski/news/news/entry-1162.html 2026-12-27更新。2026-12-27 14時すぎに確認。2026-12-28 朝も変わりなし）
    // 12/29（火）10:00にプレオープン。第4リフトとFコース（初級）だけ（公式 https://www.naspa.co.jp/ski/news/news/entry-1162.html 2026-12-28更新。2026-12-28 夜に確認）
    // 12/29（火）10:00から営業中。コース1・リフト1、積雪20cm（公式 https://www.naspa.co.jp/ski/ 12/29 10:00更新。2026-12-29 10時すぎに確認）
    openingDate: "2026-12-29",
    url: "https://www.naspa.co.jp/ski/",
    updatedAt: "2026-12-29",
    tags: ["初心者ゲレンデ", "ナイター"],
  }),
  more({
    id: "joetsu-kokusai",
    name: "上越国際スキー場",
    prefecture: "新潟",
    areaKey: "yuzawa",
    areaLabel: "南魚沼",
    status: "planned",
    // 少雪のため12/23（水）までオープンを見合わせ。12/24（木）以降は降雪状況を見て案内
    // （公式 https://jkokusai.co.jp/ski/news/20261210/ 12/21 8:00現在。2026-12-21 午後に確認）
    // 少雪のため12/24（木）までオープンを見合わせ。12/25（金）以降は降雪状況を見て案内（公式 https://jkokusai.co.jp/ski/news/20261210/ 12/22 8:00現在。2026-12-22 夜に確認）
    // 少雪のため12/25（金）までオープンを見合わせ。12/26（土）以降は降雪状況を見て案内（公式 https://jkokusai.co.jp/ski/ 「スキー場営業予定（12月23日）」12/23 8:00現在。2026-12-23 夕方に確認）
    // 12/27（日）に一部滑走でオープンの予定。最新の情報は26日17時ごろに案内（公式 https://jkokusai.co.jp/ski/news/20261226_2/ 12/26 10:00現在。2026-12-26 午後に確認）
    // 12/27（日）オープンを確認。リフト6本・4コース、8:00〜17:00（公式 https://jkokusai.co.jp/ski/gelande/ 12/27 8:00現在。2026-12-27 朝に確認）
    openingDate: "2026-12-27",
    url: "https://jkokusai.co.jp/ski/",
    // 少雪のため12/26（土）までオープンを見合わせ。12/27（日）以降は降雪状況を見て案内（公式 https://jkokusai.co.jp/ski/news/20261210/ 12/24 8:00現在。2026-12-24 朝に確認）
    updatedAt: "2026-12-27",
    tags: ["キッズパーク", "ナイター", "駅直結"],
  }),
  more({
    id: "chateau-shiozawa",
    name: "シャトー塩沢スキー場",
    prefecture: "新潟",
    areaKey: "yuzawa",
    areaLabel: "南魚沼",
    status: "planned",
    // 積雪不足でスキー場の営業を延期、営業日は未定（公式トップ 2026-12-19付のお知らせ。2026-12-20 確認）
    // 12/26・27はクローズ。年末の営業に向けて準備中（公式 https://chateau-shiozawa.jp/7017/ 2026-12-26付。2026-12-26 午後に確認）
    // 12/28（月）から一部オープンの予定。山頂・吉里第四・一本杉第一リフト。積雪で変わる場合あり（公式 https://chateau-shiozawa.jp/7017/ 2026-12-26付。2026-12-27 14時すぎに確認）
    // 12/29（火）に一部滑走可の予定。山頂・吉里第四・一本杉第一リフト。積雪で変わる場合あり。12/28に営業したかは公式に案内がない（公式 https://chateau-shiozawa.jp/7017/ 2026-12-28付。2026-12-28 夜に確認）
    // 12/29 当日に営業しているかの案内は公式に出ていない（12/28付の「営業予定」のまま）。確かめられるまで updatedAt は進めない（公式 https://chateau-shiozawa.jp/7017/ 2026-12-29 10時すぎに確認）
    // 冬のトップの帯に「12月30日ゲレンデ一部滑走可 積雪60cm」（前の日は「12月29日・30cm」で、毎日書き換わっている）。12/30の営業中として扱う（公式 https://chateau-shiozawa.jp/winter/ 2026-12-30 朝に確認）
    openingDate: "2026-12-29",
    url: "https://chateau-shiozawa.jp/",
    updatedAt: "2026-12-30",
  }),
  more({
    id: "muika",
    name: "ムイカスノーリゾート",
    prefecture: "新潟",
    areaKey: "yuzawa",
    areaLabel: "南魚沼",
    status: "planned",
    // 12/24（木）予定のオープンは積雪不足で延期、新しい日は未定（降雪の状況に応じて公式サイト・SNSで案内）
    // （公式 https://www.muikamachi.com/info/ 2026-12-21付「【2026-27シーズン オープン延期のお知らせ】」。2026-12-21 夜に確認）
    // 営業開始日は決まり次第、案内（公式 https://www.muikamachi.com/ski/ 「12月26日9時現在の降雪状況」。2026-12-26 午後に確認）
    // 12/28（月）から営業開始。第1クワッド・第2ペア、4コースの予定（公式 https://www.muikamachi.com/info/ 2026-12-26付「12月28日（月）よりウィンターシーズンの営業を開始します！」。2026-12-27 14時すぎに確認）
    // 12/28（月）の営業開始を確認。第1クワッド・第2ペア、16:00まで（公式 https://www.muikamachi.com/ski/ 12/28 6:30現在。2026-12-28 朝に確認）
    openingDate: "2026-12-28",
    url: "https://www.muikamachi.com/ski/",
    tags: ["キッズ向け緩斜面"],
    updatedAt: "2026-12-28",
  }),
  more({
    id: "muikamachi-hakkaisan",
    name: "六日町八海山スキー場",
    prefecture: "新潟",
    areaKey: "yuzawa",
    areaLabel: "南魚沼",
    status: "planned",
    // 12/27（日）の営業開始を目指して準備中（公式 https://www.princehotels.co.jp/ski/hakkaisan/winter/ 2026-12-25更新。2026-12-26 朝に確認）
    // 12/27（日）から営業開始。ロープウェーと第3高速リフトを運行（公式 https://www.princehotels.co.jp/ski/hakkaisan/informations/2026-27OPEN_1226/ 2026-12-26付。2026-12-26 午後に確認）
    // 12/27（日）の営業を確認。リフト2本・2コース（公式 https://www.princehotels.co.jp/ski/hakkaisan/winter/ 12/27 7:30現在。2026-12-27 朝に確認）
    openingDate: "2026-12-27",
    stats: [{ label: "コース数", value: "11" }],
    tags: ["ロープウェイ"],
    url: "https://www.princehotels.co.jp/ski/hakkaisan/winter/",
    updatedAt: "2026-12-27",
  }),
  more({
    id: "hakkaisan-sanroku",
    name: "八海山麓スキー場",
    prefecture: "新潟",
    areaKey: "yuzawa",
    areaLabel: "南魚沼",
    status: "planned",
    // 12/25（金）予定のオープンは積雪不足で延期、新しい日は未定（滑走環境が整い次第、公式サイトで案内）
    // （公式 https://hakkai36.com/ 2026-12-23付「2026-27シーズン オープン延期のお知らせ」。2026-12-23 夕方に確認）
    // クローズのまま（公式 https://hakkai36.com/ 12/26 15:15更新。2026-12-26 午後に確認）
    // クローズのまま（公式 https://hakkai36.com/ 12/30 7:30更新。2026-12-30 朝に確認）
    // クローズのまま（公式 https://hakkai36.com/ 12/31 7:25更新。2026-12-31 の表示で確認）
    // 1/2（土）にオープン（公式 https://hakkai36.com/ 1/2 7:50更新「本日1月2日オープンいたします」。2027-01-02 朝に確認）
    openingDate: "2027-01-02",
    tags: ["ソリ専用ゲレンデ"],
    url: "https://hakkai36.com/",
    updatedAt: "2027-01-02",
  }),
  more({
    id: "okutadami",
    name: "奥只見丸山スキー場",
    prefecture: "新潟",
    areaKey: "yuzawa",
    areaLabel: "奥只見",
    status: "planned",
    openingDate: "2026-11-28",
    url: "https://www.okutadami.co.jp/",
    // オープン日は公式サイトで確認（2026-12-09）
    updatedAt: "2026-12-28",
    tags: ["春スキー"],
  }),
];
