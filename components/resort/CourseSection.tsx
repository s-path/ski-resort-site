import { IconHeading } from "@/components/IconHeading";
import { LEVELS } from "@/components/LevelBar";
import type { Course, CourseLevel, ResortCourses } from "@/lib/course-types";
import { formatJaDate } from "@/lib/site";
import { card } from "./styles";

const LEVEL: Record<CourseLevel, { label: string; color: string }> =
  Object.fromEntries(
    LEVELS.map((l) => [l.key, { label: l.label, color: l.color }]),
  ) as Record<CourseLevel, { label: string; color: string }>;

/** 最初に出すコースの数。これより2本以上多いときだけ、残りを折りたたむ */
const SHOWN = 10;

/** 小数のある斜度（苗場の 13.4° など）は小数1桁にそろえる */
const formatSlope = (deg: number) =>
  Number.isInteger(deg) ? String(deg) : deg.toFixed(1);

const levelsOf = (c: Course): CourseLevel[] =>
  c.level === undefined ? [] : Array.isArray(c.level) ? c.level : [c.level];

/** コース一覧：コース名・レベル・滑走距離・最大斜度（公式に載っている項目だけ列を出す） */
export function CourseSection({ data }: { data?: ResortCourses }) {
  if (!data || data.courses.length === 0) return null;
  const { courses } = data;
  const hasLevel = courses.some((c) => c.level !== undefined);
  const hasLength = courses.some((c) => c.length !== undefined);
  const hasSlope = courses.some((c) => c.maxSlope !== undefined);
  const folded = courses.length > SHOWN + 2;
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
        <table className="w-full text-sm">
          <thead className="bg-[#F8FAFC] text-left text-xs text-sub">
            <tr>
              <th scope="col" className="px-4 py-2.5 font-medium">
                コース名
              </th>
              {hasLevel && (
                <th scope="col" className="px-3 py-2.5 font-medium">
                  レベル
                </th>
              )}
              {hasLength && (
                <th
                  scope="col"
                  className="whitespace-nowrap px-3 py-2.5 text-right font-medium"
                >
                  長さ
                </th>
              )}
              {hasSlope && (
                <th
                  scope="col"
                  className="whitespace-nowrap px-4 py-2.5 text-right font-medium"
                >
                  最大斜度
                </th>
              )}
            </tr>
          </thead>
          <tbody>
            {courses.map((c, i) => (
              <tr
                // コース名は1つのスキー場の中で重ならないようにデータを書く（上部・下部などは名前に含める）
                key={c.name}
                className={`border-t border-line ${folded && i >= SHOWN ? "more" : ""}`}
              >
                <th scope="row" className="px-4 py-2.5 text-left font-semibold">
                  {c.name}
                </th>
                {hasLevel && (
                  <td className="px-3 py-2.5">
                    <LevelPills levels={levelsOf(c)} />
                  </td>
                )}
                {hasLength && (
                  <td className="whitespace-nowrap px-3 py-2.5 text-right tabular-nums">
                    {c.length !== undefined
                      ? `${c.length.toLocaleString("ja-JP")} m`
                      : "—"}
                  </td>
                )}
                {hasSlope && (
                  <td className="whitespace-nowrap px-4 py-2.5 text-right tabular-nums">
                    {c.maxSlope !== undefined
                      ? `${formatSlope(c.maxSlope)}°`
                      : "—"}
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
        に確認）。その日に滑れるコースは公式のゲレンデ情報で確かめてください。
      </p>
    </section>
  );
}

function LevelPills({ levels }: { levels: CourseLevel[] }) {
  if (levels.length === 0) return <span className="text-sub">—</span>;
  return (
    <span className="flex flex-wrap gap-1">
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
