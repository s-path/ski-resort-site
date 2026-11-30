import type { Metadata } from "next";
import Link from "next/link";
import { ExternalIcon } from "@/components/Badges";
import { GuidePage } from "@/components/GuidePage";
import { IconTile } from "@/components/Icons";
import { amazonSearchUrl, amazonTag, GEAR, type GearItem } from "@/lib/gear";

const title = "スキー・スノボに持っていく小物リスト｜借りられないものと選び方";
const description =
  "スキー場で借りられないことが多いゴーグル・グローブ・帽子と、あると快適なネックウォーマーやプロテクターなど、ゲレンデに持っていく小物を選び方のポイントつきでまとめました。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/gear" },
  openGraph: { url: "/gear", title, description },
};

export const revalidate = 21600;

function GearCard({ g, tag }: { g: GearItem; tag?: string }) {
  return (
    <li className="flex flex-col gap-3 rounded-xl border border-line p-5">
      <div className="flex items-center gap-2">
        <span
          className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-bold ${g.priority === "must" ? "bg-sun-400 text-[#3D2E00]" : "bg-navy-100 text-navy-700"}`}
        >
          {g.priority === "must" ? "必ず用意" : "あると快適"}
        </span>
        <h3 className="text-base font-bold text-navy-950">{g.name}</h3>
      </div>
      <p className="text-sm leading-[1.8] text-[#4B5563]">{g.why}</p>
      <div className="flex flex-col gap-1">
        <p className="text-xs font-semibold text-sub">選ぶときのポイント</p>
        <ul className="flex list-disc flex-col gap-0.5 pl-5 text-sm leading-[1.7] text-[#4B5563]">
          {g.tips.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </div>
      {tag && (
        <a
          href={amazonSearchUrl(g.keyword, tag)}
          target="_blank"
          rel="sponsored noopener noreferrer"
          className="mt-auto inline-flex w-fit items-center gap-1 rounded-full border border-line px-4 py-2 text-sm font-semibold text-navy-700 hover:border-navy-700"
        >
          Amazonで{g.name}を見る
          <ExternalIcon />
        </a>
      )}
    </li>
  );
}

export default function GearPage() {
  const tag = amazonTag();
  const must = GEAR.filter((g) => g.priority === "must");
  const nice = GEAR.filter((g) => g.priority === "nice");
  return (
    <GuidePage
      path="/gear"
      title={title}
      lead="板・ブーツ・ウェアはスキー場で借りられても、ゴーグル・グローブ・帽子は貸し出していないスキー場が多いです。現地で買うと割高になりやすいので、出かける前にそろえておくと安心。必ず用意したいものと、あると快適なものに分けて、選び方のポイントをまとめました。"
      items={[]}
    >
      {tag && (
        <p className="-mt-4 text-xs text-sub">
          ※このページにはAmazonアソシエイトのリンク（広告）が含まれます。
        </p>
      )}
      <section className="flex flex-col gap-4">
        <h2 className="flex items-center gap-2.5 text-xl font-bold text-navy-950">
          <IconTile name="gear" />
          必ず用意したいもの
          <span className="text-base font-semibold text-navy-700">
            {must.length}つ
          </span>
        </h2>
        <ul className="grid gap-3 sm:grid-cols-3">
          {must.map((g) => (
            <GearCard key={g.id} g={g} tag={tag} />
          ))}
        </ul>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="flex items-center gap-2.5 text-xl font-bold text-navy-950">
          <IconTile name="sparkle" />
          あると快適なもの
          <span className="text-base font-semibold text-navy-700">
            {nice.length}つ
          </span>
        </h2>
        <ul className="grid gap-3 sm:grid-cols-2">
          {nice.map((g) => (
            <GearCard key={g.id} g={g} tag={tag} />
          ))}
        </ul>
      </section>

      <section className="flex flex-col gap-3 rounded-xl border border-line p-5 sm:p-6">
        <h2 className="flex items-center gap-2.5 text-lg font-bold text-navy-950">
          <IconTile name="rental" />
          あわせて読みたい
        </h2>
        <ul className="flex flex-col gap-1.5 text-sm">
          <li>
            <Link href="/rental" className="tlink font-semibold">
              スキー場ごとのレンタル料金の比較
            </Link>
          </li>
          <li>
            <Link href="/shops" className="tlink font-semibold">
              お店で実物を見て選ぶなら：スノーボードショップ特集
            </Link>
          </li>
        </ul>
      </section>
    </GuidePage>
  );
}
