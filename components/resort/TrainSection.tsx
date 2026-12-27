import Link from "next/link";
import { ExternalIcon } from "@/components/Badges";
import { IconHeading } from "@/components/IconHeading";
import { formatJaDate } from "@/lib/site";
import { legText, stationPage, stationPath } from "@/lib/station-pages";
import {
  formatTrainMinutes,
  JR_CHECKED,
  JR_TIMETABLE,
  type TrainRoute,
} from "@/lib/trains";
import { card } from "./styles";

/** 駅からスキー場までの行き方の表示（例：「無料バスで約7分」） */
export const legLabel = (r: TrainRoute) => legText(r);

/** スキー場ページの「電車で」。公式で確かめた行き方があるときだけ出す */
export function TrainSection({
  routes,
  resortName,
}: {
  routes: TrainRoute[];
  resortName: string;
}) {
  if (routes.length === 0) return null;
  const hasTokyo = routes.some((r) => r.total !== undefined);
  // 行き方ごとに確かめた日が違うときは、古いほうを出す
  const checkedAt = routes.map((r) => r.checkedAt).sort()[0];
  return (
    <section className="flex flex-col gap-4" aria-labelledby="train-heading">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <IconHeading icon="train" id="train-heading" className="scroll-mt-24">
          電車で
        </IconHeading>
        <span className="text-xs text-sub">最寄り駅とスキー場までの行き方</span>
      </div>
      <ul className="flex flex-col gap-3">
        {routes.map((r) => (
          <li
            key={r.stationId}
            className={`${card} flex flex-col gap-3 p-4 sm:p-5`}
          >
            {r.total !== undefined && (
              <p className="flex flex-wrap items-baseline gap-x-2">
                <span className="text-xs text-sub">東京駅から</span>
                <span className="text-xl font-bold tabular-nums text-navy-950">
                  最速 約{formatTrainMinutes(r.total)}
                </span>
              </p>
            )}
            <ol className="flex flex-col gap-0 text-sm">
              {r.station.fromTokyo !== undefined && (
                <>
                  <Stop label="東京駅" />
                  <Leg
                    text={`${r.station.line} 最速${r.station.fromTokyo}分`}
                  />
                </>
              )}
              <Stop label={r.station.name} />
              <Leg
                text={legLabel(r)}
                sub={[r.fare, r.reservation].filter(Boolean).join("・")}
              />
              <Stop label={resortName} last />
            </ol>
            {r.note && (
              <p className="text-xs leading-relaxed text-sub">{r.note}</p>
            )}
            <a
              href={r.source.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 self-start text-xs font-semibold text-navy-700 underline-offset-2 hover:underline"
            >
              {r.source.label}を見る
              <ExternalIcon />
              <span className="sr-only">（新しいタブで開く）</span>
            </a>
            {stationPage(r.stationId) && (
              <Link
                href={stationPath(r.station)}
                className="tlink self-start text-xs font-semibold text-navy-700"
              >
                {r.station.name}から行けるスキー場の一覧
              </Link>
            )}
          </li>
        ))}
      </ul>
      <p className="text-[11px] leading-relaxed text-muted">
        駅からの行き方は
        <time dateTime={checkedAt}>{formatJaDate(checkedAt)}</time>
        に公式サイトで確認。
        {hasTokyo && (
          <>
            新幹線の時間は
            <a
              href={JR_TIMETABLE.url}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2"
            >
              {JR_TIMETABLE.label}
            </a>
            のいちばん早い列車（{formatJaDate(JR_CHECKED)}
            確認）。合計には乗り継ぎの待ち時間を含みません。
          </>
        )}
      </p>
    </section>
  );
}

function Stop({ label, last }: { label: string; last?: boolean }) {
  return (
    <li className="flex items-center gap-2.5">
      <span
        aria-hidden="true"
        className={`h-2.5 w-2.5 shrink-0 rounded-full ${last ? "bg-navy-700" : "border-2 border-navy-700 bg-white"}`}
      />
      <span className="font-bold text-navy-950">{label}</span>
    </li>
  );
}

function Leg({ text, sub }: { text: string; sub?: string }) {
  return (
    <li className="ml-[4px] flex flex-col gap-0.5 border-l-2 border-dotted border-navy-100 py-1.5 pl-[17px]">
      <span className="text-[13px] text-ink">{text}</span>
      {sub && <span className="text-xs text-sub">{sub}</span>}
    </li>
  );
}
