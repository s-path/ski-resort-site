import type { Metadata } from "next";
import Link from "next/link";
import { GuidePage, ResortList } from "@/components/GuidePage";
import { IconHeading } from "@/components/IconHeading";
import { BulletList, Panel } from "@/components/Panel";
import { getResort, type Resort } from "@/lib/resorts";
import { pageMetadata } from "@/lib/seo";
import {
  guestOnlyShuttles,
  SHUTTLE_KIND,
  type Shuttle,
  shuttleSummary,
  shuttlesByKind,
} from "@/lib/shuttles";

const title = "シャトルバスで行けるスキー場【2026-27】駅・東京から車なしで";
const description =
  "関東から行けるスキー場のシャトルバスを、駅から・東京から直行・温泉街や宿から・駐車場からに分けてまとめました。運賃・運行日・予約の要否と、公式サイトの出典つき。車なしで行くスキー場選びに。";

export const metadata: Metadata = pageMetadata("/shuttle", title, description);

// オープン予定日を過ぎたら「営業中」に切り替わるよう、6時間ごとに作り直す
export const revalidate = 21600;

/** シャトルの並びから、重複なしのスキー場の並びを作る */
function resortsOf(items: Shuttle[]): Resort[] {
  const ids = [...new Set(items.map((s) => s.resortId))];
  return ids.flatMap((id) => {
    const r = getResort(id);
    return r ? [r] : [];
  });
}

/** 一覧の行の説明。同じスキー場に同じ種類のシャトルが複数あれば改行で並べる */
function noteFor(items: Shuttle[]) {
  return (r: Resort) => (
    <span className="flex flex-col gap-0.5">
      {items
        .filter((s) => s.resortId === r.id)
        .map((s) => (
          <span key={s.from}>
            {shuttleSummary(s)}
            {s.season === "unverified" && "（今季分か未確認）"}
          </span>
        ))}
    </span>
  );
}

export default function ShuttlePage() {
  const groups = shuttlesByKind();
  const guestOnly = guestOnlyShuttles();
  const all = resortsOf(groups.flatMap((g) => g.items));
  const station = groups.find((g) => g.kind === "station");
  const freeStation = resortsOf(
    (station?.items ?? []).filter(
      (s) => s.fare === "無料" && s.season === "current",
    ),
  ).length;
  return (
    <GuidePage
      path="/shuttle"
      title={title}
      lead={`公式サイトでシャトルバスを確認できたスキー場は${all.length}か所で、そのうち${freeStation}か所は、今季の運行が確認できた無料のシャトルが駅から出ています。越後湯沢・上毛高原・飯山などの新幹線の駅から乗れるものが多く、東京から直行するバスもあります。予約制や土日祝だけの便も多いので、乗る前に各スキー場の公式サイトで時刻表を確かめてください。`}
      items={all}
      prefFilter
    >
      {groups.map((g) => (
        <section key={g.kind} className="flex flex-col gap-4">
          <IconHeading icon="bus" count={`${resortsOf(g.items).length}か所`}>
            {SHUTTLE_KIND[g.kind].heading}
          </IconHeading>
          <ResortList items={resortsOf(g.items)} note={noteFor(g.items)} />
        </section>
      ))}

      {guestOnly.length > 0 && (
        <section className="flex flex-col gap-4">
          <IconHeading
            icon="hotel"
            count={`${resortsOf(guestOnly).length}か所`}
          >
            宿泊者専用の送迎
          </IconHeading>
          <p className="text-sm leading-[1.8] text-[#4B5563]">
            スキー場のホテルに泊まる人だけが乗れる送迎です。日帰りでは乗れません。
          </p>
          <ResortList items={resortsOf(guestOnly)} note={noteFor(guestOnly)} />
        </section>
      )}

      <Panel icon="sparkle" title="シャトルバスを使うときのコツ" tone="mist">
        <BulletList>
          <li>
            予約制の便が多く、前日の夕方で締め切るものもあります。予約のいらない便でも、定員で乗れないことがあります。
          </li>
          <li>
            土日祝だけ・年末年始だけの便があります。平日に行くなら運行日を確かめてください。
          </li>
          <li>
            帰りの最終便は16〜17時ごろが多めです。ナイターまで滑るなら、帰りの足を先に決めておくと安心です。
          </li>
          <li>
            越後湯沢の4社共通シャトルバス（NASPA・湯沢高原・GALA湯沢・石打丸山）は今季から1回100円で、タッチ決済かコード決済のみです（交通系ICは使えません）。
          </li>
        </BulletList>
      </Panel>

      <Panel icon="train" title="あわせて読みたい">
        <p className="text-sm leading-[1.8] text-[#4B5563]">
          車なしで行くなら、板やブーツは現地で借りると身軽です。料金は
          <Link href="/rental" className="tlink font-semibold">
            レンタル料金の比較
          </Link>
          に、持っていく小物は
          <Link href="/gear" className="tlink font-semibold">
            持っていく小物リスト
          </Link>
          にまとめています。
        </p>
      </Panel>
    </GuidePage>
  );
}
