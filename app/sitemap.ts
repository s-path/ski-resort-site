import type { MetadataRoute } from "next";
import { STAY_GUIDES } from "@/data/stay-guides";
import { AREA_PAGES, areaPath } from "@/lib/area-pages";
import { FROM_ROUTES, fromRoutePath } from "@/lib/from-routes";
import { PREF_PAGES } from "@/lib/guides";
import { resorts } from "@/lib/resorts";
import { absoluteUrl, todayInTokyo } from "@/lib/site";
import { STATION_PAGES, stationPath } from "@/lib/station-pages";
import { TRICK_PAGES } from "@/lib/trick-guides";
import { pageUpdatedAt, resortUpdatedAt, videosUpdatedAt } from "@/lib/updated";
import { publishedVideos } from "@/lib/videos";

// 公開日を迎えた動画を載せるため、定期的に作り直す
export const revalidate = 3600;

// 日付（YYYY-MM-DD）を日本時間の0時として lastmod にする
const at = (date: string) => new Date(`${date}T00:00:00+09:00`);

export default function sitemap(): MetadataRoute.Sitemap {
  const today = todayInTokyo();
  const videos = publishedVideos();
  const lastModified = at(pageUpdatedAt("/", today));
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
      "/postponed",
      "/updates",
      "/snow-depth",
      "/open-courses",
      "/weekend",
      "/new-year",
      "/january-holiday",
      "/early-bird",
      "/season-pass",
      "/tickets",
      "/short-ticket",
      "/weekday",
      "/rental",
      "/shops",
      "/shops/kanda",
      "/test-ride",
      "/gear",
      "/tricks",
      "/night",
      "/kids",
      "/beginner",
      "/school",
      "/long-run",
      "/steep",
      "/course-count",
      "/gondola",
      "/advanced",
      "/park",
      "/kids-free",
      "/shuttle",
      "/train",
      "/parking",
      "/stay",
      "/onsen",
      "/early-morning",
      "/livecam",
      "/spring",
      "/near-tokyo",
      "/near-ic",
      ...FROM_ROUTES.map(fromRoutePath),
      "/cost",
      "/videos",
      "/site-map",
      "/privacy",
      ...PREF_PAGES.map((p) => `/area/${p.slug}`),
      ...AREA_PAGES.map(areaPath),
      ...STATION_PAGES.map(stationPath),
      ...TRICK_PAGES.map((t) => `/tricks/${t.guide.slug}`),
    ].map((path) => ({
      url: absoluteUrl(path),
      lastModified:
        path === "/videos"
          ? at(videosUpdatedAt(videos.map((v) => v.date)))
          : at(pageUpdatedAt(path, today)),
      changeFrequency: "daily" as const,
      priority: 0.85,
    })),
    ...videos.map((v) => ({
      url: absoluteUrl(`/videos/${v.id}`),
      lastModified: new Date(`${v.date}T00:00:00+09:00`),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...resorts.map((r) => ({
      url: absoluteUrl(`/resorts/${r.id}`),
      lastModified: at(resortUpdatedAt(r, today)),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...STAY_GUIDES.map((g) => ({
      url: absoluteUrl(`/resorts/${g.resortId}/stay`),
      lastModified: new Date(`${g.checkedAt}T00:00:00+09:00`),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
