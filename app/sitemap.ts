import type { MetadataRoute } from "next";
import { PREF_PAGES } from "@/lib/guides";
import { resorts } from "@/lib/resorts";
import { absoluteUrl, DATA_UPDATED_AT } from "@/lib/site";
import { publishedVideos } from "@/lib/videos";

// 公開日を迎えた動画を載せるため、定期的に作り直す
export const revalidate = 3600;

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(`${DATA_UPDATED_AT}T00:00:00+09:00`);
  return [
    {
      url: absoluteUrl("/"),
      lastModified,
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: absoluteUrl("/resorts"),
      lastModified,
      changeFrequency: "daily",
      priority: 0.9,
    },
    ...[
      "/open-status",
      "/opening",
      "/new-year",
      "/early-bird",
      "/tickets",
      "/rental",
      "/shops",
      "/gear",
      "/night",
      "/kids",
      "/kids-free",
      "/videos",
      "/site-map",
      "/privacy",
      ...PREF_PAGES.map((p) => `/area/${p.slug}`),
    ].map((path) => ({
      url: absoluteUrl(path),
      lastModified,
      changeFrequency: "daily" as const,
      priority: 0.85,
    })),
    ...publishedVideos().map((v) => ({
      url: absoluteUrl(`/videos/${v.id}`),
      lastModified: new Date(`${v.date}T00:00:00+09:00`),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...resorts.map((r) => ({
      url: absoluteUrl(`/resorts/${r.id}`),
      lastModified,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];
}
