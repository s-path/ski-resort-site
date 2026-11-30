"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Icon, type IconName } from "./Icons";

type Feature = { href: string; label: string; icon?: IconName };

const INTERVAL = 5000;
const FADE = 400;

/**
 * ヘッダーで特集ページを1つずつ見せる。5秒ごとにフェードアウト→次の特集をフェードイン。
 * マウスを乗せている間・フォーカス中は止める。動きを減らす設定の人には切り替えのアニメーションをしない。
 */
export function FeatureTicker({ items }: { items: Feature[] }) {
  const [i, setI] = useState(0);
  const [shown, setShown] = useState(true);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || items.length < 2) return;
    let fadeTimer: ReturnType<typeof setTimeout> | undefined;
    const timer = setInterval(() => {
      setShown(false);
      fadeTimer = setTimeout(() => {
        setI((n) => (n + 1) % items.length);
        setShown(true);
      }, FADE);
    }, INTERVAL);
    return () => {
      clearInterval(timer);
      if (fadeTimer) clearTimeout(fadeTimer);
    };
  }, [paused, items.length]);

  const f = items[i % Math.max(items.length, 1)];
  if (!f) return null;
  return (
    <Link
      href={f.href}
      title={f.label}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className={`group flex min-w-0 max-w-full items-center gap-1.5 rounded-full px-2 py-1 transition-opacity duration-[400ms] ease-out motion-reduce:transition-none xl:gap-2 xl:bg-mist xl:px-3 xl:py-1.5 ${shown ? "opacity-100" : "opacity-0"}`}
    >
      <span className="hidden shrink-0 rounded-full bg-sun-400 px-2 py-0.5 text-[11px] font-bold text-[#3D2E00] xl:inline">
        特集
      </span>
      {f.icon && (
        <Icon
          name={f.icon}
          size={14}
          className="shrink-0 text-navy-700 xl:hidden"
        />
      )}
      <span className="line-clamp-2 text-center text-[12px] font-semibold leading-tight text-navy-950 group-hover:text-navy-700 xl:truncate xl:text-left xl:text-[13px]">
        {/* 「（2026-27）」のような補足は狭いヘッダーでは省く */}
        {f.label.replace(/（[^）]*）/g, "")}
      </span>
    </Link>
  );
}
