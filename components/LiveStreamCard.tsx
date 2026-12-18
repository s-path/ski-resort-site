"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/Icons";
import { track } from "@/lib/analytics";
import type { LiveStream } from "@/lib/livecams";
import { streamEmbedUrl, streamWatchUrl } from "@/lib/livecams";

/** 再生を始めたことをほかのカードに知らせるイベント名 */
const PLAY_EVENT = "livecam:play";

/**
 * YouTube のライブ配信カード。最初はサムネイルだけ出し、押したときに埋め込みを読み込む。
 * スマホは画面いっぱいのモーダル（dialog）、PCはカードの中で再生する
 * （一覧に何十本も並ぶので、最初から全部読み込むと重くなるため）
 */
export function LiveStreamCard({
  stream,
  resortName,
}: {
  stream: LiveStream;
  resortName: string;
}) {
  const [playing, setPlaying] = useState(false);
  // スマホは押したら画面いっぱいのモーダルで再生する（カードの中だと小さすぎるため）
  const [modal, setModal] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const id = stream.videoId ?? stream.playlistId ?? stream.channelId ?? "";
  // 同時に再生するのは1台だけ。ほかのカードが再生を始めたら、こちらは止めてサムネイルに戻す
  useEffect(() => {
    const onPlay = (e: Event) => {
      if ((e as CustomEvent<string>).detail !== id) setPlaying(false);
    };
    window.addEventListener(PLAY_EVENT, onPlay);
    return () => window.removeEventListener(PLAY_EVENT, onPlay);
  }, [id]);
  const play = () => {
    window.dispatchEvent(new CustomEvent(PLAY_EVENT, { detail: id }));
    track("livecam_play", {
      stream_id: id,
      page_path: window.location.pathname,
    });
    if (window.matchMedia("(max-width: 639px)").matches) {
      setModal(true);
      dialogRef.current?.showModal();
    } else {
      setPlaying(true);
    }
  };
  const closeModal = () => {
    dialogRef.current?.close();
  };
  const imgRef = useRef<HTMLImageElement>(null);
  // 読み込みに失敗したサムネイルは隠す（表示前に失敗していると onError が呼ばれないため、ここでも確かめる）
  useEffect(() => {
    const img = imgRef.current;
    if (img?.complete && img.naturalWidth === 0)
      img.style.visibility = "hidden";
  }, []);
  const title = `${resortName} ${stream.label}`;
  return (
    <figure className="flex flex-col gap-1.5">
      <div className="relative aspect-video overflow-hidden rounded-xl border border-line bg-navy-950">
        {playing ? (
          <iframe
            src={streamEmbedUrl(stream)}
            title={`${title}のライブカメラ`}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        ) : (
          <button
            type="button"
            onClick={play}
            aria-haspopup="dialog"
            className="group absolute inset-0 block text-left"
          >
            {stream.videoId ? (
              // biome-ignore lint/performance/noImgElement: YouTube のライブのサムネイル（配信中は数分ごとに変わる）をそのまま出す
              <img
                ref={imgRef}
                src={`https://i.ytimg.com/vi/${stream.videoId}/hqdefault_live.jpg`}
                alt=""
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.style.visibility = "hidden";
                }}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
            ) : (
              <span className="flex h-full w-full items-center justify-center bg-[linear-gradient(160deg,#1E3A5F,#0F294D)] text-white/70">
                <Icon name="camera" size={36} />
              </span>
            )}
            <span className="absolute inset-0 flex items-center justify-center bg-[rgba(15,23,42,0.18)]">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/90 sm:h-12 sm:w-12 text-navy-700 shadow-[0_4px_16px_rgba(30,41,59,0.25)]">
                <Icon name="playCircle" size={26} />
              </span>
            </span>
            <span className="absolute left-2 top-2 inline-flex items-center gap-1 rounded-md bg-[#E5484D] px-1.5 py-0.5 text-[11px] font-bold tracking-wide text-white">
              <span className="h-1.5 w-1.5 rounded-full bg-white" />
              LIVE
            </span>
            <span className="sr-only">{title}のライブカメラを再生</span>
          </button>
        )}
      </div>
      <figcaption className="flex flex-col gap-0.5 sm:flex-row sm:items-start sm:justify-between sm:gap-2">
        <span className="text-[13px] font-semibold leading-snug text-navy-950">
          {stream.label}
        </span>
        <a
          href={streamWatchUrl(stream)}
          target="_blank"
          rel="noopener noreferrer"
          className="w-fit shrink-0 text-[11px] text-sub underline underline-offset-2 hover:text-navy-700"
        >
          YouTubeで開く
          <span className="sr-only">（新しいタブで開く）</span>
        </a>
      </figcaption>
      <dialog
        ref={dialogRef}
        aria-label={`${title}のライブカメラ`}
        onClose={() => setModal(false)}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-black p-0 text-white backdrop:bg-black"
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center gap-3 px-4 pb-3 pt-[max(12px,env(safe-area-inset-top))]">
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-bold">
                {resortName}
              </span>
              <span className="block truncate text-xs text-white/70">
                {stream.label}
              </span>
            </span>
            <button
              type="button"
              onClick={closeModal}
              aria-label="閉じる"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/15 text-white"
            >
              <Icon name="close" size={20} />
            </button>
          </div>
          <div className="flex flex-1 items-center">
            <div className="relative aspect-video w-full bg-black">
              {modal && (
                <iframe
                  src={streamEmbedUrl(stream)}
                  title={`${title}のライブカメラ`}
                  allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                  allowFullScreen
                  className="absolute inset-0 h-full w-full"
                />
              )}
            </div>
          </div>
          <div className="flex justify-center px-4 pb-[max(16px,env(safe-area-inset-bottom))] pt-3">
            <a
              href={streamWatchUrl(stream)}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-white/70 underline underline-offset-2"
            >
              YouTubeで開く
              <span className="sr-only">（新しいタブで開く）</span>
            </a>
          </div>
        </div>
      </dialog>
    </figure>
  );
}
