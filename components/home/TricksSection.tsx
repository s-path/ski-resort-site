import Link from "next/link";
import { TrickMarquee } from "@/components/TrickMarquee";
import { SectionHeading } from "./SectionHeading";

/** トップの技の一覧への入口（技のカードが画面の端から端まで横に流れる帯） */
export function TricksSection() {
  return (
    <section
      className="reveal flex flex-col gap-4 pt-8 sm:gap-5 sm:pt-12"
      style={{ animationDelay: "0.15s" }}
    >
      <div className="mx-auto flex w-full max-w-[1200px] flex-wrap items-end justify-between gap-x-4 gap-y-2 px-4 sm:px-6">
        <SectionHeading
          eyebrow="TRICKS"
          icon="sparkle"
          title="スノーボードの技の種類一覧"
          lead="グラトリ・グラブ・ジャンプ・ジブの技を、難しさの目安つきで1ページに"
        />
        <Link
          href="/tricks"
          className="tlink hit ml-auto shrink-0 text-sm font-semibold text-navy-700"
        >
          すべて見る →
        </Link>
      </div>
      <div className="border-y border-line bg-mist py-3 sm:py-4">
        <TrickMarquee />
      </div>
    </section>
  );
}
