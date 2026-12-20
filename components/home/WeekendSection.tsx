import Link from "next/link";
import { Chevron } from "@/components/Chevron";
import { prefColor } from "@/lib/prefectures";
import {
  AREA_GROUPS,
  formatShortDate,
  openThisWeekend,
  type Resort,
  resorts,
  statusOn,
  weekendDays,
} from "@/lib/resorts";
import { todayInTokyo } from "@/lib/site";
import { SectionHeading } from "./SectionHeading";

/** 名前の横に付けるラベル（土日とも営業中のものには付けない） */
type Tag = { text: string; bg: string; fg: string };
const NEW_TAG = { bg: "#FEF9C3", fg: "#713F12" };
const SUN_TAG = { bg: "#DBEAFE", fg: "#1E3A8A" };

/** 前の日（YYYY-MM-DD） */
function dayBefore(day: string): string {
  const d = new Date(`${day}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() - 1);
  return d.toISOString().slice(0, 10);
}

function tagOf(r: Resort, today: string, sat: string, sun: string): Tag | null {
  if (statusOn(r, sat) !== "open")
    return { text: `${formatShortDate(sun)}のみ`, ...SUN_TAG };
  if (statusOn(r, today) === "open") {
    // 週末の当日にオープン・再開したところは、昨日までと違うことが分かるように札を付ける
    if (today < sat || statusOn(r, dayBefore(today)) === "open") return null;
    return r.openingDate === today
      ? { text: "本日OPEN", ...NEW_TAG }
      : { text: "本日再開", ...NEW_TAG };
  }
  // 今は滑れず、週末までに始まる：オープン前ならオープン日、休業中なら再開
  if (r.openingDate && r.openingDate > today)
    return { text: `${formatShortDate(r.openingDate)} OPEN`, ...NEW_TAG };
  return { text: "再開", ...NEW_TAG };
}

/** 今週の月曜の前の日（先週の日曜）。この日に滑れなかった所が「今週から滑れるようになった所」 */
function lastSunday(sat: string): string {
  const d = new Date(`${sat}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() - 6);
  return d.toISOString().slice(0, 10);
}

/** 今週（月曜〜）に入ってから滑れるようになったスキー場か（オープン・再開のどちらも） */
function isNewThisWeek(r: Resort, sat: string): boolean {
  return statusOn(r, lastSunday(sat)) !== "open";
}

/** チップの左上に付ける「NEW」の丸 */
const NEW_DOT = "#EF4444";

/** スマホで短く見せる名前（「〜スキー場」などを省く。正式名はリンク先にある） */
function shortName(name: string): string {
  return name.replace(/(スキー場|スキーリゾート|スノーリゾート)$/, "");
}

/** スマホの2列で、名前とラベルが半分の幅（約165px）に収まらなければ1行を使う */
function isWide(name: string, tag: Tag | null): boolean {
  // 札の文字は10px：数字・記号は約6.5px、かなと漢字は約10px
  const tagPx = tag
    ? [...tag.text].reduce(
        (n, ch) => n + (/[\x20-\x7e]/.test(ch) ? 6.5 : 10),
        0,
      ) + 18
    : 0;
  const px = name.length * 13 + tagPx + 42; // 余白・枠・矢印
  return px > 165;
}

/**
 * トップの「今週末に滑れるスキー場」。土曜か日曜に営業予定（いま営業中で休業の予定がない、
 * または週末までにオープン・再開予定）のスキー場を、県の色のカードにまとめて並べる。
 */
// スキー場が多い県はカードを横に広げ、チップを横に並べる（PCで1列だけ縦長にならないように）
function spanClass(n: number): string {
  if (n >= 10) return "sm:col-span-2 lg:col-span-3";
  if (n >= 6) return "lg:col-span-2";
  return "";
}

