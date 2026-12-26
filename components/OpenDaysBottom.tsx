"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { OpenDaysData } from "@/lib/open-days";
import { OpenDays } from "./home/OpenDays";

/** 取ってきた一覧を使い回す時間（ミリ秒）。日付が変わったあとも古い「今日」を出さないため */
const FRESH_MS = 10 * 60 * 1000;

/**
 * トップ以外の全ページの下部に出す「今日・明日・今週末滑れるスキー場」。
 * ページは数時間ごとにしか作り直さないので、一覧は近くまでスクロールしたときに取ってくる。
 * スマホは一覧が長いので途中まで見せて、ボタンで全部を開く
 */
export function OpenDaysBottom() {
  const pathname = usePathname();
  const isTop = pathname === "/";
  const ref = useRef<HTMLElement>(null);
  const [got, setGot] = useState<{ data: OpenDaysData; at: number } | null>(
    null,
  );
  const [failed, setFailed] = useState(false);
  const [all, setAll] = useState(false);

  // biome-ignore lint/correctness/useExhaustiveDependencies: ページを移ったら、下まで読む前の状態に戻す
  useEffect(() => {
    setAll(false);
    setFailed(false);
  }, [pathname]);

  // biome-ignore lint/correctness/useExhaustiveDependencies: ページを移るたびに、古くなっていないか見直す
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ctrl = new AbortController();
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        if (got && Date.now() - got.at < FRESH_MS) return;
        fetch("/api/open-days", { signal: ctrl.signal })
          .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
          .then((data: OpenDaysData | null) => {
            if (data) setGot({ data, at: Date.now() });
            else setFailed(true);
          })
          .catch(() => {
            if (!ctrl.signal.aborted) setFailed(true);
          });
      },
      { rootMargin: "800px 0px" },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      ctrl.abort();
    };
  }, [pathname, failed]);

  // トップは上のほうに同じ一覧がある。取れなかったときは、空の枠を残さない
  if (isTop || (failed && !got)) return null;
  return (
    <section
      ref={ref}
      id="open-days"
      aria-label="今日・明日・今週末滑れるスキー場"
      className="mt-14 border-t border-line bg-white sm:mt-20"
    >
      <div className="mx-auto min-h-[620px] max-w-[1200px] px-4 pb-4 pt-10 sm:px-6 sm:pt-14">
        {got && (
          <>
            <div
              className={
                all
                  ? ""
                  : "max-h-[620px] overflow-hidden [mask-image:linear-gradient(#000_calc(100%-80px),transparent)] sm:max-h-none sm:overflow-visible sm:[mask-image:none]"
              }
            >
              <OpenDays key={got.at} data={got.data} prefetch={false} />
            </div>
            {!all && (
              <button
                type="button"
                onClick={() => setAll(true)}
                className="chip mx-auto mt-3 flex h-11 items-center rounded-full border border-line bg-white px-6 text-sm font-semibold text-navy-700 sm:hidden"
              >
                すべてのスキー場を見る
              </button>
            )}
          </>
        )}
      </div>
    </section>
  );
}
