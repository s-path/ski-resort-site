/** スキー場の特徴タグ。種類ごとにビビッドな色をつける（白文字で読める濃さ） */
const RULES: { test: RegExp; bg: string; fg: string }[] = [
  { test: /ナイター/, bg: "#7C3AED", fg: "#FFFFFF" },
  {
    test: /キッズ|ファミリー|小学生|雪遊び|ソリ/,
    bg: "#DB2777",
    fg: "#FFFFFF",
  },
  { test: /初心者/, bg: "#047857", fg: "#FFFFFF" },
  { test: /春|早期/, bg: "#FFE500", fg: "#3D2E00" },
  { test: /パーク/, bg: "#C2410C", fg: "#FFFFFF" },
  { test: /パウダー|非圧雪/, bg: "#2563EB", fg: "#FFFFFF" },
  { test: /ゴンドラ|ロープウェイ/, bg: "#0E7490", fg: "#FFFFFF" },
  { test: /温泉/, bg: "#DC2626", fg: "#FFFFFF" },
  { test: /新幹線|駅|バス|シャトル|駐車場/, bg: "#0A74DA", fg: "#FFFFFF" },
];
const DEFAULT = { bg: "#475569", fg: "#FFFFFF" };

export function tagColor(tag: string) {
  return RULES.find((r) => r.test.test(tag)) ?? DEFAULT;
}

export function Tag({ label }: { label: string }) {
  const c = tagColor(label);
  return (
    <span
      className="rounded-md px-2.5 py-1 text-xs font-semibold"
      style={{ background: c.bg, color: c.fg }}
    >
      {label}
    </span>
  );
}
