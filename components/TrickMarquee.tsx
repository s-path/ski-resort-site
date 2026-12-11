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
    <ul className="flex shrink-0 gap-3 pr-3" aria-hidden={hidden || undefined}>
      {tricks.map((t) => (
        <li
          key={`${t.category}-${t.name}`}
          className="flex w-[240px] shrink-0 flex-col gap-1.5 rounded-lg border border-line bg-white p-3.5"
        >
          <div className="flex items-center gap-2">
            <span
              className={`h-1.5 w-1.5 shrink-0 rounded-full ${LEVEL_DOT[t.level]}`}
              aria-hidden="true"
            />
            <span className="truncate text-sm font-bold text-navy-950">
              {t.name}
            </span>
          </div>
          <span className="text-xs text-sub">
            {t.category}・{t.level}
          </span>
          <p className="line-clamp-2 text-xs leading-[1.6] text-[#4B5563]">
            {t.desc}
          </p>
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
