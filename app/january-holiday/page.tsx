import type { Metadata } from "next";
import Link from "next/link";
import { GuidePage, ResortList } from "@/components/GuidePage";
import { IconHeading } from "@/components/IconHeading";
import { BulletList, Panel } from "@/components/Panel";
import { StayAreaLinks } from "@/components/StayAreaLinks";
import { DRIVE_MADE_AT, driveFrom, formatMinutes } from "@/lib/drive";
import { NIGHT, type NightInfo } from "@/lib/night";
import { isPostponed, type Resort, resorts, statusOn } from "@/lib/resorts";
import { seasonSuffix } from "@/lib/season";
import { pageMetadata } from "@/lib/seo";
import { formatJaDate } from "@/lib/site";

const title =
  "1月の3連休に滑れるスキー場【2027年1/9〜11】関東から日帰り・泊まりで";
const description =
  "2027年1月9日（土）〜11日（月・成人の日）の3連休に滑れる、関東から行けるスキー場をまとめました。営業中・連休までにオープン予定のスキー場を、東京駅から車で行く時間の目安で「日帰りしやすい」「泊まりで行きたい」に分け、連休中にナイターがあるスキー場も載せています。";

export const metadata: Metadata = pageMetadata(
  "/january-holiday",
  title,
  description,
);

// オープン予定日を過ぎたら「営業中」に切り替わるよう、6時間ごとに作り直す
export const revalidate = 21600;

/** 3連休の3日間（土・日・月の成人の日） */
const HOLIDAYS = ["2027-01-09", "2027-01-10", "2027-01-11"] as const;
/** 日帰りしやすい目安（東京駅から車で、分） */
const DAY_TRIP_MAX = 180;

type Row = { resort: Resort; minutes?: number };

/** 3連休のどれかの日に営業予定（いまの営業状況・オープン予定日・休業情報から判定）。東京駅から近い順 */
function holidayRows(): Row[] {
  return resorts
    .filter((r) => HOLIDAYS.some((d) => statusOn(r, d) === "open"))
    .map((r) => ({ resort: r, minutes: driveFrom(r, "tokyo")?.minutes }))
    .sort(
      (a, b) =>
        (a.minutes ?? 9999) - (b.minutes ?? 9999) ||
        a.resort.name.localeCompare(b.resort.name, "ja"),
    );
}

/** ナイターの期間（「12/18〜3/27」など）の始まりが連休の最終日までか。「シーズン中」は含める。日付が読めないものは入れない */
function nightCoversHolidays(n: NightInfo): boolean {
  if (n.period.startsWith("シーズン中")) return true;
  const m = n.period.match(/^(\d{1,2})\/(\d{1,2})/);
  if (!m) return false;
  const month = Number(m[1]);
  const year = month >= 7 ? 2026 : 2027;
  const start = `${year}-${String(month).padStart(2, "0")}-${String(Number(m[2])).padStart(2, "0")}`;
  return start <= HOLIDAYS[HOLIDAYS.length - 1];
}

function driveNote(rows: Row[]) {
  const byId = new Map(rows.map((x) => [x.resort.id, x]));
  return (r: Resort) => {
    const m = byId.get(r.id)?.minutes;
    return (
      <span className="font-bold text-navy-950">
        {m !== undefined
          ? `東京駅から車で約${formatMinutes(m)}`
          : "車の所要時間は確認中"}
      </span>
    );
  };
}

