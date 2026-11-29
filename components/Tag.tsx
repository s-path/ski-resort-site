/**
 * スキー場の特徴タグ。種類ごとに明るいビビッドな色をつける（レモンイエローに合わせたトーン）。
 * 明るすぎて白文字が読みにくい色は、濃い文字にしている
 */
const RULES: { test: RegExp; bg: string; fg: string }[] = [
  { test: /ナイター/, bg: "#8B5CF6", fg: "#FFFFFF" },
  {
    test: /キッズ|ファミリー|小学生|雪遊び|ソリ/,
    bg: "#F0479B",
    fg: "#FFFFFF",
  },
  { test: /初心者/, bg: "#22D39A", fg: "#05301F" },
  { test: /春|早期/, bg: "#FFE500", fg: "#3D2E00" },
  { test: /パーク/, bg: "#FF8A1F", fg: "#3A1800" },
  { test: /パウダー|非圧雪/, bg: "#3B82F6", fg: "#FFFFFF" },
  { test: /ゴンドラ|ロープウェイ/, bg: "#22D3EE", fg: "#063040" },
  { test: /温泉/, bg: "#FF4D4D", fg: "#FFFFFF" },
  { test: /新幹線|駅|バス|シャトル|駐車場/, bg: "#1E90FF", fg: "#FFFFFF" },
];
const DEFAULT = { bg: "#64748B", fg: "#FFFFFF" };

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
