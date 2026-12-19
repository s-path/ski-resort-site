import type { Metadata } from "next";
import { AreaSection } from "@/components/home/AreaSection";
import { HomeHero } from "@/components/home/HomeHero";
import { NightSection } from "@/components/home/NightSection";
import { OpenSection } from "@/components/home/OpenSection";
import { SnowSection } from "@/components/home/SnowSection";
import { TricksSection } from "@/components/home/TricksSection";
import { VideosSection } from "@/components/home/VideosSection";
import { WeekendSection } from "@/components/home/WeekendSection";
import { jsonLdString } from "@/lib/seo";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const WEBSITE_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME,
  url: SITE_URL,
  description: SITE_DESCRIPTION,
  inLanguage: "ja",
  potentialAction: {
    "@type": "SearchAction",
    target: `${SITE_URL}/resorts?q={search_term_string}`,
    "query-input": "required name=search_term_string",
  },
};

// 積雪（アメダス）を1時間ごとに取り直す
export const revalidate = 3600;

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: 自前の定数をエスケープして埋め込む構造化データ
        dangerouslySetInnerHTML={{ __html: jsonLdString(WEBSITE_JSON_LD) }}
      />
      <HomeHero />
      {/* シーズン中にいちばん見られる「今週末」「オープン状況」を上に。技の一覧は読み物なので最後に置く */}
      <WeekendSection />
      <OpenSection />
      <VideosSection />
      <NightSection />
      <AreaSection />
      <SnowSection />
      <TricksSection />
    </>
  );
}
