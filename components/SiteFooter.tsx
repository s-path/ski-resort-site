import Link from "next/link";
import { GUIDE_LINKS } from "@/components/GuidePage";
import { FROM_ROUTES, fromRoutePath } from "@/lib/from-routes";
import { amazonTag } from "@/lib/gear";
import { hotelsEnabled } from "@/lib/hotels";

/** フッターの特集リンクの分け方（GUIDE_LINKS の href で振り分ける。どこにも入らないものは「その他」） */
const GROUPS: { title: string; hrefs: string[] }[] = [
  {
    title: "今季の状況",
    hrefs: [
      "/open-status",
      "/opening",
      "/postponed",
      "/updates",
      "/snow-depth",
      "/open-courses",
      "/livecam",
      "/weekend",
      "/new-year",
      "/january-holiday",
      "/early-morning",
      "/spring",
    ],
  },
  {
    title: "料金・お得",
    hrefs: [
      "/tickets",
      "/cost",
      "/early-bird",
      "/season-pass",
      "/kids-free",
      "/short-ticket",
      "/weekday",
      "/rental",
      "/school",
    ],
  },
  {
    title: "目的で探す",
    hrefs: [
      "/beginner",
      "/kids",
      "/night",
      "/long-run",
      "/steep",
      "/course-count",
      "/gondola",
      "/advanced",
      "/park",
      "/onsen",
    ],
  },
  {
    title: "アクセス",
    hrefs: [
      "/near-tokyo",
      "/near-ic",
      ...FROM_ROUTES.map(fromRoutePath),
      "/train",
      "/shuttle",
      "/parking",
    ],
  },
  {
    title: "道具・ショップ",
    hrefs: ["/gear", "/shops", "/shops/kanda", "/test-ride"],
  },
];

const linkClass = "tlink w-fit";

/** サイト共通のフッター。特集はジャンルごとの列に分け、縦に長くならないようにする */
export function SiteFooter() {
  const byHref = new Map(GUIDE_LINKS.map((g) => [g.href, g]));
  const used = new Set(GROUPS.flatMap((g) => g.hrefs));
  const prefs = GUIDE_LINKS.filter((g) => g.href.startsWith("/area/"));
  const others = GUIDE_LINKS.filter(
    (g) => !used.has(g.href) && !g.href.startsWith("/area/"),
  );
  const groups = [
    ...GROUPS.map((g) => ({
      title: g.title,
      links: g.hrefs.flatMap((h) => {
        const l = byHref.get(h);
        return l ? [l] : [];
      }),
    })),
    ...(others.length > 0 ? [{ title: "その他", links: others }] : []),
  ];
  return (
    <footer className="bg-navy-950 text-[12px] leading-[1.8] text-[#CBD5E1]">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-8 px-4 py-10 sm:px-6 sm:py-12">
        {/* スマホはジャンルごとに開閉する（リンクが約40本あり、全部並べると長いため） */}
        <nav aria-label="特集" className="flex flex-col sm:hidden">
          {groups.map((g) => (
            <details key={g.title} className="group border-b border-white/10">
              <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between text-[14px] font-semibold text-white [&::-webkit-details-marker]:hidden">
                {g.title}
                <span
                  aria-hidden="true"
                  className="text-lg leading-none text-[#94A3B8] transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <div className="flex flex-col pb-3">
                {g.links.map((l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    className="py-2 text-[13px] text-[#CBD5E1]"
                  >
                    {l.label}
                  </Link>
                ))}
              </div>
            </details>
          ))}
          <div className="flex flex-col gap-1 pt-4">
            <span className="text-[14px] font-semibold text-white">
              県から探す
            </span>
            <div className="grid grid-cols-3 gap-x-3">
              {prefs.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="py-2 text-[13px] text-[#CBD5E1]"
                >
                  {l.label.replace("のスキー場", "")}
                </Link>
              ))}
            </div>
          </div>
        </nav>
        <nav
          aria-label="特集"
          className="hidden gap-x-4 gap-y-6 sm:grid sm:grid-cols-3 lg:grid-cols-6"
        >
          {groups.map((g) => (
            <div key={g.title} className="flex flex-col gap-0.5">
              <span className="mb-1 text-[13px] font-semibold text-white">
                {g.title}
              </span>
              {g.links.map((l) => (
                <Link key={l.href} href={l.href} className={linkClass}>
                  {l.label}
                </Link>
              ))}
            </div>
          ))}
          <div className="flex flex-col gap-0.5">
            <span className="mb-1 text-[13px] font-semibold text-white">
              県から探す
            </span>
            <div className="grid grid-cols-2 gap-x-3 gap-y-0.5">
              {prefs.map((l) => (
                <Link key={l.href} href={l.href} className={linkClass}>
                  {l.label.replace("のスキー場", "")}
                </Link>
              ))}
            </div>
          </div>
        </nav>

        <div className="flex flex-col gap-3 border-t border-white/10 pt-6 sm:flex-row sm:items-start sm:justify-between sm:gap-8">
          <div className="flex flex-col gap-1">
            <span className="text-sm font-bold text-white">SNOWLINE 関東</span>
            <span>
              営業状況・料金は必ず各スキー場の公式サイトでご確認ください。積雪：気象庁ホームページ（アメダス）のデータを加工して作成。
            </span>
            {(hotelsEnabled() || amazonTag()) && (
              <span>
                当サイトはアフィリエイト広告（楽天アフィリエイト・Amazonアソシエイトなど）を利用しています。
                {amazonTag() &&
                  "Amazonのアソシエイトとして、当メディアは適格販売により収入を得ています。"}
              </span>
            )}
          </div>
          <div className="flex shrink-0 gap-4">
            <Link href="/site-map" className={linkClass}>
              サイトマップ
            </Link>
            <Link href="/privacy" className={linkClass}>
              プライバシーポリシー
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
