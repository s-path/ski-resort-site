import Link from "next/link";
import { PrefChip } from "@/components/Badges";
import { Chevron } from "@/components/Chevron";
import { nightRows } from "@/lib/night-status";
import { SEASON_LABEL } from "@/lib/season";
import { todayInTokyo } from "@/lib/site";
import { LoopCarousel } from "./LoopCarousel";
import { SectionHeading } from "./SectionHeading";

/** トップのナイター（営業中 → これから始まる順。延期・休業・確認中は特集ページだけに出す） */
export function NightSection() {
  const { now, soon } = nightRows(todayInTokyo());
  const nights = [...now, ...soon];
  if (nights.length === 0) return null;
  return (
    <section
      id="night"
      className="reveal mx-auto flex max-w-[1200px] scroll-mt-4 flex-col gap-4 px-4 pb-6 pt-12 sm:gap-5 sm:px-6 sm:pt-14"
      style={{ animationDelay: "0.25s" }}
    >
      <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-2">
        <SectionHeading
          eyebrow="NIGHT SKI"
          icon="moon"
          title="ナイター"
          lead={`いま営業期間中は${now.length}か所。営業日はスキー場ごとに違うので要確認`}
        />
        <Link
          href="/night"
          className="tlink hit ml-auto shrink-0 text-sm font-semibold text-navy-700"
        >
          すべて見る →
        </Link>
      </div>
      {/* PC・スマホとも横スクロール（スクロールバーは出さない）。5秒ごとに1枚進み、ループする。
          スマホは指で一気に流せるようにスナップしない（PCは1枚ずつ止まる）。自動で進むときはカードの左端を余白の位置にそろえる */}
      <LoopCarousel
        label="営業中・これから始まるナイター"
        className="fade-right no-scrollbar -mx-4 flex max-w-[100vw] sm:snap-x sm:snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-1 sm:mx-0 sm:max-w-none sm:scroll-px-0 sm:gap-4 sm:px-0"
        itemClassName="w-[64vw] max-w-[260px] shrink-0 sm:snap-start sm:w-[260px]"
        items={nights.map(({ n, r, state, label }) => ({
          key: r.id,
          node: (
            <Link
              href={`/resorts/${r.id}`}
              className="group flex h-full flex-col gap-3 rounded-2xl bg-[#1e293b] p-4 text-white transition-transform duration-200 hover:-translate-y-0.5 motion-reduce:transition-none"
            >
              <span className="flex items-center gap-2 text-xs text-white/70">
                <PrefChip prefecture={r.prefecture} />
                <span className="min-w-0 truncate">{r.areaLabel}</span>
                <span
                  className={`ml-auto shrink-0 rounded-full px-2 py-0.5 font-semibold ${state === "now" ? "bg-[#DCFCE7] text-[#166534]" : "bg-white/15 text-white"}`}
                >
                  {label}
                </span>
              </span>
              <span className="flex min-h-[2.6em] items-start justify-between gap-1">
                <span className="line-clamp-2 text-[15px] font-bold leading-snug group-hover:underline">
                  {r.name}
                </span>
                <Chevron className="mt-px text-white/60" />
              </span>
              <span className="flex flex-col gap-0.5">
                <span className="text-[11px] font-semibold text-sun-400">
                  営業時間
                </span>
                <span className="text-lg font-black leading-tight tabular-nums">
                  {n.hours.split("（")[0]}
                </span>
                {/* 「（土曜は〜23:00）」などの補足は小さく別の行に */}
                {n.hours.includes("（") && (
                  <span className="text-xs font-semibold text-sun-400">
                    {n.hours
                      .slice(n.hours.indexOf("（") + 1)
                      .replace(/）$/, "")}
                  </span>
                )}
              </span>
              <span className="mt-auto flex flex-col gap-1 border-t border-white/15 pt-3 text-xs text-white/80">
                <span className="line-clamp-1">{n.days}</span>
                <span>
                  ナイター券{" "}
                  <span className="font-bold text-white">
                    {n.price?.adult ?? "—"}
                  </span>
                  {SEASON_LABEL[n.season].short && (
                    <span className="ml-1 text-white/60">
                      （{SEASON_LABEL[n.season].short}）
                    </span>
                  )}
                </span>
              </span>
            </Link>
          ),
        }))}
      />
    </section>
  );
}
