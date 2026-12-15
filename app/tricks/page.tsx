import type { Metadata } from "next";
import Link from "next/link";
import { IconHeading } from "@/components/IconHeading";
import { Panel } from "@/components/Panel";
import { ShareButton } from "@/components/ShareButton";
import { pageMetadata } from "@/lib/seo";
import { trickPageFor } from "@/lib/trick-guides";
import {
  TRICK_CATEGORIES,
  TRICK_TERMS,
  TRICKS_CHECKED_AT,
  type TrickLevel,
  trickAnchor,
} from "@/lib/tricks";

const count = TRICK_CATEGORIES.reduce((n, c) => n + c.tricks.length, 0);

const title = "スノーボードの技の種類一覧｜グラトリ・グラブ・ジャンプ・ジブ";
const description = `スノーボードの技${count}種類を、グラトリ・グラブ・ジャンプ（キッカー）・ジブに分けて1ページにまとめました。オーリーやインディ、50-50など、それぞれの技の内容と難しさ（初級・中級・上級）がひと目でわかります。`;

export const metadata: Metadata = pageMetadata("/tricks", title, description);

const LEVEL_STYLE: Record<TrickLevel, string> = {
  初級: "bg-[#DCFCE7] text-[#166534]",
  中級: "bg-navy-100 text-navy-700",
  上級: "bg-sun-400 text-[#3D2E00]",
};

function formatDate(d: string) {
  const [y, m, day] = d.split("-").map(Number);
  return `${y}年${m}月${day}日`;
}

export default function TricksPage() {
  return (
    <div className="mx-auto flex max-w-[1200px] flex-col gap-10 px-4 pb-16 pt-6 sm:px-6 sm:pb-[88px] sm:pt-10">
      <div className="flex flex-col gap-3">
        <p className="text-[13px] text-sub">
          <Link href="/" className="tlink text-sub">
            トップ
          </Link>{" "}
          / スノーボードの技の種類
        </p>
        <h1 className="whitespace-nowrap text-[min(28px,6.6vw)] font-bold leading-tight text-navy-950 sm:text-[32px]">
          スノーボードの技の種類一覧
        </h1>
        <p className="max-w-[720px] text-[15px] leading-[1.8] text-sub">
          スノーボードの技{count}
          種類を、やる場所ごとに4つに分けました。難しさは初級・中級・上級の目安です。
        </p>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-sub">
            <time dateTime={TRICKS_CHECKED_AT}>
              {formatDate(TRICKS_CHECKED_AT)}
            </time>
            更新
          </p>
          <ShareButton title="スノーボードの技の種類一覧" />
        </div>
        <nav aria-label="技の分類" className="flex flex-wrap gap-2 pt-1">
          {TRICK_CATEGORIES.map((c) => (
            <a
              key={c.id}
              href={`#${c.id}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-line px-4 py-2 text-sm font-semibold text-navy-700 hover:border-navy-700"
            >
              {c.name}
              <span className="text-xs font-normal text-sub">
                {c.tricks.length}
              </span>
            </a>
          ))}
        </nav>
      </div>

      <Panel icon="list" title="技の名前によく出てくる言葉">
        <dl className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
          {TRICK_TERMS.map((t) => (
            <div key={t.term} className="flex flex-col gap-0.5">
              <dt className="text-sm font-bold text-navy-950">{t.term}</dt>
              <dd className="text-sm leading-[1.7] text-[#4B5563]">{t.desc}</dd>
            </div>
          ))}
        </dl>
      </Panel>

      {TRICK_CATEGORIES.map((c) => (
        <section
          key={c.id}
          id={c.id}
          className="flex scroll-mt-24 flex-col gap-4"
          aria-labelledby={`${c.id}-heading`}
        >
          <div className="flex flex-col gap-1">
            <IconHeading
              icon="sparkle"
              id={`${c.id}-heading`}
              count={`${c.tricks.length}種類`}
            >
              {c.name}
            </IconHeading>
            <p className="text-sm text-sub">{c.where}</p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {c.tricks.map((t, i) => (
              <li
                key={t.name}
                id={trickAnchor(c.id, i)}
                className="flex scroll-mt-24 flex-col gap-2 rounded-xl border border-line p-4 target:border-navy-700 target:ring-2 target:ring-navy-700/30"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex flex-col">
                    <h3 className="text-base font-bold text-navy-950">
                      {t.name}
                    </h3>
                    {/[A-Za-z]/.test(t.en) && (
                      <span className="text-xs text-sub">{t.en}</span>
                    )}
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-bold ${LEVEL_STYLE[t.level]}`}
                  >
                    {t.level}
                  </span>
                </div>
                <p className="text-sm leading-[1.7] text-[#4B5563]">{t.desc}</p>
                {trickPageFor(c.id, i) && (
                  <Link
                    href={`/tricks/${trickPageFor(c.id, i)?.guide.slug}`}
                    className="mt-auto self-start text-[13px] font-semibold text-navy-700 hover:underline"
                  >
                    やり方とコツを見る →
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </section>
      ))}

      <p className="text-xs leading-[1.7] text-sub">
        ※技の練習は、パークのルールを守り、ヘルメットやプロテクターを着けて行ってください。キッカーやジブは、スキー場のパークで自分のレベルに合ったアイテムを選びましょう。
      </p>
    </div>
  );
}
