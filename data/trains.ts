// 電車で行けるスキー場（最寄り駅と、駅からスキー場までの行き方）。
// - 駅からスキー場までの手段・時間は、各スキー場（運行元）の公式サイトで確かめたものだけ入れる
// - 東京駅から駅までの時間は、JR東日本の公式時刻表（東京駅・土曜休日ダイヤ）でいちばん早い列車の所要時間
// - 宿泊者だけが乗れる送迎しかないスキー場は入れない
// - 駅から路線バス・特急バスで行くスキー場は、バス会社の公式時刻表で確かめた所要時間を入れ、kind を「特急バス」にする
//   （バス停の名前がスキー場の名前と同じものだけ。バス停からゲレンデまでの徒歩は含まない）

export type TrainStation = {
  id: string;
  name: string;
  /** 東京駅から乗る新幹線。在来線の駅は入れない */
  line?: string;
  /** 東京駅からの所要時間（分）。土曜休日ダイヤでいちばん早い列車。新幹線の駅だけ */
  fromTokyo?: number;
};

/** JR東日本 時刻表（東京駅 上越・北陸・東北新幹線 下り 土曜・休日）で確かめた日 */
export const JR_CHECKED = "2026-12-15";

export const JR_TIMETABLE = {
  label: "JR東日本 時刻表（東京駅・土曜休日）",
  url: "https://timetables.jreast.co.jp/timetable/list1039.html",
};

export const STATIONS: TrainStation[] = [
  {
    id: "echigo-yuzawa",
    name: "越後湯沢駅",
    line: "上越新幹線",
    fromTokyo: 66,
  },
  {
    id: "gala-yuzawa",
    name: "ガーラ湯沢駅",
    line: "上越新幹線",
    fromTokyo: 71,
  },
  { id: "jomo-kogen", name: "上毛高原駅", line: "上越新幹線", fromTokyo: 62 },
  { id: "karuizawa", name: "軽井沢駅", line: "北陸新幹線", fromTokyo: 60 },
  { id: "ueda", name: "上田駅", line: "北陸新幹線", fromTokyo: 78 },
  { id: "iiyama", name: "飯山駅", line: "北陸新幹線", fromTokyo: 98 },
  { id: "nagano", name: "長野駅", line: "北陸新幹線", fromTokyo: 77 },
  { id: "nasushiobara", name: "那須塩原駅", line: "東北新幹線", fromTokyo: 64 },
  { id: "koriyama", name: "郡山駅", line: "東北新幹線", fromTokyo: 72 },
  { id: "minakami", name: "水上駅" },
  { id: "numata", name: "沼田駅" },
  { id: "joetsu-kokusai-mae", name: "上越国際スキー場前駅" },
  { id: "sekiyama", name: "関山駅" },
];

/** 駅からスキー場までの手段 */
export type TrainLegKind =
  | "直結"
  | "徒歩"
  | "無料バス"
  | "有料バス"
  | "特急バス";

export type TrainAccess = {
  resortId: string;
  stationId: string;
  kind: TrainLegKind;
  /** 駅からスキー場までの時間（分）。幅があるときは短いほう。合計の計算に使う */
  minutes: number;
  /** 表示する時間（公式の書き方どおり。例：「約7分」「約1時間20〜30分」） */
  time: string;
  /** 運賃（有料バスのとき。公式の書き方どおり） */
  fare?: string;
  reservation?: "要予約" | "予約不要";
  note?: string;
  source: { label: string; url: string };
  /** 公式サイトで確かめた日（YYYY-MM-DD） */
  checkedAt: string;
};

const src = (label: string, url: string) => ({ label, url });

const ALPICO = src(
  "アルピコ交通 公式サイト（長野-白馬線 冬ダイヤ）",
  "https://www.alpico.co.jp/traffic/express/nagano_hakuba/",
);
const ALPICO_NOTE =
  "長野駅東口からアルピコ交通の特急バス（冬ダイヤ 2026/12/12〜2027/3/26）。予約制の便と予約なしの便がある";

