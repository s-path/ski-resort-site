import Link from "next/link";
import { ExternalIcon } from "@/components/Badges";
import { Icon } from "@/components/Icons";
import { LiveStreamGrid } from "@/components/LiveStreamGrid";
import type { LiveCam } from "@/lib/livecams";
import { formatJaDate } from "@/lib/site";
import { card } from "./styles";

/** 公式のライブカメラへのリンク（データがないスキー場では何も出さない） */
export function LiveCamSection({
  cams,
  resortName,
}: {
  cams: LiveCam[];
  resortName: string;
}) {
  if (cams.length === 0) return null;
  // 公式ページに埋め込まれている YouTube のライブ配信は、このページの中でも見られるようにする
  const streams = cams.flatMap((c) => c.streams ?? []);
  return (
    <section aria-label="ライブカメラ" className="flex flex-col gap-2">
      {streams.length > 0 && (
        <LiveStreamGrid streams={streams} resortName={resortName} />
      )}
      {streams.length > 0 ? (
        // ページ内で見られる配信があるときは、公式のカメラページは控えめなリンクにする（大きなカードが続かないように）
        <ul className="flex flex-col gap-1">
          {cams.map((c) => (
            <li key={c.url}>
              <a
                href={c.url}
                target="_blank"
                rel="noopener noreferrer"
                className="tlink hit inline-flex items-center gap-1 text-[13px] font-semibold text-navy-700"
              >
                公式サイトで見る：{c.label}
                <ExternalIcon />
                <span className="sr-only">（新しいタブで開く）</span>
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <ul className="flex flex-col gap-2">
          {cams.map((c) => (
            <li key={c.url}>
              <a
                href={c.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`${card} btn flex items-center gap-3 bg-white px-4 py-3`}
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-mist text-navy-700">
                  <Icon name="camera" size={18} />
                </span>
                <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                  <span className="text-sm font-bold text-navy-950">
                    ライブカメラでゲレンデを見る
                  </span>
                  <span className="text-xs text-sub">
                    公式サイト：{c.label}
                    {c.note ? `。${c.note}` : ""}
                  </span>
                </span>
                <ExternalIcon />
                <span className="sr-only">（新しいタブで開く）</span>
              </a>
            </li>
          ))}
        </ul>
      )}
      <p className="text-[11px] text-muted">
        <time dateTime={cams[0].checkedAt}>
          {formatJaDate(cams[0].checkedAt)}
        </time>
        に公式サイトで確認。カメラは天候や機器の都合で止まっていることがあります。ほかのスキー場のカメラは
        <Link href="/livecam" className="underline underline-offset-2">
          ライブカメラ一覧
        </Link>
        で見られます。
      </p>
    </section>
  );
}
