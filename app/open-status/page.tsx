import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { AdSlot } from "@/components/AdSlot";
import { GuidePage, ResortPager } from "@/components/GuidePage";
import { IconHeading } from "@/components/IconHeading";
import { Icon, type IconName } from "@/components/Icons";
import { OpenStatus } from "@/components/OpenStatus";
import { OpenStayAreas } from "@/components/OpenStayAreas";
import { ShortVideoCard } from "@/components/ShortVideoCard";
import { isLowPriority } from "@/data/resorts";
import { byOpening } from "@/lib/guides";
import { openCoursesFor } from "@/lib/open-courses";
import {
  formatShortDate,
  isPostponed,
  openThisWeekend,
  type Resort,
  resorts,
} from "@/lib/resorts";
import { pageMetadata } from "@/lib/seo";
import { adsenseClient, todayInTokyo } from "@/lib/site";
import { publishedVideos } from "@/lib/videos";

/** ページの見出し（h1）。検索結果に出すタイトルは SEO_TITLE */
const title = "スキー場のオープン状況【2026-27】";
const SEO_TITLE =
  "スキー場のオープン状況【2026-27】関東から行ける・営業中と今週オープン";
const description =
  "関東から行けるスキー場の、いま営業中のスキー場と今週・今後オープン予定のスキー場をまとめています。県・エリアごとのオープン状況も確認できます。";

export const metadata: Metadata = pageMetadata(
  "/open-status",
  SEO_TITLE,
  description,
);

// オープン予定日の朝に公式で確かめた結果がすぐ出るよう、1時間ごとに作り直す
export const revalidate = 3600;

/** "2026-11-29" に days 日足した日付（東京の日付として計算） */
function addDays(date: string, days: number) {
  const d = new Date(`${date}T00:00:00+09:00`);
  d.setDate(d.getDate() + days);
  return new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Tokyo" }).format(d);
}

function Stat({
  icon,
  label,
  value,
  href,
  tone,
}: {
  icon: IconName;
  label: string;
  value: number;
  href: string;
  tone: string;
}) {
  return (
    <a
      href={href}
      className="lift flex flex-col gap-2 rounded-xl border border-line bg-white p-4 sm:p-5"
    >
      <span className="flex items-center gap-1.5 text-xs font-semibold text-sub">
        <Icon name={icon} size={14} className={tone} />
        {label}
      </span>
      <span className="text-[28px] font-bold leading-none text-navy-950 sm:text-[34px]">
        {value}
        <span className="ml-1 text-sm font-semibold text-sub">か所</span>
      </span>
    </a>
  );
}

function Section({
  id,
  icon,
  title,
  note,
  items,
  empty,
  itemNote,
}: {
  id: string;
  icon: IconName;
  title: string;
  note: string;
  items: Resort[];
  empty: string;
  /** スキー場の名前の下に出す補足 */
  itemNote?: (r: Resort) => ReactNode;
}) {
  return (
    <section id={id} className="flex scroll-mt-4 flex-col gap-3">
      <div className="flex flex-col gap-1">
        <IconHeading icon={icon} size="2xl" count={`${items.length}か所`}>
          {title}
        </IconHeading>
        <p className="text-[13px] text-sub">{note}</p>
      </div>
      {items.length > 0 ? (
        <ResortPager items={items} note={itemNote} />
      ) : (
        <p className="rounded-xl border border-line bg-mist px-4 py-5 text-sm text-sub">
          {empty}
        </p>
      )}
    </section>
  );
}

/** 「滑れるコース 20本（全29本・12/29の発表）」。新しい本数がなければ何も出さない */
function openCoursesNote(r: Resort): ReactNode {
  const c = openCoursesFor(r, todayInTokyo());
  if (!c) return null;
  return (
    <>
      滑れるコース <b className="tabular-nums text-navy-700">{c.open}本</b>
      <span className="text-xs text-sub">
        （全{c.total}本・{formatShortDate(c.asOf.slice(0, 10))}
        {c.undated ? "に確認" : "の発表"}）
      </span>
    </>
  );
}

