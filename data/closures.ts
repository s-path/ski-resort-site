import type { Closure } from "@/lib/resort-types";

// 雨・雪不足などによる一時休業。
// 公式サイト（お知らせ・ゲレンデ情報・公式SNS）で確かめたものだけ入れる。まとめサイトやニュースだけの情報は入れない。
// until を過ぎると自動で「営業中」に戻る。再開日が未定、または「予定」で可否が後日発表のときは until を入れず、
// 公式で再開を確かめてから消す（確かめる前に「営業中」と表示しないため）。

export const CLOSURES: Closure[] = [
  {
    // 公式は1/1の終日休止だけを発表し、1/2以降の営業は書いていない（https://gala.co.jp/winter/information/openinfo/ 2026-12-31付）。
    // そのため until は入れない。1/2の朝に公式で営業を確かめたら消す
    resortId: "gala",
    from: "2027-01-01",
    reason: "強風予報のため",
    source: {
      label: "GALA湯沢スキー場 公式サイト（1/1の営業休止のお知らせ）",
      url: "https://gala.co.jp/winter/",
    },
    checkedAt: "2027-01-01T09:33",
  },
];
