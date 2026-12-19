import Link from "next/link";
import { PrefChip } from "@/components/Badges";
import { AMEDAS_SOURCE, type SnowObs, type SnowReport } from "@/lib/amedas";
import {
  AREA_GROUPS,
  type AreaKey,
  type GelandeSnow,
  SNOW_MAX_AGE_DAYS,
} from "@/lib/resorts";
import { ExternalIcon } from "./Badges";
import { Icon } from "./Icons";

/** "2026-11-25T08:00:00+09:00" → "11/25 8時" */
export function obsTimeLabel(time: string | null) {
  const m = time?.match(/^\d{4}-(\d{2})-(\d{2})T(\d{2})/);
  return m ? `${Number(m[1])}/${Number(m[2])} ${Number(m[3])}時` : null;
}

const cm = (n: number | null) => (n === null ? "—" : String(n));

function SourceNote({ time }: { time: string | null }) {
  const label = obsTimeLabel(time);
  return (
    <p className="text-xs leading-[1.7] text-sub">
      {label ? `${label}の観測値。` : ""}
      ゲレンデではなく、ふもとのアメダス観測点の値です。積雪はゲレンデより少なく出ることが多いので、降り始めたかどうかの目安にしてください。出典：
      <a
        href={AMEDAS_SOURCE.url}
        target="_blank"
        rel="noopener noreferrer"
        className="tlink text-sub"
      >
        {AMEDAS_SOURCE.label}
      </a>
    </p>
  );
}

