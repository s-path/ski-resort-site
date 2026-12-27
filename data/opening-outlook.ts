// オープンが延期になったスキー場の「いつまでに始めることを目指しているか」（公式のお知らせに書かれているときだけ。決まった予定ではないので、ページでも「予定」とは書かない）。
// - by に「12/30までに営業を始められるよう準備」のような期日を入れると、スキー場ページの title・説明文・
//   「今季いつから？」の答えの先頭に、その期日が出る（lib/opening-outlook.ts）
// - オープン日が決まったら data/resorts/ の openingDate を直せば、ここの内容は自動で出なくなる
// - 期日を過ぎても確かめ直していなければ「新しい日程は確認中」に切り替わる（lib/resorts.ts）

export type OutlookSource = { label: string; url: string };

export type OpeningOutlook = {
  resortId: string;
  /** 公式が「この日までに始められるよう準備」としている日（YYYY-MM-DD） */
  by: string;
  /** 公式のお知らせの補足（早まる条件など）。1〜2文 */
  note?: string;
  /** 昨季の営業開始日（YYYY-MM-DD）。公式のお知らせで確かめたときだけ */
  lastSeasonStart?: string;
  source: OutlookSource;
  /** 公式サイトで確かめた日（YYYY-MM-DD） */
  checkedAt: string;
  /** オープンまでの間に使える、公式の代わりの案内。until（YYYY-MM-DD）を過ぎたら出さない */
  meanwhile?: {
    until: string;
    title: string;
    text: string;
    /** 案内先のスキー場（このサイトのページへのリンク） */
    resortId?: string;
    source: OutlookSource;
  };
};

export const OPENING_OUTLOOK: OpeningOutlook[] = [
  {
    resortId: "inawashiro",
    // 公式 information/117（2026-12-15付）。12/27 夕方に、これより新しい営業開始の発表がないことをお知らせ一覧とトップで確認
    by: "2026-12-30",
    note: "十分な雪が積もって安全に滑れるようになれば、12/30を待たずに始まります。決まりしだい、公式サイトと公式SNSで発表されます。",
    // 公式 information/97（2025-12-17付）
    lastSeasonStart: "2025-12-19",
    source: {
      label: "絶景・猪苗代スキー場 公式サイト（営業開始延期のお知らせ・12/15）",
      url: "https://www.inawashiro-ski.com/information/117/",
    },
    checkedAt: "2026-12-27",
    meanwhile: {
      until: "2026-12-29",
      title: "12/28・29は、猪苗代駅から箕輪へ無料バス",
      text: "同じグループのイナワシロ箕輪スキー場へ、JR猪苗代駅から無料のシャトルバスが出ます。猪苗代駅9:15発・箕輪16:00発の1日1往復で、事前のWeb予約が必要です（行きと帰りは別々に予約）。滑るには箕輪のリフト券が必要で、猪苗代のシーズン券は使えません。",
      resortId: "minowa",
      source: {
        label:
          "絶景・猪苗代スキー場 公式サイト（無料シャトルバス追加運行・12/26）",
        url: "https://www.inawashiro-ski.com/information/119/",
      },
    },
  },
];
