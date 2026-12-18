import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ResortList } from "@/components/GuidePage";
import { IconHeading } from "@/components/IconHeading";
import { isPostponed, type Resort, statusLabel } from "@/lib/resorts";
import { jsonLdString } from "@/lib/seo";
import { absoluteUrl, SITE_NAME } from "@/lib/site";
import {
  changedSince,
  getVideo,
  publishedVideos,
  sectionResorts,
  videoAsOf,
  videoDateLabel,
} from "@/lib/videos";

/** いまオープン延期・一時休業・今季休業のスキー場（動画の公開後に変わることがある） */
const isHeld = (r: Resort) =>
  isPostponed(r) || r.status === "paused" || r.status === "closed";

// 公開日前の動画は 404。公開日を迎えたら、最初のアクセスで作られる（以後は1時間ごとに作り直す）
export const revalidate = 3600;

export function generateStaticParams() {
  return publishedVideos().map((v) => ({ id: v.id }));
}

/** 動画の説明は短いので、ページにあるもの（動画と一覧）を1文足す */
function videoMetaDescription(v: NonNullable<ReturnType<typeof getVideo>>) {
  const hasResorts = v.sections.some((s) =>
    s.items.some((i) => i.resortId !== undefined),
  );
  const what = hasResorts ? "紹介したスキー場" : "紹介した内容";
  return `${v.description}約${v.duration}秒の動画と、${what}の一覧をまとめています。`;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const v = getVideo(id);
  if (!v) return {};
  const path = `/videos/${v.id}`;
  return {
    title: v.title,
    description: videoMetaDescription(v),
    alternates: { canonical: path },
    openGraph: {
      url: path,
      title: v.title,
      description: v.description,
      images: [{ url: v.poster, width: 540, height: 960 }],
    },
  };
}