export default function JanuaryHolidayPage() {
  const rows = holidayRows();
  const near = rows.filter(
    (x) => x.minutes !== undefined && x.minutes <= DAY_TRIP_MAX,
  );
  const far = rows.filter(
    (x) => x.minutes === undefined || x.minutes > DAY_TRIP_MAX,
  );
  const openNow = rows.filter((x) => x.resort.status === "open").length;
  const listedIds = new Set(rows.map((x) => x.resort.id));
  const postponed = resorts.filter((r) => isPostponed(r)).length;
  const nights = NIGHT.filter(
    (n) => listedIds.has(n.id) && nightCoversHolidays(n),
  ).flatMap((n) => {
    const r = rows.find((x) => x.resort.id === n.id)?.resort;
    return r ? [{ n, r }] : [];
  });
  const nightById = new Map(nights.map(({ n, r }) => [r.id, n]));
  const nearest = near[0];

  return (
    <GuidePage
      path="/january-holiday"
      title={title}
      lead={`2027年1月9日（土）〜11日（月・成人の日）の3連休に滑れる見込みの、関東から行けるスキー場${rows.length}か所をまとめました。いま営業中なのが${openNow}か所、残りは連休までにオープン予定（またはオープンを確認中）のスキー場です。東京駅から車で3時間以内の${near.length}か所は日帰りしやすく${nearest?.minutes !== undefined ? `（いちばん近いのは${nearest.resort.name}・約${formatMinutes(nearest.minutes)}）` : ""}、それより遠いスキー場は1泊して2日滑ると移動の疲れが減ります。オープン日や休業はいまの公式発表をもとに、日付が変わると自動で切り替わります。オープン予定のスキー場は、雪の量によって延期になることがあります。`}
      items={rows.map((x) => x.resort)}
      prefFilter
    >
      <section className="flex flex-col gap-4" aria-labelledby="near-heading">
        <IconHeading icon="car" id="near-heading" count={`${near.length}か所`}>
          日帰りしやすい（東京駅から車で3時間以内）
        </IconHeading>
        <p className="text-sm leading-[1.8] text-[#4B5563]">
          3連休のうち1日だけ滑る、という人向けです。連休の中日（1/10）に行くと、最終日の帰りの渋滞を避けられます。時間は渋滞や雪道を含まない目安なので、朝夕は1〜2時間ほど余裕をみてください。
        </p>
        <ResortList items={near.map((x) => x.resort)} note={driveNote(near)} />
      </section>

      <section className="flex flex-col gap-4" aria-labelledby="far-heading">
        <IconHeading
          icon="calendar"
          id="far-heading"
          count={`${far.length}か所`}
        >
          泊まりで行きたい（東京駅から車で3時間超）
        </IconHeading>
        <p className="text-sm leading-[1.8] text-[#4B5563]">
          白馬・志賀高原・妙高などの大きなスキー場は、3連休なら1泊2日や2泊3日で行けます。連休は宿が早く埋まるので、行き先が決まったら早めに予約しておきましょう。
        </p>
        <ResortList items={far.map((x) => x.resort)} note={driveNote(far)} />
      </section>

      <StayAreaLinks
        id="holiday-stay-heading"
        title="3連休に泊まるエリアの宿を探す"
        lead="上の「泊まりで行きたい」スキー場があるエリアです。3連休は宿が早く埋まるので、行き先を決める前に空きだけでも見ておくと安心です。"
        resorts={far.map((x) => x.resort)}
        rowLabel="このエリア"
        max={10}
      />

      {nights.length > 0 && (
        <section
          className="flex flex-col gap-4"
          aria-labelledby="night-heading"
        >
          <IconHeading
            icon="moon"
            id="night-heading"
            count={`${nights.length}か所`}
          >
            連休中にナイター期間に入っているスキー場
          </IconHeading>
          <p className="text-sm leading-[1.8] text-[#4B5563]">
            ナイターは曜日や日にちを決めて営業するスキー場が多く、3日間すべてで滑れるとは限りません。1/9は土曜、1/10は日曜（祝日の前日）、1/11は祝日です。下の営業日を見て、行く日にナイターがあるか確かめてください。
          </p>
          <ResortList
            items={nights.map(({ r }) => r)}
            compact
            note={(r: Resort) => {
              const n = nightById.get(r.id);
              return n
                ? `ナイター：${n.days} ${n.hours}${seasonSuffix(n.season)}`
                : null;
            }}
          />
        </section>
      )}

      {postponed > 0 && (
        <Panel icon="clock" title="オープン延期中のスキー場について">
          <p className="text-sm leading-[1.8]">
            オープンが延期または未定で、新しい日がまだ出ていないスキー場が
            {postponed}
            か所あります。連休までにオープンする可能性もありますが、日にちが決まっていないので、この一覧には入れていません。最新の状況は
            <Link href="/postponed" className="tlink font-semibold">
              オープン延期・一時休業中のスキー場
            </Link>
            で確かめられます。
          </p>
        </Panel>
      )}

      <Panel icon="sparkle" title="3連休に出かけるときのコツ" tone="mist">
        <BulletList>
          <li>
            3連休は年末年始と並んで混む時期です。リフトの待ち時間を短くするなら、朝いちばんに着くか、お昼どきをずらして滑りましょう。
          </li>
          <li>
            最終日の1/11（月・成人の日）の午後は、関越道・上信越道・東北道などの上りが混みやすくなります。早めに切り上げるか、出発の前に道路会社の渋滞予測を見ておくと安心です。
          </li>
          <li>
            この3連休（1/9〜11）は、高速道路の休日割引（3割引）がありません。このサイトの「土日祝の高速代」は割引ありの目安なので、それより高くなります。
          </li>
          <li>
            レンタルやスクールは連休に予約が集中します。
            <Link href="/rental" className="tlink font-semibold">
              レンタル料金の比較
            </Link>
            や
            <Link href="/school" className="tlink font-semibold">
              スクールの特集
            </Link>
            を見て、早めに予約しておきましょう。
          </li>
          <li>
            雪不足の年は、営業中でも一部のコースしか滑れないことがあります。出かける前日に、公式サイトのゲレンデ情報でオープンしているコースを確かめてください。
          </li>
        </BulletList>
      </Panel>

      <p className="text-xs leading-[1.8] text-sub">
        車の所要時間は、東京駅から渋滞なしで走ったときの目安です（
        {formatJaDate(DRIVE_MADE_AT)}
        に地図をもとに計算）。営業状況・オープン予定日・ナイターは各スキー場の公式サイトで確かめた情報で、各スキー場のページに出典を載せています。
      </p>
    </GuidePage>
  );
}
