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

/** スマホの画面下に固定するナビ（PC では出さない） */
export function BottomNav() {
  const path = usePathname();
  return (
    <nav
      aria-label="よく使うページ"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur sm:hidden"
    >
      <ul className="grid grid-cols-5">
        {ITEMS.map((it) => {
          const active =
            it.href === "/" ? path === "/" : path.startsWith(it.href);
          return (
            <li key={it.href}>
              <Link
                href={it.href}
                aria-current={active ? "page" : undefined}
                className={`flex h-14 flex-col items-center justify-center gap-0.5 whitespace-nowrap text-[10px] font-semibold tracking-tight ${active ? "text-navy-700" : "text-sub"}`}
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
