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
];

export function highlightsFor(resortId: string): ResortHighlights | undefined {
  return RESORT_HIGHLIGHTS.find((h) => h.resortId === resortId);
}
