import type { Metadata } from "next";
import Link from "next/link";
import { GuidePage, ResortList } from "@/components/GuidePage";
import { IconHeading } from "@/components/IconHeading";
import { BulletList, Panel } from "@/components/Panel";
import { advancedRows, courseSourceOf } from "@/lib/course-rankings";
import { pageMetadata } from "@/lib/seo";

const title = "上級者向けコースが多いスキー場【2026-27】関東から行ける";
const description =
  "関東から行けるスキー場を、上級者向けコースの本数が多い順に並べました。上級コースの割合つき。急斜面・コブ・非圧雪を滑りたい人のスキー場選びに。本数は各スキー場の公式サイトのコース紹介で数えたもの。";

export const metadata: Metadata = pageMetadata("/advanced", title, description);

export const revalidate = 21600;

const TOP = 20;

export default function AdvancedPage() {
  const rows = advancedRows();
  const shown = rows.slice(0, TOP);
  const top = rows[0];
  const pct = (a: number, b: number) => Math.round((a / b) * 100);
  return (
    <GuidePage
      path="/advanced"
      title={title}
      lead={`公式サイトでコースのレベルが分かるスキー場（レベルの分かるコースが6本以上）のうち、上級を含むコースが多い順に上位${shown.length}か所を並べました。いちばん多いのは${top.resort.name}で、${top.leveled}本のうち${top.advanced}本（${pct(top.advanced, top.leveled)}%）が上級を含むコースです。`}
      items={shown.map((r) => r.resort)}
      prefFilter
    >
      <section className="flex flex-col gap-4">
        <IconHeading icon="layers" count={`上位${shown.length}か所`}>
          上級コースが多い順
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
                    上級を含むコース {r.advanced}本
                  </strong>
                  （レベルの分かる{r.leveled}本のうち
                  {pct(r.advanced, r.leveled)}%）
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

      <Panel icon="sparkle" title="あわせて見たい" tone="mist">
        <BulletList>
          <li>
            いちばん急な斜面で比べるなら
            <Link href="/steep" className="tlink font-semibold">
              急斜面があるスキー場（最大斜度ランキング）
            </Link>
            。
          </li>
          <li>
            「中級〜上級」のように幅のあるコースも上級に数えています。レベル分けの基準はスキー場ごとに違います。
          </li>
        </BulletList>
      </Panel>

      <p className="text-[11px] leading-relaxed text-muted">
        本数は各スキー場の公式サイトのコース紹介・ゲレンデマップに載っているコースを数えたもの（連絡コース・クロスカントリーのコースは除く）。
      </p>
    </GuidePage>
  );
}
