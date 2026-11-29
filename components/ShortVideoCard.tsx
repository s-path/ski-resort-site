import { type ShortVideo, videoDateLabel } from "@/lib/videos";

/** 縦型のショート動画カード。読み込みは再生ボタンを押すまで行わない */
export function ShortVideoCard({
  video,
  className = "",
}: {
  video: ShortVideo;
  className?: string;
}) {
  return (
    <figure className={`flex flex-col gap-2.5 ${className}`}>
      {/* biome-ignore lint/a11y/useMediaCaption: 音声のない動画で、内容は画面内の文字とタイトルで伝えている */}
      <video
        className="aspect-[9/16] w-full rounded-xl border border-line bg-mist object-cover"
        src={video.src}
        poster={video.poster}
        controls
        playsInline
        preload="none"
        aria-label={video.title}
      />
      <figcaption className="flex flex-col gap-0.5">
        <span className="text-[13px] font-bold leading-[1.5] text-navy-950">
          {video.title}
        </span>
        <span className="text-xs text-sub">
          {videoDateLabel(video.date)}公開・{video.duration}秒
        </span>
      </figcaption>
    </figure>
  );
}
