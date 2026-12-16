import type { ReactNode } from "react";

/**
 * カードを横に流し続ける帯（技の一覧と同じ見せ方）。
 * 同じ並びを2つ続け、半分流れたところで最初に戻すと切れ目なくつながる。
 * 2つめは見た目のためだけなので inert にして、読み上げ・Tabキー・クリックの対象から外す。
 * マウスを乗せる・フォーカスすると止まる。動きを減らす設定では横スクロールになる（globals.css）
 */
export function Marquee({
  items,
  itemClassName,
  seconds,
  label,
}: {
  items: { key: string; node: ReactNode }[];
  itemClassName: string;
  /** 1周にかける秒数（カードの数に合わせて、流れる速さをそろえる） */
  seconds: number;
  label: string;
}) {
  const row = (hidden: boolean) => (
    <ul
      className="flex shrink-0 gap-3 pr-3 sm:gap-4 sm:pr-4"
      aria-hidden={hidden || undefined}
      inert={hidden || undefined}
    >
      {items.map((it) => (
        <li key={it.key} className={itemClassName}>
          {it.node}
        </li>
      ))}
    </ul>
  );
  return (
    <section aria-label={label} className="marquee-mask overflow-hidden py-2">
      <div
        className="marquee-track flex w-max"
        style={{ animationDuration: `${seconds}s` }}
      >
        {row(false)}
        {row(true)}
      </div>
    </section>
  );
}
