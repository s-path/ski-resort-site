"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon, type IconName } from "./Icons";

const ITEMS: { href: string; label: string; icon: IconName }[] = [
  { href: "/", label: "トップ", icon: "home" },
  { href: "/resorts", label: "探す", icon: "search" },
  { href: "/open-status", label: "オープン状況", icon: "open" },
  { href: "/livecam", label: "ライブカメラ", icon: "camera" },
  { href: "/favorites", label: "お気に入り", icon: "star" },
];

/** スマホの画面下に固定するナビ（PC では出さない）。角を丸めて、画面の端から少し浮かせて置く */
export function BottomNav() {
  const path = usePathname();
  return (
    <nav
      aria-label="よく使うページ"
      className="fixed inset-x-3 bottom-[calc(env(safe-area-inset-bottom)+10px)] z-40 rounded-full border border-line bg-white/95 px-1.5 max-[359px]:inset-x-1.5 max-[359px]:px-1 shadow-[0_6px_20px_rgba(15,23,42,0.14)] backdrop-blur sm:hidden"
    >
      <ul className="grid grid-cols-5">
        {ITEMS.map((it) => {
          const active =
            it.href === "/" ? path === "/" : path.startsWith(it.href);
          return (
            <li key={it.href} className="flex justify-center">
              <Link
                href={it.href}
                aria-current={active ? "page" : undefined}
                className={`my-1.5 flex h-[52px] w-full max-w-[68px] flex-col items-center justify-center gap-0.5 whitespace-nowrap rounded-full text-[10px] font-semibold tracking-tight max-[359px]:text-[9px] max-[359px]:tracking-tighter ${active ? "bg-[#E6F2FF] text-navy-700" : "text-sub"}`}
              >
                <Icon name={it.icon} size={20} />
                {it.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
