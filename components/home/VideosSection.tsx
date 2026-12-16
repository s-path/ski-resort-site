import Link from "next/link";
import { ShortVideoCard } from "@/components/ShortVideoCard";
import { publishedVideos } from "@/lib/videos";
import { Marquee } from "./Marquee";
import { SectionHeading } from "./SectionHeading";

/** トップの動画まとめ（新しい順に12本。カードが横に流れ続ける帯） */
export function VideosSection() {
  const videos = publishedVideos();
  if (videos.length === 0) return null;
  return (
    <section
      id="shorts"
      className="reveal flex scroll-mt-4 flex-col gap-4 pt-8 sm:gap-5 sm:pt-12"
      style={{ animationDelay: "0.1s" }}
    >
      <div className="mx-auto flex w-full max-w-[1200px] flex-wrap items-end justify-between gap-x-4 gap-y-2 px-4 sm:px-6">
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
      {/* 技の一覧と同じく、カードが画面の端から端まで横に流れる帯 */}
      <div className="border-y border-line bg-mist py-3 sm:py-4">
        <Marquee
          label="動画でわかるスキー場まとめ"
          itemClassName="w-[150px] shrink-0 sm:w-[200px]"
          seconds={Math.min(videos.length, 12) * 6}
          items={videos.slice(0, 12).map((v) => ({
            key: v.id,
            node: <ShortVideoCard video={v} />,
          }))}
        />
      </div>
    </section>
  );
}