export function WeekendSection() {
  const today = todayInTokyo();
  const [sat, sun] = weekendDays(today);
  const list = openThisWeekend(resorts, today);
  if (list.length === 0) return null;
  // 県の並びはサイト全体と同じ（群馬・栃木・新潟・長野…）
  const known = AREA_GROUPS.map((g) => g.label);
  const prefs = [
    ...known.filter((p) => list.some((r) => r.prefecture === p)),
    // 県の区分にない県（静岡など）のスキー場も漏らさず、最後に並べる
    ...[...new Set(list.map((r) => r.prefecture))].filter(
      (p) => !known.includes(p),
    ),
  ];
  return (
    <section
      id="weekend"
      className="reveal mx-auto flex max-w-[1200px] scroll-mt-4 flex-col gap-5 px-4 pt-12 sm:px-6 sm:pt-14"
    >
      <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-2">
        <SectionHeading
          eyebrow="THIS WEEKEND"
          icon="calendar"
          title="今週末に滑れるスキー場"
        />
        <p className="text-[13px] text-sub">
          {formatShortDate(sat)}（土）・{formatShortDate(sun)}
          （日）の営業予定（公式発表から）。雪不足で直前に変わることがあるので、出かける前に公式サイトで確かめてください
        </p>
      </div>
      <div className="grid grid-cols-1 items-start gap-3 sm:grid-cols-2 sm:grid-flow-row-dense lg:grid-cols-3">
        {prefs.map((p) => {
          const c = prefColor(p);
          const rs = list.filter((r) => r.prefecture === p);
          return (
            <div
              key={p}
              className={`overflow-hidden rounded-xl border border-line bg-white ${spanClass(rs.length)}`}
            >
              <p
                className="flex items-center justify-between px-4 py-2 text-sm font-bold"
                style={{ background: c.bg, color: c.fg }}
              >
                {p}
                <span className="text-xs">{rs.length}か所</span>
              </p>
              <ul className="grid grid-flow-row-dense grid-cols-2 gap-1.5 p-2.5 sm:flex sm:flex-wrap sm:p-3">
                {rs.map((r) => {
                  const tag = tagOf(r, today, sat, sun);
                  const fresh = isNewThisWeek(r, sat);
                  const short = shortName(r.name);
                  return (
                    <li
                      key={r.id}
                      className={isWide(short, tag) ? "col-span-2" : ""}
                    >
                      <Link
                        href={`/resorts/${r.id}`}
                        className="group relative flex h-full items-center gap-1.5 rounded-full border border-line px-2.5 py-1.5 text-[13px] font-semibold leading-snug text-navy-950 transition-opacity hover:opacity-60 motion-reduce:transition-none"
                      >
                        {fresh && (
                          <span
                            className="absolute -left-0.5 -top-0.5 h-2.5 w-2.5 rounded-full ring-2 ring-white"
                            style={{ background: NEW_DOT }}
                          >
                            <span className="sr-only">今週から滑れる</span>
                          </span>
                        )}
                        <span className="min-w-0 truncate sm:hidden">
                          {short}
                        </span>
                        <span className="hidden sm:inline">{r.name}</span>
                        <Chevron size={14} className="-ml-1 text-muted" />
                        {tag && (
                          <span
                            className="shrink-0 rounded-full px-1.5 text-[10px] font-bold tracking-wide"
                            style={{ background: tag.bg, color: tag.fg }}
                          >
                            {tag.text}
                          </span>
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </div>
      <p className="text-xs text-sub">
        {list.length}か所。
        <span className="mx-1 inline-flex items-center gap-1 font-bold text-navy-950">
          <span
            aria-hidden="true"
            className="inline-block h-2.5 w-2.5 rounded-full"
            style={{ background: NEW_DOT }}
          />
          NEW
        </span>
        は今週に入ってから滑れるようになった所、
        <span
          className="mx-1 rounded-full px-1.5 text-[10px] font-bold"
          style={{ background: NEW_TAG.bg, color: NEW_TAG.fg }}
        >
          OPEN・再開
        </span>
        は今週末から滑れる所、
        <span
          className="mx-1 rounded-full px-1.5 text-[10px] font-bold"
          style={{ background: SUN_TAG.bg, color: SUN_TAG.fg }}
        >
          のみ
        </span>
        はその日だけ滑れる所です
      </p>
    </section>
  );
}