export default function OpenStatusPage() {
  const today = todayInTokyo();
  const weekEnd = addDays(today, 7);
  const all = byOpening(resorts);
  const openAll = all.filter((r) => r.status === "open");
  // 営業中の一覧は、山梨・静岡・埼玉を最後にまとめる（それぞれの中はオープンが早かった順）
  const open = [
    ...openAll.filter((r) => !isLowPriority(r)),
    ...openAll.filter(isLowPriority),
  ];
  const paused = all.filter((r) => r.status === "paused");
  const planned = all.filter((r) => r.status === "planned");
  const thisWeek = planned.filter(
    (r) => r.openingDate !== undefined && r.openingDate <= weekEnd,
  );
  const later = planned.filter((r) => !thisWeek.includes(r));
  const unknown = all.filter((r) => r.status === "unknown");
  const weekend = openThisWeekend(all, today);
  const postponedOrPaused = all.filter(
    (r) => r.status === "paused" || isPostponed(r),
  );
  const latestVideo = publishedVideos()[0];

  return (
    <GuidePage
      path="/open-status"
      title={title}
      lead={`関東から行けるスキー場${all.length}か所のうち、いま営業中なのは${open.length}か所${paused.length > 0 ? `（ほかに雨・雪不足などで一時休業中が${paused.length}か所）` : ""}。これから7日以内に${thisWeek.length}か所がオープンする予定です。オープン日は積雪によって前後するため、出かける前に公式サイトも確認してください。`}
      items={[...open, ...thisWeek]}
    >
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <Stat
          icon="open"
          label="営業中"
          value={open.length}
          href="#open-now"
          tone="text-[#16A34A]"
        />
        <Stat
          icon="calendar"
          label="今週末に滑れる"
          value={weekend.length}
          href="/#weekend"
          tone="text-[#16A34A]"
        />
        <Stat
          icon="calendar"
          label="7日以内にオープン"
          value={thisWeek.length}
          href="#this-week"
          tone="text-navy-700"
        />
        <Stat
          icon="clock"
          label="その後に予定"
          value={later.length}
          href="#later"
          tone="text-navy-700"
        />
        <Stat
          icon="clock"
          label="延期・一時休業中"
          value={postponedOrPaused.length}
          href="/postponed"
          tone="text-[#DC2626]"
        />
        <Stat
          icon="search"
          label="オープン日を確認中"
          value={unknown.length}
          href="#by-area"
          tone="text-muted"
        />
      </div>

      {latestVideo && (
        <section className="flex items-center gap-4 rounded-xl border border-line bg-navy-100/50 p-4 sm:gap-6 sm:p-5">
          <ShortVideoCard
            video={latestVideo}
            compact
            className="w-[96px] shrink-0 sm:w-[120px]"
          />
          <div className="flex flex-col gap-2">
            <p className="text-xs font-semibold tracking-[0.08em] text-navy-700">
              VIDEOS
            </p>
            <p className="text-[15px] font-bold leading-[1.6] text-navy-950">
              オープン情報などを、30秒以内の動画でもまとめています
            </p>
            <p className="text-xs text-sub">{latestVideo.title}</p>
            <Link
              href="/videos"
              className="tlink w-fit text-sm font-semibold text-navy-700"
            >
              動画まとめを見る →
            </Link>
          </div>
        </section>
      )}

      <AdSlot place="openStatusTop" client={adsenseClient()} />
      <Section
        id="this-week"
        icon="calendar"
        title="7日以内にオープン"
        note="オープン日が近い順。前日までに公式サイトでゲレンデ状況を確認すると安心です"
        items={thisWeek}
        empty="7日以内にオープン予定のスキー場はありません。"
      />
      <Section
        id="open-now"
        icon="open"
        title="いま営業中"
        note="オープンが早かった順（山梨・静岡・埼玉は最後）。営業中でも、滑れるコースが一部だけのことがあります"
        items={open}
        empty="いま営業中のスキー場はありません。"
        itemNote={openCoursesNote}
      />
      <p className="text-sm leading-[1.8] text-[#4B5563]">
        滑れるコースの本数で選ぶなら
        <Link href="/open-courses" className="tlink font-semibold">
          滑れるコースが多いスキー場
        </Link>
        で比べられます。
      </p>
      <OpenStayAreas open={open} />
      <AdSlot place="openStatusMid" client={adsenseClient()} />
      <Section
        id="later"
        icon="clock"
        title="その後にオープン予定"
        note="発表されているオープン予定日の順"
        items={later}
        empty="ほかにオープン予定日が発表されているスキー場はありません。"
      />

      <section id="by-area" className="flex scroll-mt-4 flex-col gap-3">
        <div className="flex flex-col gap-1">
          <IconHeading icon="map" size="2xl">
            県・エリアごとのオープン状況
          </IconHeading>
          <p className="text-[13px] text-sub">
            「確認中」は今季のオープン日の発表を確認できていないスキー場です
          </p>
        </div>
        <OpenStatus resorts={resorts} />
      </section>
    </GuidePage>
  );
}
