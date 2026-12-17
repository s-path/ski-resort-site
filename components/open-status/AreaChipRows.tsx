import type { AreaChip } from "@/lib/open-status";
import { splitInTwo } from "@/lib/open-status";

type Item = Pick<AreaChip, "key" | "label" | "count">;

/** 県のタブの下に出すエリアのチップ（最後に「すべて」） */
export function AreaChipRows({
  legend,
  chips,
  total,
  selected,
  onSelect,
}: {
  legend: string;
  chips: AreaChip[];
  total: number;
  /** 選んでいるチップの key。undefined は「すべて」 */
  selected: string | undefined;
  onSelect: (key: string) => void;
}) {
  const items: Item[] = [
    ...chips,
    { key: "all", label: "すべて", count: total },
  ];
  return (
    <fieldset
      // スマホは1段で横スクロール（スクロールバーは出さない）。段の数を変えないので、県を切り替えても高さが変わらない。PCは折り返し
      // fieldset は既定で中身の幅まで広がるため min-w-0 で画面幅に収める
      className="no-scrollbar -mx-4 min-w-0 max-w-[100vw] overflow-x-auto px-4 sm:mx-0 sm:max-w-full sm:px-0"
    >
      <legend className="sr-only">{legend}</legend>
      <div className="flex w-max gap-1.5 sm:w-auto sm:flex-wrap">
        {splitInTwo(items).map((row) => (
          // 段の区切りはなくし（contents）、すべてのチップを1行に並べる
          <div key={row[0]?.key} className="contents">
            {row.map((c) => {
              const on = c.key === "all" ? !selected : c.key === selected;
              return (
                <button
                  key={c.key}
                  type="button"
                  aria-pressed={on}
                  onClick={() => onSelect(c.key)}
                  className={`chip inline-flex h-8 shrink-0 items-center whitespace-nowrap gap-1.5 rounded-full border px-3 text-xs font-semibold ${
                    on
                      ? "border-navy-700 bg-[#E6F2FF] text-navy-700"
                      : "border-line bg-white text-[#4B5563]"
                  }`}
                >
                  {c.label}
                  <span className="chip-count tabular-nums text-[11px] font-medium text-sub">
                    {c.count}
                  </span>
                </button>
              );
            })}
          </div>
        ))}
      </div>
    </fieldset>
  );
}