export const TRAIN_ACCESS: TrainAccess[] = [
  // ---- 新潟（湯沢・南魚沼） ----
  {
    resortId: "gala",
    stationId: "gala-yuzawa",
    kind: "直結",
    minutes: 0,
    time: "駅直結",
    note: "越後湯沢駅 東口からもシャトルバスで約10分",
    source: src(
      "GALA湯沢 公式サイト（アクセス）",
      "https://gala.co.jp/winter/access/",
    ),
    checkedAt: "2026-12-15",
  },
  {
    resortId: "kandatsu",
    stationId: "echigo-yuzawa",
    kind: "無料バス",
    minutes: 7,
    time: "約7分",
    note: "東口から毎日運行",
    source: src(
      "神立スノーリゾート 公式サイト（アクセス）",
      "https://www.kandatsu.com/access/",
    ),
    checkedAt: "2026-12-15",
  },
  {
    resortId: "ishiuchi",
    stationId: "echigo-yuzawa",
    kind: "無料バス",
    minutes: 10,
    time: "約10分",
    note: "東口バスロータリーから毎日運行",
    source: src(
      "石打丸山スキー場 公式サイト（アクセス）",
      "https://ishiuchi.or.jp/winter/access/",
    ),
    checkedAt: "2026-12-15",
  },
  {
    resortId: "yuzawa-nakazato",
    stationId: "echigo-yuzawa",
    kind: "無料バス",
    minutes: 15,
    time: "約15分",
    note: "西口の案内所から。上越線なら越後中里駅がスキーセンターに直結",
    source: src(
      "湯沢中里スノーリゾート 公式サイト（アクセス）",
      "https://www.yuzawa-nakazato.com/winter/access/",
    ),
    checkedAt: "2026-12-15",
  },
  {
    resortId: "maiko",
    stationId: "echigo-yuzawa",
    kind: "無料バス",
    minutes: 30,
    time: "約30分",
    reservation: "予約不要",
    note: "乗り場は東口から約80mの広域観光駐車場。日帰りスキーセンターまでの時間",
    source: src(
      "舞子スノーリゾート 公式サイト（シャトルバス）",
      "https://www.maiko-resort.com/bus.html",
    ),
    checkedAt: "2026-12-13",
  },
  {
    resortId: "joetsu-kokusai",
    stationId: "joetsu-kokusai-mae",
    kind: "徒歩",
    minutes: 0,
    time: "駅の目の前",
    note: "上越線の駅。越後湯沢駅で乗り換え",
    source: src(
      "上越国際スキー場 公式サイト（アクセス）",
      "https://jkokusai.co.jp/ski/access/",
    ),
    checkedAt: "2026-12-15",
  },
  // ---- 群馬・栃木 ----
  {
    resortId: "norn",
    stationId: "jomo-kogen",
    kind: "無料バス",
    minutes: 30,
    time: "約30分",
    reservation: "要予約",
    note: "前日15時までに予約。上越線の水上駅からは予約なしで約20分",
    source: src(
      "ノルンみなかみスキー場 公式サイト（アクセス）",
      "https://norn.co.jp/winter/access/",
    ),
    checkedAt: "2026-12-15",
  },
  {
    resortId: "mt-t",
    stationId: "jomo-kogen",
    kind: "有料バス",
    minutes: 35,
    time: "約35分",
    fare: "片道 大人2,000円・小人1,000円",
    note: "早朝の直通バス（行きのみ）。帰りは路線バス",
    source: src(
      "Mt.T by 星野リゾート 公式サイト（直通バス）",
      "https://tanigawadake-joch.com/mt-t/event/directbus/",
    ),
    checkedAt: "2026-12-13",
  },
  {
    resortId: "minakami-kogen",
    stationId: "jomo-kogen",
    kind: "有料バス",
    minutes: 70,
    time: "約1時間10分",
    fare: "片道 大人1,000円〜（事前購入）、当日1,500円",
    reservation: "要予約",
    note: "水上高原ライナー。Webで前日17時まで",
    source: src(
      "水上高原スキーリゾート 公式サイト（アクセス）",
      "https://www.minakami-ski.jp/access/",
    ),
    checkedAt: "2026-12-15",
  },
  {
    resortId: "houdaigi",
    stationId: "jomo-kogen",
    kind: "無料バス",
    minutes: 85,
    time: "約1時間25分",
    note: "上牧駅・水上駅などを経由。1日1往復の日は要予約",
    source: src(
      "ほうだいぎスキー場 公式サイト（シャトルバス）",
      "https://hodaigi.jp/shuttle-bus/",
    ),
    checkedAt: "2026-12-13",
  },
  {
    resortId: "tambara",
    stationId: "numata",
    kind: "無料バス",
    minutes: 50,
    time: "約50分",
    reservation: "要予約",
    note: "上越線の駅。前日16時まで・定員18名。土日祝などは上毛高原駅からも運行",
    source: src(
      "たんばらスキーパーク 公式サイト（電車でのアクセス）",
      "https://www.tambara.co.jp/winter/access/train/",
    ),
    checkedAt: "2026-12-13",
  },
  {
    resortId: "hunter",
    stationId: "nasushiobara",
    kind: "無料バス",
    minutes: 80,
    time: "約1時間20〜30分",
    reservation: "要予約",
    note: "完全予約制（当日の受付なし）",
    source: src(
      "ハンターマウンテン塩原 公式サイト（アクセス）",
      "https://www.hunter.co.jp/winter/access/",
    ),
    checkedAt: "2026-12-15",
  },
  // ---- 長野・軽井沢 ----
  {
    resortId: "karuizawa-prince",
    stationId: "karuizawa",
    kind: "徒歩",
    minutes: 10,
    time: "徒歩約10分",
    note: "南口から。無料シャトルバスもある",
    source: src(
      "軽井沢プリンスホテルスキー場 公式サイト（アクセス）",
      "https://www.princehotels.co.jp/ski/karuizawa/winter/access/",
    ),
    checkedAt: "2026-12-15",
  },
  {
    resortId: "karuizawa-snowpark",
    stationId: "karuizawa",
    kind: "無料バス",
    minutes: 45,
    time: "約45分",
    reservation: "要予約",
    note: "南口から。前日12時まで",
    source: src(
      "軽井沢スノーパーク 公式サイト（アクセス）",
      "https://karuizawa-snowpark.com/access/",
    ),
    checkedAt: "2026-12-13",
  },
  {
    resortId: "sugadaira",
    stationId: "ueda",
    kind: "有料バス",
    minutes: 60,
    time: "約1時間",
    fare: "1,000円",
    reservation: "予約不要",
    note: "温泉口から菅平高原直行便。先着順",
    source: src(
      "菅平高原スノーリゾート 公式サイト（アクセス）",
      "https://sugadaira-snowresort.com/access/",
    ),
    checkedAt: "2026-12-13",
  },
  {
    resortId: "romance",
    stationId: "iiyama",
    kind: "無料バス",
    minutes: 20,
    time: "約20分",
    note: "千曲川口広場 4番のりば",
    source: src(
      "スノーリゾートロマンスの神様 公式サイト（アクセス）",
      "https://kijimadaira-ski.com/access/",
    ),
    checkedAt: "2026-12-13",
  },
  {
    resortId: "togari",
    stationId: "iiyama",
    kind: "有料バス",
    minutes: 30,
    time: "約30分",
    fare: "片道 大人500円・子ども半額",
    source: src(
      "戸狩温泉スキー場 公式サイト（アクセス）",
      "https://togari.jp/winter/access/",
    ),
    checkedAt: "2026-12-13",
  },
  {
    resortId: "ryuo",
    stationId: "iiyama",
    kind: "有料バス",
    minutes: 30,
    time: "約30〜40分",
    fare: "片道1,600円（前日正午までのWeb予約）、当日2,600円",
    reservation: "要予約",
    note: "斑尾口から",
    source: src(
      "竜王スキーパーク 公式サイト（アクセス）",
      "https://ryuoo.com/access/",
    ),
    checkedAt: "2026-12-13",
  },
  {
    resortId: "myoko-runrun",
    stationId: "sekiyama",
    kind: "無料バス",
    minutes: 15,
    time: "約15分",
    reservation: "要予約",
    note: "えちごトキめき鉄道の駅。休暇村の送迎バスで前日17時まで",
    source: src(
      "休暇村妙高 公式サイト（スキー場）",
      "https://www.qkamura.or.jp/myoukou/ski/",
    ),
    checkedAt: "2026-12-13",
  },
  // ---- 福島 ----
  {
    resortId: "nekoma",
    stationId: "koriyama",
    kind: "有料バス",
    minutes: 70,
    time: "約70分",
    fare: "大人1,800円・小学生900円",
    reservation: "要予約",
    source: src(
      "星野リゾート ネコマ マウンテン 公式サイト（アクセス）",
      "https://www.nekoma.co.jp/access/",
    ),
    checkedAt: "2026-12-13",
  },
  {
    resortId: "grandeco",
    stationId: "koriyama",
    kind: "有料バス",
    minutes: 110,
    time: "約1時間50分",
    fare: "片道 中学生以上2,250円・小学生以下1,130円",
    reservation: "要予約",
    note: "冬季バス。磐越西線の猪苗代駅からは無料バスで約50分（要予約）",
    source: src(
      "グランデコスノーリゾート 公式サイト（アクセス）",
      "https://grandecoresort.co.jp/snow/access/",
    ),
    checkedAt: "2026-12-13",
  },
  // ---- 白馬（長野駅から特急バス） ----
  {
    resortId: "happo",
    stationId: "nagano",
    kind: "特急バス",
    minutes: 70,
    time: "約1時間10分〜1時間25分",
    note: `${ALPICO_NOTE}。「白馬八方バスターミナル」バス停まで`,
    source: ALPICO,
    checkedAt: "2026-12-15",
  },
  {
    resortId: "goryu",
    stationId: "nagano",
    kind: "特急バス",
    minutes: 62,
    time: "約1時間2分〜1時間12分",
    note: `${ALPICO_NOTE}。「白馬五竜」バス停まで`,
    source: ALPICO,
    checkedAt: "2026-12-15",
  },
  {
    resortId: "iwatake",
    stationId: "nagano",
    kind: "特急バス",
    minutes: 75,
    time: "約1時間15分〜1時間35分",
    note: `${ALPICO_NOTE}。「白馬岩岳マウンテンリゾート」バス停まで`,
    source: ALPICO,
    checkedAt: "2026-12-15",
  },
  {
    resortId: "tsugaike",
    stationId: "nagano",
    kind: "特急バス",
    minutes: 85,
    time: "約1時間25分〜1時間35分",
    note: `${ALPICO_NOTE}。「栂池高原」バス停まで`,
    source: ALPICO,
    checkedAt: "2026-12-15",
  },
  {
    resortId: "norikura-hakuba",
    stationId: "nagano",
    kind: "特急バス",
    minutes: 90,
    time: "約1時間30分",
    note: `${ALPICO_NOTE}。「白馬乗鞍」バス停まで。この区間を走る便は1日1本`,
    source: ALPICO,
    checkedAt: "2026-12-15",
  },
  {
    resortId: "cortina",
    stationId: "nagano",
    kind: "特急バス",
    minutes: 110,
    time: "約1時間50分",
    note: `${ALPICO_NOTE}。「白馬コルチナ」バス停まで。この区間を走る便は1日1本`,
    source: ALPICO,
    checkedAt: "2026-12-15",
  },
];
