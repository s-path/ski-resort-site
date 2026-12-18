import type { Metadata } from "next";
import Link from "next/link";
import { GuidePage, ResortList } from "@/components/GuidePage";
import { OpeningCalendar } from "@/components/OpeningCalendar";
import { byOpening } from "@/lib/guides";
import { resorts } from "@/lib/resorts";
import { pageMetadata } from "@/lib/seo";

const title =
  "スキー場はいつから？関東から行けるスキー場のオープン日一覧【2026-27】";
const description = `群馬・栃木・新潟・長野・山梨のスキー場はいつからオープン？関東から行けるスキー場${resorts.length}か所の2026-27シーズンのオープン日を早い順にまとめました。県ごとの絞り込み、営業中のスキー場、大人1日券の料金も一覧で比べられます。`;

export const metadata: Metadata = pageMetadata("/opening", title, description);

// オープン予定日を過ぎたら「営業中」に切り替わるよう、6時間ごとに作り直す
export const revalidate = 21600;

export default function OpeningPage() {
  const items = byOpening(resorts);
  const open = items.filter((r) => r.status === "open").length;
  return (
    <GuidePage
      path="/opening"
      title={title}
      lead={`関東から行けるスキー場${items.length}か所の今季のオープン日を、早い順に並べました。いま営業中なのは${open}か所です。オープン日は積雪によって前後することがあります。`}
      items={items}
      prefFilter
    >
      <p className="text-sm leading-[1.8] text-[#4B5563]">
        雨や雪不足でオープンを延期しているスキー場、一時休業中のスキー場は
        <Link href="/postponed" className="tlink font-semibold">
          オープン延期・一時休業中のスキー場
        </Link>
        にまとめています。
      </p>
      <OpeningCalendar items={items} />
      <ResortList items={items} />
    </GuidePage>
  );
}
