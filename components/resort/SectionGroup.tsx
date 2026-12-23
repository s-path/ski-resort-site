import type { ReactNode } from "react";

const GROUPS = [
  { id: "g-now", label: "いまの状況" },
  { id: "g-course", label: "コース" },
  { id: "g-price", label: "料金" },
  { id: "g-access", label: "行き方" },
  { id: "g-stay", label: "泊まる" },
];

/** ページ内の目次（まとまりへ飛ぶ） */
export function GroupNav() {
  return (
    <nav aria-label="このページの内容" className="-mb-2 flex flex-wrap gap-2">
      {GROUPS.map((g) => (
        <a
          key={g.id}
          href={`#${g.id}`}
          className="inline-flex h-9 items-center rounded-full border border-field bg-white px-3.5 text-[13px] font-semibold text-navy-950"
        >
          {g.label}
        </a>
      ))}
    </nav>
  );
}

/**
 * セクションのまとまり。太い線と大きな見出しで区切る。
 * 中身が1つもないとき（データのないスキー場）は、見出しごと出さない（globals.css の .sec-group）
 */
export function SectionGroup({
  id,
  en,
  label,
  children,
}: {
  id: string;
  en: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <div id={id} className="sec-group flex scroll-mt-24 flex-col gap-8">
      <p className="sec-label flex items-baseline gap-3 border-t-[3px] border-navy-950 pt-4">
        <span className="text-[11px] font-bold tracking-[0.14em] text-navy-700">
          {en}
        </span>
        <span className="text-[22px] font-bold leading-tight text-navy-950">
          {label}
        </span>
      </p>
      {children}
    </div>
  );
}
