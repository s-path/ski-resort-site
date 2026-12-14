import type { Closure } from "@/lib/resort-types";

// 雨・雪不足などによる一時休業。
// 公式サイト（お知らせ・ゲレンデ情報・公式SNS）で確かめたものだけ入れる。まとめサイトやニュースだけの情報は入れない。
// until を過ぎると自動で「営業中」に戻る。再開日が未定、または「予定」で可否が後日発表のときは until を入れず、
// 公式で再開を確かめてから消す（確かめる前に「営業中」と表示しないため）。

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
      "気温の上昇と降雨で融雪が進み、ゲレンデのコンディションが悪化したため。営業休止を12月17日（木）まで延長。12月18日以降の営業は、降雪状況やゲレンデコンディションを見て改めて発表されます（再開日は未定）。",
    source: {
      label: "川場スキー場 公式サイト（営業休止期間延長のお知らせ）",
      url: "https://www.kawaba.co.jp/topics/9931/",
    },
    checkedAt: "2026-12-14T06:30",
  },
  {
    resortId: "happo",
    from: "2026-12-08",
    reason:
      "降雨で十分な積雪が得られないため。12月11日までの休止のあと、12月12日以降も営業を見合わせ（再開日は未定。安全に滑れるコースを確保でき次第、公式サイト・SNSで発表）。観光でのゴンドラ・アルペンクワッドリフトは通常どおり。",
    source: {
      label:
        "白馬八方尾根スキー場 公式サイト（スキー場営業再開延期のお知らせ）",
      url: "https://www.happo-one.jp/news/40106/",
    },
    checkedAt: "2026-12-11T13:30",
  },
  {
    resortId: "takamine",
    from: "2026-12-08",
    reason:
      "天候不良と積雪の減少で、安全なゲレンデを用意できないため。12月12日に予定していたダイビングコースの再オープンは、人工降雪ができず延期（再オープンのめどは立っていないと発表）。",
    source: {
      label:
        "高峰マウンテンパーク 公式サイト（ダイビングコース再オープン延期のお知らせ）",
      url: "https://asama2000.com/2026/12/10/%e3%80%90%e9%87%8d%e8%a6%81%e3%80%91%e3%83%80%e3%82%a4%e3%83%93%e3%83%b3%e3%82%b0%e3%82%b3%e3%83%bc%e3%82%b9%e5%86%8d%e3%82%aa%e3%83%bc%e3%83%97%e3%83%b3%e5%bb%b6%e6%9c%9f%e3%81%ae%e3%81%8a%e7%9f%a5/",
    },
    checkedAt: "2026-12-12T07:09",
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
      "雨でコースが途切れたため運休。12/15（火）からの再営業を予定していると発表されています（滑走可能コースは現在なし）。",
    source: {
      label: "熊の湯スキー場 公式サイト（運休のお知らせ）",
      url: "https://www.kumanoyu.co.jp/lift/",
    },
    // 12/15の再開は「予定」のため until は入れない（公式 2026-12-14 7:30更新）
    checkedAt: "2026-12-14T13:55",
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
    until: "2026-12-18",
    reason:
      "運休中（滑走できるコース・運行リフトとも0）。12月12日の予定だった営業再開は、暖かい夜が続き人工降雪ができず延期。12月19日（土）に再開すると発表されています。",
    source: {
      label:
        "湯の丸スキー場 公式サイト（【重要】営業再開は12/19(土)となります）",
      url: "https://yunomaru.co.jp/2026/12/08/%e9%87%8d%e8%a6%81%e3%80%90%e9%81%8b%e4%bc%91%e3%81%ae%e3%81%8a%e7%9f%a5%e3%82%89%e3%81%9b%e3%80%91/",
    },
    checkedAt: "2026-12-12T07:09",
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
    // 12/17の再開は「予定」で、12/16に可否を発表。再開を公式で確かめるまで until は入れない
    reason:
      "気温上昇と降雨による融雪で、安全なゲレンデを保てないため。再開予定は12月15日から12月17日（木）に変更され、再開できるかは12月16日（水）に公式サイト・SNSで発表されます（天候で前後の場合あり）。",
    source: {
      label:
        "たんばらスキーパーク 公式サイト（営業一時休止のお知らせ・12月13日更新）",
      url: "https://www.tambara.co.jp/winter/news/261211_close_news/",
    },
    checkedAt: "2026-12-14T06:30",
  },
  {
    resortId: "hunter",
    from: "2026-12-11",
    reason:
      "気温上昇による融雪のため、全リフト運休・全コースクローズ。再開日はまだ発表されていません。",
    source: {
      label: "ハンターマウンテン塩原 公式サイト（ゲレンデ情報）",
      url: "https://www.hunter.co.jp/winter/gelande/",
    },
    checkedAt: "2026-12-12T07:09",
  },
];
