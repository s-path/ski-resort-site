import type { Metadata } from "next";
import Link from "next/link";
import { CourseNote } from "@/components/CourseNote";
import { GuidePage, ResortList } from "@/components/GuidePage";
import { IconHeading } from "@/components/IconHeading";
import { BulletList, Panel } from "@/components/Panel";
import { longestRows, meters } from "@/lib/course-rankings";
import { pageMetadata } from "@/lib/seo";

const title =
  "ロングコースがあるスキー場【2026-27】いちばん長いコースの距離ランキング";
const description =
  "関東から行けるスキー場を、いちばん長いコースの滑走距離が長い順に並べました。3,000m以上のロングコースがあるスキー場、2,000m以上のスキー場をコース名・レベル・最大斜度つきで。距離は各スキー場の公式サイトのコース紹介どおり。";

export const metadata: Metadata = pageMetadata("/long-run", title, description);

export const revalidate = 21600;

const GROUPS = [
  {
    key: "3000",
    heading: "3,000m以上のコースがあるスキー場",
    min: 3000,
    max: Infinity,
  },
  {
    key: "2000",
    heading: "2,000〜3,000mのコースがあるスキー場",
    min: 2000,
    max: 3000,
  },
];

export default function LongRunPage() {
  const rows = longestRows();
  const top = rows[0];
  const over3000 = rows.filter((r) => r.length >= 3000).length;
  const over2000 = rows.filter((r) => r.length >= 2000).length;
  const shown = rows.filter((r) => r.length >= 2000);
  const longBeginner = rows.filter(
    (r) =>
      r.length >= 3000 &&
      (Array.isArray(r.course.level)
        ? r.course.level.includes("beginner")
        : r.course.level === "beginner"),
  ).length;
  return (
    <GuidePage
      path="/long-run"
      title={title}
      lead={`公式サイトでコースの長さを確かめられた${rows.length}か所のうち、3,000m以上のコースがあるのは${over3000}か所、2,000m以上は${over2000}か所です。いちばん長いのは${top.resort.name}の「${top.course.name}」で${meters(top.length)}。3,000m以上の${over3000}本のうち${longBeginner}本は初級を含むコースで、初心者でも長く滑れます。`}
      items={shown.map((r) => r.resort)}
      prefFilter
    >
      {GROUPS.map((g) => {
        const list = rows.filter((r) => r.length >= g.min && r.length < g.max);
        if (list.length === 0) return null;
        return (
          <section key={g.key} className="flex flex-col gap-4">
            <IconHeading icon="mountain" count={`${list.length}か所`}>
              {g.heading}
            </IconHeading>
            <ResortList
              items={list.map((r) => r.resort)}
              note={(res) => {
                const r = list.find((x) => x.resort.id === res.id);
                return r ? (
                  <CourseNote
                    resortId={res.id}
                    course={r.course}
                    lead={meters(r.length)}
                  />
                ) : null;
              }}
            />
          </section>
        );
      })}

      <Panel icon="sparkle" title="ロングコースを楽しむコツ" tone="mist">
        <BulletList>
          <li>
            長いコースは山頂から下まで続くことが多く、山頂と麓で雪や気温が大きく違います。上の方は風が強いこともあるので、ネックウォーマーがあると安心です（
            <Link href="/gear" className="tlink font-semibold">
              持っていく小物リスト
            </Link>
            ）。
          </li>
          <li>
            初級の林間コースは幅が狭いところもあります。止まるときはコースの端に寄りましょう。
          </li>
          <li>
            初級で長いコースだけを集めた一覧は
            <Link href="/beginner" className="tlink font-semibold">
              初心者におすすめのスキー場
            </Link>
            にあります。
          </li>
        </BulletList>
      </Panel>

      <p className="text-[11px] leading-relaxed text-muted">
        距離は各スキー場の公式サイトのコース紹介・ゲレンデマップどおり（連絡コース・クロスカントリーのコースは除く）。公式に長さが載っていないスキー場は入っていません。
      </p>
    </GuidePage>
  );
}
