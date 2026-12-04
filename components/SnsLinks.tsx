import type { SnsItem, SnsKind } from "@/lib/sns";

/** SNSのロゴ（各サービスの色に合わせたシンプルな図形） */
function SnsGlyph({ kind }: { kind: SnsKind }) {
  const common = {
    width: 16,
    height: 16,
    viewBox: "0 0 24 24",
    className: "shrink-0",
  } as const;
  switch (kind) {
    case "instagram":
      return (
        <svg {...common} fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="sns-ig" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0" stopColor="#FEDA75" />
              <stop offset="0.3" stopColor="#FA7E1E" />
              <stop offset="0.6" stopColor="#D62976" />
              <stop offset="1" stopColor="#4F5BD5" />
            </linearGradient>
          </defs>
          <rect x="2" y="2" width="20" height="20" rx="6" fill="url(#sns-ig)" />
          <circle cx="12" cy="12" r="4.2" stroke="#fff" strokeWidth="2" />
          <circle cx="17.3" cy="6.7" r="1.3" fill="#fff" />
        </svg>
      );
    case "x":
      return (
        <svg {...common} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="5" fill="#000" />
          <path
            d="M7.5 7l9 10M16.5 7l-9 10"
            stroke="#fff"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );
    case "youtube":
      return (
        <svg {...common} aria-hidden="true">
          <rect x="1.5" y="5" width="21" height="14" rx="4" fill="#FF0000" />
          <path d="M10 9l5.2 3-5.2 3z" fill="#fff" />
        </svg>
      );
    case "tiktok":
      return (
        <svg {...common} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="5" fill="#000" />
          <path
            d="M13.3 6v8.3a2.6 2.6 0 1 1-2.6-2.6M13.3 6c.4 1.8 1.8 3.2 3.7 3.3"
            fill="none"
            stroke="#25F4EE"
            strokeWidth="2"
            strokeLinecap="round"
            transform="translate(-0.6 0.4)"
          />
          <path
            d="M13.3 6v8.3a2.6 2.6 0 1 1-2.6-2.6M13.3 6c.4 1.8 1.8 3.2 3.7 3.3"
            fill="none"
            stroke="#FE2C55"
            strokeWidth="2"
            strokeLinecap="round"
            transform="translate(0.6 -0.4)"
          />
          <path
            d="M13.3 6v8.3a2.6 2.6 0 1 1-2.6-2.6M13.3 6c.4 1.8 1.8 3.2 3.7 3.3"
            fill="none"
            stroke="#fff"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );
    case "facebook":
      return (
        <svg {...common} aria-hidden="true">
          <circle cx="12" cy="12" r="10.5" fill="#1877F2" />
          <path
            d="M13.2 21.5v-7h2.3l.4-2.8h-2.7V10c0-.8.3-1.4 1.4-1.4h1.4V6.2c-.3 0-1.1-.1-2-.1-2 0-3.3 1.2-3.3 3.4v2.2H8.4v2.8h2.3v7"
            fill="#fff"
          />
        </svg>
      );
  }
}

/** スキー場の公式SNSへのリンクチップ */
export function SnsLinks({
  items,
  resortName,
}: {
  items: SnsItem[];
  resortName: string;
}) {
  if (items.length === 0) return null;
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-xs font-semibold text-sub">公式SNS</span>
      <ul className="flex flex-wrap gap-2">
        {items.map((s) =>
          s.url ? (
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
          ) : (
            // 公式アカウントがないSNSはグレーアウト（押せない）
            <li key={s.kind}>
              <span
                title={`公式${s.label}はありません`}
                className="inline-flex h-9 cursor-default items-center gap-1.5 rounded-full border border-dashed border-line bg-mist px-3.5 text-[13px] font-semibold text-[#A3AAB5]"
              >
                <span className="opacity-40 grayscale">
                  <SnsGlyph kind={s.kind} />
                </span>
                {s.label}
                <span className="sr-only">（公式アカウントなし）</span>
              </span>
            </li>
          ),
        )}
      </ul>
    </div>
  );
}
