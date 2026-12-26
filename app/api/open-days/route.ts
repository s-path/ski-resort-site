import { openDays } from "@/lib/open-days";

// 日付が変わったのに昨日の一覧を返さないよう、build 時に作り置きせず、CDN で10分だけ使い回す
export const dynamic = "force-dynamic";

export function GET() {
  return Response.json(openDays(), {
    headers: {
      "Cache-Control": "public, max-age=0, s-maxage=600",
      "X-Robots-Tag": "noindex",
    },
  });
}
