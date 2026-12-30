// スキー場ごとの「ここならでは」の特徴（ペットと入れるエリア、子ども向けのエリアなど）。
// - 各スキー場の公式サイトで確かめたものだけ入れる（出典は項目ごとに公式のページ）
// - 料金・営業時間は変わりやすいので書かない（公式のページへ送る）
// - 1つの項目は、何ができるか・どこでできるか・気をつけることを2〜3文で

export type HighlightPoint = {
  title: string;
  text: string;
  source: { label: string; url: string };
};

export type ResortHighlights = {
  resortId: string;
  points: HighlightPoint[];
  /** 公式サイトで確かめた日（YYYY-MM-DD） */
  checkedAt: string;
};

export const RESORT_HIGHLIGHTS: ResortHighlights[] = [
  {
    resortId: "palcall",
    points: [
      {
        title: "朝日と滑れる「サンライズゴンドラ」（水・土日祝）",
        text: "水曜日と土日祝日は、早朝にゴンドラが動く「サンライズゴンドラ」の営業日です。時間は6:30〜8:00（3月からは6:00開始）で、期間は12月下旬〜3月下旬の予定。この日はセンターハウスも6:00から開きます（ふだんは7:15から）。通常の1日券とは別のチケットです。始まる日は公式で確かめてください。",
        source: {
          label: "パルコール嬬恋リゾート 公式サイト（営業時間・コースマップ）",
          url: "https://palcallresort.com/course-guide/",
        },
      },
      {
        title: "関東最長 3,193m のゴンドラで標高2,100mへ",
        text: "ホテル横の山麓駅から、全長3,193mのゴンドラで山頂まで上がれます。嬬恋エリアは初級・中級向けの斜面が約3.5km続くロングコース、バラギエリアは幅の広いゆるやかなコースが中心です。第3リフト（バラギエリア）は水曜日と土日祝日だけ動きます。",
        source: {
          label: "パルコール嬬恋リゾート 公式サイト（営業時間・コースマップ）",
          url: "https://palcallresort.com/course-guide/",
        },
      },
    ],
    checkedAt: "2026-12-23",
  },
  {
    resortId: "kurohime",
    points: [
      {
        title: "犬と一緒に入れる「スノードッグエリア」",
        text: "スキー場の中に、犬と過ごせる専用のエリアがあります。犬と一緒に乗れるリフト（第7・第8リフト）で上まで上がれ、リードなしで走れるコースもあります。入れるのは決まったコースだけで、リードなしにできるコースも決まっているので、公式のルールを先に読んでおくと安心です。",
        source: {
          label: "黒姫高原スノーパーク 公式サイト（Snow Dog Area）",
          url: "https://kurohime-kogen.co.jp/winter/snow-dog-area/",
        },
      },
      {
        title: "室内ドッグランと、犬連れ向けの駐車場",
        text: "前山プラザの1階に室内ドッグランと休憩スペースがあり、遊んだあとに暖かい場所で休めます（利用にはエリアのチケットが必要）。2階にはレンタル・売店・更衣室・コインロッカーがあります。犬と一緒に来る人には、⑤⑥パーキングが案内されています。",
        source: {
          label: "黒姫高原スノーパーク 公式サイト（Snow Dog Area）",
          url: "https://kurohime-kogen.co.jp/winter/snow-dog-area/",
        },
      },
      {
        title: "そり・雪遊びの「黒姫ファミリーパーク」",
        text: "そり専用のゲレンデやキッズパークがある、子ども連れ向けのエリアです。パーク内のリフトは長ぐつのまま乗れて、そり遊びができます。雪遊びの道具やストライダーは無料で使え、リフトに乗らずに遊べる場所もあります。",
        source: {
          label: "黒姫高原スノーパーク 公式サイト（黒姫ファミリーパーク）",
          url: "https://kurohime-kogen.co.jp/winter/kfp/",
        },
      },
      {
        title: "スキー・スノーボードのデビューに向いた緩斜面",
        text: "ファミリーパークとどんぐり広場は、第3リフトと動く歩道のある全長約800mの緩斜面中心のエリアです。初級・中級向きの Leo コース（全長約1,000m）もあり、はじめての人が段階を踏んで滑れます。",
        source: {
          label: "黒姫高原スノーパーク 公式サイト（エリアガイド）",
          url: "https://kurohime-kogen.co.jp/winter/area-guide/",
        },
      },
    ],
    checkedAt: "2026-12-21",
  },
  {
    resortId: "inawashiro",
    points: [
      {
        title: "土曜の夜は、花火を見ながらナイター",
        text: "ナイターは12/19〜3/13の土曜と、12/30・31、1/1・10に予定されています。営業日は毎回、ゲレンデで「雪花火」が上がります。滑れるのはベースエリアです。12/30〜1/2の雪花火は、雪不足で中止になりました。",
        source: {
          label:
            "絶景・猪苗代スキー場 公式サイト（早朝の雲海スキー・ナイトゲレンデ）",
          url: "https://www.inawashiro-ski.com/gelande/asaminero/",
        },
      },
      {
        title: "動く歩道つきの無料キッズパーク",
        text: "センターハウスばんだいの前にあり、フード付きの動く歩道で斜面を上がれます。そり遊びや、はじめてのスキー・スノーボードの練習に使えます。入場は無料ですが、リフト券売り場で入場券を受け取ります。そりなどのレンタルは有料です。",
        source: {
          label: "絶景・猪苗代スキー場 公式サイト（キッズ&ファミリー）",
          url: "https://www.inawashiro-ski.com/kids/",
        },
      },
      {
        title: "日曜の早朝に滑る「雲海スキー」",
        text: "1/24〜3/7の日曜だけ、朝6:30から8:30までミネロエリアの第1クワッドが動く予定です。通常の1日券とは別のチケットが必要です。雪の状況で変わることがあるので、行く前に公式で確かめてください。",
        source: {
          label:
            "絶景・猪苗代スキー場 公式サイト（早朝の雲海スキー・ナイトゲレンデ）",
          url: "https://www.inawashiro-ski.com/gelande/asaminero/",
        },
      },
      {
        title: "はじめての人は、幅の広い中央ゲレンデから",
        text: "公式は初心者に、ベースエリアの中央ゲレンデをすすめています。幅が140〜200mあり、最大斜度は14度です。ミネロエリアは中級者向きのコースが中心で、上部には最大34度の国体コースがあります。",
        source: {
          label: "絶景・猪苗代スキー場 公式サイト（ゲレンデのご案内）",
          url: "https://www.inawashiro-ski.com/gelande/",
        },
      },
    ],
    checkedAt: "2026-12-27",
  },
];

export function highlightsFor(resortId: string): ResortHighlights | undefined {
  return RESORT_HIGHLIGHTS.find((h) => h.resortId === resortId);
}
