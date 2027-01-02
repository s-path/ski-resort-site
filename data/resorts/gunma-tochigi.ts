import { POSTPONED_TBD, postponed } from "@/lib/opening-labels";
import type { Resort } from "@/lib/resort-types";
import { more } from "./helpers";

/** 群馬・栃木（2026-11 追加） */
export const MORE_GUNMA_TOCHIGI: Resort[] = [
  more({
    id: "minakami-kogen",
    name: "水上高原スキーリゾート",
    prefecture: "群馬",
    areaKey: "minakami",
    areaLabel: "水上",
    status: "planned",
    // オープン延期の第2報：12/23（水）〜25（金）もクローズ。12/26（土）以降は追って案内
    // （公式 https://www.minakami-ski.jp/ 2026-12-20 確認）
    // オープン延期の第3報：12/26（土）までゲレンデはクローズ。2つのキッズパークだけ12/25（金）から営業開始予定
    // （公式 https://www.minakami-ski.jp/ 12/23 5:00現在。2026-12-23 夕方に確認）
    // 12/27以降の案内は公式に出ていない。運行状況の表も空欄（公式 https://www.minakami-ski.jp/information/ 2026-12-28 夜に確認）
    // 新しい日程の発表なし。オープンのお知らせは12/18付の延期が最新（公式 https://www.minakami-ski.jp/news/ 2026-12-30 朝に確認）
    // 新しい日程の発表なし（公式 https://www.minakami-ski.jp/news/ 2026-12-31 朝に確認）
    // 新しい日程の発表なし（公式 https://www.minakami-ski.jp/news/ 2027-01-01 朝に確認）
    // 新しい日程の発表なし（公式 https://www.minakami-ski.jp/news/ 2027-01-02 朝に確認）
    openingLabel: postponed("新しい日程は確認中"),
    stats: [{ label: "コース数", value: "12" }],
    tags: ["キッズパーク"],
    url: "https://www.minakami-ski.jp/",
    updatedAt: "2027-01-02",
  }),
  more({
    id: "fujiwara",
    name: "水上高原・奥利根温泉 藤原スキー場",
    prefecture: "群馬",
    areaKey: "minakami",
    areaLabel: "水上",
    status: "planned",
    // 12/27（日）オープン。第一・第二リフトを運行中（公式 https://fujiwaraski.com/ 「本日のゲレンデ状況」2026-12-27。2026-12-27 14時すぎに確認）
    openingDate: "2026-12-27",
    tags: ["キッズパーク", "温泉"],
    url: "https://fujiwaraski.com/",
    updatedAt: "2026-12-27",
  }),
  more({
    id: "norn",
    name: "ノルンみなかみスキー場",
    prefecture: "群馬",
    areaKey: "minakami",
    areaLabel: "水上",
    status: "planned",
    // 12/18予定のオープンは延期、新しい日は未定（公式 norn.co.jp 2026-12-15「オープン延期」のお知らせ https://norn.co.jp/winter/news/post-10168/ 。2026-12-16 確認）
    // 12/24（木）オープン決定（公式 https://norn.co.jp/winter/ 「本日のノルン」12/23 14:00更新「12月24日（木）オープン決定！」。2026-12-23 夕方に確認）
    openingDate: "2026-12-24",
    // 2026-12-24 朝、公式で営業開始を確認（Eコース・第2リフト。https://norn.co.jp/winter/gerande/ 12/24 07:15更新「本日よりオープンします！」）
    updatedAt: "2026-12-24",
    tags: ["ナイター", "駅から無料バス", "キッズパーク"],
    url: "https://www.norn.co.jp/",
  }),
  more({
    id: "houdaigi",
    name: "群馬みなかみほうだいぎスキー場",
    prefecture: "群馬",
    areaKey: "minakami",
    areaLabel: "水上",
    status: "planned",
    // 12/12予定のオープンは積雪不足で延期、新しい日は未定（公式 hodaigi.jp 2026-12-10「オープン延期」のお知らせ https://hodaigi.jp/news-event/2158/ 。2026-12-14 確認）
    // 12/25（金）オープン（公式 hodaigi.jp トップ「12月25日(金)～オープンいたします」。2026-12-22 夜に確認）
    openingDate: "2026-12-25",
    url: "https://hodaigi.jp/",
    updatedAt: "2026-12-29",
    stats: [
      { label: "コース数", value: "16" },
      { label: "リフト数", value: "7" },
    ],
    tags: ["キッズパーク", "スノーパーク"],
  }),
  more({
    id: "mt-t",
    name: "Mt.T by 星野リゾート",
    prefecture: "群馬",
    areaKey: "minakami",
    areaLabel: "谷川岳",
    status: "planned",
    // 12/27（日）オープン。谷川岳ロープウェイと天神平ペアリフトを運行中（公式 https://tanigawadake-joch.com/mt-t/conditions/ 12/27 13:38更新。2026-12-27 14時すぎに確認）
    openingDate: "2026-12-27",
    tags: ["ロープウェイ", "非圧雪パウダー"],
    url: "https://tanigawadake-joch.com/mt-t/",
    updatedAt: "2026-12-27",
  }),
  more({
    id: "oguna-hotaka",
    name: "オグナほたかスキー場",
    prefecture: "群馬",
    areaKey: "minakami",
    areaLabel: "尾瀬",
    status: "planned",
    // 12/25（金）予定のオープンは積雪不足で延期、新しい日は未定（目途が立ち次第、公式サイト・SNSで案内）
    // （公式 https://k-hotaka.jp/ogna/news/3124/ 2026-12-23付「オープン日延期のお知らせ」。2026-12-23 夕方に確認）
    // 12/28（月）を目指していたオープンも見送り、日程未定のまま（同じお知らせの12/26更新。2026-12-26 23時すぎに確認）
    // 新しい日程の発表なし（公式 https://k-hotaka.jp/ogna/news/ 2026-12-30 朝に確認）
    // 積雪不足で延期のまま（公式 https://k-hotaka.jp/ogna/news/ 2026-12-30更新「オープン日延期のお知らせ」。2026-12-31 朝に確認）
    // 積雪不足で延期のまま（公式 https://k-hotaka.jp/ogna/news/ 2027-01-01 朝に確認）
    // 1/2（土）にオープン。第1ペアと第2ロマンスの2基（公式 https://k-hotaka.jp/ogna/news/3147/ 2027-01-01付「オープン日が決定しました！」、https://k-hotaka.jp/ogna/slope-guide/ 1/2 6:34更新。2027-01-02 朝に確認）
    openingDate: "2027-01-02",
    stats: [
      { label: "コース数", value: "13" },
      { label: "リフト数", value: "6" },
      { label: "標高", value: "1,200〜1,828 m" },
    ],
    tags: ["キッズパーク", "スノーパーク", "非圧雪パウダー"],
    url: "https://k-hotaka.jp/ogna/",
    updatedAt: "2027-01-02",
    newsUrl: "https://k-hotaka.jp/ogna/news/",
  }),
  more({
    id: "oze-tokura",
    name: "スノーパーク尾瀬戸倉",
    prefecture: "群馬",
    areaKey: "minakami",
    areaLabel: "尾瀬",
    status: "planned",
    openingDate: "2026-12-24",
    stats: [
      { label: "コース数", value: "9" },
      { label: "リフト数", value: "6" },
      { label: "標高", value: "1,080〜1,410 m" },
    ],
    tags: ["スノーパーク"],
    url: "https://ozetokura.co.jp/",
    // 12/24（木）オープン。滑走できるのは第2ペアAリフト沿いのみ、10:00〜16:00、リフト無料（公式 https://ozetokura.co.jp/ 。2026-12-24 朝に確認）
    updatedAt: "2026-12-29",
  }),
  more({
    id: "palcall",
    name: "パルコール嬬恋リゾート",
    prefecture: "群馬",
    areaKey: "kusatsu",
    areaLabel: "嬬恋",
    status: "planned",
    // 12/5予定のオープンは延期、新しい日は未定。ホテルのみ営業（公式 palcallresort.com。2026-12-14 確認）
    // 2026-12-23 朝、公式（営業時間・コースマップ）で営業開始を確認。滑走可能コースは D2・D3・D4
    updatedAt: "2026-12-28",
    // 12/23（水）から営業開始（公式 palcallresort.com「26‐27シーズンオープンについて」。2026-12-22 夜に確認）
    openingDate: "2026-12-23",
    url: "https://palcallresort.com/",
    tags: ["ゴンドラ"],
  }),
  more({
    id: "nikko-yumoto",
    name: "日光湯元温泉スキー場",
    prefecture: "栃木",
    areaKey: "nasu",
    areaLabel: "日光",
    status: "planned",
    // 12/25（金）予定のオープンは積雪不足で延期。当日はオープン式典のみ行い、リフトは運休。新しい日は出ていない
    // （公式 https://nikkoyumoto-ski.com/ トップの 2026-12-24付のお知らせ。2026-12-24 15:35 に確認）
    openingLabel: POSTPONED_TBD,
    stats: [
      { label: "コース数", value: "4" },
      { label: "リフト数", value: "3" },
      { label: "標高", value: "1,500〜1,800 m" },
    ],
    tags: ["温泉", "キッズパーク", "初心者ゲレンデ"],
    url: "https://nikkoyumoto-ski.com/",
    updatedAt: "2026-12-24",
  }),
];
