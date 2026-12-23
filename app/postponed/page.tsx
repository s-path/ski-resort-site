import type { Metadata } from "next";
import Link from "next/link";
import { GuidePage, ResortList } from "@/components/GuidePage";
import { IconHeading } from "@/components/IconHeading";
import { OpenNowPanel } from "@/components/OpenNowPanel";
import { postponedGroups } from "@/lib/guides";
import type { Closure, Resort } from "@/lib/resorts";
import { pageMetadata } from "@/lib/seo";
import { formatJaDate } from "@/lib/site";

const title = "オープン延期・一時休業中のスキー場【2026-27】再開はいつ？";
const description =
  "雪不足や雨でオープンを延期しているスキー場と、営業を始めたあと一時休業しているスキー場をまとめました。休業の期間・理由・再開の予定を、各スキー場の公式発表をもとに一覧にしています。";

export const metadata: Metadata = pageMetadata(
  "/postponed",
  title,
  description,
);

// 休業・延期の情報は毎朝更新されるので、1時間ごとに作り直す
export const revalidate = 3600;

/** 「12/8〜12/18」「12/8から（再開日は未定）」 */
function period(c: Closure) {
  const d = (iso: string) => formatJaDate(iso).replace(/^\d+年/, "");
  return c.until
    ? `${d(c.from)}〜${d(c.until)}`
    : `${d(c.from)}から（再開日は未定）`;
}

function ClosureNote({ resort: r }: { resort: Resort }) {
  const c = r.closure;
  if (!c) return null;
  return (
    <span className="flex flex-col gap-1">
      <span className="font-bold text-navy-950">休業：{period(c)}</span>
      <span>{c.reason}</span>
      {c.decision && (
        <span className="font-bold text-navy-950">判断：{c.decision}</span>
      )}
      <span className="relative z-10 text-xs text-sub">
        出典：
        <a
          href={c.source.url}
          target="_blank"
          rel="noopener noreferrer"
          className="tlink"
        >
          {c.source.label}
          <span className="sr-only">（新しいタブで開く）</span>
        </a>
        （
        {c.checkedAt.replace(
          /^\d+-(\d+)-(\d+)T(\d+:\d+)$/,
          (_, m, d, t) => `${Number(m)}/${Number(d)} ${t}`,
        )}
        に確認）
      </span>
    </span>
  );
}

export default function PostponedPage() {
  const { paused, postponed, closed } = postponedGroups();
  const items = [...paused, ...postponed, ...closed];
  return (
    <GuidePage
      path="/postponed"
      title={title}
      lead={`雨や雪不足で、オープンの延期や一時休業が出ています。いま一時休業中のスキー場は${paused.length}か所、オープンを延期して新しい日がまだ出ていないスキー場は${postponed.length}か所です。再開日は降雪しだいで変わるので、出かける前に各スキー場の公式サイト・SNSで確かめてください。`}
      items={items}
      prefFilter
      top={<OpenNowPanel />}
    >
      <section className="flex flex-col gap-4">
        <IconHeading icon="clock">
          一時休業中のスキー場（{paused.length}か所）
        </IconHeading>
        <p className="text-[15px] leading-[1.8] text-[#4B5563]">
          今季の営業を始めたあと、雨や雪不足で営業を休んでいるスキー場です。休業の期間と理由は、各スキー場の公式発表をそのまま短くまとめています。
        </p>
        <ResortList items={paused} note={(r) => <ClosureNote resort={r} />} />
      </section>

      <section className="flex flex-col gap-4">
        <IconHeading icon="calendar">
          オープンを延期しているスキー場（{postponed.length}か所）
        </IconHeading>
        <p className="text-[15px] leading-[1.8] text-[#4B5563]">
          予定していたオープン日を延期し、新しいオープン日がまだ発表されていないスキー場です。新しい日が発表されたら、このページとオープン日一覧に反映します。
        </p>
        <ResortList items={postponed} />
      </section>

      {closed.length > 0 && (
        <section className="flex flex-col gap-4">
          <IconHeading icon="close">
            営業しないスキー場（今季休業・休業中 {closed.length}か所）
          </IconHeading>
          <ResortList items={closed} />
        </section>
      )}

      <section className="flex flex-col gap-3 rounded-xl bg-sun-100 p-5 sm:p-6">
        <IconHeading icon="open" size="lg">
          いま滑れるスキー場を探すなら
        </IconHeading>
        <p className="text-sm leading-[1.8] text-[#4B5563]">
          営業中のスキー場と、7日以内にオープンするスキー場は「いまのオープン状況」にまとめています。オープン日を早い順に見るなら「オープン日一覧」へ。
        </p>
        <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
          <Link href="/open-status" className="tlink">
            いまのオープン状況
          </Link>
          <Link href="/opening" className="tlink">
            オープン日一覧（2026-27）
          </Link>
        </div>
        <p className="text-xs text-sub">
          休業・延期の情報は、毎朝と昼に各スキー場の公式サイトで確かめて更新しています。
        </p>
      </section>
    </GuidePage>
  );
}