export default async function VideoPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const v = getVideo(id);
  if (!v) notFound();

  const held = [
    ...new Map(
      v.sections
        .flatMap((s) => sectionResorts(s).map((x) => x.resort))
        .filter(isHeld)
        .map((r) => [r.id, r]),
    ).values(),
  ];
  const videos = publishedVideos();
  const index = videos.findIndex((x) => x.id === v.id);
  const newer = videos[index - 1];
  const older = videos[index + 1];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: v.title,
    description: v.description,
    thumbnailUrl: [absoluteUrl(v.poster)],
    contentUrl: absoluteUrl(v.src),
    uploadDate: `${v.date}T18:00:00+09:00`,
    duration: `PT${v.duration}S`,
    publisher: { "@type": "Organization", name: SITE_NAME },
  };

  return (
    <article className="mx-auto flex max-w-[960px] flex-col gap-8 px-4 pb-16 pt-6 sm:px-6 sm:pb-[88px] sm:pt-10">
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
        <Link href="/videos" className="tlink text-sub">
          動画まとめ
        </Link>{" "}
        / <span aria-current="page">{v.title}</span>
      </nav>

      <header className="reveal flex flex-col gap-5 sm:flex-row sm:items-start sm:gap-8">
        {/* 音声のない動画で、同じ内容をこのページの本文に載せている（字幕トラックは付けない） */}
        <video
          src={v.src}
          poster={v.poster}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          disablePictureInPicture
          aria-label={v.title}
          className="mx-auto aspect-[9/16] w-[220px] shrink-0 rounded-2xl border border-line bg-mist object-cover sm:mx-0 sm:w-[260px]"
        />
        <div className="flex flex-col gap-3">
          <p className="text-xs font-semibold tracking-[0.08em] text-navy-700">
            VIDEO・{videoDateLabel(v.date)}公開
            <span className="ml-2 font-normal tracking-normal text-sub">
              （文章・動画は{videoDateLabel(videoAsOf(v))}時点の内容）
            </span>
          </p>
          <h1 className="text-[24px] font-bold leading-tight text-navy-950 sm:text-[32px]">
            {v.title}
          </h1>
          <p className="text-[15px] leading-[1.9] text-[#4B5563]">{v.intro}</p>
          <ChangedNote video={v} />
          {v.stat && (
            <p className="flex w-fit items-baseline gap-2 rounded-xl border border-line bg-white px-4 py-3">
              <span className="text-[13px] font-semibold text-sub">
                {v.stat.label}
              </span>
              <span className="text-[28px] font-bold leading-none text-navy-700">
                {v.stat.value}
              </span>
              <span className="text-sm font-semibold text-sub">
                {v.stat.unit}
              </span>
            </p>
          )}
          {v.stat?.caption && (
            <p className="text-xs text-sub">{v.stat.caption}</p>
          )}
        </div>
      </header>

      {held.length > 0 && (
        <div
          role="note"
          className="flex flex-col gap-1.5 rounded-xl border border-[#F5C26B] bg-[#FFF8E6] px-4 py-3 text-[13px] leading-[1.8] text-[#5C3D00]"
        >
          <p className="font-bold">
            このページのスキー場のうち、いまオープン延期・休業中のところがあります
          </p>
          <p>
            {held.map((r) => `${r.name}（${statusLabel(r)}）`).join("、")}
            。一覧の各行のバッジは、いまの状況です。
            <Link href="/postponed" className="tlink font-semibold">
              オープン延期・一時休業中のスキー場
            </Link>
            もご覧ください。
          </p>
        </div>
      )}

      {v.sections.map((s) => {
        // スキー場ではない行（小物など）だけのセクションは、名前と説明の一覧で出す
        if (s.items.every((it) => !it.resortId)) {
          return (
            <section key={s.heading} className="flex flex-col gap-3">
              <div className="flex flex-col gap-1">
                <IconHeading icon="sparkle" size="2xl">
                  {s.heading}
                </IconHeading>
                {s.note && <p className="text-[13px] text-sub">{s.note}</p>}
              </div>
              <ol className="flex flex-col divide-y divide-line rounded-xl border border-line">
                {s.items.map((it, i) => (
                  <li key={it.name ?? i} className="flex gap-3 px-4 py-3">
                    <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-navy-700 text-xs font-bold text-white">
                      {i + 1}
                    </span>
                    <span className="flex flex-col gap-0.5">
                      <span className="flex flex-wrap items-center gap-2 font-bold text-navy-950">
                        {it.name}
                        {it.label && (
                          <span className="rounded bg-sun-400 px-1.5 text-xs text-[#3D2E00]">
                            {it.label}
                          </span>
                        )}
                      </span>
                      {it.note && (
                        <span className="text-sm leading-[1.7] text-[#4B5563]">
                          {it.note}
                        </span>
                      )}
                    </span>
                  </li>
                ))}
              </ol>
            </section>
          );
        }
        const rows = sectionResorts(s);
        const byId = new Map(rows.map((r) => [r.resort.id, r.item]));
        return (
          <section key={s.heading} className="flex flex-col gap-3">
            <div className="flex flex-col gap-1">
              <IconHeading
                icon="calendar"
                size="2xl"
                count={`${rows.length}か所`}
              >
                {s.heading}
              </IconHeading>
              {s.note && <p className="text-[13px] text-sub">{s.note}</p>}
            </div>
            <ResortList
              items={rows.map((r) => r.resort)}
              // 日付などのラベルは動画用（一覧には同じ日付がバッジで出る）。補足だけ表示する
              note={(r) => byId.get(r.id)?.note ?? null}
            />
          </section>
        );
      })}

      <p className="rounded-xl border border-line bg-mist px-4 py-3 text-[13px] leading-[1.8] text-sub">
        文章と動画は{videoDateLabel(videoAsOf(v))}
        時点の情報です（一覧のバッジとオープン日は、いまの状況に合わせて変わります）。オープン日や料金は変わることがあるので、出かける前に各スキー場の公式サイトで確認してください。
        {v.related ? "くわしくは" : "最新の状況は"}
        <Link
          href={v.related?.href ?? "/open-status"}
          className="tlink font-semibold text-navy-700"
        >
          {v.related?.label ?? "オープン状況ページ"}
        </Link>
        にまとめています。
      </p>

      {(newer || older) && (
        <nav
          aria-label="ほかの動画"
          className="flex flex-col gap-2 border-t border-line pt-6 sm:flex-row sm:justify-between"
        >
          {older ? (
            <Link
              href={`/videos/${older.id}`}
              className="tlink text-sm text-navy-700"
            >
              ← {older.title}
            </Link>
          ) : (
            <span />
          )}
          {newer && (
            <Link
              href={`/videos/${newer.id}`}
              className="tlink text-sm text-navy-700 sm:text-right"
            >
              {newer.title} →
            </Link>
          )}
        </nav>
      )}
      <Link
        href="/videos"
        className="tlink w-fit text-sm font-semibold text-navy-700"
      >
        動画まとめの一覧へ →
      </Link>
    </article>
  );
}

/** 動画の内容を確かめた日より後に、オープン日・営業状況が変わったスキー場があれば知らせる */
function ChangedNote({ video }: { video: Parameters<typeof changedSince>[0] }) {
  const list = changedSince(video);
  if (list.length === 0) return null;
  return (
    <p className="rounded-lg bg-[#FFF7ED] px-4 py-3 text-[13px] leading-[1.8] text-[#9A3412]">
      <span className="font-bold">この動画のあとに変わったこと：</span>
      {list.map((r, i) => (
        <span key={r.id}>
          {i > 0 && "・"}
          <Link href={`/resorts/${r.id}`} className="tlink">
            {r.name}
          </Link>
        </span>
      ))}
      のオープン日・営業状況が変わりました。最新の情報は各スキー場のページで確かめてください。
    </p>
  );
}
