import Link from "next/link";
import { Chevron } from "@/components/Chevron";
import type { OpenDaysData, OpenDayTab } from "@/lib/open-days";
import { DayTabs } from "./DayTabs";
import { ResortTips } from "./ResortTips";

// ブラウザでも動く部品なので、lib/open-days からは型だけを使う（スキー場の全データを読み込まないため）

/** チップの左上に付ける「NEW」の丸 */
const NEW_DOT = "#EF4444";

const NEW_TAG = { bg: "#FEF9C3", fg: "#713F12" };
const SUN_TAG = { bg: "#DBEAFE", fg: "#1E3A8A" };

// スキー場が多い県はカードを横に広げ、チップを横に並べる（PCで1列だけ縦長にならないように）
function spanClass(n: number): string {
  if (n >= 10) return "sm:col-span-2 lg:col-span-3";
  if (n >= 6) return "lg:col-span-2";
  return "";
}

/** 県の色のカードに、スキー場のチップを並べる */
function Cards({ tab, prefetch }: { tab: OpenDayTab; prefetch?: false }) {
  if (tab.prefs.length === 0)
    return (
      <p className="rounded-xl bg-mist px-4 py-4 text-[13px] text-sub">
        この日に営業予定のスキー場は、まだありません。
      </p>
    );
  return (
    <div className="grid grid-cols-1 items-start gap-3 sm:grid-cols-2 sm:grid-flow-row-dense lg:grid-cols-3">
      {tab.prefs.map((p) => (
        <div
          key={p.name}
          className={`overflow-hidden rounded-xl border border-line bg-white ${spanClass(p.items.length)}`}
        >
          <p
            className="flex items-center justify-between px-4 py-2 text-sm font-bold"
            style={{ background: p.bg, color: p.fg }}
          >
            {p.name}
            <span className="text-xs">{p.items.length}か所</span>
          </p>
          <ul className="grid grid-flow-row-dense grid-cols-2 gap-1.5 p-2.5 sm:flex sm:flex-wrap sm:p-3">
            {p.items.map((r) => (
              <li key={r.id} className={r.wide ? "col-span-2" : ""}>
                <Link
                  href={`/resorts/${r.id}`}
                  prefetch={prefetch}
                  data-tip={`${tab.day}:${r.id}`}
                  className="group relative flex h-full items-center gap-1.5 rounded-full border border-line px-2.5 py-1.5 text-[13px] font-semibold leading-snug text-navy-950 transition-opacity hover:opacity-60 motion-reduce:transition-none"
                >
                  {r.fresh && (
                    <span
                      className="absolute -left-0.5 -top-0.5 h-2.5 w-2.5 rounded-full ring-2 ring-white"
                      style={{ background: NEW_DOT }}
                    >
                      <span className="sr-only">今週から滑れる</span>
                    </span>
                  )}
                  <span className="min-w-0 truncate sm:hidden">{r.short}</span>
                  <span className="hidden sm:inline">{r.name}</span>
                  <Chevron size={14} className="-ml-1 text-muted" />
                  {r.tag && (
                    <span
                      className="shrink-0 rounded-full px-1.5 text-[10px] font-bold tracking-wide"
                      style={{ background: r.tag.bg, color: r.tag.fg }}
                    >
                      {r.tag.text}
                    </span>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

/** 今日・明日・今週末を切り替えて、その日に営業予定のスキー場を県の色のカードにまとめて並べる */
export function OpenDays({
  data,
  prefetch,
}: {
  data: OpenDaysData;
  /** 各ページの下部では false（スクロールしただけで全スキー場のページを先読みしないため） */
  prefetch?: false;
}) {
  const tips = Object.fromEntries(
    data.tabs.flatMap((t) =>
      t.prefs.flatMap((p) =>
        p.items.map((r) => [`${t.day}:${r.id}`, r.tip] as const),
      ),
    ),
  );
  return (
    <ResortTips tips={tips}>
      <DayTabs
        tabs={data.tabs.map((t) => ({
          key: t.key,
          label: t.label,
          eyebrow: t.eyebrow,
          title: t.title,
          count: t.count,
          note: t.note,
          content: <Cards tab={t} prefetch={prefetch} />,
        }))}
        initial={data.initial}
        initialHead={data.head}
        legend={
          <ul className="-mb-2 -mt-2 flex flex-wrap items-center gap-x-3 gap-y-px text-[11px] leading-[1.3] text-sub">
            <li className="flex items-center gap-1">
              <span
                aria-hidden="true"
                className="h-2 w-2 shrink-0 rounded-full"
                style={{ background: NEW_DOT }}
              />
              <span className="font-bold text-navy-950">NEW</span>
              今週から滑れるようになった所
            </li>
            <li className="flex items-center gap-1">
              <span
                className="shrink-0 rounded-full px-1.5 text-[10px] font-bold leading-[1.3]"
                style={{ background: NEW_TAG.bg, color: NEW_TAG.fg }}
              >
                OPEN・再開
              </span>
              その日から滑れる所
            </li>
            <li className="flex items-center gap-1">
              <span
                className="shrink-0 rounded-full px-1.5 text-[10px] font-bold leading-[1.3]"
                style={{ background: SUN_TAG.bg, color: SUN_TAG.fg }}
              >
                のみ
              </span>
              週末のうちその日だけ滑れる所
            </li>
          </ul>
        }
      />
    </ResortTips>
  );
}
