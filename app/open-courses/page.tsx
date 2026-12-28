import type { Metadata } from "next";
import Link from "next/link";
import { ExternalIcon } from "@/components/Badges";
import { GuidePage } from "@/components/GuidePage";
import {
  OpenCourseRanking,
  type RankingItem,
} from "@/components/OpenCourseRanking";
import { BulletList, Panel } from "@/components/Panel";
import { driveFrom, formatMinutes } from "@/lib/drive";
import {
  type OpenCoursesRow,
  openCoursesMissing,
  openCoursesRows,
  openCoursesSources,
  shigaTotal,
} from "@/lib/open-courses";
import { formatShortDate, resorts } from "@/lib/resorts";
import { pageMetadata } from "@/lib/seo";
import { todayInTokyo } from "@/lib/site";

const BASE_TITLE = "滑れるコースが多いスキー場ランキング";

// 日付が変わったら前の日の値の出し方が変わるので、1時間ごとに作り直す
export const revalidate = 3600;

/** "2026-12-28T07:00" → "12/28 7:00"、"2026-12-28" → "12/28" */
function shortDateTime(iso: string) {
  const [date, time] = iso.split("T");
  if (!time) return formatShortDate(date);
  const [h, min] = time.split(":");
  return `${formatShortDate(date)} ${Number(h)}:${min}`;
}

const dayOf = (x: OpenCoursesRow) => x.courses.asOf.slice(0, 10);

/** 載せている値のうち最も新しい日。値がなければ undefined */
const newestDay = (rows: OpenCoursesRow[]) => rows.map(dayOf).sort().at(-1);

/**
 * 見出し。「今日」「いま」とは書かず、必ず値の日付を入れる
 * （検索結果やキャッシュに前の日のページが残っても、いつの値かが分かるように）
 */
function titleFor(newest?: string) {
  return newest ? `${BASE_TITLE}【${formatShortDate(newest)}】` : BASE_TITLE;
}

export function generateMetadata(): Metadata {
  const rows = openCoursesRows(todayInTokyo());
  const newest = newestDay(rows);
  const top = rows[0];
  const description =
    newest && top
      ? `関東から行けるスキー場を、滑れるコースの本数が多い順に並べました。${formatShortDate(dayOf(top))}の公式発表では、${top.resort.name}が${top.courses.open}本でいちばん多く滑れます。全コースのうち開いている割合、リフトの数、東京からの車の時間も比べられます。`
      : "関東から行けるスキー場を、公式サイトが発表した滑れるコースの本数が多い順に並べるページです。雪が少ない時期のスキー場選びに。";
  return pageMetadata("/open-courses", titleFor(newest), description);
}

function toItem(x: OpenCoursesRow, newest?: string): RankingItem {
  const { resort: r, courses: c } = x;
  const tokyo = driveFrom(r, "tokyo");
  const date = shortDateTime(c.asOf);
  const lifts =
    c.liftsOpen === undefined
      ? undefined
      : c.liftsTotal === undefined
        ? `リフト${c.liftsOpen}基`
        : `リフト${c.liftsOpen}/${c.liftsTotal}基`;
  return {
    id: r.id,
    name: r.name,
    prefecture: r.prefecture,
    areaLabel: r.areaLabel,
    open: c.open,
    total: c.total,
    notes: [
      c.partial ? `うち${c.partial}本は一部だけ` : undefined,
      c.note,
    ].filter((s): s is string => s !== undefined),
    asOf: c.undated
      ? `${date}に確認（コース表に日付なし）`
      : c.asOf.includes("T")
        ? `${date} の発表`
        : `${date}の発表`,
    olderDay:
      dayOf(x) === newest ? undefined : formatShortDate(c.asOf.slice(0, 10)),
    details: [
      lifts,
      tokyo && `東京駅から車で約${formatMinutes(tokyo.minutes)}`,
    ].filter((s): s is string => Boolean(s)),
    source: c.source,
  };
}

function leadFor(rows: OpenCoursesRow[], openTotal: number, newest?: string) {
  const top = rows[0];
  if (!top || !newest)
    return "各スキー場の公式サイトが発表している、滑れるコースの本数を多い順に並べるページです。まだ新しい本数を確かめられていないので、順位は出していません。下のリンクから、各スキー場の公式の発表を見られます。";
  const max = top.courses.open;
  const tops = rows.filter((x) => x.courses.open === max);
  const older = rows.filter((x) => dayOf(x) !== newest).length;
  const ten = rows.filter((x) => x.courses.open >= 10).length;
  return [
    `営業中のスキー場${openTotal}か所のうち、公式サイトで本数を確かめられた${rows.length}か所を、滑れるコースが多い順に並べました。`,
    `${formatShortDate(newest)}の公式発表の値です${older > 0 ? `（${older}か所はその前の日の値で、行に日付を付けています）` : ""}。`,
    `いちばん多いのは${tops.map((x) => x.resort.name).join("・")}の${max}本${ten > 0 ? `、10本以上滑れるのは${ten}か所` : ""}です。`,
  ].join("");
}

const strong = "font-semibold text-navy-950";

