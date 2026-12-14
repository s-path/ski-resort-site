import Link from "next/link";
import { ShortVideoCard } from "@/components/ShortVideoCard";
import { publishedVideos } from "@/lib/videos";
import { SectionHeading } from "./SectionHeading";

/** トップの動画まとめ（新しい4本） */
export function VideosSection() {
  const videos = publishedVideos();
  if (videos.length === 0) return null;
  return (
    <section
      id="shorts"
      className="reveal mx-auto flex max-w-[1200px] scroll-mt-4 flex-col gap-4 px-4 pt-8 sm:gap-5 sm:px-6 sm:pt-12"
      style={{ animationDelay: "0.1s" }}
    >
      <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-2">
        <SectionHeading
          eyebrow="VIDEOS"
          icon="play"
          title="動画でわかるスキー場まとめ"
          lead="オープン情報・料金・ナイターなどを、30秒以内の動画で"
        />
        <Link
          href="/videos"
          className="tlink ml-auto shrink-0 text-sm font-semibold text-navy-700"
        >
          すべて見る →
        </Link>
      </div>
      {/* スマホは横スクロール（スクロールバーは出さない）。PCは4列 */}
      <ul className="no-scrollbar -mx-4 flex max-w-[100vw] gap-3 overflow-x-auto px-4 sm:mx-0 sm:grid sm:max-w-none sm:grid-cols-4 sm:gap-4 sm:overflow-visible sm:px-0">
        {videos.slice(0, 4).map((v) => (
          <li
            key={v.id}
            className="w-[42vw] max-w-[200px] shrink-0 sm:w-auto sm:max-w-none"
          >
            <ShortVideoCard video={v} />
          </li>
        ))}
      </ul>
    </section>
  );
}
