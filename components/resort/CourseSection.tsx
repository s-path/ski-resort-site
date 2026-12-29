import { IconHeading } from "@/components/IconHeading";
import { LEVELS } from "@/components/LevelBar";
import type {
  Course,
  CourseLevel,
  CourseStatus,
  ResortCourseStatus,
  ResortCourses,
} from "@/lib/course-types";
import { formatJaDate } from "@/lib/site";
import { card } from "./styles";

const LEVEL: Record<CourseLevel, { label: string; color: string }> =
  Object.fromEntries(
    LEVELS.map((l) => [l.key, { label: l.label, color: l.color }]),
  ) as Record<CourseLevel, { label: string; color: string }>;

/** 滑走状況の表示（色だけに頼らないよう、記号と文字も出す） */
const STATUS: Record<
  CourseStatus,
  { mark: string; label: string; className: string }
> = {
  open: {
    mark: "○",
    label: "滑走可",
    className: "bg-[#E7F6EC] text-[#166534]",
  },
  partial: {
    mark: "△",
    label: "一部可",
    className: "bg-[#FEF3C7] text-[#92400E]",
  },
  closed: {
    mark: "×",
    label: "不可",
    className: "bg-[#F1F5F9] text-[#475569]",
  },
};

/** "2026-12-15T11:40" → "12月15日 11:40" */
const formatJaDateTime = (iso: string) => {
  const [date, time] = iso.split("T");
  const [, m, d] = date.split("-").map(Number);
  return time ? `${m}月${d}日 ${time}` : `${m}月${d}日`;
};

/** 最初に出すコースの数。これより2本以上多いときだけ、残りを折りたたむ */
const SHOWN = 10;

/** 小数のある斜度（苗場の 13.4° など）は小数1桁にそろえる */
const formatSlope = (deg: number) =>
  Number.isInteger(deg) ? String(deg) : deg.toFixed(1);

const levelsOf = (c: Course): CourseLevel[] =>
  c.level === undefined ? [] : Array.isArray(c.level) ? c.level : [c.level];