export default function OpenCoursesPage() {
  const today = todayInTokyo();
  const rows = openCoursesRows(today);
  const newest = newestDay(rows);
  const openTotal = resorts.filter((r) => r.status === "open").length;
  const missing = openCoursesMissing(today);
  const shiga = shigaTotal(today);
  return (
    <GuidePage
      path="/open-courses"
      title={titleFor(newest)}
      lead={leadFor(rows, openTotal, newest)}
      items={rows.map((x) => x.resort)}
      prefFilter={rows.length > 0}
      note={
        <>
          {newest && (
            <>
              <time dateTime={newest}>{formatShortDate(newest)}</time>
              時点の公式発表。
            </>
          )}
          滑れるコースは天気や雪で日中にも変わるので、出かける前に各スキー場の公式サイトで確認してください。
        </>
      }
    >
      {rows.length > 0 ? (
        <OpenCourseRanking items={rows.map((x) => toItem(x, newest))} />
      ) : (
        <Panel icon="mountain" title="公式サイトで滑れるコースを確かめる">
          <ul className="grid gap-x-6 gap-y-2 text-sm sm:grid-cols-2">
            {openCoursesSources().map(({ resort, courses }) => (
              <li key={resort.id}>
                <a
                  href={courses.source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tlink inline-flex items-center gap-1 font-semibold text-navy-700"
                >
                  {resort.name}
                  <ExternalIcon />
                  <span className="sr-only">
                    の公式サイト（新しいタブで開く）
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Panel>
      )}

      {shiga && (
        <Panel
          icon="layers"
          title={`志賀高原は、全体で見ると${shiga.open}本`}
          tone="mist"
        >
          <p className="text-sm leading-[1.8] text-[#4B5563]">
            志賀高原は共通リフト券のあるエリアなので、全エリアのコースを合わせると{" "}
            {formatShortDate(shiga.asOf.slice(0, 10))}は{shiga.total}本中
            {shiga.open}本が滑れます
            {shiga.partial ? `（うち${shiga.partial}本は一部だけ）` : ""}
            。上の順位では、エリアごとに分けて数えています。
            <a
              href={shiga.source.url}
              target="_blank"
              rel="noopener noreferrer"
              className="tlink ml-1 inline-flex items-center gap-1 text-xs font-semibold text-navy-700"
            >
              出典：{shiga.source.label}
              <ExternalIcon />
              <span className="sr-only">（新しいタブで開く）</span>
            </a>
          </p>
        </Panel>
      )}

      <Panel icon="sparkle" title="本数の数え方">
        <BulletList>
          <li>
            公式サイトが「20/29」のように本数を出しているときは、その数をそのまま使っています。なければ、公式のコース表で「滑走可」のコースを数えています。
          </li>
          <li>
            一部だけ滑れるコースも1本に数え、その数を書き添えています。キッズパーク・そり・スノーパークや、早朝とナイターだけの欄は数えていません（公式の本数に含まれているときは、公式の数のままです）。
          </li>
          <li>
            コースの分け方はスキー場ごとに違います。本数は広さそのものではなく、選べる斜面の多さの目安です。小さめのスキー場は、開いている割合の順でも見てください。
          </li>
          <li>
            「コース表に日付なし」は、公式の表に更新日がなく、同じ公式サイトのその日の表示と食い違わないことを確かめた所です。
          </li>
          <li>
            朝の確認が済むまでは、前の日の値を日付つきで出します。それより古い値は出しません。
          </li>
        </BulletList>
      </Panel>

      {rows.length > 0 && missing.groups.length + missing.rest.length > 0 && (
        <Panel icon="search" title="順位に入っていない営業中のスキー場">
          <p className="text-sm leading-[1.8] text-[#4B5563]">
            {missing.checkedAt &&
              `${formatShortDate(missing.checkedAt)}に確かめたときの結果です。`}
            本数を公式サイトで確かめられなかった所は、推測の数を入れずに理由を出しています。
          </p>
          <dl className="flex flex-col gap-3 text-sm leading-[1.8]">
            {missing.groups.map((g) => (
              <div key={g.reason}>
                <dt className={strong}>{g.label}</dt>
                <dd className="text-[#4B5563]">
                  {g.items.map((r) => r.name).join("、")}
                </dd>
              </div>
            ))}
            {missing.rest.length > 0 && (
              <div>
                <dt className={strong}>まだ本数を確かめていない</dt>
                <dd className="text-[#4B5563]">
                  {missing.rest.map((r) => r.name).join("、")}
                </dd>
              </div>
            )}
          </dl>
        </Panel>
      )}

      <p className="text-sm leading-[1.8] text-[#4B5563]">
        全コースが開いたときの広さで選ぶなら
        <Link href="/course-count" className="tlink font-semibold">
          コースが多いスキー場
        </Link>
        、雪の量で選ぶなら
        <Link href="/snow-depth" className="tlink font-semibold">
          積雪が多いスキー場
        </Link>
        、営業中のスキー場の一覧は
        <Link href="/open-status" className="tlink font-semibold">
          いまのオープン状況
        </Link>
        をどうぞ。
      </p>
    </GuidePage>
  );
}
