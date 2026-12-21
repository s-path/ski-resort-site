import type { Metadata } from "next";
import Link from "next/link";
import { GuidePage, ResortList } from "@/components/GuidePage";
import { IconHeading } from "@/components/IconHeading";
import { BulletList, Panel } from "@/components/Panel";
import { StayAreaLinks } from "@/components/StayAreaLinks";
import { STAY_GUIDES, stayFeatures, stayGuideFor } from "@/data/stay-guides";
import { getResort, type Resort } from "@/lib/resorts";
import { pageMetadata } from "@/lib/seo";
import { formatJaDate } from "@/lib/site";

const title =
  "泊まりで行きやすいスキー場【2026-27】ゲレンデ前の宿・温泉・送迎バス";
const description =
  "関東から泊まりで行きやすいスキー場を、ゲレンデの近くの宿、宿泊者向けのリフト券、駅や宿からのバス、温泉、前の夜の仮眠スペースなどで比べられます。各スキー場の公式サイトで確かめた内容だけを載せた宿泊ガイドにつながります。";

export const metadata: Metadata = pageMetadata("/stay", title, description);

export const revalidate = 21600;

export default function StayIndexPage() {
  const items = STAY_GUIDES.flatMap((g) => {
    const r = getResort(g.resortId);
    return r ? [r] : [];
  });
  const note = (r: Resort) => {
    const g = stayGuideFor(r.id);
    if (!g) return null;
    return (
      <span className="flex flex-col gap-1">
        <strong className="font-bold text-navy-950">
          {stayFeatures(g).join("・")}
        </strong>
        <Link
          href={`/resorts/${r.id}/stay`}
          className="tlink relative z-10 self-start text-sm font-semibold"
        >
          {r.name}の宿泊ガイドを見る
        </Link>
      </span>
    );
  };
  const latest = STAY_GUIDES.map((g) => g.checkedAt)
    .sort()
    .at(-1);
  return (
    <GuidePage
      path="/stay"
      title={title}
      lead={`泊まりで行くときに知りたいことを公式サイトで確かめられたスキー場は${items.length}か所です。ゲレンデの近くに泊まれるか、宿泊者向けのリフト券があるか、駅や宿からバスが出ているか、温泉があるかを、スキー場ごとの宿泊ガイドにまとめています。`}
      items={items}
      prefFilter
    >
      <section className="flex flex-col gap-4">
        <IconHeading icon="hotel" count={`${items.length}か所`}>
          宿泊ガイドがあるスキー場
        </IconHeading>
        <ResortList items={items} note={note} />
      </section>

      <StayAreaLinks
        id="stay-areas"
        title="エリアから宿を探す"
        lead="宿泊ガイドがあるスキー場のエリアで、楽天トラベルの宿をまとめて探せます。"
        resorts={items}
        rowLabel="近くのスキー場"
      />

      <Panel icon="list" title="泊まりで行くときのコツ" tone="mist">
        <BulletList>
          <li>
            ゲレンデの近くに泊まると、朝いちばんの整ったばかりの斜面を滑れます。朝の営業開始が早いスキー場は
            <Link href="/early-morning" className="tlink font-semibold">
              朝早く滑れるスキー場
            </Link>
            で比べられます。
          </li>
          <li>
            泊まりなら夜も滑れます。
            <Link href="/night" className="tlink font-semibold">
              ナイター営業のスキー場
            </Link>
            も見てください。
          </li>
          <li>
            車を使わない人は、
            <Link href="/shuttle" className="tlink font-semibold">
              シャトルバスで行けるスキー場
            </Link>
            と
            <Link href="/train" className="tlink font-semibold">
              電車で行けるスキー場
            </Link>
            が参考になります。
          </li>
        </BulletList>
      </Panel>

      <p className="text-[11px] leading-relaxed text-muted">
        {latest ? `${formatJaDate(latest)}までに` : ""}
        各スキー場・ホテルの公式サイトで確かめた内容です。泊まりの情報を3つ以上確かめられたスキー場だけを載せています。料金と営業時間は変わりやすいため載せていません。
      </p>
    </GuidePage>
  );
}
