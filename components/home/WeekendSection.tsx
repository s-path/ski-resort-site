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

function tagOf(r: Resort, today: string, sat: string, sun: string): Tag | null {
  if (statusOn(r, sat) !== "open")
    return { text: `${formatShortDate(sun)}のみ`, ...SUN_TAG };
  if (statusOn(r, today) === "open") return null;
  // 今は滑れず、週末までに始まる：オープン前ならオープン日、休業中なら再開
  if (r.openingDate && r.openingDate > today)
    return { text: `${formatShortDate(r.openingDate)} OPEN`, ...NEW_TAG };
  return { text: "再開", ...NEW_TAG };
}

/** スマホで短く見せる名前（「〜スキー場」などを省く。正式名はリンク先にある） */
function shortName(name: string): string {
  return name.replace(/(スキー場|スキーリゾート|スノーリゾート)$/, "");
}

/** スマホの2列で、名前とラベルが半分の幅（約165px）に収まらなければ1行を使う */
function isWide(name: string, tag: Tag | null): boolean {
  const px = name.length * 13 + (tag ? tag.text.length * 6.5 + 18 : 0) + 42; // 余白・枠・矢印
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
  const prefs = AREA_GROUPS.map((g) => g.label).filter((p) =>
    list.some((r) => r.prefecture === p),
  );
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
                  const short = shortName(r.name);
                  return (
                    <li
                      key={r.id}
                      className={isWide(short, tag) ? "col-span-2" : ""}
                    >
                      <Link
                        href={`/resorts/${r.id}`}
                        className="group flex h-full items-center gap-1.5 rounded-lg border border-line py-1.5 pr-1.5 pl-2.5 text-[13px] font-semibold leading-snug text-navy-950 transition-opacity hover:opacity-60 motion-reduce:transition-none sm:rounded-full"
                      >
                        <span className="min-w-0 truncate sm:hidden">
                          {short}
                        </span>
                        <span className="hidden sm:inline">{r.name}</span>
                        {tag && (
                          <span
                            className="shrink-0 rounded-full px-1.5 text-[10px] font-bold tracking-wide"
                            style={{ background: tag.bg, color: tag.fg }}
                          >
                            {tag.text}
                          </span>
                        )}
                        <Chevron size={14} className="ml-auto text-muted" />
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
