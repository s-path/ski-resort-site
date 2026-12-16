import type { Metadata } from "next";
import Link from "next/link";
import { PrefChip, StatusBadge } from "@/components/Badges";
import { GuidePage, ResortList } from "@/components/GuidePage";
import { IconHeading } from "@/components/IconHeading";
import { LiveStreamCard } from "@/components/LiveStreamCard";
import { BulletList, Panel } from "@/components/Panel";
import { LIVE_CAMS, type LiveCam, STREAM_COUNT } from "@/lib/livecams";
import { type Resort, resorts } from "@/lib/resorts";
import { pageMetadata } from "@/lib/seo";
import { formatJaDate } from "@/lib/site";

const title =
  "スキー場ライブカメラ一覧【2026-27】ゲレンデの様子をリアルタイムで";
const description =
  "関東から行けるスキー場の公式ライブカメラをまとめました。YouTubeで配信しているカメラはこのページでそのまま再生できます。雪の降り方、ゲレンデや駐車場の混み具合を出かける前に確認できます。";

export const metadata: Metadata = pageMetadata("/livecam", title, description);

export const revalidate = 21600;

type Entry = { resort: Resort; cams: LiveCam[] };

/** スキー場の並び（一覧の既定の順）でまとめる */
function entries(filter: (c: LiveCam) => boolean): Entry[] {
  return resorts.flatMap((r) => {
    const cams = LIVE_CAMS.filter((c) => c.resortId === r.id && filter(c));
    return cams.length > 0 ? [{ resort: r, cams }] : [];
  });
}

export default function LiveCamPage() {
  const withStreams = entries((c) => (c.streams?.length ?? 0) > 0);
  const streamIds = new Set(withStreams.map((e) => e.resort.id));
  const others = entries(() => true).filter((e) => !streamIds.has(e.resort.id));
  const checked =
    LIVE_CAMS.map((c) => c.checkedAt)
      .sort()
      .at(-1) ?? "";
  return (
    <GuidePage
      path="/livecam"
      title={title}
      lead={`関東から行けるスキー場のうち、${withStreams.length}か所（${STREAM_COUNT}台）はYouTubeでライブ配信しているカメラを、このページでそのまま再生できます。ほかの${others.length}か所は、公式サイトのライブカメラのページへのリンクです。雪の降り方や積もり具合、ゲレンデ・駐車場の混み具合を出かける前に見ておけます。`}
      items={[...withStreams, ...others].map((e) => e.resort)}
      prefFilter
    >
      <section className="flex flex-col gap-4">
        <IconHeading icon="camera" count={`${withStreams.length}か所`}>
          YouTubeで見られるライブカメラ
        </IconHeading>
        <p className="text-xs text-sub">
          画像を押すと再生します（音は出ません）。配信は天候や機器の都合で止まっていることがあります。
        </p>
        <ul className="flex flex-col gap-4">
          {withStreams.map(({ resort: r, cams }) => (
            <li
              key={r.id}
              data-pref={r.prefecture}
              className="flex flex-col gap-3 rounded-xl border border-line p-4 sm:p-5"
            >
              <div className="flex flex-col gap-1.5">
                <Link
                  href={`/resorts/${r.id}`}
                  className="tlink w-fit text-base font-bold text-navy-950"
                >
                  {r.name}
                </Link>
                <span className="flex flex-wrap items-center gap-2 text-xs text-sub">
                  <PrefChip prefecture={r.prefecture} />
                  {r.areaLabel}
                  <StatusBadge resort={r} />
                </span>
              </div>
              <div className="grid grid-cols-2 gap-x-3 gap-y-4 lg:grid-cols-3">
                {cams.flatMap((c) =>
                  (c.streams ?? []).map((s) => (
                    <LiveStreamCard
                      key={s.videoId ?? s.playlistId ?? s.channelId}
                      stream={s}
                      resortName={r.name}
                    />
                  )),
                )}
              </div>
              {cams.map((c) => (
                <a
                  key={c.url}
                  href={c.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-fit text-xs text-sub underline underline-offset-2 hover:text-navy-700"
                >
                  出典：{r.name} 公式サイト（{c.label}）
                  <span className="sr-only">（新しいタブで開く）</span>
                </a>
              ))}
            </li>
          ))}
        </ul>
      </section>

      {others.length > 0 && (
        <section className="flex flex-col gap-4">
          <IconHeading icon="camera" count={`${others.length}か所`}>
            公式サイトで見られるライブカメラ
          </IconHeading>
          <ResortList
            items={others.map((e) => e.resort)}
            compact
            note={(r) => {
              const cams = others.find((e) => e.resort.id === r.id)?.cams;
              return cams?.map((c) => (
                <a
                  key={c.url}
                  href={c.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative z-10 block w-fit text-xs text-sub underline underline-offset-2 hover:text-navy-700"
                >
                  公式サイト：{c.label}
                  {c.note ? `（${c.note}）` : ""}
                  <span className="sr-only">（新しいタブで開く）</span>
                </a>
              ));
            }}
          />
        </section>
      )}

      <Panel icon="camera" title="ライブカメラの見方" tone="mist">
        <BulletList>
          <li>
            雪が降っているか、ゲレンデが白いかを見れば、その日のコンディションの目安になります。営業しているかどうかは
            <Link href="/open-status" className="tlink font-semibold">
              いまのオープン状況
            </Link>
            で確認できます。
          </li>
          <li>
            駐車場やゴンドラ乗り場のカメラがあるスキー場は、混み具合も分かります。土日は朝早くから埋まることがあるので、
            <Link href="/parking" className="tlink font-semibold">
              駐車場の料金
            </Link>
            とあわせて確認してください。
          </li>
          <li>
            夜や早朝は暗くて見えないことがあります。ナイターのあるスキー場は
            <Link href="/night" className="tlink font-semibold">
              ナイター営業のスキー場
            </Link>
            にまとめています。
          </li>
        </BulletList>
      </Panel>

      <p className="text-[11px] leading-relaxed text-muted">
        {checked && formatJaDate(checked)}
        までに各スキー場の公式サイトで確認した、公式のライブカメラです。YouTubeの配信は、公式サイトに埋め込まれているもの・公式サイトから案内されているものだけを載せています。
      </p>
    </GuidePage>
  );
}
