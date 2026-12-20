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
      "積雪が少ないため滑走営業を休止中。12月20日現在も滑走に十分な降雪がなく、12月22日（火）までは観光ゴンドラのみの営業です（コースの滑走はできません）。ゲレンデを安全に使える状況が整い次第再開する予定で、22日にあらためて案内されます。",
    source: {
      label: "野沢温泉スキー場 公式サイト（今後の営業について・12月20日現在）",
      url: "https://nozawaski.com/report/41783/",
    },
    checkedAt: "2026-12-20T17:45",
  },
  {
    resortId: "kagura",
    from: "2026-12-07",
    reason:
      "高温と降雨による融雪で営業を休止中。12月19日（土）・20日（日）もかぐらエリアの営業を見合わせ、19日に予定していた田代エリアのオープンも延期されています。21日（月）以降の営業は、降雪とゲレンデの状況を見て発表されます。",
    source: {
      label: "かぐらスキー場 公式サイト（今後の営業につきまして・12月16日）",
      url: "https://www.princehotels.co.jp/ski/kagura/informations/2026winter_notice/",
    },
    checkedAt: "2026-12-19T18:55",
  },
  {
    resortId: "kawaba",
    from: "2026-12-07",
    until: "2026-12-21",
    reason:
      "気温の上昇と降雨で融雪が進み、ゲレンデのコンディションが悪化したため営業を休止中。12月22日（火）から営業を再開する予定と発表されています（桜川エクスプレスリフト・桜川コース）。",
    source: {
      label: "川場スキー場 公式サイト（営業再開のお知らせ・12月19日）",
      url: "https://www.kawaba.co.jp/topics/9970/",
    },
    checkedAt: "2026-12-19T18:55",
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
    checkedAt: "2026-12-19T18:55",
  },
  {
    resortId: "ryuo",
    from: "2026-12-07",
    until: "2026-12-19",
    reason:
      "積雪とコースの回復が十分でないため臨時運休中。12月20日（日）10時から営業を再開すると発表されています（山頂エリアのAコース・Crystalコースの2コース。草やブッシュが出ている所があります）。",
    source: {
      label:
        "竜王スキーパーク 公式サイト（【営業再開のお知らせ】12月20日（日）10時より営業を再開！・12月19日）",
      url: "https://ryuoo.com/post-12076/",
    },
    checkedAt: "2026-12-19T18:55",
  },
  {
    resortId: "yachiho",
    from: "2026-12-10",
    until: "2026-12-19",
    reason:
      "大雨で人工降雪の条件がそろわず休業中。12月20日（日）に第4リフト・第4コースで再オープンすると決まりました。",
    source: {
      label:
        "八千穂高原スキー場 公式サイト（TODAY'S YACHIHO・2026年12月19日更新）",
      url: "https://yachiho-kogen.com/ski/manage25-26/index5_1-2.shtml",
    },
    checkedAt: "2026-12-19T18:55",
  },
];
