"use client";

import { useState } from "react";
import { LiveStreamCard } from "@/components/LiveStreamCard";
import type { LiveStream } from "@/lib/livecams";

/** 最初に見せるカメラの台数（1行分）。残りは「ほかのカメラ」で開く */
const FIRST = 2;

/** スキー場ごとのライブカメラ。台数が多いスキー場でも最初は1行だけ見せる */
export function LiveStreamGrid({
  streams,
  resortName,
}: {
  streams: LiveStream[];
  resortName: string;
}) {
  // 隠れるのが1台だけなら、ボタンを押させずに全部見せる
  const [open, setOpen] = useState(streams.length <= FIRST + 1);
  const rest = streams.length - FIRST;
  return (
    <div className="flex flex-col gap-3">
      <div className="grid grid-cols-2 gap-x-3 gap-y-4">
        {streams.map((s, i) => (
          <div
            key={s.videoId ?? s.playlistId ?? s.channelId}
            className={!open && i >= FIRST ? "hidden" : undefined}
          >
            <LiveStreamCard stream={s} resortName={resortName} />
          </div>
        ))}
      </div>
      {rest > 1 && (
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="chip inline-flex h-9 w-fit items-center gap-1.5 rounded-full border border-line bg-white px-4 text-xs font-semibold text-navy-700"
        >
          {open ? "閉じる" : `ほかのカメラも見る（${rest}台）`}
        </button>
      )}
    </div>
  );
}
