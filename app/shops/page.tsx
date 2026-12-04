import type { Metadata } from "next";
import Link from "next/link";
import { ExternalIcon } from "@/components/Badges";
import { GuidePage } from "@/components/GuidePage";
import { IconTile } from "@/components/Icons";
import { ShopExplorer } from "@/components/ShopExplorer";
import { SHOPS, SHOPS_CHECKED_AT } from "@/lib/shops";
import { formatJaDate } from "@/lib/site";

const title =
  "スノーボードショップ特集｜関東で目的別に選ぶ・神田のスポーツ店街";
const description =
  "スノーボード用品を買うならどこ？はじめての一式・ブーツの悩み・チューンナップ・品ぞろえの4つの目的から、神田小川町スポーツ店街と関東各地の専門店を選べます。道具選びと買い時のコツも。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/shops" },
  openGraph: { url: "/shops", title, description },
};

const TIPS = [
  {
    head: "最初はブーツから",
    text: "足に合わないブーツは痛くて滑れません。板はレンタルでも、ブーツだけは店で試し履きして買うのがおすすめ。",
  },
  {
    head: "新作は秋、値下げは春",
    text: "新しいモデルは秋に並び、シーズン後半から春にかけて値下げされることが多いです。去年のモデルでも性能はほとんど変わりません。",
  },
  {
    head: "セット割とチューンナップ",
    text: "板とビンディングのセット割引や、購入時のチューンナップ無料・割引をしている店があります。会計の前に聞いてみましょう。",
  },
  {
    head: "店員さんに伝えること",
    text: "滑った回数、行きたいスキー場、やりたいこと（ゆっくり滑りたい・パークで遊びたいなど）を伝えると、合う道具を選んでもらいやすくなります。",
  },
];

export default function ShopsPage() {
  return (
    <GuidePage
      path="/shops"
      title={title}
      lead={`スノーボードの道具を買うなら、実物を見て、試し履きして、店員さんに相談できるお店がいちばん。神田のスポーツ店街と関東各地の専門店${SHOPS.length}店を、「はじめての一式」「ブーツ・足の悩み」「チューンナップ」「品ぞろえ」の目的別に選べるようにしました。`}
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
        <h2 className="flex items-center gap-2.5 text-xl font-bold text-navy-950">
          <IconTile name="shop" />
          目的と地域から選ぶ
        </h2>
        <p className="text-[15px] leading-[1.8] text-[#4B5563]">
          はじめて一式そろえるのか、ブーツで足が痛いのか、板の手入れを頼みたいのかで、向いているお店は変わります。下のチップで目的を選ぶと、そのお店だけが地域ごとに並びます。
        </p>
        <ShopExplorer />
      </section>

      <section className="flex flex-col gap-3 rounded-xl bg-sun-100 p-5 sm:p-6">
        <h2 className="flex items-center gap-2.5 text-lg font-bold text-navy-950">
          <IconTile name="calendar" />
          毎年10月下旬は「神田スポーツ祭り」
        </h2>
        <p className="text-sm leading-[1.8] text-[#4B5563]">
          神田スポーツ店街の年に一度のお祭り。小川広場にスキー場や観光地のブースが並び、リフト券の販売や抽選会もあります。加盟店での買い物で景品が当たる感謝セールも。2026年は10月24日（土）・25日（日）に開かれました。
        </p>
        <a
          href="https://sports-kanda.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="tlink inline-flex w-fit items-center gap-1 text-sm font-semibold"
        >
          神田スポーツ店連絡協議会
          <ExternalIcon />
        </a>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="flex items-center gap-2.5 text-xl font-bold text-navy-950">
          <IconTile name="sparkle" />
          はじめての道具選び・買い時のコツ
        </h2>
        <ol className="grid gap-3 sm:grid-cols-2">
          {TIPS.map((t, i) => (
            <li
              key={t.head}
              className="flex gap-3 rounded-xl border border-line p-5"
            >
              <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-navy-700 text-sm font-bold text-white">
                {i + 1}
              </span>
              <span className="flex flex-col gap-1">
                <span className="font-bold text-navy-950">{t.head}</span>
                <span className="text-sm leading-[1.7] text-[#4B5563]">
                  {t.text}
                </span>
              </span>
            </li>
          ))}
        </ol>
      </section>

      <section className="flex flex-col gap-3 rounded-xl border border-line p-5 sm:p-6">
        <h2 className="flex items-center gap-2.5 text-lg font-bold text-navy-950">
          <IconTile name="rental" />
          まだ買うか迷っているなら
        </h2>
        <p className="text-sm leading-[1.8] text-[#4B5563]">
          スキー場ごとのレンタル料金と、宅配・シーズンレンタルとの比べ方は
          <Link href="/rental" className="tlink font-semibold">
            レンタル料金の比較
          </Link>
          にまとめています。
        </p>
      </section>
    </GuidePage>
  );
}
