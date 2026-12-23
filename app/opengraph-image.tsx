import { OG_SIZE, renderTopOg } from "@/lib/og";

export const alt =
  "SNOWLINE 関東｜関東から行けるスキー場のオープン日・リフト券料金";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return renderTopOg({
    eyebrow: "2026–27 SEASON  /  関東周辺",
    title: "雪山を、もっと気軽に。",
    lines: [
      "関東から行けるスキー場の、オープン状況・積雪・",
      "リフト券やレンタルの料金をまとめてチェック。",
    ],
  });
}
