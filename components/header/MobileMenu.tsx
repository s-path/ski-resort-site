"use client";

import Link from "next/link";
import { Icon, IconTile } from "@/components/Icons";
import { FAVORITES, NAV, type NavLink } from "./nav";

type Props = {
  id: string;
  open: boolean;
  onClose: () => void;
  /** 特集ページ */
  features: NavLink[];
  /** 県別のページ */
  areas: NavLink[];
  isCurrent: (href: string) => boolean;
};

/** スマホのメニュー（画面いっぱいに開く）：メインの項目・特集・県から探す */
export function MobileMenu({
  id,
  open,
  onClose,
  features,
  areas,
  isCurrent,
}: Props) {
  return (
    <div
      id={id}
      className={`fixed inset-x-0 bottom-0 top-14 flex flex-col md:top-[68px] bg-white transition-[opacity,visibility] duration-200 motion-reduce:transition-none lg:hidden ${open ? "visible opacity-100" : "invisible opacity-0"}`}
      inert={!open}
    >
      {/* スクロールする範囲は、画面下の固定ナビの上まで。メニューの中身が固定ナビの下にもぐらないようにする */}
      <nav
        aria-label="メニュー"
        className="flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto px-4 pb-8 pt-4 sm:pb-10"
      >
        {/* メイン：2カラムのタイル */}
        <ul className="grid grid-cols-2 gap-2">
          {[...NAV, FAVORITES].map((n) => (
            <li key={n.href}>
              <Link
                href={n.href}
                onClick={onClose}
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
                    onClick={onClose}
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
                    onClick={onClose}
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
      {/* スマホの固定ナビ（高さ56px＋下のすき間）の分だけ、白い余白をあける。固定ナビはこの上に乗る */}
      <div
        aria-hidden="true"
        className="h-[calc(56px+(env(safe-area-inset-bottom)+10px)/2+8px)] shrink-0 border-t border-line sm:hidden"
      />
    </div>
  );
}
