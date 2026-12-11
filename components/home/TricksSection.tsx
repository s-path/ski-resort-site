import Link from "next/link";
import { IconTile } from "@/components/Icons";
import { TrickMarquee } from "@/components/TrickMarquee";

/** トップの技の一覧への入口（技のカードが横に流れる） */
export function TricksSection() {
  return (
    <section
      className="reveal mx-auto flex max-w-[1200px] flex-col px-4 pt-8 sm:px-6 sm:pt-12"
      style={{ animationDelay: "0.15s" }}
    >
      <Link
        href="/tricks"
        className="lift group flex flex-col gap-4 overflow-hidden rounded-xl border border-line py-5 sm:py-6"
      >
        <div className="flex items-center justify-between gap-4 px-5 sm:px-6">
          <div className="flex items-center gap-4">
            <IconTile name="sparkle" />
            <div className="flex flex-col gap-1">
              <p className="text-xs font-semibold tracking-[0.08em] text-navy-700">
                TRICKS
              </p>
              <h2 className="text-lg font-bold text-navy-950 sm:text-xl">
                スノーボードの技の種類一覧
              </h2>
              <p className="text-[13px] text-sub">
                グラトリ・グラブ・ジャンプ・ジブの技を、難しさの目安つきで1ページに
              </p>
            </div>
          </div>
          <span className="shrink-0 text-sm font-semibold text-navy-700">
            見る →
          </span>
        </div>
        <TrickMarquee />
      </Link>
    </section>
  );
}
