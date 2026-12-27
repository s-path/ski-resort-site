import type { Metadata } from "next";
import Link from "next/link";
import { ExternalIcon } from "@/components/Badges";
import { GuidePage, ResortList } from "@/components/GuidePage";
import { IconHeading } from "@/components/IconHeading";
import { BulletList, Panel } from "@/components/Panel";
import { driveFrom, formatMinutes } from "@/lib/drive";
import type { Resort } from "@/lib/resorts";
import { SEASON_LABEL } from "@/lib/season";
import { pageMetadata } from "@/lib/seo";
import { type ShortTicket, shortTicketsByResort } from "@/lib/short-tickets";
import { formatJaDate } from "@/lib/site";
import { TICKETS_CHECKED_AT } from "@/lib/tickets";

const title = "4時間券・半日券があるスキー場【2026-27】1日券との差額で比較";
const description =
  "関東から行けるスキー場の4時間券・半日券・午前券・午後券を、大人1日券との差額が大きい順にまとめました。午後から行く日、初心者や子連れで短く滑る日に。時間券と午前・午後券の違い、1日券のほうが得になる目安も紹介。料金は各スキー場の公式サイトの料金表から。";

export const metadata: Metadata = pageMetadata(
  "/short-ticket",
  title,
  description,
);

export const revalidate = 21600;

const yen = (n: number) => `${n.toLocaleString("ja-JP")}円`;

const KIND_LABEL: Record<ShortTicket["kind"], string> = {
  hours: "時間券",
  clock: "午前・午後",
};

function noteFor(list: ShortTicket[]) {
  return (r: Resort) => {
    const x = list.find((y) => y.resort.id === r.id);
    if (!x) return null;
    const tokyo = driveFrom(r, "tokyo");
    const season = SEASON_LABEL[x.season].short;
    return (
      <span className="flex flex-col gap-0.5">
        <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <span className="rounded bg-mist px-1.5 text-[11px] font-semibold text-navy-700">
            {KIND_LABEL[x.kind]}
          </span>
          <strong className="font-bold text-navy-950">
            {x.label} {x.adultText}
          </strong>
          {season && (
            <span className="rounded bg-sun-100 px-1.5 text-[11px] font-semibold text-sun-700">
              {season}
            </span>
          )}
        </span>
        <span className="text-xs text-sub">
          {x.dayLabel} {x.dayText}より
          <strong className="font-bold text-navy-700">
            {yen(x.saving)}安い
          </strong>
          {tokyo && `・東京駅から車で約${formatMinutes(tokyo.minutes)}`}
        </span>
        {/* 行全体がスキー場ページへのリンクなので、出典のリンクは上に重ねる */}
        <a
          href={x.source.url}
          target="_blank"
          rel="noopener noreferrer"
          className="tlink relative z-10 inline-flex w-fit items-center gap-1 text-xs font-semibold text-navy-700"
        >
          出典：{r.name} {x.source.label}
          <ExternalIcon />
          <span className="sr-only">（新しいタブで開く）</span>
        </a>
      </span>
    );
  };
}

