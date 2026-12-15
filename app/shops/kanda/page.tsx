import type { Metadata } from "next";
import Link from "next/link";
import { ExternalIcon } from "@/components/Badges";
import { GuidePage } from "@/components/GuidePage";
import { IconHeading } from "@/components/IconHeading";
import { Panel } from "@/components/Panel";
import { pageMetadata } from "@/lib/seo";
import {
  PURPOSE_LABEL,
  SHOPS,
  SHOPS_CHECKED_AT,
  type Shop,
  type ShopPurpose,
} from "@/lib/shops";
import { formatJaDate } from "@/lib/site";

const KANDA = SHOPS.filter((s) => s.region === "神田・御茶ノ水");

const title =
  "神田のスノボショップの選び方【2026-27】目的別おすすめとチューンナップ";
const description = `神田小川町のスノーボードショップ${KANDA.length}店を、はじめての一式・品ぞろえ・チューンナップの目的別にまとめました。お店ごとの得意なこと、1日で回る順番、買う前に伝えることも紹介します。`;

export const metadata: Metadata = pageMetadata(
  "/shops/kanda",
  title,
  description,
);

/** 目的ごとの説明（どの目的にどの店が向くかは lib/shops.ts の purposes から） */
const PURPOSES: { id: ShopPurpose; text: string }[] = [
  {
    id: "first",
    text: "板・ビンディング・ブーツ・ウェアを1か所で見比べたいときは、フロアの広い大型店から。入門向けのセットがあるか聞いてみましょう。",
  },
  {
    id: "big",
    text: "ブランドやモデルを見比べたいなら、通りに並ぶ専門店を何軒か回るのが近道です。同じモデルでもサイズや色の在庫は店で違います。",
  },
  {
    id: "tune",
    text: "ワックスやエッジの手入れは、チューンナップに力を入れている店へ。仕上がりまで日数がかかることがあるので、滑りに行く日から逆算して預けます。",
  },
];

function shopsFor(p: ShopPurpose) {
  return KANDA.filter((s) => s.purposes.includes(p));
}

function ShopCard({ shop: s }: { shop: Shop }) {
  return (
    <li className="flex flex-col gap-2 rounded-xl border border-line p-5">
      <span className="text-base font-bold text-navy-950">{s.name}</span>
      <span className="text-xs text-sub">{s.place}</span>
      <span className="flex flex-wrap gap-1.5">
        {s.purposes.map((p) => (
          <span
            key={p}
            className="rounded-full bg-mist px-2.5 py-0.5 text-xs font-semibold text-navy-700"
          >
            {PURPOSE_LABEL[p]}
          </span>
        ))}
      </span>
      <span className="text-sm leading-[1.7] text-[#4B5563]">{s.why}</span>
      <a
        href={s.source.url}
        target="_blank"
        rel="noopener noreferrer"
        className="tlink inline-flex w-fit items-center gap-1 text-xs"
      >
        出典：{s.source.label}
        <ExternalIcon />
      </a>
    </li>
  );
}

export default function KandaShopsPage() {
  return (
    <GuidePage
      path="/shops/kanda"
      title={title}
      lead={`神田小川町には、スノーボードの専門店が駿河台下から小川町交差点までの通り沿いに集まっていて、歩いて何軒も見比べられます。このページでは、紹介記事などで中身を確かめられた${KANDA.length}店を、何をしに行くか（はじめての一式・品ぞろえ・チューンナップ）で選べるようにまとめました。`}
      items={[]}
      note={
        <>
          <time dateTime={SHOPS_CHECKED_AT}>
            {formatJaDate(SHOPS_CHECKED_AT)}
          </time>
          に確認。営業時間・定休日は季節で変わる店が多いので、行く前に各店の公式サイトやSNSで確かめてください。
        </>
      }
    >
      <section className="flex flex-col gap-4">
        <IconHeading icon="shop">
          神田のスノボショップ（{KANDA.length}店）
        </IconHeading>
        <ul className="grid gap-3 sm:grid-cols-2">
          {KANDA.map((s) => (
            <ShopCard key={s.id} shop={s} />
          ))}
        </ul>
      </section>

      <section className="flex flex-col gap-4">
        <IconHeading icon="list">目的別に選ぶ</IconHeading>
        <div className="flex flex-col gap-3">
          {PURPOSES.map((p) => (
            <div
              key={p.id}
              className="flex flex-col gap-2 rounded-xl border border-line p-5"
            >
              <h3 className="font-bold text-navy-950">{PURPOSE_LABEL[p.id]}</h3>
              <p className="text-sm leading-[1.7] text-[#4B5563]">{p.text}</p>
              <p className="text-sm font-semibold text-navy-700">
                向いているお店：
                {shopsFor(p.id)
                  .map((s) => s.name)
                  .join("・")}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-3 rounded-xl bg-sun-100 p-5 sm:p-6">
        <IconHeading icon="map" size="lg">
          1日で回るなら
        </IconHeading>
        <ol className="flex list-decimal flex-col gap-1.5 pl-5 text-sm leading-[1.8] text-[#4B5563]">
          <li>
            チューンナップを頼むなら、最初に板を預ける（仕上がりまでの日数を聞いておく）
          </li>
          <li>
            大型店で板・ブーツ・ウェアをひととおり見て、相場とサイズをつかむ
          </li>
          <li>
            気になったモデルを、ほかの専門店で見比べる（在庫・色・セット割）
          </li>
          <li>ブーツは最後に、足が少しむくんだ時間に試し履きして決める</li>
        </ol>
        <p className="text-xs text-sub">
          毎年10月下旬には、通りのお店が参加する「神田スポーツ祭り」が開かれます（2026年は10月24日・25日）。
        </p>
      </section>

      <Panel icon="shop" title="神田以外のお店も探すなら">
        <p className="text-sm leading-[1.8] text-[#4B5563]">
          ブーツのフィッティングに強いお店や、神奈川・埼玉・千葉・群馬などのお店は
          <Link href="/shops" className="tlink font-semibold">
            スノーボードショップ特集
          </Link>
          で、目的と地域から選べます。道具を買う前にレンタルで試すなら
          <Link href="/rental" className="tlink font-semibold">
            レンタル料金の比較
          </Link>
          へ。
        </p>
      </Panel>
    </GuidePage>
  );
}
