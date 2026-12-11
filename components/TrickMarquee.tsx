import { TRICK_CATEGORIES, type TrickLevel } from "@/lib/tricks";

const LEVEL_DOT: Record<TrickLevel, string> = {
  初級: "bg-[#22C55E]",
  中級: "bg-navy-700",
  上級: "bg-sun-400",
};

/** 技の名前を、ロゴの帯のように横へ流し続ける（トップページ用） */
export function TrickMarquee() {
  const tricks = TRICK_CATEGORIES.flatMap((c) =>
    c.tricks.map((t) => ({ ...t, category: c.name })),
  );
  // 同じ並びを2つ続け、半分流れたところで最初に戻すと切れ目なくつながる
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 gap-2 pr-2" aria-hidden={hidden || undefined}>
      {tricks.map((t) => (
        <li
          key={`${t.category}-${t.name}`}
          className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-line bg-white px-3.5 py-1.5 text-sm font-semibold text-navy-950"
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${LEVEL_DOT[t.level]}`}
            aria-hidden="true"
          />
          {t.name}
          <span className="text-xs font-normal text-sub">{t.category}</span>
        </li>
      ))}
    </ul>
  );
  return (
    <div className="marquee-mask overflow-hidden">
      <div className="marquee-track flex w-max">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
