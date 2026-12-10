import { IconTile } from "@/components/Icons";
import { type DriveEstimate, formatMinutes } from "@/lib/drive";
import { routeFromUrl } from "@/lib/maps";
import type { Resort, ResortDetail, Stat } from "@/lib/resorts";
import { formatJaDate } from "@/lib/site";
import { card, sectionHeading } from "./styles";

/** ゲレンデ情報：解説・数字・コースレベル・主要駅から車の目安・出典 */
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
      <h2 className={sectionHeading}>
        <IconTile name="mountain" />
        ゲレンデ情報
      </h2>
      {d?.description && (
        <p className="text-[15px] leading-[1.8] text-[#4B5563]">
          {d.description}
        </p>
      )}
      {specs.length > 0 && (
        <dl
          className={`${card} grid grid-cols-2 overflow-hidden sm:grid-cols-3`}
        >
          {specs.map((s) => (
            <div
              key={s.label}
              className="-mb-px -mr-px border-b border-r border-line p-5"
            >
              <dt className="text-xs text-sub">{s.label}</dt>
              <dd className="mt-1.5 text-lg font-bold tabular-nums">
                {s.value}
              </dd>
            </div>
          ))}
        </dl>
      )}
      {d?.levels && <LevelBar levels={d.levels} />}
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
          <li key={e.station.id} className="whitespace-nowrap">
            <a
              href={routeFromUrl(resort, e.station.name)}
              target="_blank"
              rel="noopener noreferrer"
              className="tlink text-navy-700"
            >
              {e.station.name}→
              {e.highway
                ? formatMinutes(e.highway.minutes)
                : `${formatMinutes(e.local.minutes)}（下道）`}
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

type Levels = NonNullable<ResortDetail["levels"]>;

function LevelBar({ levels }: { levels: Levels }) {
  const items = [
    { label: "初級", value: levels.beginner, color: "#9DB4DB" },
    { label: "中級", value: levels.intermediate, color: "#3F68B0" },
    { label: "上級", value: levels.advanced, color: "#0A74DA" },
  ];
  return (
    <div className={`${card} flex flex-col gap-3 p-5`}>
      <span className="text-[13px] font-semibold">コースレベル</span>
      <div
        role="img"
        aria-label={items.map((i) => `${i.label}${i.value}%`).join("、")}
        className="growx flex h-3 overflow-hidden rounded-md"
      >
        {items.map((i) => (
          <div
            key={i.label}
            style={{ width: `${i.value}%`, background: i.color }}
          />
        ))}
      </div>
      <div className="flex flex-wrap gap-5 text-[13px] text-[#4B5563]">
        {items.map((i) => (
          <span key={i.label} className="flex items-center gap-1.5">
            <span
              className="h-2.5 w-2.5 rounded-sm"
              style={{ background: i.color }}
            />
            {i.label} {i.value}%
          </span>
        ))}
      </div>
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
