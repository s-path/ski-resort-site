"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/Icons";
import { track } from "@/lib/analytics";
import type { LiveStream } from "@/lib/livecams";
import { streamEmbedUrl, streamWatchUrl } from "@/lib/livecams";

/** YouTube の埋め込みが出す「再生できない」エラー（配信の作り直しで動画IDが変わった・埋め込み不可など） */
const EMBED_ORIGINS = [
  "https://www.youtube-nocookie.com",
  "https://www.youtube.com",
];

/**
 * 埋め込みの iframe が再生エラーを出したら知らせる。
 * YouTube の埋め込みは enablejsapi=1 のとき postMessage で状態を送ってくるので、onError だけ受け取る
 * （プレーヤー用のスクリプトは読み込まない）
 */
function useEmbedError(
  frame: React.RefObject<HTMLIFrameElement | null>,
  active: boolean,
  onError: (code: number) => void,
) {
  const cb = useRef(onError);
  cb.current = onError;
  useEffect(() => {
    if (!active) return;
    const el = frame.current;
    if (!el) return;
    const send = (msg: object) =>
      el.contentWindow?.postMessage(JSON.stringify(msg), "*");
    const listen = () => {
      send({ event: "listening", id: 1, channel: "widget" });
      send({
        event: "command",
        func: "addEventListener",
        args: ["onError"],
        id: 1,
        channel: "widget",
      });
    };
    const onMessage = (e: MessageEvent) => {
      if (e.source !== el.contentWindow) return;
      if (!EMBED_ORIGINS.includes(e.origin)) return;
      try {
        const data = typeof e.data === "string" ? JSON.parse(e.data) : e.data;
        if (data?.event === "onError") cb.current(Number(data.info) || 0);
      } catch {
        // YouTube 以外の形式のメッセージは無視する
      }
    };
    window.addEventListener("message", onMessage);
    el.addEventListener("load", listen);
    // 読み込みが先に終わっていても届くように、少し間をあけて何度か送る
    const timers = [500, 1500, 3000].map((ms) => window.setTimeout(listen, ms));
    return () => {
      window.removeEventListener("message", onMessage);
      el.removeEventListener("load", listen);
      for (const t of timers) window.clearTimeout(t);
    };
  }, [frame, active]);
}

/** 再生できなかったときの案内 */
function Unavailable({ watchUrl }: { watchUrl: string }) {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-navy-950 px-4 text-center text-white">
      <p className="text-[13px] font-bold leading-snug">
        いまはこのページで再生できません
      </p>
      <p className="text-[11px] leading-relaxed text-white/75">
        配信が止まっているか、配信先が変わった可能性があります。公式のライブカメラのページでご確認ください。
      </p>
      <a
        href={watchUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="text-[11px] underline underline-offset-2"
      >
        YouTubeで開く
        <span className="sr-only">（新しいタブで開く）</span>
      </a>
    </div>
  );
}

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
  const [failed, setFailed] = useState(false);
  const cardFrame = useRef<HTMLIFrameElement>(null);
  const modalFrame = useRef<HTMLIFrameElement>(null);
  const onEmbedError = (code: number) => {
    setFailed(true);
    track("livecam_error", {
      stream_id: stream.videoId ?? stream.playlistId ?? stream.channelId ?? "",
      error_code: code,
      page_path: window.location.pathname,
    });
  };
  useEmbedError(cardFrame, playing && !failed, onEmbedError);
  useEmbedError(modalFrame, modal && !failed, onEmbedError);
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
        {failed && playing ? (
          <Unavailable watchUrl={streamWatchUrl(stream)} />
        ) : playing ? (
          <iframe
            ref={cardFrame}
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
              {modal && failed && (
                <Unavailable watchUrl={streamWatchUrl(stream)} />
              )}
              {modal && !failed && (
                <iframe
                  ref={modalFrame}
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
