import type { SnsKind } from "@/lib/sns";

/** SNSのロゴ（シンプルな図形で描いたもの） */
function SnsGlyph({ kind }: { kind: SnsKind }) {
  const common = {
    width: 16,
    height: 16,
    viewBox: "0 0 24 24",
    "aria-hidden": true,
    className: "shrink-0",
  } as const;
  switch (kind) {
    case "instagram":
      return (
        <svg {...common} fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle
            cx="17.5"
            cy="6.5"
            r="1.2"
            fill="currentColor"
            stroke="none"
          />
        </svg>
      );
    case "x":
      return (
        <svg {...common} fill="none" stroke="currentColor" strokeWidth="2.2">
          <path d="M4 4l16 16M20 4L4 20" strokeLinecap="round" />
        </svg>
      );
    case "youtube":
      return (
        <svg {...common} fill="currentColor">
          <rect x="2" y="5" width="20" height="14" rx="4" />
          <path d="M10 9l5 3-5 3z" fill="#fff" />
        </svg>
      );
    case "tiktok":
      return (
        <svg {...common} fill="none" stroke="currentColor" strokeWidth="2.2">
          <path
            d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5M14 3c.5 2.5 2.5 4.5 5 4.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case "facebook":
      return (
        <svg {...common} fill="none" stroke="currentColor" strokeWidth="2.2">
          <path d="M15 4h-2a3 3 0 0 0-3 3v14M7 11h7" strokeLinecap="round" />
        </svg>
      );
  }
}

/** スキー場の公式SNSへのリンクチップ */
export function SnsLinks({
  items,
  resortName,
}: {
  items: { kind: SnsKind; url: string; label: string }[];
  resortName: string;
}) {
  if (items.length === 0) return null;
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-xs font-semibold text-sub">公式SNS</span>
      <ul className="flex flex-wrap gap-2">
        {items.map((s) => (
          <li key={s.kind}>
            <a
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="chip inline-flex h-9 items-center gap-1.5 rounded-full border border-line bg-white px-3.5 text-[13px] font-semibold text-navy-950"
            >
              <SnsGlyph kind={s.kind} />
              {s.label}
              <span className="sr-only">
                （{resortName}の公式{s.label}・新しいタブで開く）
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
