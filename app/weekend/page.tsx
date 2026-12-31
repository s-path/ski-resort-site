import type { Metadata } from "next";
import Link from "next/link";
import { GuidePage, ResortList, ResortPager } from "@/components/GuidePage";
import { IconHeading } from "@/components/IconHeading";
import { BulletList, Panel } from "@/components/Panel";
import { DRIVE_MADE_AT, driveFrom, formatMinutes } from "@/lib/drive";
import { isHoliday } from "@/lib/holidays";
import {
  openCoursesAsOf,
  openCoursesFor,
  shortDateTime,
} from "@/lib/open-courses";
import type { OpenCourses } from "@/lib/open-courses-types";
import {
  activeClosure,
  formatShortDate,
  isPostponed,
  type Resort,
  resorts,
  snowValue,
  statusOn,
  weekendDays,
} from "@/lib/resorts";
import { pageMetadata } from "@/lib/seo";
import { formatJaDate, todayInTokyo } from "@/lib/site";

const title =
  "今週末滑れるスキー場【関東から】日帰り・泊まりで行ける所を毎日更新";
const description =
  "今週末（土日と、続く祝日）に営業予定の、関東から行けるスキー場をまとめました。営業状況・オープン予定日・一時休業の公式発表をもとに日付で自動で切り替わり、東京駅から車で行く時間の目安で「日帰りしやすい」「早起きか1泊で」「泊まりで」に分けています。いま滑れるコースの本数とゲレンデ積雪も一緒に見られます。";

export const metadata: Metadata = pageMetadata("/weekend", title, description);

// 週末の日付・オープン予定日・休業情報・滑れるコースの本数が毎日変わるので、1時間ごとに作り直す
export const revalidate = 3600;

/** 日帰りしやすい目安（東京駅から車で、分） */
const DAY_TRIP_MAX = 180;
/** 早起きすれば日帰りもできる目安（東京駅から車で、分） */
const EARLY_MAX = 240;

const WEEKDAYS = ["日", "月", "火", "水", "木", "金", "土"];

