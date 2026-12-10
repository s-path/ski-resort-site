import type { Closure } from "@/lib/resort-types";

// 雨・雪不足などによる一時休業。
// 公式サイト（お知らせ・ゲレンデ情報・公式SNS）で確かめたものだけ入れる。まとめサイトやニュースだけの情報は入れない。
// until を過ぎると自動で「営業中」に戻る。再開日が未定なら until を入れず、再開を確かめたら消す。

export const CLOSURES: Closure[] = [
  {
    resortId: "nozawa",
    from: "2026-12-06",
    reason:
      "積雪が少なく、まとまった降雪も見込めないうえ、雨で積雪がさらに減る見込みのため。再開は今後の降雪・積雪を見て発表されます。",
    source: {
      label: "野沢温泉スキー場 公式サイト（12月6日以降の営業休止のお知らせ）",
      url: "https://nozawaski.com/report/41653/",
    },
    checkedAt: "2026-12-08T17:01",
  },
  {
    resortId: "kagura",
    from: "2026-12-07",
    reason:
      "高温と降雨による融雪で、営業を続けるのが難しいため。再開は降雪とゲレンデの状況を見て発表されます。",
    source: {
      label: "かぐらスキー場 公式サイト（12月7日以降営業中止のお知らせ）",
      url: "https://www.princehotels.co.jp/ski/kagura/informations/2026winter_close/",
    },
    checkedAt: "2026-12-08T17:01",
  },
  {
    resortId: "kawaba",
    from: "2026-12-07",
    reason:
      "気温の上昇と降雨で融雪が進み、ゲレンデのコンディションが悪化したため。再開の目途が立ち次第、公式サイト・SNSで発表されます。",
    source: {
      label: "川場スキー場 公式サイト（営業一時休止のお知らせ）",
      url: "https://www.kawaba.co.jp/topics/9891/",
    },
    checkedAt: "2026-12-08T17:01",
  },
  {
    resortId: "happo",
    from: "2026-12-08",
    until: "2026-12-11",
    reason:
      "降雨が続き、安全なコースコンディションを確保できないため。観光でのゴンドラ・アルペンクワッドリフトは通常どおり。12月12日以降の営業は12月11日10時に発表されます。",
    source: {
      label:
        "白馬八方尾根スキー場 公式サイト（12月11日までスキー場の営業休止のお知らせ）",
      url: "https://www.happo-one.jp/news/40097/",
    },
    checkedAt: "2026-12-08T17:01",
  },
  {
    resortId: "takamine",
    from: "2026-12-08",
    reason:
      "天候不良と積雪の減少で、安全なゲレンデを用意できないため。12月12日のダイビングコース再オープンを目指しており、できるかどうかは12月10日に発表されます。",
    source: {
      label:
        "高峰マウンテンパーク 公式サイト（12月8日より臨時クローズのお知らせ）",
      url: "https://asama2000.com/2026/12/07/%e3%80%90%e9%87%8d%e8%a6%81%e3%80%9112%e6%9c%888%e6%97%a5%ef%bc%88%e7%81%ab%ef%bc%89%e3%82%88%e3%82%8a%e8%87%a8%e6%99%82%e3%82%af%e3%83%ad%e3%83%bc%e3%82%ba%e3%81%ae%e3%81%8a%e7%9f%a5%e3%82%89/",
    },
    checkedAt: "2026-12-08T17:01",
  },
  {
    resortId: "shiga-ichinose-family",
    from: "2026-12-10",
    reason:
      "連日の高温と降雨で積雪が少ないため、当面の間営業を見合わせ（12月9日は第2ペアリフトA線のみ営業）。再開はコンディションが整い次第。",
    source: {
      label: "志賀高原 中央エリア 公式サイト（12月9日以降の営業予定について）",
      url: "https://shigakogen.co.jp/",
    },
    checkedAt: "2026-12-08T17:01",
  },
  {
    resortId: "kazawa",
    from: "2026-12-09",
    until: "2026-12-11",
    reason: "大会でゲレンデを貸し切るため、一般営業はお休み。",
    source: {
      label: "鹿沢スノーエリア 公式サイト",
      url: "http://www.kazawa.com/snow/",
    },
    checkedAt: "2026-12-09T11:30",
  },
  {
    resortId: "shiga-kumanoyu",
    from: "2026-12-09",
    reason:
      "雨でコースが途切れたため運休。天然雪と人工降雪でコースを直せ次第、営業を再開すると発表されています。",
    source: {
      label: "熊の湯スキー場 公式サイト（運休のお知らせ）",
      url: "https://www.kumanoyu.co.jp/lift/",
    },
    checkedAt: "2026-12-09T14:30",
  },
  {
    resortId: "okutadami",
    from: "2026-12-10",
    reason:
      "融雪で積雪が足りず、ゲレンデを保てないため。再開日は降雪とゲレンデの状況を見て公式サイトで発表されます。",
    source: {
      label: "奥只見丸山スキー場 公式サイト（一時休業のお知らせ）",
      url: "https://www.okutadami.co.jp/ski/SKIRESORT_NEWS/2026-12-072.html",
    },
    checkedAt: "2026-12-09T17:40",
  },
  {
    resortId: "yunomaru",
    from: "2026-12-08",
    reason:
      "運休中（滑走できるコース・運行リフトとも0）。再開日はまだ発表されていません。",
    source: {
      label: "湯の丸スキー場 公式サイト（運休のお知らせ・ゲレンデ情報）",
      url: "https://yunomaru.co.jp/gerende/",
    },
    checkedAt: "2026-12-10T07:00",
  },
  {
    resortId: "sugadaira",
    from: "2026-12-07",
    until: "2026-12-10",
    reason:
      "営業休止中。12月11日に裏太郎ゲレンデ、12月12日に大松山Goの原、12月19日に日の出ゲレンデを再開・オープンする予定（天候やゲレンデ状況で延期の場合あり）。",
    source: {
      label:
        "菅平高原スノーリゾート 公式サイト（営業休止のお知らせと今後の営業予定）",
      url: "https://sugadaira-snowresort.com/1600/",
    },
    checkedAt: "2026-12-10T07:00",
  },
  {
    resortId: "ryuo",
    from: "2026-12-07",
    reason:
      "ゲレンデの回復作業のため12月7日から臨時運休していたが、積雪とコースの回復が十分に見込めないため、12月11日以降も当面の間運休（ロープウェイも運休）。再開は降雪とゲレンデの準備が整い次第、公式サイト・SNSで発表されます。",
    source: {
      label:
        "竜王スキーパーク 公式サイト（営業再開の延期および臨時運休継続のお知らせ）",
      url: "https://ryuoo.com/post-12012/",
    },
    checkedAt: "2026-12-10T18:10",
  },
  {
    resortId: "yachiho",
    from: "2026-12-10",
    reason:
      "大雨で人工降雪の条件がそろわず、営業再開を延期中。次の寒気しだいで、12月17日（木）を再開の予定日としています（さらに延期の可能性あり）。",
    source: {
      label:
        "八千穂高原スキー場 公式サイト（TODAY'S YACHIHO・インフォメーション）",
      url: "https://yachiho-kogen.com/ski/manage25-26/index5_1-2.shtml",
    },
    checkedAt: "2026-12-10T18:10",
  },
  {
    resortId: "tambara",
    from: "2026-12-11",
    until: "2026-12-14",
    reason:
      "気温上昇と降雨による融雪で、安全なゲレンデを保てないため。12月15日（火）の再開を予定し、再開できるかは12月14日（月）に公式サイト・SNSで発表されます（天候で前後の場合あり）。",
    source: {
      label:
        "たんばらスキーパーク 公式サイト（12月11日からの営業一時休止のお知らせ）",
      url: "https://www.tambara.co.jp/winter/news/261211_close_news/",
    },
    checkedAt: "2026-12-10T18:10",
  },
];
