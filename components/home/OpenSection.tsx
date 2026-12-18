import Link from "next/link";
import { OpenStatus } from "@/components/OpenStatus";
import { resorts } from "@/lib/resorts";
import { SectionHeading } from "./SectionHeading";

/** トップのオープン状況 */
export function OpenSection() {
  return (
    <section
      id="open"
      className="reveal mx-auto flex max-w-[1200px] scroll-mt-4 flex-col gap-6 px-4 sm:px-6 pb-6 pt-12 sm:pt-14"
      style={{ animationDelay: "0.2s" }}
    >
      <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-2">
        <SectionHeading
          eyebrow="OPEN STATUS"
          icon="calendar"
          title="オープン状況"
        />
        <p className="text-[13px] text-sub">
          オープン日は公式発表をもとに掲載。「確認中」は今季の発表を確認できていないスキー場です
        </p>
      </div>
      <OpenStatus resorts={resorts} />
      <div className="flex flex-wrap gap-x-6 gap-y-2">
        <Link
          href="/open-status"
          className="tlink text-sm font-semibold text-navy-700"
        >
          オープン状況をくわしく見る →
        </Link>
        <Link
          href="/opening"
          className="tlink text-sm font-semibold text-navy-700"
        >
          オープン日一覧を見る →
        </Link>
        <Link
          href="/updates"
          className="tlink text-sm font-semibold text-navy-700"
        >
          更新記録（延期・再開など）→
        </Link>
        <Link
          href="/early-bird"
          className="tlink text-sm font-semibold text-navy-700"
        >
          早割リフト券まとめ →
        </Link>
        <Link
          href="/season-pass"
          className="tlink text-sm font-semibold text-navy-700"
        >
          共通シーズン券まとめ →
        </Link>
        <Link
          href="/kids-free"
          className="tlink text-sm font-semibold text-navy-700"
        >
          小学生リフト無料のスキー場 →
        </Link>
      </div>
    </section>
  );
}
