import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { SITE_NAME } from "./site";

export const OG_SIZE = { width: 1200, height: 630 };

/**
 * 画像に使う文字だけを含む日本語フォントを Google Fonts から取る。
 * 取れなかったときは null（既定のフォントで描く）。
 */
async function loadFont(
  text: string,
  family = "Noto+Sans+JP:wght@700",
): Promise<ArrayBuffer | null> {
  try {
    const css = await fetch(
      `https://fonts.googleapis.com/css2?family=${family}&text=${encodeURIComponent(text)}`,
      { headers: { "User-Agent": "Mozilla/5.0" } },
    ).then((res) => res.text());
    const url = css.match(/src: url\((.+?)\) format/)?.[1];
    if (!url) return null;
    return await fetch(url).then((res) => res.arrayBuffer());
  } catch {
    return null;
  }
}

type OgProps = {
  eyebrow: string;
  title: string;
  lines: string[];
};

/** サイト共通のOGP画像（白地・濃紺・雪山のシルエット） */
export async function renderOg({ eyebrow, title, lines }: OgProps) {
  const text = [SITE_NAME, eyebrow, title, ...lines].join("");
  const font = await loadFont(text);

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#ffffff",
        padding: "64px 72px",
        ...(font ? { fontFamily: "NotoSansJP" } : {}),
        position: "relative",
      }}
    >
      <svg
        width="1200"
        height="260"
        viewBox="0 0 1200 260"
        style={{ position: "absolute", left: 0, bottom: 0 }}
        // 飾りの山。<title> を入れると画像の中に文字として描かれてしまうので付けない
        aria-hidden="true"
      >
        <path
          d="M0 260 L0 170 L180 70 L300 150 L470 20 L640 140 L760 90 L930 190 L1060 110 L1200 170 L1200 260 Z"
          fill="#e8eef8"
        />
        <path
          d="M0 260 L0 220 L240 130 L420 210 L600 120 L820 230 L1010 160 L1200 220 L1200 260 Z"
          fill="#0a1f44"
        />
      </svg>
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <div style={{ display: "flex", fontSize: 30, color: "#0b3b8c" }}>
          {eyebrow}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: title.length > 14 ? 64 : 76,
            color: "#0a1f44",
            lineHeight: 1.2,
          }}
        >
          {title}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {lines.map((l) => (
            <div
              key={l}
              style={{ display: "flex", fontSize: 32, color: "#2a3f66" }}
            >
              {l}
            </div>
          ))}
        </div>
      </div>
      <div
        style={{
          display: "flex",
          fontSize: 28,
          color: "#ffffff",
          position: "relative",
        }}
      >
        {SITE_NAME}
      </div>
    </div>,
    font
      ? {
          ...OG_SIZE,
          fonts: [
            { name: "NotoSansJP", data: font, weight: 700, style: "normal" },
          ],
        }
      : OG_SIZE,
  );
}

/** トップのOGP画像に出す「よく使う条件」（トップページのボタンと同じ並び） */
const TOP_CHIPS = ["営業中", "早朝OPEN", "ナイターあり", "春スキー"];

/**
 * トップページのOGP画像。トップの最初の画面と同じ見た目にする
 * （雪山のイラスト・左からの淡い水色・明朝体のキャッチコピー・青いロゴ）。
 */
export async function renderTopOg({
  eyebrow,
  title,
  lines,
}: {
  eyebrow: string;
  title: string;
  lines: string[];
}) {
  const sansText = ["SNOWLINE関東", eyebrow, ...lines, ...TOP_CHIPS].join("");
  const [sans, mincho, art] = await Promise.all([
    loadFont(sansText),
    loadFont(title, "Shippori+Mincho:wght@700"),
    // トップの背景と同じイラスト（public/snow-mountains.svg）
    readFile(join(process.cwd(), "public/snow-mountains.svg"), "base64").catch(
      () => null,
    ),
  ]);
  const fonts = [
    ...(sans
      ? [
          {
            name: "NotoSansJP",
            data: sans,
            weight: 700 as const,
            style: "normal" as const,
          },
        ]
      : []),
    ...(mincho
      ? [
          {
            name: "Mincho",
            data: mincho,
            weight: 700 as const,
            style: "normal" as const,
          },
        ]
      : []),
  ];

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        position: "relative",
        background: "#e7f5fb",
        ...(sans ? { fontFamily: "NotoSansJP" } : {}),
      }}
    >
      {art && (
        // biome-ignore lint/performance/noImgElement: 画像生成（next/og）の中なので next/image は使えない
        <img
          src={`data:image/svg+xml;base64,${art}`}
          alt=""
          width={1440}
          height={630}
          style={{ position: "absolute", right: 0, bottom: 0 }}
        />
      )}
      {/* トップと同じ、左から右へ薄くなる水色 */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: "100%",
          height: "100%",
          display: "flex",
          background:
            "linear-gradient(90deg, rgba(231,245,251,0.96) 0%, rgba(231,245,251,0.86) 46%, rgba(231,245,251,0.12) 66%, rgba(231,245,251,0) 100%)",
        }}
      />
      <div
        style={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          padding: "56px 64px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              width: 92,
              height: 92,
              borderRadius: 18,
              background: "#0a74da",
              fontSize: 27,
              lineHeight: 0.95,
              letterSpacing: -0.5,
            }}
          >
            <div style={{ display: "flex", color: "#ffffff" }}>SNOW</div>
            <div style={{ display: "flex", color: "#ffe500" }}>LINE</div>
          </div>
          <div style={{ display: "flex", fontSize: 30, color: "#5b6472" }}>
            関東
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              display: "flex",
              fontSize: 26,
              letterSpacing: 2,
              color: "#0a74da",
            }}
          >
            {eyebrow}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 84,
              letterSpacing: 4,
              lineHeight: 1.25,
              color: "#334155",
              ...(mincho ? { fontFamily: "Mincho" } : {}),
            }}
          >
            {title}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            {lines.map((l) => (
              <div
                key={l}
                style={{ display: "flex", fontSize: 28, color: "#5b6472" }}
              >
                {l}
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: "flex", gap: 14 }}>
          {TOP_CHIPS.map((c) => (
            <div
              key={c}
              style={{
                display: "flex",
                alignItems: "center",
                height: 54,
                padding: "0 26px",
                borderRadius: 27,
                border: "2px solid #d1d5db",
                background: "#ffffff",
                fontSize: 24,
                color: "#1e293b",
              }}
            >
              {c}
            </div>
          ))}
        </div>
      </div>
    </div>,
    fonts.length > 0 ? { ...OG_SIZE, fonts } : OG_SIZE,
  );
}
