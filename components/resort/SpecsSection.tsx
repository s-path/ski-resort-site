import { IconHeading } from "@/components/IconHeading";
import { LevelBar, type Levels } from "@/components/LevelBar";
import { type DriveEstimate, formatMinutes } from "@/lib/drive";
import { routeFromUrl } from "@/lib/maps";
import type { Resort, ResortDetail, Stat } from "@/lib/resorts";
import { formatJaDate } from "@/lib/site";
import { card } from "./styles";

/** ゲレンデ情報：解説・数字・コースレベル・主要駅から車の目安・出典 */
/**
 * 表の最後のマスを残りの幅いっぱいに広げ、右下に空きマスが出ないようにする
 * （スマホは2列、PC は3列）
 */
function lastCellSpan(i: number, n: number): string {
  if (i !== n - 1) return "";
  const sp = n % 2 === 1 ? "col-span-2" : "";
  const pc = ["sm:col-span-1", "sm:col-span-3", "sm:col-span-2"][n % 3];
  return `${sp} ${pc}`;
}

export function SpecsSection({
  resort: r,
  specs,
  drive,
}: {
  resort: Resort;
  specs: Stat[];
  drive?: DriveEstimate[];
}) {
  if (specs.length === 0 && !drive?.length) return null;
  const d = r.detail;
  return (
    <section className="flex flex-col gap-4">
      <IconHeading icon="mountain" id="specs-heading">
        ゲレンデ情報
      </IconHeading>
      {d?.description && (
        <p className="text-[15px] leading-[1.8] text-[#4B5563]">
          {d.description}
        </p>
      )}
      {specs.length > 0 && (
        <dl
          className={`${card} grid grid-cols-2 overflow-hidden sm:grid-cols-3`}
        >
          {specs.map((s, i) => (
            <div
              key={s.label}
              className={`-mb-px -mr-px border-b border-r border-line px-4 py-5 sm:px-5 ${lastCellSpan(i, specs.length)}`}
            >
              <dt className="text-xs text-sub">{s.label}</dt>
              <dd className="mt-1.5 text-base font-bold tabular-nums sm:text-lg">
                {s.value}
              </dd>
            </div>
          ))}
        </dl>
      )}
      {d?.levels && <LevelSection levels={d.levels} />}
      {drive && drive.length > 0 && <DriveSummary resort={r} drive={drive} />}
      {d?.source && <SourceNote source={d.source} checkedAt={d.checkedAt} />}
    </section>
  );
}

/** 主要駅から車（高速利用）の所要時間を、短い順に小さく一覧にする。詳しくは「主要駅から車で」へ */
function DriveSummary({
  resort,
  drive,
}: {
  resort: Resort;
  drive: DriveEstimate[];
}) {
  const time = (e: DriveEstimate) => e.highway?.minutes ?? e.local.minutes;
  // 近い駅から順に（同じ時間なら data/drive.ts の駅の順）
  const sorted = [...drive].sort((a, b) => time(a) - time(b));
  return (
    <div className={`${card} flex flex-col gap-2 px-4 py-3 text-xs text-sub`}>
      <p className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <span className="font-semibold text-[#4B5563]">
          車（高速利用）の目安
        </span>
        <a href="#drive-heading" className="tlink">
          料金・一般道の時間 →
        </a>
      </p>
      <ul className="grid grid-cols-2 gap-x-3 gap-y-0.5 tabular-nums sm:grid-cols-3">
        {sorted.map((e) => (
          <li key={e.station.id}>
            <a
              href={routeFromUrl(resort, e.station.name)}
              target="_blank"
              rel="noopener noreferrer"
              className="tlink text-navy-700"
            >
              {/* 狭い画面で長くなるときは「（下道）」だけ次の行へ */}
              <span className="inline-block whitespace-nowrap">
                {e.station.name}→
                {formatMinutes(e.highway?.minutes ?? e.local.minutes)}
              </span>
              {!e.highway && (
                <span className="inline-block whitespace-nowrap">（下道）</span>
              )}
              <span className="sr-only">
                （{e.station.name}から{resort.name}
                までの道のりをGoogleマップで開く・新しいタブ）
              </span>
            </a>
          </li>
        ))}
      </ul>
      <p className="text-[11px]">
        押すとGoogleマップで駅からの道のりを開きます
      </p>
    </div>
  );
}

function LevelSection({ levels }: { levels: Levels }) {
  return (
    <div className={`${card} flex flex-col gap-3 p-5`}>
      <span className="text-[13px] font-semibold">コースレベル</span>
      <LevelBar levels={levels} />
    </div>
  );
}

function SourceNote({
  source,
  checkedAt,
}: {
  source: NonNullable<ResortDetail["source"]>;
  checkedAt?: string;
}) {
  return (
    <p className="text-xs leading-[1.7] text-sub">
      解説・アクセスと詳しいデータの出典：
      <a
        href={source.url}
        target="_blank"
        rel="noopener noreferrer"
        className="tlink"
      >
        {source.label}
        <span className="sr-only">（新しいタブで開く）</span>
      </a>
      {checkedAt && `（${formatJaDate(checkedAt)}に確認）`}
      。コースの数や長さは変わることがあります。
    </p>
  );
}
