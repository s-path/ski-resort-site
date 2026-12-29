import type { Metadata, Viewport } from "next";
import { BottomNav } from "@/components/BottomNav";
import { GUIDE_LINKS } from "@/components/GuidePage";
import { OpenDaysBottom } from "@/components/OpenDaysBottom";
import { SiteAnalytics } from "@/components/SiteAnalytics";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { resorts } from "@/lib/resorts";
import {
  adsenseClient,
  gaId,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
} from "@/lib/site";
// フォントは自前で配信（Google Fonts への外部リクエストをなくして表示を速くする）
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/noto-sans-jp/400.css";
import "@fontsource/noto-sans-jp/500.css";
import "@fontsource/noto-sans-jp/700.css";
import "@fontsource/shippori-mincho/600.css";
import "@fontsource/shippori-mincho/700.css";
import "@fontsource/allura/400.css";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} | 関東から行けるスキー場のオープン日・リフト券料金`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  openGraph: {
    type: "website",
    locale: "ja_JP",
    siteName: SITE_NAME,
    url: "/",
  },
  twitter: { card: "summary_large_image" },
  // Search Console の所有確認。Vercel の環境変数に入れると出る
  verification: process.env.GOOGLE_SITE_VERIFICATION
    ? { google: process.env.GOOGLE_SITE_VERIFICATION }
    : undefined,
};

export const viewport: Viewport = {
  themeColor: "#0a74da",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const adsense = adsenseClient();
  return (
    <html lang="ja">
      {/* Google AdSense のコード。サイトの確認と広告の配信に使うので、全ページの head に入れる */}
      {adsense && (
        <head>
          <script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsense}`}
            crossOrigin="anonymous"
          />
        </head>
      )}
      <body className="flex min-h-screen flex-col bg-white pb-[calc(4.2rem+env(safe-area-inset-bottom)/2)] font-sans text-ink sm:pb-0">
        <SiteHeader guides={GUIDE_LINKS} />
        <main className="flex-1">{children}</main>
        <OpenDaysBottom />
        <SiteFooter />
        <BottomNav />
        <SiteAnalytics gaId={gaId()} officialHosts={officialHosts()} />
      </body>
    </html>
  );
}

/** スキー場の公式サイトのホスト名（公式サイトへのクリックを数えるため。www. は外す） */
function officialHosts(): string[] {
  const hosts = new Set<string>();
  for (const r of resorts)
    for (const u of [r.url, r.newsUrl]) {
      if (!u) continue;
      try {
        hosts.add(new URL(u).host.replace(/^www\./, ""));
      } catch {
        // 壊れた URL は数えない
      }
    }
  return [...hosts].sort();
}
