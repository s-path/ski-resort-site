// オープン日・営業状況の変更の記録（公式サイトで確かめて直したときに足す）。
// スキー場ページの「更新の記録」と、/updates（今日変わったこと）に出す。新しいものを上に足す。

export type HistoryEntry = {
  /** 公式で確かめてデータを直した日（YYYY-MM-DD） */
  date: string;
  resortId: string;
  /** 何が変わったか（例：「オープン日を12/19から12/24に変更（延期）」） */
  text: string;
};

export const HISTORY: HistoryEntry[] = [
  // 2026-12-19
  {
    date: "2026-12-19",
    resortId: "shiga-ichinose-family",
    text: "12/18 12時から営業を再開（第2ペアリフトA線）",
  },
  {
    date: "2026-12-19",
    resortId: "shiga-higashitateyama",
    text: "12/19から観光ゴンドラのみ。スキーの営業開始は未定",
  },
  {
    date: "2026-12-19",
    resortId: "shiga-sunvalley",
    text: "オープン日（12/19）を「確認中」に変更（公式で12/19からの滑走営業の案内なし）",
  },
  {
    date: "2026-12-19",
    resortId: "shiga-maruike",
    text: "オープン日（12/19）を「確認中」に変更（公式で12/19からの滑走営業の案内なし）",
  },
  {
    date: "2026-12-19",
    resortId: "shiga-hasuike",
    text: "オープン日（12/19）を「確認中」に変更（公式で12/19からの滑走営業の案内なし）",
  },
  {
    date: "2026-12-19",
    resortId: "shiga-giant",
    text: "オープン日（12/19）を「確認中」に変更（公式で12/19からの滑走営業の案内なし）",
  },
  {
    date: "2026-12-19",
    resortId: "shiga-hoppo-bunadaira",
    text: "オープン日（12/19）を「確認中」に変更（公式で12/19からの滑走営業の案内なし）",
  },
  {
    date: "2026-12-19",
    resortId: "shiga-nishitateyama",
    text: "オープン日（12/19）を「確認中」に変更（公式で12/19からの滑走営業の案内なし）",
  },
  {
    date: "2026-12-19",
    resortId: "shiga-terakoya",
    text: "オープン日（12/19）を「確認中」に変更（公式で12/19からの滑走営業の案内なし）",
  },
  {
    date: "2026-12-19",
    resortId: "shiga-tanne",
    text: "オープン日（12/19）を「確認中」に変更（公式で12/19からの滑走営業の案内なし）",
  },
  {
    date: "2026-12-19",
    resortId: "shiga-ichinose-diamond",
    text: "オープン日（12/19）を「確認中」に変更（公式で12/19からの滑走営業の案内なし）",
  },
  {
    date: "2026-12-19",
    resortId: "shiga-ichinose-yamanokami",
    text: "オープン日（12/19）を「確認中」に変更（公式で12/19からの滑走営業の案内なし）",
  },
  {
    date: "2026-12-19",
    resortId: "adatara",
    text: "オープン日（12/19）を延期（日程未定）に変更",
  },
  {
    date: "2026-12-19",
    resortId: "sannokura",
    text: "オープン日（12/19）を延期（日程未定）に変更",
  },
  {
    date: "2026-12-19",
    resortId: "ikenotaira",
    text: "オープン日（12/19）を延期（最短12/20を目指す・未確定）に変更",
  },
  {
    date: "2026-12-19",
    resortId: "minenohara",
    text: "オープン予定日を12/26に変更（延期・日程未定から）",
  },
  {
    date: "2026-12-19",
    resortId: "iizuna",
    text: "オープン予定日を12/24に変更（12月下旬から）",
  },
  {
    date: "2026-12-19",
    resortId: "naeba",
    text: "12/18から観光営業のみ。スキーの営業開始は未定",
  },
  {
    date: "2026-12-19",
    resortId: "joetsu-kokusai",
    text: "オープン延期（12/20まで見合わせ・21日以降は後日発表）",
  },
  {
    date: "2026-12-19",
    resortId: "edelweiss",
    text: "オープン日（12/19）を「確認中」に変更（公式に今季のオープン日の告知なし）",
  },
  {
    date: "2026-12-19",
    resortId: "kagura",
    text: "休業中。12/19・20も営業見合わせ、田代エリアのオープンも延期",
  },
  // 2026-12-18
  {
    date: "2026-12-18",
    resortId: "echo-valley",
    text: "休業中に変更（2020-21シーズンから休業が続いている）",
  },
  {
    date: "2026-12-18",
    resortId: "kusatsu",
    text: "オープン日（12/18）を「確認中」に変更",
  },
  {
    date: "2026-12-18",
    resortId: "sanosaka",
    text: "オープン日（12/18）を「確認中」に変更（12/18はコース・リフトとも運行なし）",
  },
  {
    date: "2026-12-18",
    resortId: "iwatake",
    text: "12/18から観光営業のみ。スキーの営業開始は未定",
  },
  { date: "2026-12-18", resortId: "kawaba", text: "一時休業を12/20まで延長" },
  // 2026-12-17
  { date: "2026-12-17", resortId: "hunter", text: "12/18から営業を再開" },
  { date: "2026-12-17", resortId: "happo", text: "12/19から営業を再開" },
  {
    date: "2026-12-17",
    resortId: "yunomaru",
    text: "12/19 9時から第5リフトで営業を再開",
  },
  {
    date: "2026-12-17",
    resortId: "sunmeadows",
    text: "オープン日を12/19から12/24に変更（延期）",
  },
  {
    date: "2026-12-17",
    resortId: "oze-tokura",
    text: "オープン日を12/21から12/24に変更（延期）",
  },
  {
    date: "2026-12-17",
    resortId: "blanche",
    text: "オープン日を12/19から12/26に変更（延期）",
  },
  {
    date: "2026-12-17",
    resortId: "suginohara",
    text: "オープン日を12/19から12/26に変更（延期）",
  },
  {
    date: "2026-12-17",
    resortId: "listel",
    text: "オープン日を12/19から12/25に変更（延期）",
  },
  {
    date: "2026-12-17",
    resortId: "karuizawa-snowpark",
    text: "オープン日を12/19から12/24に変更（延期）",
  },
  {
    date: "2026-12-17",
    resortId: "tateshina-tokyu",
    text: "オープン日を12/18から12/25に変更（延期。可否は12/23に判断）",
  },
  {
    date: "2026-12-17",
    resortId: "fujiten",
    text: "オープンの目安を「12月中旬」から「12月下旬」に変更",
  },
  {
    date: "2026-12-17",
    resortId: "iizuna",
    text: "オープン日を「12月下旬」に変更（公式は12月下旬OPEN予定の記載のみ）",
  },
  {
    date: "2026-12-17",
    resortId: "minakami-kogen",
    text: "オープンを延期（12/22までクローズ・23日以降は後日発表）",
  },
  {
    date: "2026-12-17",
    resortId: "chateraise-nobeyama",
    text: "オープンを延期（12/25ごろ〜年末の見込み）",
  },
  {
    date: "2026-12-17",
    resortId: "chateraise-koumi",
    text: "オープンを延期（12/23前後を予定・12/21ごろ発表）",
  },
  {
    date: "2026-12-17",
    resortId: "inawashiro",
    text: "オープンを延期（12/30までの営業開始を予定）",
  },
  ...[
    "gala",
    "maiko",
    "fujimi-panorama",
    "kurumayama",
    "mt-t",
    "yuzawa-nakazato",
    "akakura-kanko",
    "charmant-hiuchi",
    "kashimayari",
    "togakushi",
    "minenohara",
    "parada",
    "takahata",
    "daikura",
    "nango",
    "hinoemata",
    "numajiri",
    "naeba",
    "muikamachi-hakkaisan",
    "iwappara",
    "fujiwara",
    "togari",
  ].map((resortId) => ({
    date: "2026-12-17",
    resortId,
    text: "オープンを延期（日程未定）",
  })),
];
