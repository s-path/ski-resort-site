import Link from "next/link";
import { TRICK_CATEGORIES, type TrickLevel, trickAnchor } from "@/lib/tricks";

const LEVEL_DOT: Record<TrickLevel, string> = {
  初級: "bg-[#22C55E]",
  中級: "bg-navy-700",
  上級: "bg-sun-400",
};

/**
 * 技の名前を、ロゴの帯のように横へ流し続ける（トップページ用・画面の端から端まで）。
 * カードを押すと、一覧ページ（/tricks）のその技の位置へ飛ぶ。
 */
export function TrickMarquee() {
  const tricks = TRICK_CATEGORIES.flatMap((c) =>
    c.tricks.map((t, i) => ({
      ...t,
      category: c.name,
      href: `/tricks#${trickAnchor(c.id, i)}`,
    })),
  );
  // 同じ並びを2つ続け、半分流れたところで最初に戻すと切れ目なくつながる。
  // 2つめは見た目のためだけなので、読み上げ・Tabキーの対象から外す
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 gap-3 pr-3" aria-hidden={hidden || undefined}>
      {tricks.map((t) => (
        <li key={t.href} className="w-[240px] shrink-0">
          <Link
            href={t.href}
            tabIndex={hidden ? -1 : undefined}
            className="lift group flex h-full flex-col gap-1.5 rounded-lg border border-line bg-white p-3.5"
          >
            <span className="flex items-center gap-2">
              <span
                className={`h-1.5 w-1.5 shrink-0 rounded-full ${LEVEL_DOT[t.level]}`}
                aria-hidden="true"
              />
              <span className="truncate text-sm font-bold text-navy-950 group-hover:text-navy-700 group-hover:underline">
                {t.name}
              </span>
            </span>
            <span className="text-xs text-sub">
              {t.category}・{t.level}
            </span>
            <span className="line-clamp-2 text-xs leading-[1.6] text-[#4B5563]">
              {t.desc}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
  // 流れ続ける帯は止められるようにする（タッチ操作ではマウスを乗せて止めることができないため）。
  // JS を使わず、チェックボックスの状態で CSS のアニメーションを止める
  return (
    <div className="flex flex-col">
      <input
        type="checkbox"
        id="trick-marquee-pause"
        className="marquee-toggle peer sr-only"
      />
      <label
        htmlFor="trick-marquee-pause"
        className="hit mx-4 flex w-fit cursor-pointer items-center gap-1.5 self-end text-xs font-semibold text-sub peer-focus-visible:outline peer-focus-visible:outline-2 motion-reduce:hidden sm:mx-6"
      >
        <span className="marquee-label-run">
          <span aria-hidden="true">❚❚ </span>流れを止める
        </span>
        <span className="marquee-label-stop">
          <span aria-hidden="true">▶ </span>流れを再開
        </span>
      </label>
      <div className="marquee-mask overflow-hidden py-2">
        <div className="marquee-track flex w-max">
          {row(false)}
          {row(true)}
        </div>
      </div>
    </div>
  );
}
