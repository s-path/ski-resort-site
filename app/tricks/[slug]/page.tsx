import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { IconHeading } from "@/components/IconHeading";
import { Panel } from "@/components/Panel";
import { ShareButton } from "@/components/ShareButton";
import { resorts } from "@/lib/resorts";
import { jsonLdString, pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";
import { TRICK_PAGES, trickPage } from "@/lib/trick-guides";
import type { TrickLevel } from "@/lib/tricks";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return TRICK_PAGES.map((t) => ({ slug: t.guide.slug }));
}

export const dynamicParams = false;

const LEVEL_STYLE: Record<TrickLevel, string> = {
  初級: "bg-[#DCFCE7] text-[#166534]",
  中級: "bg-navy-100 text-navy-700",
  上級: "bg-sun-400 text-[#3D2E00]",
};

function texts(slug: string) {
  const t = trickPage(slug);
  if (!t) return undefined;
  const { trick, category } = t;
  return {
    title: `${trick.name}のやり方とコツ｜スノーボードの${category.name}（${trick.level}）`,
    description: `スノーボードの${category.name}「${trick.name}」（${trick.en}）のやり方を4つの手順で解説。うまくいくコツ、よくある失敗、先に覚えておきたい技と次に挑戦したい技もまとめました。`,
  };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const x = texts(slug);
  if (!x) return {};
  return pageMetadata(`/tricks/${slug}`, x.title, x.description);
}

function TrickLinks({ slugs }: { slugs: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {slugs.map((s) => {
        const t = trickPage(s);
        if (!t) return null;
        return (
          <Link
            key={s}
            href={`/tricks/${s}`}
            className="chip inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-line bg-white px-3 text-[13px] font-semibold text-navy-700"
          >
            {t.trick.name}
            <span className="text-[11px] font-normal text-sub">
              {t.trick.level}
            </span>
          </Link>
        );
      })}
    </div>
  );
}

export default async function TrickPage({ params }: Props) {
  const { slug } = await params;
  const t = trickPage(slug);
  const x = texts(slug);
  if (!t || !x) notFound();
  const { guide: g, trick, category } = t;
  // パークの技は、タグ「スノーパーク」のあるスキー場を練習場所として出す
  const parks =
    category.id === "ground"
      ? []
      : resorts.filter((r) => r.tags.includes("スノーパーク"));
  const same = TRICK_PAGES.filter(
    (p) => p.category.id === category.id && p.guide.slug !== g.slug,
  );
  const path = `/tricks/${g.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "トップ",
        item: absoluteUrl("/"),
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "スノーボードの技の種類",
        item: absoluteUrl("/tricks"),
      },
      {
        "@type": "ListItem",
        position: 3,
        name: trick.name,
        item: absoluteUrl(path),
      },
    ],
  };

  return (
    <article className="mx-auto flex max-w-[860px] flex-col gap-8 px-4 pb-16 pt-6 sm:px-6 sm:pb-[88px] sm:pt-10">
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: 自前のデータをエスケープして埋め込む構造化データ
        dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }}
      />
      <nav aria-label="パンくずリスト" className="text-[13px] text-sub">
        <Link href="/" className="tlink text-sub">
          トップ
        </Link>{" "}
        /{" "}
        <Link href="/tricks" className="tlink text-sub">
          スノーボードの技の種類
        </Link>{" "}
        / <span aria-current="page">{trick.name}</span>
      </nav>

      <header className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <Link
            href={`/tricks#${category.id}`}
            className="tlink text-[13px] font-semibold text-navy-700"
          >
            {category.name}
          </Link>
          <span
            className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${LEVEL_STYLE[trick.level]}`}
          >
            {trick.level}
          </span>
        </div>
        <h1 className="text-[26px] font-bold leading-tight text-navy-950 sm:text-[34px]">
          {trick.name}のやり方とコツ
        </h1>
        {/[A-Za-z]/.test(trick.en) && (
          <p className="text-sm text-sub">{trick.en}</p>
        )}
        <p className="text-[15px] leading-[1.8] text-[#4B5563]">
          {trick.desc}やる場所：{category.where}。
        </p>
        <div className="flex justify-end">
          <ShareButton title={x.title} />
        </div>
      </header>

      <section className="flex flex-col gap-4">
        <IconHeading icon="list">やり方</IconHeading>
        <ol className="flex flex-col gap-3">
          {g.steps.map((s, i) => (
            <li key={s} className="flex gap-3">
              <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-navy-700 text-sm font-bold text-white">
                {i + 1}
              </span>
              <span className="pt-0.5 text-[15px] leading-[1.8] text-ink">
                {s}
              </span>
            </li>
          ))}
        </ol>
      </section>

      <div className="grid gap-4 sm:grid-cols-2">
        <Panel icon="sparkle" title="うまくいくコツ" tone="mist">
          <ul className="flex list-disc flex-col gap-1.5 pl-5 text-sm leading-[1.8] text-[#4B5563]">
            {g.tips.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </Panel>
        <Panel icon="check" title="よくある失敗">
          <ul className="flex list-disc flex-col gap-1.5 pl-5 text-sm leading-[1.8] text-[#4B5563]">
            {g.mistakes.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </Panel>
      </div>

      {g.before.length > 0 && (
        <section className="flex flex-col gap-3">
          <IconHeading icon="layers">先に覚えておきたい技</IconHeading>
          <TrickLinks slugs={g.before} />
        </section>
      )}
      {g.next.length > 0 && (
        <section className="flex flex-col gap-3">
          <IconHeading icon="mountain">次に挑戦したい技</IconHeading>
          <TrickLinks slugs={g.next} />
        </section>
      )}

      {parks.length > 0 && (
        <section className="flex flex-col gap-3">
          <IconHeading icon="pin" count={`${parks.length}か所`}>
            スノーパークのあるスキー場
          </IconHeading>
          <p className="text-sm leading-[1.8] text-[#4B5563]">
            キッカーやボックス・レールは、スキー場のスノーパークで練習します。アイテムの種類や大きさは時期で変わるので、各スキー場の公式サイトで確かめてください。
          </p>
          <div className="flex flex-wrap gap-2">
            {parks.map((r) => (
              <Link
                key={r.id}
                href={`/resorts/${r.id}`}
                className="chip inline-flex min-h-9 items-center rounded-lg border border-line bg-white px-3 text-[13px] font-semibold text-navy-700"
              >
                {r.name}
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="flex flex-col gap-3">
        <IconHeading icon="sparkle">{category.name}のほかの技</IconHeading>
        <TrickLinks slugs={same.map((p) => p.guide.slug)} />
      </section>

      <p className="rounded-xl border border-line bg-mist px-4 py-3 text-[13px] leading-[1.8] text-sub">
        ここで紹介しているのは一般的な練習の手順です。技の練習はヘルメットやプロテクターを着け、パークのルールを守って、自分のレベルに合ったアイテムで行ってください。上手に覚えるには、スキー場のスクール（
        <Link href="/school" className="tlink font-semibold text-navy-700">
          スクールが安い・初心者歓迎
        </Link>
        ）も役に立ちます。
      </p>
    </article>
  );
}