/** トップページ「エリアの積雪」 */
export function SnowAreas({ report }: { report: SnowReport }) {
  const areas = AREA_GROUPS.flatMap((g) =>
    g.areas.map((a) => ({ ...a, pref: g.label, obs: report.byArea[a.key] })),
  ).filter((a) => a.obs);
  if (areas.length === 0) {
    return (
      <div className="flex flex-col gap-2 rounded-xl border border-dashed border-line px-6 py-10 text-center">
        <p className="text-sm font-semibold text-navy-950">
          積雪データを取得できませんでした
        </p>
        <p className="text-xs text-sub">
          しばらくしてから再度お試しください。いまの積雪は
          <a
            href="https://www.jma.go.jp/bosai/amedas/"
            target="_blank"
            rel="noopener noreferrer"
            className="tlink font-semibold text-navy-700"
          >
            気象庁のアメダス
            <span className="sr-only">（新しいタブで開く）</span>
          </a>
          で、各スキー場が発表しているゲレンデ積雪は
          <Link
            href="/open-status"
            className="tlink font-semibold text-navy-700"
          >
            オープン状況の一覧
          </Link>
          で確かめられます。
        </p>
      </div>
    );
  }
  // 県ごとにまとめる（スマホは県ごとに横スクロール、PCはこれまでどおり1つのグリッド）
  const prefs = AREA_GROUPS.map((g) => ({
    label: g.label,
    areas: areas.filter((a) => a.pref === g.label),
  })).filter((g) => g.areas.length > 0);
  return (
    <>
      <div className="flex flex-col gap-6 sm:grid sm:grid-cols-[repeat(auto-fill,minmax(230px,1fr))] sm:gap-4">
        {prefs.map((g) => (
          <section
            key={g.label}
            aria-label={`${g.label}の積雪`}
            className="flex flex-col gap-3 sm:contents"
          >
            <h3 className="flex items-center gap-2 text-sm font-bold text-navy-950 sm:hidden">
              <PrefChip prefecture={g.label} />
              <span className="text-xs font-medium text-sub">
                {g.areas.length}エリア
              </span>
            </h3>
            {/* スマホ：横スクロール（スクロールバーは出さない）。PC：contents でグリッドに並べる */}
            <div className="no-scrollbar -mx-4 flex max-w-[100vw] snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-1 sm:contents">
              {g.areas.map((a) => (
                <Link
                  key={a.key}
                  href={`/resorts?area=${a.key}`}
                  className="lift flex w-[72vw] max-w-[280px] shrink-0 snap-start flex-col gap-3 rounded-xl border border-line bg-white p-5 sm:w-auto sm:max-w-none"
                >
                  <span className="flex items-baseline justify-between gap-2">
                    <span className="text-[15px] font-bold text-navy-950">
                      {a.label}
                    </span>
                    <span className="hidden text-xs text-sub sm:inline">
                      {a.pref}
                    </span>
                  </span>
                  <SnowNumbers obs={a.obs as SnowObs} />
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
      <SourceNote time={report.time} />
    </>
  );
}

/** ふもとの24時間降雪（大きく）と積雪（小さく）。ゲレンデの積雪とは違うので、降雪を主に見せる */
function SnowNumbers({ obs }: { obs: SnowObs }) {
  return (
    <>
      <span className="flex flex-col gap-1">
        <span className="text-xs text-sub">24時間の降雪</span>
        <span className="flex items-baseline gap-1.5">
          <span className="text-[36px] font-bold leading-none tabular-nums text-navy-950">
            {obs.fall24h === null ? "—" : `+${obs.fall24h}`}
          </span>
          <span className="text-sm text-sub">cm</span>
        </span>
      </span>
      <span className="flex items-center justify-between gap-2 border-t border-line pt-3 text-[13px] text-sub">
        <span className="inline-flex items-center gap-1">
          <Icon name="snow" size={13} className="text-navy-700" />
          ふもとの積雪 {cm(obs.depth)} cm
        </span>
        <span className="truncate">
          {obs.station.name}
          {obs.station.alt !== null && `（${obs.station.alt}m）`}
        </span>
      </span>
    </>
  );
}

/** スキー場詳細ページの「ふもとの降雪・積雪」（アメダス） */
export function SnowNearResort({
  report,
  areaKey,
}: {
  report: SnowReport;
  areaKey: AreaKey;
}) {
  const obs = report.byArea[areaKey];
  if (!obs) return null;
  return (
    <section
      className="flex flex-col gap-3 rounded-xl border border-line p-5 sm:p-6"
      aria-labelledby="snow-near-heading"
    >
      <h2
        id="snow-near-heading"
        className="flex items-center gap-2 text-base font-bold text-navy-950"
      >
        <Icon name="snow" size={18} className="text-navy-700" />
        ふもとの降雪・積雪（アメダス {obs.station.name}）
      </h2>
      <div className="flex max-w-[360px] flex-col gap-3">
        <SnowNumbers obs={obs} />
      </div>
      <SourceNote time={report.time} />
    </section>
  );
}

/** "2026-12-12T07:30" → "12/12 7:30" */
function shortDateTime(iso: string): string {
  const m = iso.match(/^\d{4}-(\d{2})-(\d{2})T(\d{2}):(\d{2})/);
  return m ? `${Number(m[1])}/${Number(m[2])} ${Number(m[3])}:${m[4]}` : iso;
}

/** 山頂・山麓・（区別なし）の並び。値のあるものだけ出す */
const SNOW_PARTS = [
  { key: "top", label: "山頂" },
  { key: "base", label: "山麓" },
  { key: "depth", label: "ゲレンデ" },
] as const;

/** スキー場詳細ページの「ゲレンデの積雪（公式発表）」 */
export function GelandeSnowSection({ snow }: { snow?: GelandeSnow }) {
  if (!snow) return null;
  const parts = SNOW_PARTS.flatMap((p) => {
    const v = snow[p.key];
    return v === undefined ? [] : [{ label: p.label, value: v }];
  });
  return (
    <section
      className="flex flex-col gap-3 rounded-xl border border-line p-5 sm:p-6"
      aria-labelledby="gelande-snow-heading"
    >
      <h2
        id="gelande-snow-heading"
        className="flex items-center gap-2 text-base font-bold text-navy-950"
      >
        <Icon name="snow" size={18} className="text-navy-700" />
        ゲレンデの積雪（公式発表）
      </h2>
      <dl className="flex flex-wrap gap-x-10 gap-y-3">
        {parts.map((p) => (
          <div key={p.label} className="flex flex-col gap-1">
            <dt className="text-xs text-sub">{p.label}</dt>
            <dd className="flex items-baseline gap-1.5">
              <span className="text-[36px] font-bold leading-none tabular-nums text-navy-950">
                {p.value}
              </span>
              <span className="text-sm text-sub">cm</span>
            </dd>
          </div>
        ))}
      </dl>
      <p className="text-xs leading-[1.7] text-sub">
        {snow.observedAt
          ? `公式の発表：${shortDateTime(snow.observedAt)}。`
          : ""}
        {shortDateTime(snow.checkedAt)}
        に公式の発表を確認した値です（毎朝更新。{SNOW_MAX_AGE_DAYS}
        日たっても更新がなければ表示しません）。出かける前に公式サイトで最新の情報を確認してください。出典：
        <a
          href={snow.source.url}
          target="_blank"
          rel="noopener noreferrer"
          className="tlink inline-flex items-center gap-0.5 text-sub"
        >
          {snow.source.label}
          <ExternalIcon />
          <span className="sr-only">（新しいタブで開く）</span>
        </a>
      </p>
    </section>
  );
}
