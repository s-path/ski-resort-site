import type { NextConfig } from "next";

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
