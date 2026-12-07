import type { Metadata } from "next";
import Link from "next/link";
import { IconTile } from "@/components/Icons";
import { ShortVideoCard } from "@/components/ShortVideoCard";
import { jsonLdString } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";
import { publishedVideos } from "@/lib/videos";

const title =
  "動画でわかるスキー場まとめ｜関東から行けるスキー場のオープン情報・料金";
const description =
  "関東から行けるスキー場のオープン情報、リフト券やレンタルの料金、ナイターなどを、30秒以内の動画でまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/videos" },
  openGraph: { url: "/videos", title, description },
};

// 公開日を迎えた動画を出すため、1時間ごとに作り直す
export const revalidate = 3600;

export default function VideosPage() {
  const videos = publishedVideos();
  // パンくずと動画の一覧（各動画の詳細は /videos/[id] の VideoObject）
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "トップ",
          item: absoluteUrl("/"),
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "動画でわかるスキー場まとめ",
          item: absoluteUrl("/videos"),
        },
      ],
    },
    ...(videos.length > 0
      ? [
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "動画でわかるスキー場まとめ",
            url: absoluteUrl("/videos"),
            numberOfItems: videos.length,
            itemListElement: videos.map((v, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: v.title,
              url: absoluteUrl(`/videos/${v.id}`),
            })),
          },
        ]
      : []),
  ];
  return (
    <div className="mx-auto flex max-w-[1200px] flex-col gap-6 px-4 pb-16 pt-6 sm:gap-8 sm:px-6 sm:pb-[88px] sm:pt-10">
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: 自前のデータをエスケープして埋め込む構造化データ
        dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }}
      />
      <div className="reveal flex flex-col gap-2">
        <p className="text-[13px] text-sub">
          <Link href="/" className="tlink text-sub">
            トップ
          </Link>{" "}
          / 動画まとめ
        </p>
        <h1 className="flex items-center gap-2.5 text-[28px] font-bold text-navy-950 sm:text-[32px]">
          <IconTile name="play" />
          動画でわかるスキー場まとめ
        </h1>
        <p className="text-sm leading-[1.8] text-sub">
          オープン情報、リフト券やレンタルの料金、ナイターなどを、テーマごとに30秒以内の動画でまとめています。オープン日は積雪によって変わることがあるので、出かける前に公式サイトで確認してください。
        </p>
      </div>
      {videos.length === 0 ? (
        <p className="text-sm text-sub">まだ動画はありません。</p>
      ) : (
        <ul className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4">
          {videos.map((v) => (
            <li key={v.id}>
              <ShortVideoCard video={v} />
              <p className="mt-2 text-xs leading-[1.7] text-sub">
                {v.description}
              </p>
              <Link
                href={`/videos/${v.id}`}
                className="tlink mt-1 inline-block text-xs font-semibold text-navy-700"
              >
                記事で読む →
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