function addDays(day: string, n: number): string {
  const d = new Date(`${day}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

/** 「1/2（土）」 */
function dayLabel(day: string): string {
  const dow = new Date(`${day}T00:00:00Z`).getUTCDay();
  return `${formatShortDate(day)}（${WEEKDAYS[dow]}）`;
}

/**
 * 今週末の日付。今日が土日祝ならその日から、平日なら次の土曜から、続けて休みの日（祝日の金曜・月曜を含む）を並べる。
 * 日曜に見ると、終わった土曜は入れない
 */
function weekendSpan(today: string): string[] {
  let start = isHoliday(today) ? today : weekendDays(today)[0];
  while (addDays(start, -1) > today && isHoliday(addDays(start, -1))) {
    start = addDays(start, -1);
  }
  const days = [start];
  while (isHoliday(addDays(days[days.length - 1], 1))) {
    days.push(addDays(days[days.length - 1], 1));
  }
  return days;
}

type Row = {
  resort: Resort;
  minutes?: number;
  /** 週末のうち営業予定の日 */
  openDays: string[];
  courses?: OpenCourses;
};

function weekendRows(days: string[], today: string): Row[] {
  return resorts
    .flatMap((r) => {
      const openDays = days.filter((d) => statusOn(r, d) === "open");
      if (openDays.length === 0) return [];
      return [
        {
          resort: r,
          minutes: driveFrom(r, "tokyo")?.minutes,
          openDays,
          courses: openCoursesFor(r, today),
        },
      ];
    })
    .sort(
      (a, b) =>
        (a.minutes ?? 9999) - (b.minutes ?? 9999) ||
        a.resort.name.localeCompare(b.resort.name, "ja"),
    );
}

export default function WeekendPage() {
  const today = todayInTokyo();
  const days = weekendSpan(today);
  const isLong = days.length >= 3;
  const span = days.map(dayLabel).join("・");
  const rows = weekendRows(days, today);
  const byId = new Map(rows.map((x) => [x.resort.id, x]));

  const near = rows.filter(
    (x) => x.minutes !== undefined && x.minutes <= DAY_TRIP_MAX,
  );
  const early = rows.filter(
    (x) =>
      x.minutes !== undefined &&
      x.minutes > DAY_TRIP_MAX &&
      x.minutes <= EARLY_MAX,
  );
  const far = rows.filter(
    (x) => x.minutes === undefined || x.minutes > EARLY_MAX,
  );
  /** 週末の途中でオープンする予定の所（初日は滑れるコースが少ないことが多い） */
  const opening = rows.filter(
    (x) =>
      x.resort.status !== "open" &&
      x.resort.openingDate !== undefined &&
      days.includes(x.resort.openingDate),
  );
  /** 週末のうち一部の日だけ営業予定の所（休業・オープン日の都合） */
  const someDays = rows.filter((x) => x.openDays.length < days.length);
  /** 日帰り圏で、いま滑れるコースが多い順（公式発表がある所だけ） */
  const nearMost = near
    .filter((x): x is Row & { courses: OpenCourses } => x.courses !== undefined)
    .sort((a, b) => b.courses.open - a.courses.open)
    .slice(0, 5);
  const postponed = resorts.filter((r) => isPostponed(r)).length;
  const pausedNow = resorts.filter((r) => r.status === "paused").length;
  const nearest = near[0];

  const note = (r: Resort) => {
    const x = byId.get(r.id);
    if (!x) return null;
    const parts: string[] = [];
    if (x.resort.status !== "open" && x.resort.openingDate) {
      parts.push(`${formatShortDate(x.resort.openingDate)}にオープン予定`);
    }
    if (x.openDays.length < days.length) {
      const closed = days.filter((d) => !x.openDays.includes(d));
      const reason = closed
        .map((d) => activeClosure(r.id, d)?.reason)
        .find(Boolean);
      parts.push(
        `${x.openDays.map(dayLabel).join("・")}のみ営業予定${reason ? `（ほかの日は${reason}で休業）` : ""}`,
      );
    }
    if (x.courses) {
      parts.push(
        `滑れるコース ${x.courses.open}/${x.courses.total}本（${openCoursesAsOf(x.courses)}）`,
      );
    }
    if (r.snow) {
      parts.push(
        `ゲレンデ積雪 ${snowValue(r.snow)}（${shortDateTime(r.snow.checkedAt)}確認）`,
      );
    }
    return (
      <span className="flex flex-col gap-0.5">
        <span className="font-bold text-navy-950">
          {x.minutes !== undefined
            ? `東京駅から車で約${formatMinutes(x.minutes)}`
            : "車の所要時間は確認中"}
        </span>
        {parts.length > 0 && <span>{parts.join(" ／ ")}</span>}
      </span>
    );
  };

  return (
    <GuidePage
      path="/weekend"
      title={title}
      lead={`${isLong ? "この連休" : "今週末"}（${span}）に営業予定の、関東から行けるスキー場は${rows.length}か所です。東京駅から車で3時間以内の${near.length}か所は日帰りしやすく${nearest?.minutes !== undefined ? `（いちばん近いのは${nearest.resort.name}・約${formatMinutes(nearest.minutes)}）` : ""}、3〜4時間の${early.length}か所は早起きするか1泊、4時間を超える${far.length}か所は泊まりで行くと楽です。営業状況・オープン予定日・一時休業は各スキー場の公式発表をもとに、日付が変わると自動で切り替わります。雪や雨で直前に変わることがあるので、出かける前日に公式サイトも確かめてください。`}
      items={rows.map((x) => x.resort)}
      prefFilter
    >
      {nearMost.length > 0 && (
        <section className="flex flex-col gap-4" aria-labelledby="most-heading">
          <IconHeading
            icon="data"
            id="most-heading"
            count={`${nearMost.length}か所`}
          >
            日帰り圏で、いま滑れるコースが多いスキー場
          </IconHeading>
          <p className="text-sm leading-[1.8] text-[#4B5563]">
            東京駅から車で3時間以内のスキー場のうち、公式発表で滑れるコースの本数がわかる所を、本数が多い順に並べました。本数は今日か昨日の発表で、週末までに増えたり減ったりします。ほかのスキー場も含めた順位は
            <Link href="/open-courses" className="tlink font-semibold">
              滑れるコースが多いスキー場
            </Link>
            で見られます。
          </p>
          <ResortList items={nearMost.map((x) => x.resort)} note={note} />
        </section>
      )}

      <section className="flex flex-col gap-4" aria-labelledby="near-heading">
        <IconHeading icon="car" id="near-heading" count={`${near.length}か所`}>
          日帰りしやすい（東京駅から車で3時間以内）
        </IconHeading>
        <p className="text-sm leading-[1.8] text-[#4B5563]">
          東京駅から近い順です。時間は渋滞や雪道を含まない目安なので、週末の朝の下りと夕方の上りは1〜2時間ほど余裕をみてください。山梨・埼玉など雪の少ない地域のスキー場は人工雪が中心の所が多く、滑れるコースが少なめのことがあります。
        </p>
        {near.length > 0 ? (
          <ResortList items={near.map((x) => x.resort)} note={note} />
        ) : (
          <p className="text-sm text-sub">
            東京駅から車で3時間以内で、週末に営業予定のスキー場はありません。
          </p>
        )}
      </section>

      {early.length > 0 && (
        <section
          className="flex flex-col gap-4"
          aria-labelledby="early-heading"
        >
          <IconHeading
            icon="clock"
            id="early-heading"
            count={`${early.length}か所`}
          >
            早起きするか1泊で（東京駅から車で3〜4時間）
          </IconHeading>
          <p className="text-sm leading-[1.8] text-[#4B5563]">
            湯沢・苗場・草津・菅平などがこの距離です。日帰りなら朝5時ごろに出ると、リフトが動き始めるころに着けます。土曜に泊まって日曜も滑ると、帰りの渋滞を避ける時間の余裕もできます。
          </p>
          <ResortPager items={early.map((x) => x.resort)} note={note} />
        </section>
      )}

      {far.length > 0 && (
        <section className="flex flex-col gap-4" aria-labelledby="far-heading">
          <IconHeading
            icon="hotel"
            id="far-heading"
            count={`${far.length}か所`}
          >
            泊まりで行きたい（東京駅から車で4時間超）
          </IconHeading>
          <p className="text-sm leading-[1.8] text-[#4B5563]">
            白馬・志賀高原などの雪の多いエリアです。週末に行くなら金曜の夜に出るか、1泊2日で。新幹線と駅からのバスで行ける所も多いので、
            <Link href="/train" className="tlink font-semibold">
              電車で行けるスキー場
            </Link>
            も見てみてください。
          </p>
          <ResortPager items={far.map((x) => x.resort)} note={note} />
        </section>
      )}

      {(opening.length > 0 || someDays.length > 0) && (
        <Panel
          icon="calendar"
          title="週末の途中で始まる・一部の日だけのスキー場"
        >
          <BulletList>
            {opening.map((x) => (
              <li key={`open-${x.resort.id}`}>
                <Link
                  href={`/resorts/${x.resort.id}`}
                  className="tlink font-semibold"
                >
                  {x.resort.name}
                </Link>
                は{dayLabel(x.resort.openingDate as string)}
                にオープン予定です。オープンの初日は滑れるコースが少ないことが多く、雪の量で延期になることもあります。
              </li>
            ))}
            {someDays
              .filter((x) => !opening.includes(x))
              .map((x) => (
                <li key={`some-${x.resort.id}`}>
                  <Link
                    href={`/resorts/${x.resort.id}`}
                    className="tlink font-semibold"
                  >
                    {x.resort.name}
                  </Link>
                  は{x.openDays.map(dayLabel).join("・")}
                  だけ営業予定です。
                </li>
              ))}
          </BulletList>
        </Panel>
      )}

      {(postponed > 0 || pausedNow > 0) && (
        <Panel icon="clock" title="この一覧に入っていないスキー場">
          <p className="text-sm leading-[1.8]">
            {postponed > 0 &&
              `オープンが延期または未定で、新しい日がまだ出ていないスキー場が${postponed}か所あります。`}
            {pausedNow > 0 &&
              `雨や雪不足などで一時休業中のスキー場が${pausedNow}か所あります。`}
            再開やオープンの日が公式に出ると、この一覧に自動で入ります。最新の状況は
            <Link href="/postponed" className="tlink font-semibold">
              オープン延期・一時休業中のスキー場
            </Link>
            で確かめられます。
          </p>
        </Panel>
      )}

      <Panel icon="sparkle" title="週末に出かけるときのコツ" tone="mist">
        <BulletList>
          <li>
            週末は平日よりリフト券が高いスキー場があります。土日祝の料金は
            <Link href="/tickets" className="tlink font-semibold">
              リフト券の料金比較
            </Link>
            、交通費やレンタルも合わせた金額は
            <Link href="/cost" className="tlink font-semibold">
              1日の費用
            </Link>
            で比べられます。
          </li>
          <li>
            関越道・上信越道・中央道・東北道は、土曜の朝の下りと日曜の夕方の上りが混みます。帰りは15時ごろまでに滑り終えるか、温泉や夕食で時間をずらすと楽です。高速道路の休日割引は、年末年始や大型連休など対象にならない日もあります。
          </li>
          <li>
            「営業中」でも、雪が少ない時期は一部のコースだけのことがあります。前日の夕方か当日の朝に、公式サイトのゲレンデ情報で滑れるコースとリフトを確かめてください。
          </li>
          <li>
            雪道を走るので、スタッドレスタイヤかチェーンは必ず用意してください。雪道の運転が不安なら
            <Link href="/near-ic" className="tlink font-semibold">
              高速ICから近いスキー場
            </Link>
            から選ぶと、山道を走る時間が短くなります。
          </li>
          <li>
            レンタル・スクールは週末に予約が集中します。
            <Link href="/rental" className="tlink font-semibold">
              レンタル料金の比較
            </Link>
            や
            <Link href="/school" className="tlink font-semibold">
              スクールの特集
            </Link>
            を見て、早めに予約しておきましょう。
          </li>
        </BulletList>
      </Panel>

      <p className="text-xs leading-[1.8] text-sub">
        車の所要時間は、東京駅から渋滞なしで走ったときの目安です（
        {formatJaDate(DRIVE_MADE_AT)}
        に地図をもとに計算）。営業状況・オープン予定日・一時休業・滑れるコースの本数・ゲレンデ積雪は各スキー場の公式サイトで確かめた情報で、各スキー場のページに出典を載せています。滑れるコースの本数は今日か昨日、ゲレンデ積雪は3日以内に確かめたものだけを出しています。
      </p>
    </GuidePage>
  );
}
