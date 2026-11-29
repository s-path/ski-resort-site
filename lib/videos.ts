/** サイトに載せるショート動画（新しい順に並べて使う） */
export type ShortVideo = {
  id: string;
  title: string;
  /** 公開日（YYYY-MM-DD） */
  date: string;
  /** 動画の説明（一覧ページに表示） */
  description: string;
  /** public/ 以下のパス */
  src: string;
  poster: string;
  /** 再生時間（秒） */
  duration: number;
};

const VIDEOS: ShortVideo[] = [
  {
    id: "2026-11-30-open-week",
    title: "今週オープンするスキー場（11/30〜12/6）",
    date: "2026-11-29",
    description:
      "11/30〜12/6にオープン予定の10か所と、すでに営業中のスキー場の数をまとめました。",
    src: "/videos/2026-11-30-open-week.mp4",
    poster: "/videos/2026-11-30-open-week.jpg",
    duration: 15,
  },
];

export const videos: ShortVideo[] = [...VIDEOS].sort((a, b) =>
  b.date.localeCompare(a.date),
);

/** "2026-11-29" → "11/29" */
export function videoDateLabel(date: string) {
  const [, m, d] = date.split("-");
  return `${Number(m)}/${Number(d)}`;
}
