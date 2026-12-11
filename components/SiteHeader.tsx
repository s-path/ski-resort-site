"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { FavoriteCount } from "./FavoriteButton";
import { FeatureTicker } from "./FeatureTicker";
import { Icon, type IconName, IconTile } from "./Icons";

const NAV: NavLink[] = [
  { href: "/resorts", label: "スキー場を探す", icon: "search" },
  { href: "/open-status", label: "オープン状況", icon: "calendar" },
  { href: "/#area", label: "エリア", icon: "map" },
  { href: "/#snow", label: "積雪・天気", icon: "snow" },
  { href: "/videos", label: "動画まとめ", icon: "play" },
  { href: "/tricks", label: "技の一覧", icon: "sparkle" },
];

type NavLink = { href: string; label: string; icon?: IconName };

export function SiteHeader({ guides = [] }: { guides?: NavLink[] }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  // 特集と県別ページはメニューで分けて見せる
  const features = guides.filter((g) => !g.href.startsWith("/area/"));
  const areas = guides.filter((g) => g.href.startsWith("/area/"));
  // 少しでもスクロールしたら、上部に固定したヘッダーに影をつける
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const menuId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);

  // ページを移動したら閉じる
  // biome-ignore lint/correctness/useExhaustiveDependencies: pathname の変化をきっかけに閉じる
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // 開いているあいだは背面のスクロールを止め、Esc で閉じる。PC幅になったら閉じる
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const mq = window.matchMedia("(min-width: 1024px)");
    const onMq = () => mq.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [open]);

  const isCurrent = (href: string) =>
    href === "/resorts" ? pathname.startsWith("/resorts") : pathname === href;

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
            <Link
              key={n.href}
              href={n.href}
              className={`navlink inline-flex items-center gap-1.5 ${isCurrent(n.href) ? "font-semibold text-navy-700" : "text-ink"}`}
              aria-current={isCurrent(n.href) ? "page" : undefined}
            >
              {n.icon && (
                <Icon name={n.icon} size={15} className="text-navy-700" />
              )}
              {n.label}
            </Link>
          ))}
          <Link
            href="/favorites"
            className={`navlink inline-flex items-center gap-1.5 ${isCurrent("/favorites") ? "font-semibold text-navy-700" : "text-ink"}`}
            aria-current={isCurrent("/favorites") ? "page" : undefined}
          >
            <Icon name="star" size={15} className="text-navy-700" />
            お気に入り
            <FavoriteCount />
          </Link>
        </nav>

        <div className="-mr-2 flex items-center lg:hidden">
          <Link
            href="/favorites"
            aria-label="お気に入り"
            className="relative flex h-11 w-11 items-center justify-center rounded-lg text-navy-950"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" />
            </svg>
            <span className="absolute right-0.5 top-1">
              <FavoriteCount />
            </span>
          </Link>
          <button
            ref={buttonRef}
            type="button"
            className="flex h-11 w-11 items-center justify-center rounded-lg text-navy-950"
            aria-expanded={open}
            aria-controls={menuId}
            aria-label={open ? "メニューを閉じる" : "メニューを開く"}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="relative block h-4 w-5" aria-hidden="true">
              <span
                className={`absolute left-0 h-0.5 w-5 rounded bg-current transition-transform duration-300 motion-reduce:transition-none ${open ? "top-[7px] rotate-45" : "top-0"}`}
              />
              <span
                className={`absolute left-0 top-[7px] h-0.5 w-5 rounded bg-current transition-opacity duration-200 ${open ? "opacity-0" : ""}`}
              />
              <span
                className={`absolute left-0 h-0.5 w-5 rounded bg-current transition-transform duration-300 motion-reduce:transition-none ${open ? "top-[7px] -rotate-45" : "top-[14px]"}`}
              />
            </span>
          </button>
        </div>
      </div>

      <div
        id={menuId}
        className={`fixed inset-x-0 bottom-0 top-14 overflow-y-auto md:top-[68px] bg-white transition-[opacity,visibility] duration-200 motion-reduce:transition-none lg:hidden ${open ? "visible opacity-100" : "invisible opacity-0"}`}
        inert={!open}
      >
        <nav
          aria-label="メニュー"
          className="flex flex-col gap-6 px-4 pb-10 pt-4"
        >
          {/* メイン：2カラムのタイル */}
          <ul className="grid grid-cols-2 gap-2">
            {[
              ...NAV,
              {
                href: "/favorites",
                label: "お気に入り",
                icon: "star" as const,
              },
            ].map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  onClick={() => setOpen(false)}
                  aria-current={isCurrent(n.href) ? "page" : undefined}
                  className={`flex h-14 items-center gap-2.5 rounded-xl border px-3 text-[14px] font-semibold ${isCurrent(n.href) ? "border-navy-700 bg-navy-100 text-navy-700" : "border-line text-navy-950"}`}
                >
                  {n.icon && <IconTile name={n.icon} size="sm" />}
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>

          {features.length > 0 && (
            <section className="flex flex-col gap-2.5">
              <h2 className="flex items-center gap-2 text-base font-bold text-navy-950">
                <IconTile name="sparkle" size="sm" />
                特集
              </h2>
              <ul className="grid grid-cols-2 gap-2">
                {features.map((g) => (
                  <li key={g.href}>
                    <Link
                      href={g.href}
                      onClick={() => setOpen(false)}
                      aria-current={isCurrent(g.href) ? "page" : undefined}
                      className={`flex h-full min-h-14 items-center gap-2 rounded-xl px-3 py-2.5 text-[13px] font-semibold leading-snug ${isCurrent(g.href) ? "bg-navy-700 text-white" : "bg-mist text-navy-950"}`}
                    >
                      {g.icon && (
                        <Icon
                          name={g.icon}
                          size={16}
                          className={`shrink-0 ${isCurrent(g.href) ? "text-white" : "text-navy-700"}`}
                        />
                      )}
                      {g.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {areas.length > 0 && (
            <section className="flex flex-col gap-2.5">
              <h2 className="flex items-center gap-2 text-base font-bold text-navy-950">
                <IconTile name="pin" size="sm" />
                県から探す
              </h2>
              <ul className="flex flex-wrap gap-2">
                {areas.map((g) => (
                  <li key={g.href}>
                    <Link
                      href={g.href}
                      onClick={() => setOpen(false)}
                      aria-current={isCurrent(g.href) ? "page" : undefined}
                      className={`chip inline-flex min-h-10 items-center rounded-full border px-4 text-sm font-semibold ${isCurrent(g.href) ? "border-navy-700 bg-navy-700 text-white" : "border-line text-[#4B5563]"}`}
                    >
                      {g.label.replace(/のスキー場$/, "")}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </nav>
      </div>
    </header>
  );
}
