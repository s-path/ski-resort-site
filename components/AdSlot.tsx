"use client";

import { useEffect, useRef } from "react";
import { AD_PLACES, type AdPlace, adSlotFor } from "@/lib/ads";

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

/**
 * Google AdSense の広告の枠。広告ユニットのIDが入っていない場所では何も出さない。
 * 「広告」のラベルを付け、ボタンや表から離して置く（押し間違いを誘わないように）。
 */
export function AdSlot({
  place,
  client,
}: {
  place: AdPlace;
  /** パブリッシャーID（ca-pub-…）。レイアウトと同じ lib/site.ts の adsenseClient() を渡す */
  client?: string;
}) {
  const slot = adSlotFor(place);
  const pushed = useRef(false);
  useEffect(() => {
    if (!slot || !client || pushed.current) return;
    pushed.current = true;
    try {
      window.adsbygoogle = window.adsbygoogle || [];
      window.adsbygoogle.push({});
    } catch {
      // 広告ブロックなどで読み込めないときは何もしない
    }
  }, [slot, client]);

  // 置く場所を確かめるための見本（手元のビルドで NEXT_PUBLIC_AD_PREVIEW=1 のときだけ）
  if (process.env.NEXT_PUBLIC_AD_PREVIEW === "1") {
    return (
      <aside
        aria-hidden="true"
        className="flex min-h-[120px] flex-col items-center justify-center gap-1 rounded-xl border-2 border-dashed border-[#F59E0B] bg-[#FFFBEB] px-4 py-6 text-center sm:min-h-[140px]"
      >
        <span className="text-xs font-semibold text-[#92400E]">広告</span>
        <span className="text-sm font-bold text-[#92400E]">
          {AD_PLACES[place]}
        </span>
      </aside>
    );
  }
  if (!slot || !client) return null;
  return (
    <aside className="ad-slot flex flex-col gap-1" aria-label="広告">
      <span className="text-[11px] text-muted">広告</span>
      <ins
        className="adsbygoogle block min-h-[100px]"
        style={{ display: "block" }}
        data-ad-client={client}
        data-ad-slot={slot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </aside>
  );
}