/** コース一覧：コース名・レベル・「長さ / 最大斜度」（公式に載っている項目だけ出す） */
export function CourseSection({
  data,
  status,
  openToday = false,
  statusSource,
  openCount,
}: {
  data?: ResortCourses;
  /** 今日の滑走状況（今日確かめたものがあるときだけ渡す） */
  status?: ResortCourseStatus;
  /** 今日営業しているか。営業中で今日の滑走状況がないときは「未確認」と案内する */
  openToday?: boolean;
  /** 滑走状況を確かめている公式ページ（未確認の案内のリンク先） */
  statusSource?: ResortCourseStatus["source"];
  /** 滑れるコースの本数の文（「12/29 7:00 の公式発表では、全29本のうち20本」）。なければ「未確認」と案内する */
  openCount?: string;
}) {
  if (!data || data.courses.length === 0) return null;
  const { courses } = data;
  const hasStatus = status !== undefined;
  const hasLevel = courses.some((c) => c.level !== undefined);
  const hasLength = courses.some((c) => c.length !== undefined);
  const hasSlope = courses.some((c) => c.maxSlope !== undefined);
  const folded = courses.length > SHOWN + 2;
  // 斜度の欄の幅（文字数ぶん）。数字は等幅なので、いちばん長い値に合わせる
  const slopeWidth = `${Math.max(
    1,
    ...courses.map((c) =>
      c.maxSlope !== undefined ? formatSlope(c.maxSlope).length : 1,
    ),
  )}.6ch`;
  // 行の高さは一律（コース名2行ぶん）
  const rowHeight = "h-[46px]";
  return (
    <section className="flex flex-col gap-4" aria-labelledby="course-heading">
      <IconHeading
        icon="list"
        id="course-heading"
        count={`${courses.length}本`}
      >
        コース一覧
      </IconHeading>
      {/* 長い一覧は最初の数本だけ出し、残りはボタンで開く（JSなしで動くようチェックボックスで切り替え） */}
      {folded && (
        <input
          type="checkbox"
          id="course-more"
          className="peer sr-only"
          aria-label={`残り${courses.length - SHOWN}本も表示する`}
        />
      )}
      <div
        className={`${card} overflow-x-auto ${folded ? "[&_.more]:hidden peer-checked:[&_.more]:table-row" : ""}`}
      >
        <table className="w-full text-sm [font-feature-settings:'palt']">
          <thead className="bg-[#F8FAFC] text-left text-xs text-sub">
            <tr>
              <th
                scope="col"
                className="py-2.5 pr-1 pl-1.5 font-medium sm:px-4"
              >
                コース名
              </th>
              {/* スマホではコース名の下に出し、列は sm 以上だけ（列が増えてコース名が細くならないように） */}
              {hasStatus && (
                <th
                  scope="col"
                  className="hidden whitespace-nowrap px-3 py-2.5 font-medium sm:table-cell"
                >
                  今日
                </th>
              )}
              {hasLevel && (
                <th
                  scope="col"
                  className="w-px whitespace-nowrap py-2.5 pr-0.5 pl-1 font-medium sm:px-3"
                >
                  レベル
                </th>
              )}
              {/* 長さと最大斜度は1つの列にまとめて幅を詰め、コース名の列を広く取る */}
              {(hasLength || hasSlope) && (
                <th
                  scope="col"
                  className="w-px whitespace-nowrap py-2.5 pr-1.5 pl-0.5 text-right font-medium sm:px-4"
                >
                  {hasLength && hasSlope
                    ? "長さ / 最大斜度"
                    : hasLength
                      ? "長さ"
                      : "最大斜度"}
                </th>
              )}
            </tr>
          </thead>
          <tbody>
            {courses.map((c, i) => (
              <tr
                // コース名は1つのスキー場の中で重ならないようにデータを書く（上部・下部などは名前に含める）
                key={c.name}
                className={`border-t border-line ${rowHeight} ${folded && i >= SHOWN ? "more" : ""}`}
              >
                <th
                  scope="row"
                  className="min-w-[9.4em] py-1 pr-1 pl-1.5 text-left text-[13.5px] font-semibold leading-tight sm:min-w-0 sm:px-4"
                >
                  {/* スマホでは今日の滑走状況を、名前の左上に小さな印で出す（文字の札を名前の下に出すと行が高くなるため） */}
                  <span className="flex items-center gap-1.5">
                    {hasStatus && <StatusMark value={status.courses[c.name]} />}
                    {/* 行の高さをそろえるため、名前は2行まで。3行以上になる名前は「…」で切る（全文は title に入れる） */}
                    <span className="line-clamp-2 min-w-0" title={c.name}>
                      <CourseName name={c.name} />
                    </span>
                  </span>
                </th>
                {hasStatus && (
                  <td className="hidden px-3 py-1 sm:table-cell">
                    <StatusPill value={status.courses[c.name]} />
                  </td>
                )}
                {hasLevel && (
                  <td className="w-px py-1 pr-0.5 pl-1 sm:px-3">
                    <LevelPills levels={levelsOf(c)} />
                  </td>
                )}
                {(hasLength || hasSlope) && (
                  <td className="w-px whitespace-nowrap py-1 pr-1.5 pl-0.5 text-right tabular-nums sm:px-4">
                    {hasLength &&
                      (c.length !== undefined ? `${c.length}m` : "—")}
                    {hasLength && hasSlope && (
                      <span aria-hidden="true" className="mx-1 text-muted">
                        /
                      </span>
                    )}
                    {hasSlope && (
                      // 斜度が1桁でも2桁でも「/」の位置がずれないよう、いちばん長い斜度の幅にそろえて左に詰める
                      <span
                        className={hasLength ? "inline-block text-left" : ""}
                        style={hasLength ? { minWidth: slopeWidth } : undefined}
                      >
                        {hasLength && (
                          <span className="sr-only">、最大斜度</span>
                        )}
                        {c.maxSlope !== undefined
                          ? `${formatSlope(c.maxSlope)}°`
                          : "—"}
                      </span>
                    )}
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {folded && (
        <label
          htmlFor="course-more"
          className="tlink -mt-1 cursor-pointer self-start text-sm font-semibold text-navy-700 peer-checked:hidden peer-focus-visible:outline peer-focus-visible:outline-2"
        >
          残り{courses.length - SHOWN}本も見る
        </label>
      )}
      {!status && openToday && (
        <p className="rounded-lg bg-mist px-3 py-2 text-xs leading-[1.7] text-sub">
          {openCount
            ? `滑れるコースは、${openCount}です。どのコースが滑れるかは、この表には出していません。`
            : "このサイトでは、今日滑れるコースを確かめられていません。"}
          {statusSource ? (
            <>
              最新の状況は
              <a
                href={statusSource.url}
                target="_blank"
                rel="noopener noreferrer"
                className="tlink font-semibold text-navy-700"
              >
                {statusSource.label}
                <span className="sr-only">（新しいタブで開く）</span>
              </a>
              で確かめてください。
            </>
          ) : (
            "最新の状況は公式のゲレンデ情報で確かめてください。"
          )}
        </p>
      )}
      {status && (
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-sub sm:hidden">
          <span>コース名の左の印：</span>
          {(Object.keys(STATUS) as CourseStatus[]).map((k) => (
            <span key={k} className="inline-flex items-center gap-1">
              <StatusMark value={k} decorative />
              {STATUS[k].label}
            </span>
          ))}
          <span className="inline-flex items-center gap-1">
            <StatusMark decorative />
            公式に記載なし
          </span>
        </p>
      )}
      {status && (
        <p className="text-xs leading-[1.7] text-sub">
          今日の滑走状況は、
          {formatJaDateTime(status.observedAt ?? status.checkedAt)}
          時点の公式発表（
          <a
            href={status.source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="tlink"
          >
            {status.source.label}
            <span className="sr-only">（新しいタブで開く）</span>
          </a>
          ）です。最新の状況は公式で確かめてください。
        </p>
      )}
      <p className="text-xs leading-[1.7] text-sub">
        出典：
        <a
          href={data.source.url}
          target="_blank"
          rel="noopener noreferrer"
          className="tlink"
        >
          {data.source.label}
          <span className="sr-only">（新しいタブで開く）</span>
        </a>
        （{formatJaDate(data.checkedAt)}
        に確認）
        {data.extraSource && (
          <>
            、
            <a
              href={data.extraSource.url}
              target="_blank"
              rel="noopener noreferrer"
              className="tlink"
            >
              {data.extraSource.label}
              <span className="sr-only">（新しいタブで開く）</span>
            </a>
            （{formatJaDate(data.extraSource.checkedAt)}に確認）
          </>
        )}
        。その日に滑れるコースは公式のゲレンデ情報で確かめてください。
      </p>
    </section>
  );
}

function LevelPills({ levels }: { levels: CourseLevel[] }) {
  if (levels.length === 0) return <span className="text-sub">—</span>;
  return (
    <span className="flex flex-wrap gap-x-1 gap-y-0.5">
      {levels.map((l) => (
        <span
          key={l}
          className="inline-flex items-center gap-1 whitespace-nowrap text-xs text-[#4B5563]"
        >
          <span
            aria-hidden="true"
            className="h-2.5 w-2.5 rounded-sm"
            style={{ background: LEVEL[l].color }}
          />
          {LEVEL[l].label}
        </span>
      ))}
    </span>
  );
}

/**
 * 途中で改行しないまとまり（スマホでコース名が折り返すときのため）。
 * 「コース」「ゲレンデ」と、その直前の「ー」で終わるカタカナ語（「ファミリー」など）。
 * 「ー」で終わる語を分けると「ファミリ／ーコース」のように崩れるため、まとめて送る
 */
const NO_BREAK = /((?:[ァ-ヴ]+ー)?(?:コース|ゲレンデ))/;

/** まとめて送る長さの上限（スマホのコース名の列は8文字ほどで折り返す） */
const MAX_GROUP = 8;

/**
 * コース名。「うさぎ早い道のコ／ース」のように語の途中で折り返さないよう、
 * 「コース」「ゲレンデ」をひとまとまりにする（「うさぎ早い道の／コース」「はくのり／ファミリーコース」になる）
 */
function CourseName({ name }: { name: string }) {
  const parts = name
    .split(NO_BREAK)
    .filter((p) => p !== "")
    // まとめると1行（8文字ほど）に収まらない長さなら、「コース」「ゲレンデ」だけをまとめる
    .flatMap((p) =>
      NO_BREAK.test(p) && p.length > MAX_GROUP
        ? p.split(/(コース|ゲレンデ)/).filter((q) => q !== "")
        : [p],
    );
  return (
    <>
      {parts.map((p, i) =>
        NO_BREAK.test(p) ? (
          // 同じ語が1つの名前に2回出ることもあるので、位置をキーに含める
          // biome-ignore lint/suspicious/noArrayIndexKey: 名前を分けた固定の並びで、入れ替わらない
          <span key={`${p}-${i}`} className="whitespace-nowrap">
            {p}
          </span>
        ) : (
          p
        ),
      )}
    </>
  );
}

/** スマホ用の小さな印（○ △ ×）。色だけに頼らないよう記号を入れ、読み上げには言葉を渡す */
function StatusMark({
  value,
  decorative = false,
}: {
  value?: CourseStatus;
  /** 凡例の中など、隣に言葉があるとき（読み上げで二重にならないようにする） */
  decorative?: boolean;
}) {
  const st = value ? STATUS[value] : undefined;
  return (
    <span
      className={`inline-flex size-[18px] shrink-0 items-center justify-center rounded text-[11px] font-bold leading-none ${decorative ? "" : "sm:hidden"} ${st ? st.className : "border border-line text-sub"}`}
    >
      <span aria-hidden="true">{st ? st.mark : "—"}</span>
      {!decorative && (
        <span className="sr-only">
          {st ? `今日は${st.label}` : "今日の状況は公式に記載なし"}
        </span>
      )}
    </span>
  );
}

/** パソコン幅の「今日」の列に出す札（記号＋言葉） */
function StatusPill({ value }: { value?: CourseStatus }) {
  if (!value) return <span className="text-sub">—</span>;
  const st = STATUS[value];
  return (
    <span
      className={`inline-flex items-center gap-1 whitespace-nowrap rounded px-1.5 py-0.5 text-xs font-semibold ${st.className}`}
    >
      <span aria-hidden="true">{st.mark}</span>
      {st.label}
    </span>
  );
}
