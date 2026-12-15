import type { Metadata } from "next";
import Link from "next/link";
import { GuidePage, ResortList } from "@/components/GuidePage";
import { IconHeading } from "@/components/IconHeading";
import { BulletList, Panel } from "@/components/Panel";
import { getResort, type Resort } from "@/lib/resorts";
import {
  beginnerSchoolResorts,
  lessonLength,
  lessonPrice,
  type SchoolLesson,
  type SchoolResort,
  schoolResorts,
} from "@/lib/schools";
import { pageMetadata } from "@/lib/seo";

const title =
  "スクールが安いスキー場・初心者歓迎のスクール【2026-27】関東から行ける";
const description =
  "関東から行けるスキー場のスキー・スノーボードスクールを、グループレッスンの料金が安い順にまとめました。初めての人だけのレッスンや、初心者クラスだけのグループレッスンがあるスクールも。料金は各スキー場・スクールの公式サイトの料金表で確認。";

export const metadata: Metadata = pageMetadata("/school", title, description);

export const revalidate = 21600;

const resortsOf = (list: SchoolResort[]): Resort[] =>
  list.flatMap((s) => {
    const r = getResort(s.resortId);
    return r ? [r] : [];
  });

function LessonLine({
  l,
  showBeginner,
}: {
  l: SchoolLesson;
  showBeginner?: boolean;
}) {
  return (
    <span className="flex flex-col gap-0.5">
      <span>
        <strong className="font-bold text-navy-950">{lessonPrice(l)}</strong>
        {l.longer && (
          <span className="text-sub">
            （{lessonLength(l.longer.minutes)}{" "}
            {l.longer.price.toLocaleString("ja-JP")}円）
          </span>
        )}
        ：{l.sport}・{l.school}「{l.lesson}」{l.target && `（${l.target}）`}
      </span>
      {showBeginner && l.beginner && (
        <span className="text-xs font-semibold text-[#0F766E]">
          {l.beginner}
        </span>
      )}
      <span className="text-xs text-sub">
        {[l.note, l.season === "unverified" && "料金表に年の記載なし"]
          .filter(Boolean)
          .map((x) => `${x}。`)
          .join("")}
        <a
          href={l.source.url}
          target="_blank"
          rel="noopener noreferrer"
          className="relative z-10 underline underline-offset-2 hover:text-navy-700"
        >
          出典：{l.source.label}
          <span className="sr-only">（新しいタブで開く）</span>
        </a>
      </span>
    </span>
  );
}

function noteFor(list: SchoolResort[], showBeginner?: boolean) {
  return (r: Resort) => {
    const s = list.find((x) => x.resortId === r.id);
    if (!s) return null;
    return (
      <span className="flex flex-col gap-1.5">
        {s.lessons.map((l) => (
          <LessonLine
            key={`${l.school}-${l.sport}-${l.lesson}`}
            l={l}
            showBeginner={showBeginner}
          />
        ))}
      </span>
    );
  };
}

export default function SchoolPage() {
  const cheap = schoolResorts();
  const beginner = beginnerSchoolResorts();
  const first = cheap[0];
  const firstName = getResort(first.resortId)?.name;
  const under5000 = cheap.filter((s) => s.cheapest.price <= 5000).length;
  return (
    <GuidePage
      path="/school"
      title={title}
      lead={`公式サイトでグループレッスンの料金を確認できた${cheap.length}か所を、いちばん安いコマの料金で並べました。いちばん安いのは${firstName}の${first.cheapest.sport}「${first.cheapest.lesson}」で${lessonPrice(first.cheapest)}。5,000円以下で受けられるのは${under5000}か所です。初めての人だけのレッスンなど、初心者向けの案内が公式に書かれているスクールは${beginner.length}か所。レッスン料とは別にリフト券が要ります。`}
      items={resortsOf(cheap)}
      prefFilter
    >
      <section className="flex flex-col gap-4">
        <IconHeading icon="deal" count={`${cheap.length}か所`}>
          グループレッスンが安い順
        </IconHeading>
        <p className="text-sm leading-[1.8] text-[#4B5563]">
          1コマの時間はスクールで違います（90分〜2時間）。長いコマ（1日など）の料金はかっこ内です。
        </p>
        <ResortList items={resortsOf(cheap)} note={noteFor(cheap)} />
      </section>

      <section className="flex flex-col gap-4">
        <IconHeading icon="mountain" count={`${beginner.length}か所`}>
          初心者歓迎がはっきりしているスクール
        </IconHeading>
        <p className="text-sm leading-[1.8] text-[#4B5563]">
          「初めての人だけ」「初心者クラスだけ」のレッスンや、初めて滑る人を優先したクラス分けなど、初心者向けの案内が公式に書かれているスクールです。
        </p>
        <ResortList
          items={resortsOf(beginner)}
          note={noteFor(beginner, true)}
        />
      </section>

      <Panel icon="sparkle" title="スクールを選ぶときのコツ" tone="mist">
        <BulletList>
          <li>
            レッスン料にリフト券は入っていません。板やブーツを借りるならレンタル代も要ります（
            <Link href="/rental" className="tlink font-semibold">
              レンタル料金の比較
            </Link>
            ）。
          </li>
          <li>
            初めてなら、午前の2時間を受けて、午後は習ったことを自分で練習するのが安く済みます。
          </li>
          <li>
            予約制や、平日・特定日だけ開くクラスがあります。行く前に各スクールの受付時間と開校日を確かめてください。
          </li>
          <li>
            子どもは対象年齢がスクールごとに違います。家族で行くなら
            <Link href="/kids" className="tlink font-semibold">
              子連れ・ファミリー向け
            </Link>
            や
            <Link href="/beginner" className="tlink font-semibold">
              初心者におすすめのスキー場
            </Link>
            もどうぞ。
          </li>
        </BulletList>
      </Panel>

      <p className="text-[11px] leading-relaxed text-muted">
        料金・対象は各スキー場・スクールの公式サイトで2026年12月15日に確認。「料金表に年の記載なし」は、今季の料金かどうか公式サイトに書かれていないものです。受講前に各スクールでご確認ください。
      </p>
    </GuidePage>
  );
}
