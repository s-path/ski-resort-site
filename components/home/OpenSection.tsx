import Link from "next/link";

/** オープン状況の下の関連ページ。スマホで押しやすいよう、文字リンクではなくボタンの形にする */
const MORE_LINK =
  "chip flex min-h-11 items-center justify-center rounded-full border border-line bg-white px-4 py-2 text-center text-[13px] font-semibold leading-snug text-navy-700";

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
      <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
        <Link href="/open-status" className={MORE_LINK}>
          オープン状況の詳細
        </Link>
        <Link href="/opening" className={MORE_LINK}>
          オープン日一覧
        </Link>
        <Link href="/updates" className={MORE_LINK}>
          更新記録（延期・再開）
        </Link>
        <Link href="/early-bird" className={MORE_LINK}>
          早割リフト券まとめ
        </Link>
        <Link href="/season-pass" className={MORE_LINK}>
          共通シーズン券まとめ
        </Link>
        <Link href="/kids-free" className={MORE_LINK}>
          小学生リフト無料のスキー場
        </Link>
      </div>
    </section>
  );
}
