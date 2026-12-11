"use client";

import Link from "next/link";
import { type ReactNode, useId, useRef } from "react";
import { FavoriteCount, StarIcon } from "./FavoriteButton";
import { FeatureTicker } from "./FeatureTicker";
import { MenuButton } from "./header/MenuButton";
import { MobileMenu } from "./header/MobileMenu";
import { FAVORITES, isCurrentPath, NAV, type NavLink } from "./header/nav";
import { useMenu, useScrolled } from "./header/useMenu";
import { Icon } from "./Icons";

/** PCのヘッダーの横並びの項目 */
function DesktopNavLink({
  link: n,
  current,
  children,
}: {
  link: NavLink;
  current: boolean;
  children?: ReactNode;
}) {
  return (
    <Link
      href={n.href}
      className={`navlink inline-flex items-center gap-1.5 ${current ? "font-semibold text-navy-700" : "text-ink"}`}
      aria-current={current ? "page" : undefined}
    >
      {n.icon && <Icon name={n.icon} size={15} className="text-navy-700" />}
      {n.label}
      {children}
    </Link>
  );
}

export function SiteHeader({ guides = [] }: { guides?: NavLink[] }) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const { open, setOpen, pathname } = useMenu(buttonRef);
  const scrolled = useScrolled();
  const menuId = useId();
  // 特集と県別ページはメニューで分けて見せる
  const features = guides.filter((g) => !g.href.startsWith("/area/"));
  const areas = guides.filter((g) => g.href.startsWith("/area/"));
  const isCurrent = (href: string) => isCurrentPath(pathname, href);

  return (
    <header
      // スクロールしても画面の上に固定する。
      // backdrop-filter などを付けると中の fixed（スマホのメニュー）の基準がヘッダーになって崩れるので付けない
      className={`sticky top-0 z-40 border-b border-line bg-white transition-shadow duration-200 ${scrolled ? "shadow-[0_2px_12px_rgba(30,41,59,0.08)]" : ""}`}
    >
      <div className="mx-auto flex h-14 max-w-[1200px] items-center justify-between gap-x-3 px-4 sm:px-6 md:h-[68px] md:gap-x-6">
        <Link href="/" className="flex items-center gap-2.5 text-navy-950">
          {/* ロゴ：青い角丸の四角に SNOW / LINE（LINE はレモンイエロー） */}
          <span
            aria-hidden="true"
            className="flex size-[38px] flex-col items-center justify-center rounded-[8px] bg-[#0A74DA] text-[11px] font-black leading-[0.9] tracking-[-0.01em] md:size-[42px] md:text-[12px]"
          >
            <span className="text-white">SNOW</span>
            <span className="text-[#FFE500]">LINE</span>
          </span>
          <span className="sr-only">SNOWLINE</span>
          <span className="text-[13px] font-semibold text-sub">関東</span>
        </Link>

        {/* 特集を5秒ごとに切り替えて見せる。SPは中央、PCは広い画面（xl）だけロゴの横に */}
        {features.length > 0 && (
          <div className="flex min-w-0 flex-1 justify-center lg:hidden xl:flex xl:justify-start">
            <FeatureTicker items={features} />
          </div>
        )}

        <nav
          aria-label="メイン"
          className="hidden shrink-0 gap-7 py-2 text-sm font-medium lg:flex"
        >
          {NAV.map((n) => (
            <DesktopNavLink key={n.href} link={n} current={isCurrent(n.href)} />
          ))}
          <DesktopNavLink link={FAVORITES} current={isCurrent(FAVORITES.href)}>
            <FavoriteCount />
          </DesktopNavLink>
        </nav>

        <div className="-mr-2 flex items-center lg:hidden">
          <Link
            href="/favorites"
            aria-label="お気に入り"
            className="relative flex h-11 w-11 items-center justify-center rounded-lg text-navy-950"
          >
            <StarIcon filled={false} size={22} />
            <span className="absolute right-0.5 top-1">
              <FavoriteCount />
            </span>
          </Link>
          <MenuButton
            ref={buttonRef}
            open={open}
            controls={menuId}
            onToggle={() => setOpen((v) => !v)}
          />
        </div>
      </div>

      <MobileMenu
        id={menuId}
        open={open}
        onClose={() => setOpen(false)}
        features={features}
        areas={areas}
        isCurrent={isCurrent}
      />
    </header>
  );
}