export default function ShortTicketPage() {
  const all = shortTicketsByResort();
  const groups = [
    {
      id: "big",
      heading: "1日券より1,000円以上安い短時間券",
      items: all.filter((x) => x.saving >= 1000),
    },
    {
      id: "small",
      heading: "1日券との差が1,000円未満のスキー場",
      items: all.filter((x) => x.saving < 1000),
    },
  ].filter((g) => g.items.length > 0);
  const top = all[0];
  const topNames = top
    ? all
        .filter((x) => x.saving === top.saving)
        .map((x) => x.resort.name)
        .join("・")
    : "";
  const hours = all.filter((x) => x.kind === "hours").length;
  const small = all.filter((x) => x.saving <= 500).length;
  const notCurrent = all.filter((x) => x.season !== "current").length;
  return (
    <GuidePage
      path="/short-ticket"
      title={title}
      lead={`公式サイトの料金表に4時間券・半日券などの短時間券が載っているスキー場${all.length}か所を、大人1日券との差額が大きい順に並べました。${top ? `差がいちばん大きいのは${topNames}（${yen(top.saving)}）。` : ""}一方で${small}か所は差が500円以下なので、少しでも長く滑るなら1日券のほうが得です。${hours}か所は「○時間券」、ほかは午前券・午後券・半日券のように時刻で区切る券です。`}
      items={all.map((x) => x.resort)}
      prefFilter
    >
      {groups.map((g) => (
        <section key={g.id} className="flex flex-col gap-4">
          <IconHeading icon="ticket" count={`${g.items.length}か所`}>
            {g.heading}
          </IconHeading>
          <ResortList
            items={g.items.map((x) => x.resort)}
            note={noteFor(g.items)}
          />
        </section>
      ))}

      <p className="-mt-4 text-xs leading-relaxed text-sub">
        大人の料金です。差額は、同じ料金表の大人1日券（曜日・年齢などが同じもの。複数あるときは安いほう）との差で、料金表の最初の金額（窓口の料金など）どうしで比べています。ナイター付きや共通券、初滑り・春スキーなど期間限定の料金とは比べていません。スキー場ごとに短時間券が複数あるときは、差がいちばん大きい券を出しています。
        {formatJaDate(TICKETS_CHECKED_AT)}
        ごろに各スキー場の公式サイトで確認した料金表のとおりです
        {notCurrent > 0 &&
          `（${notCurrent}か所は昨季の料金か今季分か未確認の料金で、そのことを表示しています）`}
        。料金は変わることがあるので、買う前に公式サイトで確かめてください。
      </p>

      <section className="flex flex-col gap-4">
        <IconHeading icon="clock">時間券と午前・午後券のちがい</IconHeading>
        <ul className="grid gap-3 sm:grid-cols-2">
          <li className="flex flex-col gap-2 rounded-xl border border-line p-5">
            <h3 className="text-base font-bold text-navy-950">
              ○時間券（3〜5時間）
            </h3>
            <p className="text-sm leading-[1.8] text-[#4B5563]">
              決まった時間だけ使える券です。朝から昼まで、昼から夕方まで、と好きな時間帯に合わせやすいのが良いところ。数え始めが「買ったとき」か「最初にリフトに乗ったとき」か、何時から使えるかはスキー場ごとに違うので、公式の案内を確かめてください。
            </p>
          </li>
          <li className="flex flex-col gap-2 rounded-xl border border-line p-5">
            <h3 className="text-base font-bold text-navy-950">
              午前券・午後券・半日券
            </h3>
            <p className="text-sm leading-[1.8] text-[#4B5563]">
              「12:00から」「12:30で切り替え」のように、時刻で区切る券です。午後券は、渋滞を避けてゆっくり出かけた日や、着くのが昼すぎになる日に向いています。使える時刻は券の名前に書かれていないこともあるので、出典のページで確かめてください。
            </p>
          </li>
        </ul>
      </section>

      <Panel icon="sparkle" title="短時間券が向いているのは" tone="mist">
        <BulletList>
          <li>
            はじめてのスキー・スノーボードや、小さな子どもと一緒の日。慣れないうちは2〜3時間で足が疲れてしまうことが多く、1日券を使い切れないことがあります。
          </li>
          <li>
            日帰りで、帰りの渋滞を避けて早めに切り上げたい日。午前中だけ滑って昼すぎに出れば、夕方の混む時間より前に高速に乗れます。東京駅からの車の時間は、渋滞・雪道を含まない目安です。
          </li>
          <li>
            泊まりの帰りの日。2日目は午前だけ滑って帰る、という使い方なら、1日券より安く済みます。
          </li>
          <li>
            反対に、休憩を入れながら朝から夕方まで滑るなら1日券のほうが得です。差が500円ほどのスキー場では、迷ったら1日券を選んでおくと時間を気にせずに済みます。
          </li>
        </BulletList>
      </Panel>

      <Panel icon="ticket" title="1日券をもっと安く買うなら">
        <p className="text-sm leading-[1.8] text-[#4B5563]">
          Web割・早割があるスキー場では、1日券でも窓口より安く買えることがあります。
          <Link href="/tickets" className="tlink font-semibold">
            リフト券の料金比較
          </Link>
          と
          <Link href="/early-bird" className="tlink font-semibold">
            早割リフト券まとめ
          </Link>
          、交通費・レンタルを含めた総額は
          <Link href="/cost" className="tlink font-semibold">
            1日の費用（総額で比較）
          </Link>
          で比べられます。
        </p>
      </Panel>
    </GuidePage>
  );
}
