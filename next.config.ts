import type { NextConfig } from "next";
import { normalizeGaId } from "./lib/site";

// ビルドのログに GA4 の測定IDが入っているかを出す（Vercel の Build Logs で確認できる。IDの途中は伏せる）
{
  const raw = process.env.NEXT_PUBLIC_GA_ID;
  const id = normalizeGaId(raw);
  if (!raw)
    console.log(
      "[GA4] NEXT_PUBLIC_GA_ID は未設定です（GA4 のタグは出しません）",
    );
  else if (!id)
    console.warn(
      `[GA4] NEXT_PUBLIC_GA_ID の形が G-XXXXXXXXXX ではないため使いません（${raw.length}文字、先頭「${raw.slice(0, 2)}」）`,
    );
  else
    console.log(
      `[GA4] 測定ID ${id.slice(0, 4)}…${id.slice(-2)} でタグを出します`,
    );
}

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // 旧URL（vercel.app の本番）から独自ドメインへ。プレビュー用の vercel.app は対象外
      {
        source: "/:path*",
        has: [{ type: "host", value: "ski-resort-site.vercel.app" }],
        destination: "https://snowline-ski.com/:path*",
        permanent: true,
      },
      // 志賀高原は1件の登録から、スキー場ごとの登録に分けた
      {
        source: "/resorts/shiga",
        destination: "/area/nagano",
        permanent: true,
      },
      // マウントジーンズ那須はスキー営業を終了していたため掲載をやめた
      {
        source: "/resorts/mt-jeans",
        destination: "/area/tochigi",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
