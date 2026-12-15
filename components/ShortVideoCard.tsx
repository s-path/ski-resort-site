"use client";

import Link from "next/link";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { Icon } from "@/components/Icons";
import { type ShortVideo, videoDateLabel } from "@/lib/videos";

/**
 * 縦型の動画カード。サムネイルを押すとポップアップ（dialog）で再生する。
 * 動画本体はポップアップを開くまで読み込まない
 */
export function ShortVideoCard({
  video,
  className = "",
  compact = false,
  between,
}: {
  video: ShortVideo;
  className?: string;
  /** サムネイルとタイトルの間に出すもの（トップのカルーセルの残り時間メーターなど） */
  between?: ReactNode;
  /** タイトル・公開日を出さない（横に説明を置くときなど） */
  compact?: boolean;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [open, setOpen] = useState(false);

  const show = () => {
    setOpen(true);
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();

  // 開いたら再生、閉じたら止めて頭に戻す
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (open) {
      v.play().catch(() => {});
    } else {
      v.pause();
      v.currentTime = 0;
    }
  }, [open]);

  return (
    <figure className={`flex flex-col gap-2.5 ${className}`}>
      <button
        type="button"
        onClick={show}
        aria-haspopup="dialog"
        className="lift group relative block overflow-hidden rounded-xl border border-line bg-mist text-left"
      >
        {/* biome-ignore lint/performance/noImgElement: public/ の静的サムネイルをそのまま表示する */}
        <img
          src={video.poster}
          alt=""
          loading="lazy"
          className="aspect-[9/16] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <span className="absolute inset-0 flex items-center justify-center bg-[rgba(30,41,59,0.12)]">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/90 text-navy-700 shadow-[0_4px_16px_rgba(30,41,59,0.25)]">
            <Icon name="playCircle" size={28} />
          </span>
        </span>
        <span className="absolute bottom-2 right-2 rounded-md bg-[rgba(30,41,59,0.75)] px-1.5 py-0.5 text-[11px] font-semibold text-white">
          {video.duration}秒
        </span>
        <span className="sr-only">{video.title}を再生</span>
      </button>
      {between}
      <figcaption className={compact ? "sr-only" : "flex flex-col gap-0.5"}>
        {/* 同じ内容を文字で読める記事ページへ */}
        <Link
          href={`/videos/${video.id}`}
          className="tlink text-[13px] font-bold leading-[1.5] text-navy-950"
        >
          {video.title}
        </Link>
        <span className="text-xs text-sub">
          {videoDateLabel(video.date)}公開
        </span>
      </figcaption>

      {/* 背景（::backdrop）をクリックしたとき、Esc を押したときも閉じる */}
      <dialog
        ref={dialogRef}
        aria-label={video.title}
        onClose={() => setOpen(false)}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
        onKeyDown={(e) => {
          if (e.key === "Escape") close();
        }}
        className="video-dialog m-auto max-h-[92dvh] w-[min(92vw,calc(92dvh*9/16))] overflow-visible bg-transparent p-0"
      >
        <div className="relative">
          {open && (
            // 音声のない動画で、内容は画面内の文字とタイトルで伝えている（字幕トラックは付けない）
            // 再生ボタンなどの操作パネルは出さず、開いたら自動でくり返し再生する。
            // 音声のない動画なので muted にしておく（スマホの自動再生の条件）
            <video
              ref={videoRef}
              src={video.src}
              poster={video.poster}
              muted
              loop
              playsInline
              autoPlay
              disablePictureInPicture
              className="aspect-[9/16] w-full rounded-2xl bg-black"
            />
          )}
          <button
            type="button"
            onClick={close}
            aria-label="閉じる"
            className="absolute -top-3 -right-3 flex h-10 w-10 items-center justify-center rounded-full bg-white text-navy-950 shadow-[0_4px_12px_rgba(30,41,59,0.3)]"
          >
            <Icon name="close" size={20} />
          </button>
        </div>
      </dialog>
    </figure>
  );
}
