import { NO_VALUE, type Resort } from "@/lib/resort-types";
import { SNOW } from "./helpers";
import { SHIGA_RESORTS } from "./shiga";

/** 最初に登録したスキー場（志賀高原を含む）。並び順は一覧の既定の順になる */
export const INITIAL_RESORTS: Resort[] = [
  {
    id: "karuizawa-prince",
    name: "軽井沢プリンスホテルスキー場",
    prefecture: "長野",
    areaKey: "karuizawa",
    areaLabel: "軽井沢",
    status: "open",
    openingDate: "2026-10-31",
    stats: [
      SNOW,
      { label: "営業開始", value: "10/31" },
      { label: "コース数", value: NO_VALUE },
      { label: "最長滑走", value: NO_VALUE },
    ],
    tags: ["新幹線で行ける"],
    url: "https://www.princehotels.co.jp/ski/karuizawa/",
  },
  {
    id: "yeti",
    name: "スノーパーク イエティ",
    prefecture: "静岡",
    areaKey: "fuji",
    areaLabel: "富士山麓",
    status: "open",
    openingDate: "2026-10-23",
    stats: [
      SNOW,
      { label: "営業開始", value: "10/23" },
      { label: "コース数", value: "4" },
      { label: "御殿場ICから", value: "約30分" },
    ],
    tags: ["初心者ゲレンデ", "ナイター"],
    url: "https://www.yeti-resort.com/",
  },
  {
    id: "sayama",
    name: "狭山スキー場",
    prefecture: "埼玉",
    areaKey: "sayama",
    areaLabel: "屋内",
    status: "open",
    openingDate: "2026-10-30",
    stats: [
      { label: "積雪", value: "屋内" },
      { label: "営業開始", value: "10/30" },
      { label: "コース数", value: NO_VALUE },
      { label: "最長滑走", value: NO_VALUE },
    ],
    tags: ["屋内"],
  },
  {
    id: "hunter",
    name: "ハンターマウンテン塩原",
    prefecture: "栃木",
    areaKey: "nasu",
    areaLabel: "那須塩原",
    status: "planned",
    openingDate: "2026-11-28",
    stats: [
      SNOW,
      { label: "山頂標高", value: "1,643 m" },
      { label: "コース数", value: "12" },
      { label: "ダウンヒル", value: "3,000 m" },
    ],
    tags: ["ゴンドラ", "キッズパーク", "スノーパーク"],
    url: "https://www.hunter.co.jp/",
    newsUrl: "https://www.hunter.co.jp/winter/news/",
  },
  {
    id: "tambara",
    name: "たんばらスキーパーク",
    prefecture: "群馬",
    areaKey: "minakami",
    areaLabel: "水上・尾瀬",
    status: "planned",
    openingDate: "2026-11-28",
    stats: [
      SNOW,
      { label: "標高", value: "1,250–1,550 m" },
      { label: "営業期間", value: "〜5/5" },
      { label: "沼田ICから", value: "約30分" },
    ],
    tags: ["春スキー", "春の早朝営業", "キッズパーク"],
    url: "https://www.tambara.co.jp/",
  },
  {
    id: "oze-iwakura",
    name: "ホワイトワールド尾瀬岩鞍",
    prefecture: "群馬",
    areaKey: "minakami",
    areaLabel: "尾瀬",
    status: "planned",
    // 12/12予定のオープンは積雪不足で延期、新しい日は未定（公式 oze-iwakura.co.jp 2026-12-09 のお知らせ。2026-12-14 確認）
    // 12/26（土）オープン。ファミリーコースのみ・第2ロマンスリフト 8:45〜15:45（公式 2026-12-24付「スキー場オープンのお知らせ」。2026-12-25 朝に確認）
    updatedAt: "2026-12-26",
    // 2026-12-26 朝、公式で営業を確認。ファミリーコースのみ滑走可、第2ロマンスリフト 8:45〜15:45（公式 https://www.oze-iwakura.co.jp/ski/slopeguide/today/ 12/26 更新）
    openingDate: "2026-12-26",
    stats: [
      SNOW,
      { label: "コース数", value: NO_VALUE },
      { label: "最長滑走", value: NO_VALUE },
      { label: "沼田ICから", value: "約60分" },
    ],
    tags: ["ナイター（指定日）", "春スキー"],
    url: "https://www.oze-iwakura.co.jp/",
  },
  {
    id: "katashina",
    name: "かたしな高原スキー場",
    prefecture: "群馬",
    areaKey: "minakami",
    areaLabel: "尾瀬",
    status: "planned",
    // 12/24予定から12/26（土）に変更（公式 katashinakogen.co.jp 2026-12-21付「オープン日変更のお知らせ」。2026-12-21 午後に確認）
    // 2026-12-26 朝、公式で営業を確認。あやめコース・第1リフトのみ（公式 https://katashinakogen.co.jp/2027today/ 2026-12-26付）
    openingDate: "2026-12-26",
    stats: [
      SNOW,
      { label: "コース数", value: "11" },
      { label: "沼田ICから", value: "約29 km" },
      { label: "練馬ICから", value: "約110分" },
    ],
    tags: ["スキーヤー専用", "ファミリー向け"],
    url: "https://www.katashinakogen.co.jp/",
    updatedAt: "2026-12-29",
  },
  {
    id: "kawaba",
    name: "川場スキー場",
    prefecture: "群馬",
    areaKey: "minakami",
    areaLabel: "川場",
    status: "planned",
    openingDate: "2026-12-05",
    stats: [
      SNOW,
      { label: "コース数", value: "12" },
      { label: "最長滑走", value: "2.0 km" },
      { label: "沼田ICから", value: "約25分" },
    ],
    tags: ["非圧雪エリア", "人工降雪機", "キッズパーク"],
    url: "https://www.kawaba.co.jp/",
    newsUrl: "https://www.kawaba.co.jp/topics/",
  },
  {
    id: "marunuma",
    name: "丸沼高原スキー場",
    prefecture: "群馬",
    areaKey: "minakami",
    areaLabel: "尾瀬",
    status: "planned",
    // 12/4予定から前倒しで12/3（木）オープン（公式 marunuma.jp/winter/14231/ 2026-11-30 のお知らせ。2026-12-09 確認）
    updatedAt: "2026-12-09",
    openingDate: "2026-12-03",
    stats: [
      SNOW,
      { label: "コース数", value: "12" },
      { label: "最長滑走", value: "4 km" },
      { label: "標高", value: "1,400〜2,000 m" },
    ],
    tags: ["ロープウェイ", "春スキー"],
    url: "https://www.marunuma.jp/",
  },
  {
    id: "okutone",
    name: "奥利根スノーパーク",
    prefecture: "群馬",
    areaKey: "minakami",
    areaLabel: "水上",
    // 12/12予定のオープンは積雪不足で延期、新しい日は未定（公式 okutone.jp「本日の営業」2026-12-10 17:30更新。2026-12-14 確認）
    status: "planned",
    // 12/25（金）予定のプレオープン（向山ゲレンデのみ）も積雪不足で延期、新しい日は未定（公式 https://okutone.jp/ 2026-12-25 08:00更新。2026-12-25 15:45 確認）
    updatedAt: "2026-12-31",
    // プレオープンは延期のまま、日程未定（公式 https://okutone.jp/ 12/26 8:30更新。2026-12-26 午後に確認）
    // プレオープンは延期のまま、日程未定（公式 https://okutone.jp/ 2026-12-29 昼の表示で確認）
    // 12/30（水）にプレオープン。滑れるのは向山ゲレンデだけ（公式 https://okutone.jp/ 12/30 7:00更新「本日12月30日、プレオープンいたします！」、https://okutone.jp/gelande/ 12/31 7:30更新でも営業。2026-12-31 朝に確認）
    openingDate: "2026-12-30",
    stats: [
      SNOW,
      { label: "コース数", value: NO_VALUE },
      { label: "最長滑走", value: NO_VALUE },
      { label: "水上ICから", value: "約15分" },
    ],
    tags: ["ナイター", "駅から無料シャトル"],
    url: "https://okutone.jp/",
  },
  {
    id: "whitevalley",
    name: "ホワイトバレーみなかみスキー場",
    prefecture: "群馬",
    areaKey: "minakami",
    areaLabel: "水上",
    // 2026-27シーズンは設備更新のため営業休止（公式X @whitevalleyski 2026-09-25 の投稿。2026-12-04 確認）
    updatedAt: "2026-12-04",
    status: "closed",
    stats: [
      SNOW,
      { label: "コース数", value: NO_VALUE },
      { label: "最長滑走", value: NO_VALUE },
      { label: "水上ICから", value: "約7 km" },
    ],
    tags: ["非圧雪パウダー", "キッズ向け緩斜面"],
    url: "https://www.whitevalley.jp/",
  },
  {
    id: "kusatsu",
    name: "草津温泉スキー場",
    prefecture: "群馬",
    areaKey: "kusatsu",
    areaLabel: "草津",
    status: "planned",
    // 12/22（火）に天狗山ファミリーゲレンデ（初級450m）だけオープン。ゴンドラに乗っての滑走は不可
    // （公式 https://www.932-onsen.com/winter/news/845.php 2026-12-21付。2026-12-22 確認）
    openingDate: "2026-12-22",
    stats: [
      SNOW,
      { label: "ロングラン", value: "4 km" },
      { label: "コース数", value: "5" },
      { label: "渋川伊香保ICから", value: "約80分" },
    ],
    tags: ["ゴンドラ", "温泉", "キッズパーク"],
    url: "https://www.932-onsen.com/winter/",
    updatedAt: "2026-12-29",
  },
  {
    id: "manza",
    name: "万座温泉スキー場",
    prefecture: "群馬",
    areaKey: "kusatsu",
    areaLabel: "万座",
    status: "planned",
    // 12/19 オープン。8:00 現在 コース1/14・リフト1/4（公式 princehotels.co.jp/ski/manza/winter/ 本日のゲレンデ情報。2026-12-19 確認）
    openingDate: "2026-12-19",
    updatedAt: "2026-12-19",
    stats: [
      SNOW,
      { label: "標高", value: "1,800 m" },
      { label: "コース数", value: "14" },
      { label: "碓氷軽井沢ICから", value: "約90分" },
    ],
    tags: ["温泉", "パウダースノー"],
    url: "https://www.princehotels.co.jp/ski/manza/winter/",
  },
  {
    id: "kazawa",
    name: "鹿沢スノーエリア",
    prefecture: "群馬",
    areaKey: "kusatsu",
    areaLabel: "嬬恋",
    status: "open",
    openingDate: "2026-11-21",
    stats: [
      SNOW,
      { label: "コース数", value: "10" },
      { label: "標高差", value: "500 m" },
      { label: "上田菅平ICから", value: "約26 km" },
    ],
    tags: ["人工降雪機", "早期オープン"],
    url: "http://www.kazawa.com/snow/",
  },
  {
    id: "karuizawa-snowpark",
    name: "軽井沢スノーパーク",
    prefecture: "群馬",
    areaKey: "kusatsu",
    areaLabel: "北軽井沢",
    status: "planned",
    // 12/24（木）はキッズパークとちびっこゲレンデだけ営業。第3ペアリフト・エッグコースは12/26（土）からの予定（公式 karuizawa-snowpark.com「2026年12月24日スキー場OPENについて」。2026-12-22 夜に確認）
    // 12/27（日）もキッズパークとちびっこゲレンデだけ。第3ペアリフト・エッグコースは12/28（月）以降の営業を予定（公式 https://karuizawa-snowpark.com/news/ 2026-12-26付「スキー場営業予定（2026年12月27日）」。2026-12-27 14時すぎに確認）
    // 12/28（月）に第3ペアリフトの営業を開始。滑れるのはエッグコースのみ（公式 https://karuizawa-snowpark.com/news/ 2026-12-27付「12/28（月）第3ペアリフト営業開始いたします！」。2026-12-28 朝に確認）
    // 12/28（月）の営業を確認。第3ペアリフトとエッグコースが「○」（公式 https://karuizawa-snowpark.com/ のリフト運行状況 12/28。2026-12-28 夜に確認）
    openingDate: "2026-12-28",
    // 12/12予定から雪不足で延期し12/19（土）（公式 karuizawa-snowpark.com 2026-12-04 のお知らせ。2026-12-10 確認）
    // 2026-12-24 朝、公式で確認：営業はキッズパークとちびっこゲレンデだけ。A〜Fコースは「滑走不可」、第3ペアリフト・エッグコースの営業開始は「現在のところ未定」
    // （公式 https://karuizawa-snowpark.com/ 9:13現在。12/26開始の予定は取り消し）
    updatedAt: "2026-12-28",
    stats: [
      SNOW,
      { label: "標高", value: "1,300 m" },
      { label: "コース数", value: "6" },
      { label: "碓氷軽井沢ICから", value: "約45分" },
    ],
    tags: ["キッズパーク", "雪遊びエリア"],
    url: "https://karuizawa-snowpark.com/",
  },
  {
    id: "yuzawa-kogen",
    name: "湯沢高原スキー場",
    prefecture: "新潟",
    areaKey: "yuzawa",
    areaLabel: "越後湯沢",
    // 12/18はロープウェイの冬季観光営業のみ開始。スキー営業の開始は降雪・ゲレンデの状況を見て告知（公式 https://www.yuzawakogen.com/topics/winter-info-topics/ 2026-12-11 17:00更新。2026-12-12 確認）
    status: "planned",
    updatedAt: "2026-12-28",
    // 12/28（月）からスキー営業を開始の予定。コスモス・パノラマの2コース（公式 https://www.yuzawakogen.com/topics/winter-info-topics/ 2026-12-27付。2026-12-27 14時すぎに確認）
    // 12/28（月）のスキー営業開始を確認（公式トップ https://www.yuzawakogen.com/ 12/28 9:00更新。2026-12-28 朝に確認）
    openingDate: "2026-12-28",
    stats: [
      SNOW,
      { label: "標高", value: "370–1,170 m" },
      { label: "コース数", value: "8" },
      { label: "最長滑走", value: "5,000 m" },
    ],
    tags: ["ロープウェイ", "キッズパーク", "新幹線で行ける"],
    url: "https://www.yuzawakogen.com/",
    detail: {
      description:
        "大型ロープウェイで山頂エリアへ。山頂から麓まで続くロングコースが特徴です。",
      specs: [
        { label: "標高", value: "370–1,170 m" },
        { label: "標高差", value: "800 m" },
        { label: "コース数", value: "8" },
        { label: "最長滑走距離", value: "5,000 m" },
        { label: "最大斜度", value: "28°" },
        { label: "非圧雪", value: "10%" },
      ],
      levels: { beginner: 50, intermediate: 20, advanced: 30 },
      lifts: [
        { label: "ロープウェイ（166人乗り）", count: 1 },
        { label: "3人乗りリフト", count: 1 },
        { label: "2人乗りリフト", count: 3 },
        { label: "エスカレーター", count: 2 },
      ],
      facilities: [
        { label: "キッズパーク", available: true },
        { label: "スノーボード", available: true },
        { label: "スノーパーク", available: false },
        { label: "ナイター", available: false },
      ],
      access: [
        { label: "車", value: `練馬ICから ${NO_VALUE}` },
        { label: "電車", value: "東京駅から上越新幹線で越後湯沢駅へ" },
      ],
    },
  },
  {
    id: "edelweiss",
    name: "エーデルワイススキーリゾート",
    prefecture: "栃木",
    areaKey: "nasu",
    areaLabel: "日光",
    status: "planned",
    // 12/25（金）から営業。オープンコースはプロムナードコース（約1,400m）、運行は第1クワッドリフト。コース幅が狭くブッシュあり
    // （公式 https://edelsnow.com/topics/ 2026-12-22付「2026年12月25日(金曜日)営業のご案内」。2026-12-22 夜に確認）
    openingDate: "2026-12-25",
    // 予定どおり12/25（金）から営業（公式 https://edelsnow.com/ 「今日の滑走可能コース＆運転リフト（2026.12.25）」。2026-12-25 夕方に確認）
    updatedAt: "2026-12-25",
    stats: [
      SNOW,
      { label: "コース数", value: "10" },
      { label: "最長滑走", value: NO_VALUE },
      { label: "今市ICから", value: "約60分" },
    ],
    tags: ["キッズパーク", "駅から無料バス（土日祝）"],
    url: "https://edelsnow.com/",
  },
  {
    id: "happo",
    updatedAt: "2026-12-29",
    name: "白馬八方尾根スキー場",
    prefecture: "長野",
    areaKey: "hakuba",
    areaLabel: "白馬",
    status: "planned",
    // 12/1予定から前倒し：11/21（土）11時プレオープン、11/22グランドオープン（公式・白馬村観光局）
    openingDate: "2026-11-21",
    stats: [
      SNOW,
      { label: "コース数", value: "16" },
      { label: "最長滑走", value: "8,000 m" },
      { label: "リフト", value: "19本" },
    ],
    tags: ["ゴンドラ", "スノーパーク", "キッズパーク"],
    url: "https://www.happo-one.jp/",
    newsUrl: "https://www.happo-one.jp/news/",
  },
  {
    id: "sunmeadows",
    name: "サンメドウズ清里スキー場",
    prefecture: "山梨",
    areaKey: "kiyosato",
    areaLabel: "清里",
    status: "planned",
    openingDate: "2026-12-24",
    // 12/12予定から延期し12/19（土）（公式 sunmeadows.co.jp/winter/。2026-12-10 確認）
    // 12/24（木）にG2コースでオープン。フラワーリフトのみ運行（公式 https://www.sunmeadows.co.jp/winter/today/ 。2026-12-24 朝に確認）
    updatedAt: "2026-12-29",
    stats: [
      SNOW,
      { label: "山頂標高", value: "1,900 m" },
      { label: "コース数", value: "8" },
      { label: "長坂ICから", value: "約20分" },
    ],
    tags: ["キッズパーク", "スノーパーク"],
    url: "http://www.sunmeadows.co.jp/",
    newsUrl: "https://www.sunmeadows.co.jp/news_w/",
  },
  {
    id: "fujiten",
    name: "ふじてんスノーリゾート",
    prefecture: "山梨",
    areaKey: "fuji",
    areaLabel: "富士山麓",
    status: "planned",
    // 12/24（木）オープン決定。スラロームコース・クワッドリフトで営業（公式 https://www.fujiten.net/ 2026-12-23付。2026-12-23 夕方に確認）
    // 12/25（金）はクローズ、12/26（土）11:00に再オープン（公式 https://www.fujiten.net/slopeguide/condition/ 12/26 15:14現在。2026-12-26 午後に確認）
    openingDate: "2026-12-24",
    url: "https://www.fujiten.net/",
    // オープン日は公式サイトで確認（2026-12-09）
    // 2026-12-24 朝、公式で営業開始を確認（スラロームコース。https://www.fujiten.net/slopeguide/condition/ 12/24 08:14更新）
    updatedAt: "2026-12-26",
    stats: [
      SNOW,
      { label: "標高", value: "1,285–1,485 m" },
      { label: "コース数", value: "7" },
      { label: "河口湖ICから", value: "約20分" },
    ],
    tags: ["スノーパーク", "キッズパーク", "ナイター"],
  },
  {
    id: "kamui-misaka",
    name: "カムイみさかスキー場",
    prefecture: "山梨",
    areaKey: "fuji",
    areaLabel: "御坂",
    status: "planned",
    // 12/27（日）に再オープン。レインボーコースのみ、第1ペアリフト 9:00〜16:30（公式 https://misaka.kamuisp.com/ 12/27。2026-12-27 朝に確認）
    openingDate: "2026-12-19",
    url: "https://misaka.kamuisp.com/",
    // 12/19 オープン。第1ペアリフト運行・レインボーコースのみ・積雪30cm（公式 misaka.kamuisp.com 本日のリフト運行状況。2026-12-19 確認）
    updatedAt: "2026-12-27",
    stats: [
      SNOW,
      { label: "標高", value: "850–1,050 m" },
      { label: "コース数", value: "5" },
      { label: "一宮御坂ICから", value: "約15分" },
    ],
    tags: ["駐車場無料"],
  },
  {
    id: "kagura",
    name: "かぐらスキー場",
    prefecture: "新潟",
    areaKey: "yuzawa",
    areaLabel: "苗場・三俣",
    status: "planned",
    openingDate: "2026-12-02",
    stats: [
      SNOW,
      { label: "コース数", value: "30" },
      { label: "最長滑走", value: "6,000 m" },
      { label: "リフト", value: "12基" },
    ],
    tags: ["ゴンドラ", "春スキー", "パウダー"],
    url: "https://www.princehotels.co.jp/ski/kagura/",
  },
  {
    id: "naeba",
    name: "苗場スキー場",
    prefecture: "新潟",
    areaKey: "yuzawa",
    areaLabel: "苗場",
    status: "planned",
    // 12/22（火）から「J1 筍平ゲレンデ」の1コースでオープン。積雪が少なくブッシュが出ている場所あり
    // （公式 https://www.princehotels.co.jp/ski/naeba/informations/today/corse/26-27now 12/21現在。2026-12-22 朝に確認）
    openingDate: "2026-12-22",
    stats: [
      SNOW,
      { label: "コース数", value: "24" },
      { label: "リフト", value: "12基" },
      { label: "ドラゴンドラ", value: "12/26〜" },
    ],
    tags: ["ゴンドラ", "ナイター", "キッズパーク"],
    url: "https://www.princehotels.co.jp/ski/naeba/",
    updatedAt: "2026-12-22",
  },
  {
    id: "kandatsu",
    name: "神立スノーリゾート",
    prefecture: "新潟",
    areaKey: "yuzawa",
    areaLabel: "越後湯沢",
    status: "planned",
    // 12/11（金）のプレOPENは高温・降雨で延期、新しい日は未定（公式 kandatsu.com 2026-12-09 のお知らせ。2026-12-14 確認）
    updatedAt: "2026-12-27",
    // 12/26（土）までクローズ。27日（日）にオープンできるかは26日15:00ごろに判断（公式 https://www.kandatsu.com/ 2026-12-25のお知らせ。2026-12-26 朝に確認）
    // 12/27（日）のオープンが決定。A・Cリフト、7:00〜16:00（公式 https://www.kandatsu.com/ 2026-12-26のお知らせ。2026-12-26 午後に確認）
    // 12/27（日）の営業を確認。A・Cリフトが「運行中」、5コース（公式 https://www.kandatsu.com/today/ 。2026-12-27 朝に確認）
    openingDate: "2026-12-27",
    stats: [
      SNOW,
      { label: "コース数", value: "16" },
      { label: "最長滑走", value: "3,500 m" },
      { label: "湯沢ICから", value: "約3分" },
    ],
    tags: ["ナイター", "スノーパーク"],
    url: "https://www.kandatsu.com/",
  },
  {
    id: "ishiuchi",
    name: "石打丸山スキー場",
    prefecture: "新潟",
    areaKey: "yuzawa",
    areaLabel: "石打",
    // 12/18予定のオープンは降雪の見込みが立たず見合わせ、準備が整い次第オープン（観光ゴンドラは12/18から営業）（公式 https://ishiuchi.or.jp/winter/event-all/ 2026-12-11 08:00更新。2026-12-14 確認）
    status: "planned",
    updatedAt: "2026-12-27",
    // 12/26（土）は暴風雪で終日運休。27日の営業内容は26日夕方に発表の予定（公式 https://ishiuchi.or.jp/ 12/26。2026-12-26 午後に確認）
    // 12/27（日）からスキー場の営業を開始。リフト・ゴンドラ5本、6コースの予定、9:00〜17:00（公式 https://ishiuchi.or.jp/winter/ 12/27 7:30更新。2026-12-27 朝に確認）
    openingDate: "2026-12-27",
    stats: [
      SNOW,
      { label: "コース数", value: "23" },
      { label: "リフト", value: "13基" },
      { label: "塩沢石打ICから", value: "約5分" },
    ],
    tags: ["ゴンドラ", "ナイター", "キッズパーク"],
    url: "https://ishiuchi.or.jp/",
  },
  {
    id: "gala",
    name: "GALA湯沢スキー場",
    prefecture: "新潟",
    areaKey: "yuzawa",
    areaLabel: "越後湯沢",
    status: "planned",
    // 12/26（土）までは観光営業を継続。27日のオープン可否は26日14時に発表（公式「ゲレンデオープン延期について（最新情報）」12/25。2026-12-25 確認）
    // 12/27（日）のゲレンデオープンを発表（公式 https://gala.co.jp/winter/information/openinfo/ 12/26。2026-12-26 午後に確認）
    // 12/27（日）ゲレンデオープンを確認。コースはメロディの一部・エンターテイメント・ジジ（公式 https://gala.co.jp/winter/information/today/ 12/27の営業情報。2026-12-27 朝に確認）
    openingDate: "2026-12-27",
    stats: [
      SNOW,
      { label: "コース数", value: "16" },
      { label: "ガーラ湯沢駅から", value: "直結" },
      { label: "営業", value: "〜5/5" },
    ],
    tags: ["ゴンドラ", "春スキー", "新幹線で行ける"],
    url: "https://gala.co.jp/winter/",
    updatedAt: "2026-12-27",
  },
  {
    id: "maiko",
    name: "舞子スノーリゾート",
    prefecture: "新潟",
    areaKey: "yuzawa",
    areaLabel: "舞子",
    status: "planned",
    // 12/28（月）の営業開始を目指して準備中。降雪状況で変わる場合あり（公式 https://www.maiko-resort.com/news/20261224popup.html 2026-12-24付。2026-12-24 夕方に確認）
    // 12/28（月）から営業開始。舞子エリアのセンタークワッドリフトのみ（公式 https://www.maiko-resort.com/news/202627openinfo.html 2026-12-27付。2026-12-27 14時すぎに確認）
    // 12/28（月）の営業開始を確認。パラダイスコース、9:00〜16:45（公式 https://www.maiko-resort.com/news/20261228info.html 12/28 7:00更新。2026-12-28 朝に確認）
    openingDate: "2026-12-28",
    stats: [
      SNOW,
      { label: "コース数", value: "26" },
      { label: "最長滑走", value: "6,000 m" },
      { label: "塩沢石打ICから", value: "約1分" },
    ],
    tags: ["ゴンドラ", "ナイター", "キッズパーク"],
    url: "https://www.maiko-resort.com/",
    updatedAt: "2026-12-28",
    newsUrl: "https://www.maiko-resort.com/news/",
  },
  {
    id: "goryu",
    name: "エイブル白馬五竜＆Hakuba47",
    prefecture: "長野",
    areaKey: "hakuba",
    areaLabel: "白馬",
    status: "open",
    openingDate: "2026-11-21",
    stats: [
      SNOW,
      { label: "営業", value: "〜5/5" },
      { label: "滑走エリア", value: "とおみ（一部）" },
      { label: "人工造雪機", value: "2基" },
    ],
    tags: ["ゴンドラ", "ナイター", "春スキー"],
    url: "https://www.hakubagoryu.jp/",
  },
  {
    id: "tsugaike",
    updatedAt: "2026-12-29",
    name: "つがいけマウンテンリゾート",
    prefecture: "長野",
    areaKey: "hakuba",
    areaLabel: "栂池",
    status: "planned",
    openingDate: "2026-12-01",
    stats: [
      SNOW,
      { label: "営業", value: "12/1〜5/5" },
      { label: "大人1日券", value: "9,800円" },
    ],
    tags: ["ゴンドラ", "ロープウェイ", "春スキー", "キッズパーク"],
    url: "https://www.tsugaike.gr.jp/",
  },
  ...SHIGA_RESORTS,
  {
    id: "ryuo",
    updatedAt: "2026-12-29",
    name: "竜王スキーパーク",
    prefecture: "長野",
    areaKey: "shiga",
    areaLabel: "北志賀",
    status: "planned",
    openingDate: "2026-12-05",
    stats: [
      SNOW,
      { label: "ロープウェイ", value: "166人乗り" },
      { label: "リフト", value: "7基" },
      { label: "最高地点", value: "1,770 m" },
    ],
    tags: ["ロープウェイ", "ナイター", "スノーパーク", "キッズパーク"],
    url: "https://ryuoo.com/",
  },
  {
    id: "nozawa",
    name: "野沢温泉スキー場",
    prefecture: "長野",
    areaKey: "shiga",
    areaLabel: "野沢温泉",
    status: "planned",
    openingDate: "2026-11-28",
    // 12/6からの休止を終えて、12/26（土）から営業再開。やまびこDコースのみ（公式 https://nozawaski.com/report/41877/ 、トップの運行情報 12/26 8:18更新。2026-12-26 朝に確認）
    updatedAt: "2026-12-26",
    stats: [
      SNOW,
      { label: "最長滑走", value: "10 km" },
      { label: "リフト", value: "17基" },
      { label: "標高差", value: "1,079 m" },
    ],
    tags: ["ゴンドラ", "ナイター", "春スキー", "キッズパーク"],
    url: "https://nozawaski.com/",
    newsUrl: "https://nozawaski.com/report/",
  },
  {
    id: "fujimi-panorama",
    name: "富士見パノラマリゾート",
    prefecture: "長野",
    areaKey: "yatsu",
    areaLabel: "富士見",
    status: "planned",
    // 12/26（土）オープン（公式 fujimipanorama.com/snow/ 2026-12-22付「12/26(土)オープン！」。2026-12-22 夜に確認）
    // 2026-12-26 朝、公式で営業を確認。ゴンドラを運行、滑れるのは山頂エリアの2コース（公式 https://www.fujimipanorama.com/snow/ 12/26 8:18更新）
    openingDate: "2026-12-26",
    // 12/12予定からオープン延期で12/19（土）（公式 fujimipanorama.com/snow/ 2026-12-08 のお知らせ。2026-12-09 確認）
    updatedAt: "2026-12-29",
    stats: [
      SNOW,
      { label: "コース数", value: "7" },
      { label: "最長滑走", value: "3,000 m" },
      { label: "標高差", value: "730 m" },
    ],
    tags: ["ゴンドラ"],
    url: "https://www.fujimipanorama.com/snow/",
    newsUrl: "https://www.fujimipanorama.com/snow/news/",
  },
  {
    id: "kurumayama",
    name: "車山高原SKYPARKスキー場",
    prefecture: "長野",
    areaKey: "yatsu",
    areaLabel: "車山",
    status: "planned",
    // 12/23（水）オープン決定。オープン時の滑走コースはファミリーコース（公式 winter.kurumayama-skypark.com トップ。2026-12-22 夜に確認）
    openingDate: "2026-12-23",
    // 12/12予定から積雪状況により延期し12/19（土）（公式 winter.kurumayama-skypark.com。2026-12-12 確認）
    // 2026-12-23 朝、公式トップで営業を確認（8:00現在「スキー場オープン！」。オープンコースはファミリーコース）
    updatedAt: "2026-12-29",
    stats: [
      SNOW,
      { label: "標高", value: "1,560–1,925 m" },
      { label: "リフト", value: "5基" },
      { label: "晴天率", value: "約80%" },
    ],
    tags: ["キッズパーク"],
    url: "https://winter.kurumayama-skypark.com/",
  },
  {
    id: "chateraise-nobeyama",
    name: "シャトレーゼスキーバレー野辺山",
    prefecture: "長野",
    areaKey: "yatsu",
    areaLabel: "野辺山",
    status: "planned",
    // 12/28（月）オープン予定に変更。はじめはバレー1コースのみ（公式 https://nobeyama.chateraiseski.jp/news/information/4159.html 2026-12-24付。2026-12-26 朝に確認）
    // 12/28（月）の営業を確認。バレーリフト・バレー1コース（公式 https://nobeyama.chateraiseski.jp/ 12/28 6:53更新。2026-12-28 朝に確認）
    openingDate: "2026-12-28",
    stats: [
      SNOW,
      { label: "コース数", value: "5" },
      { label: "リフト", value: "3基" },
      { label: "長坂ICから", value: "約25分" },
    ],
    tags: ["ナイター", "キッズパーク"],
    url: "https://nobeyama.chateraiseski.jp/",
    updatedAt: "2026-12-28",
    newsUrl: "https://nobeyama.chateraiseski.jp/news/",
  },
  {
    id: "chateraise-koumi",
    name: "シャトレーゼスキーバレー小海",
    prefecture: "長野",
    areaKey: "yatsu",
    areaLabel: "小海",
    status: "planned",
    // 12/23（水）にオープン済み。滑れるのはEコース・第2ペアリフトのみ（公式 https://koumi.chateraiseski.jp/news/4120.html 、4127.html の12/26 7:10更新で運行中。2026-12-26 朝に確認）
    openingDate: "2026-12-23",
    // 12/15予定からオープン延期で12/19（土）予定（公式 koumi.chateraiseski.jp 12/7更新。2026-12-09 確認）
    updatedAt: "2026-12-29",
    stats: [
      SNOW,
      { label: "最長滑走", value: "2,500 m" },
      { label: "営業", value: "〜3/25" },
      { label: "長坂ICから", value: "約50分" },
    ],
    tags: ["キッズパーク"],
    url: "https://koumi.chateraiseski.jp/",
    newsUrl: "https://koumi.chateraiseski.jp/news/",
  },
];
