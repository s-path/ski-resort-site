import Link from "next/link";
import { publishedVideos } from "@/lib/videos";
import { SectionHeading } from "./SectionHeading";
import { VideoCarousel } from "./VideoCarousel";

/** トップの動画まとめ（新しい順に12本。5秒ごとに次へ進む） */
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
          className="tlink hit ml-auto hidden shrink-0 text-sm font-semibold text-navy-700 sm:inline"
        >
          すべて見る →
        </Link>
      </div>
      <VideoCarousel videos={videos.slice(0, 12)} />
    </section>
  );
}
