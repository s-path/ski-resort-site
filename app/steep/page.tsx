import type { Metadata } from "next";
import Link from "next/link";
import { CourseNote } from "@/components/CourseNote";
import { GuidePage, ResortList } from "@/components/GuidePage";
import { IconHeading } from "@/components/IconHeading";
import { BulletList, Panel } from "@/components/Panel";
import { steepestRows } from "@/lib/course-rankings";
import { pageMetadata } from "@/lib/seo";

const title = "急斜面があるスキー場【2026-27】最大斜度ランキング";
const description =
  "関東から行けるスキー場を、いちばん急なコースの最大斜度が大きい順に並べました。40度以上・35度以上・30度以上の急斜面があるスキー場を、コース名・レベル・長さつきで。斜度は各スキー場の公式サイトのコース紹介どおり。";

export const metadata: Metadata = pageMetadata("/steep", title, description);

export const revalidate = 21600;

const GROUPS = [
  { key: "40", heading: "最大斜度40°以上", min: 40, max: Infinity },
  { key: "35", heading: "最大斜度35〜39°", min: 35, max: 40 },
  { key: "30", heading: "最大斜度30〜34°", min: 30, max: 35 },
];

export default function SteepPage() {
  const rows = steepestRows();
  const top = rows[0];
  const shown = rows.filter((r) => r.slope >= 30);
  const count = (min: number) => rows.filter((r) => r.slope >= min).length;
  return (
    <GuidePage
      path="/steep"
      title={title}
      lead={`公式サイトでコースの最大斜度を確かめられた${rows.length}か所のうち、40°以上の急斜面があるのは${count(40)}か所、35°以上は${count(35)}か所、30°以上は${count(30)}か所です。いちばん急なのは${top.resort.name}の「${top.course.name}」で最大斜度${top.slope}°。`}
      items={shown.map((r) => r.resort)}
      prefFilter
    >
      {GROUPS.map((g) => {
        const list = rows.filter((r) => r.slope >= g.min && r.slope < g.max);
        if (list.length === 0) return null;
        return (
          <section key={g.key} className="flex flex-col gap-4">
            <IconHeading icon="sparkle" count={`${list.length}か所`}>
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
                    lead={`${r.slope}°`}
                  />
                ) : null;
              }}
            />
          </section>
        );
      })}

      <Panel icon="sparkle" title="急斜面に挑戦する前に" tone="mist">
        <BulletList>
          <li>
            最大斜度はコースのいちばん急なところの角度です。コース全体がその角度というわけではありません。
          </li>
          <li>
            雪の状態で難しさは大きく変わります。朝の硬いバーンや、午後の荒れた斜面は特に注意してください。
          </li>
          <li>
            上級コースが多いスキー場は
            <Link href="/advanced" className="tlink font-semibold">
              上級者向けコースが多いスキー場
            </Link>
            にまとめています。
          </li>
        </BulletList>
      </Panel>

      <p className="text-[11px] leading-relaxed text-muted">
        斜度は各スキー場の公式サイトのコース紹介・ゲレンデマップどおり。公式に斜度が載っていないスキー場は入っていません。
      </p>
    </GuidePage>
  );
}
