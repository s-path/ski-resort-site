import type { Metadata } from "next";
import Link from "next/link";
import { ExternalIcon } from "@/components/Badges";
import { GuidePage } from "@/components/GuidePage";
import { IconTile } from "@/components/Icons";

const title = "スノーボードショップ特集｜神田のスポーツ店街と買い時のコツ";
const description =
  "スノーボード・スキー用品を買うならどこ？専門店が集まる神田小川町スポーツ店街のお店、チューンナップに強いショップ、郊外の大型チェーン、初めての道具選びと買い時のコツをまとめました。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/shops" },
  openGraph: { url: "/shops", title, description },
};

type Shop = { name: string; kind: string; text: string };

const KANDA: Shop[] = [
  {
    name: "石井スポーツ 神田本館",
    kind: "スキー・スノボ専門の大型店",
    text: "駿河台下にある大型店。板・ブーツ・ウェアまでひととおり見比べられるので、最初の1軒に。",
  },
  {
    name: "ヴィクトリア 御茶ノ水本店",
    kind: "総合スポーツ店",
    text: "靖国通り沿いの大型店。ウィンタースポーツ用品のほか、ほかのスポーツ用品もまとめて見られます。",
  },
  {
    name: "ムラサキスポーツ 神田小川町店",
    kind: "横乗り系チェーンの旗艦店",
    text: "スノーボードの品ぞろえが豊富。2号店の「ボーダーズ神田店」はグラトリ系のギアやトレンドのウェアが中心で、道具を試せるコーナーもあります。",
  },
  {
    name: "THE SUNS 神田小川町店",
    kind: "スノボ・サーフィン専門",
    text: "ムラサキスポーツが手がける3フロアの大型店。新作ウェアや小物をまとめてチェックしたいときに。",
  },
  {
    name: "BUMPS 神田店",
    kind: "路地裏の老舗スノボショップ",
    text: "靖国通りから1本入ったところにある老舗。大型店とは違う、相談しやすい雰囲気が魅力です。",
  },
  {
    name: "JUICE",
    kind: "チューンナップに強い",
    text: "小川町駅の近く。ワックスやエッジのメンテナンスに力を入れていて、マニアックなアイテムもそろいます。",
  },
  {
    name: "ワンメイク チューンナップショップ",
    kind: "メンテナンス専門",
    text: "チューンナップの専門店。買った板の手入れや、シーズン前の仕上げを頼みたいときに。",
  },
];

const OTHERS = [
  "switcheast（スノーボード専門）",
  "SELECT（スノーボード専門）",
  "カンダハー（スキー・山の道具）",
  "さかいやスポーツ（山・アウトドア）",
];

const CHAINS = [
  {
    name: "ムラサキスポーツ",
    text: "関東各地のショッピングモールに店舗があります（例：イオンモール高崎・太田、さいたまコクーンシティ、越谷レイクタウン、宇都宮福田屋）。近くの店でサイズを合わせられるのが便利。",
  },
  {
    name: "石井スポーツ",
    text: "スキー・スノーボード用品の専門チェーン。家電量販店の中に売り場がある店舗もあり、ネット通販も使えます。",
  },
];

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
      lead="スノーボードやスキーの道具を買うなら、実物を見て、試し履きして、店員さんに相談できるお店がいちばん。専門店が集まる東京・神田のスポーツ店街を中心に、メンテナンスに強いお店や郊外のチェーン店、買い時のコツを紹介します。"
      items={[]}
    >
      <section className="flex flex-col gap-4">
        <h2 className="flex items-center gap-2.5 text-xl font-bold text-navy-950">
          <IconTile name="pin" />
          神田小川町スポーツ店街
        </h2>
        <p className="text-[15px] leading-[1.8] text-[#4B5563]">
          靖国通りの駿河台下交差点から小川町交差点までの約400mに、スキー・スノーボード・登山などのお店が並ぶ通りです。20店舗以上が加盟する「神田スポーツ店連絡協議会」があり、1日で何軒もはしごして見比べられます。最寄り駅は都営新宿線の小川町駅、東京メトロの新御茶ノ水駅・淡路町駅・神保町駅、JR御茶ノ水駅。
        </p>
        <ul className="grid gap-3 sm:grid-cols-2">
          {KANDA.map((s) => (
            <li
              key={s.name}
              className="flex flex-col gap-1.5 rounded-xl border border-line p-5"
            >
              <span className="w-fit rounded-full bg-navy-100 px-2.5 py-0.5 text-xs font-semibold text-navy-700">
                {s.kind}
              </span>
              <h3 className="text-base font-bold text-navy-950">{s.name}</h3>
              <p className="text-sm leading-[1.7] text-[#4B5563]">{s.text}</p>
            </li>
          ))}
        </ul>
        <p className="text-sm leading-[1.8] text-[#4B5563]">
          ほかにも {OTHERS.join("、")} などがあります。
        </p>
        <p className="text-xs text-sub">
          営業時間・定休日は季節で変わる店が多いので、行く前に各店の公式サイトやSNSで確認してください。
        </p>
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
          <IconTile name="map" />
          神田まで行けないときは
        </h2>
        <ul className="grid gap-3 sm:grid-cols-2">
          {CHAINS.map((c) => (
            <li
              key={c.name}
              className="flex flex-col gap-1.5 rounded-xl border border-line p-5"
            >
              <h3 className="text-base font-bold text-navy-950">{c.name}</h3>
              <p className="text-sm leading-[1.7] text-[#4B5563]">{c.text}</p>
            </li>
          ))}
        </ul>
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
