import type { Metadata } from "next";
import Link from "next/link";
import { GuidePage, ResortList } from "@/components/GuidePage";
import { IconHeading } from "@/components/IconHeading";
import { BulletList, Panel } from "@/components/Panel";
import { courseCountRows, courseSourceOf } from "@/lib/course-rankings";
import { pageMetadata } from "@/lib/seo";

const title = "コースが多いスキー場ランキング【2026-27】関東から行ける";
const description =
  "関東から行けるスキー場を、コースの本数が多い順に並べました。初級・中級・上級それぞれのコースの本数つき。1日では滑りきれない大きなスキー場を探すときに。本数は各スキー場の公式サイトのコース紹介で数えたもの。";

export const metadata: Metadata = pageMetadata(
  "/course-count",
  title,
  description,
);

export const revalidate = 21600;

const TOP = 20;

export default function CourseCountPage() {
  const rows = courseCountRows();
  const shown = rows.slice(0, TOP);
  const top = rows[0];
  const over20 = rows.filter((r) => r.count >= 20).length;
  return (
    <GuidePage
      path="/course-count"
      title={title}
      lead={`公式サイトのコース紹介でコースを数えられた${rows.length}か所のうち、20本以上のコースがあるのは${over20}か所です。いちばん多いのは${top.resort.name}の${top.count}本。上位${TOP}か所を、初級・中級・上級の本数つきで並べました。`}
      items={shown.map((r) => r.resort)}
      prefFilter
    >
      <section className="flex flex-col gap-4">
        <IconHeading icon="data" count={`上位${shown.length}か所`}>
          コースが多い順
        </IconHeading>
        <ResortList
          items={shown.map((r) => r.resort)}
          note={(res) => {
            const r = shown.find((x) => x.resort.id === res.id);
            if (!r) return null;
            const src = courseSourceOf(res.id);
            return (
              <span className="flex flex-col gap-0.5">
                <span>
                  <strong className="font-bold text-navy-950">
                    {r.count}本
                  </strong>
                  {r.beginner + r.intermediate + r.advanced > 0
                    ? `（初級を含む${r.beginner}本・中級を含む${r.intermediate}本・上級を含む${r.advanced}本）`
                    : "（公式のコース紹介にレベルの記載なし）"}
                </span>
                {src && (
                  <a
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative z-10 self-start text-xs text-sub underline underline-offset-2 hover:text-navy-700"
                  >
                    出典：{src.label}
                    <span className="sr-only">（新しいタブで開く）</span>
                  </a>
                )}
              </span>
            );
          }}
        />
      </section>

      <Panel icon="sparkle" title="数字の見方" tone="mist">
        <BulletList>
          <li>
            コースの分け方はスキー場ごとに違います。同じ斜面を上部・下部で別のコースにしているところもあるので、広さの目安として見てください。
          </li>
          <li>
            ここに並べたのは全コースの本数です。シーズンの初めや雪が少ない日は一部のコースしか開かないので、その日に滑れる本数は
            <Link href="/open-courses" className="tlink font-semibold">
              滑れるコースが多いスキー場
            </Link>
            で確かめてください。
          </li>
          <li>
            「初級〜中級」のように幅のあるコースは、初級にも中級にも数えています。
          </li>
          <li>
            長いコースで比べるなら
            <Link href="/long-run" className="tlink font-semibold">
              ロングコースがあるスキー場
            </Link>
            、急斜面なら
            <Link href="/steep" className="tlink font-semibold">
              急斜面があるスキー場
            </Link>
            をどうぞ。
          </li>
        </BulletList>
      </Panel>

      <p className="text-[11px] leading-relaxed text-muted">
        本数は各スキー場の公式サイトのコース紹介・ゲレンデマップに載っているコースを数えたもの（連絡コース・クロスカントリーのコースは除く）。志賀高原のように複数のスキー場がつながっているところは、スキー場ごとに数えています。
      </p>
    </GuidePage>
  );
}
