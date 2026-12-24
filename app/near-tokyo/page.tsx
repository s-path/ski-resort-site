import type { Metadata } from "next";
import Link from "next/link";
import { ExternalIcon } from "@/components/Badges";
import { GuidePage, ResortList } from "@/components/GuidePage";
import { IconHeading } from "@/components/IconHeading";
import { BulletList, Panel } from "@/components/Panel";
import { ETC_DISCOUNTS } from "@/components/resort/DriveSection";
import { DRIVE_MADE_AT, driveFrom, formatMinutes, yen } from "@/lib/drive";
import { type Resort, resorts } from "@/lib/resorts";
import { pageMetadata } from "@/lib/seo";
import { formatJaDate } from "@/lib/site";

const title = "関東から日帰りできるスキー場【2026-27】東京から車で近い順";
const description =
  "関東から日帰りで行けるスキー場を、東京駅から車で行く所要時間の目安が短い順にまとめました。2時間30分・3時間・3時間30分以内に分け、降りるIC・土日祝の高速代（往復）・大宮駅からの時間も比べられます。日帰りのコツと電車で行ける所も紹介。";

export const metadata: Metadata = pageMetadata(
  "/near-tokyo",
  title,
  description,
);

// オープン予定日を過ぎたら「営業中」に切り替わるよう、6時間ごとに作り直す
export const revalidate = 21600;

/** 東京駅からの時間で分ける区切り（分） */
const BANDS = [
  { max: 150, heading: "2時間30分以内" },
  { max: 180, heading: "2時間30分〜3時間" },
  { max: 210, heading: "3時間〜3時間30分" },
] as const;

type Row = {
  resort: Resort;
  minutes: number;
  tokyo: NonNullable<ReturnType<typeof driveFrom>>;
  omiya?: ReturnType<typeof driveFrom>;
};

function rows(): Row[] {
  return resorts
    .filter((r) => r.status !== "closed")
    .flatMap((r) => {
      const tokyo = driveFrom(r, "tokyo");
      if (!tokyo) return [];
      return [
        {
          resort: r,
          minutes: tokyo.minutes,
          tokyo,
          omiya: driveFrom(r, "omiya"),
        },
      ];
    })
    .sort(
      (a, b) =>
        a.minutes - b.minutes ||
        a.resort.name.localeCompare(b.resort.name, "ja"),
    );
}

function noteFor(list: Row[]) {
  return (r: Resort) => {
    const row = list.find((x) => x.resort.id === r.id);
    if (!row) return null;
    const h = row.tokyo.estimate.highway;
    return (
      <span className="flex flex-col gap-0.5">
        <span>
          <span className="font-bold text-navy-950">
            東京駅から約{formatMinutes(row.minutes)}
          </span>
          {h ? `（${h.exit}で降りる）` : "（一般道）"}
        </span>
        <span className="text-xs text-sub">
          {h && `土日祝の高速代 往復約${yen(h.tollWeekend * 2)}`}
          {h && row.omiya && "・"}
          {row.omiya && `大宮駅から約${formatMinutes(row.omiya.minutes)}`}
        </span>
      </span>
    );
  };
}

export default function NearTokyoPage() {
  const all = rows();
  const groups = BANDS.map((b, i) => ({
    ...b,
    items: all.filter(
      (x) => x.minutes <= b.max && (i === 0 || x.minutes > BANDS[i - 1].max),
    ),
  })).filter((g) => g.items.length > 0);
  const listed = groups.flatMap((g) => g.items);
  const nearest = listed[0];
  const within3h = all.filter((x) => x.minutes <= 180).length;
  return (
    <GuidePage
      path="/near-tokyo"
      title={title}
      lead={`関東から日帰りしやすいスキー場として、東京駅から車で行くときの所要時間の目安が短い順に、3時間30分以内のスキー場${listed.length}か所を並べました。3時間以内は${within3h}か所${nearest ? `で、いちばん近いのは${nearest.resort.name}（約${formatMinutes(nearest.minutes)}）` : ""}です。どれも渋滞や雪道を含まない目安なので、土日の朝夕は1〜2時間ほど余裕をみてください。`}
      items={listed.map((x) => x.resort)}
      prefFilter
    >
      {groups.map((g) => (
        <section key={g.heading} className="flex flex-col gap-4">
          <IconHeading icon="car" count={`${g.items.length}か所`}>
            東京駅から{g.heading}
          </IconHeading>
          <ResortList
            items={g.items.map((x) => x.resort)}
            note={noteFor(g.items)}
          />
        </section>
      ))}

      <Panel icon="sparkle" title="日帰りで行くときのコツ" tone="mist">
        <BulletList>
          <li>
            時間は東京駅を出発して、首都高・高速道路を渋滞なしで走ったときの目安です。土日の朝は関越道・東北道・中央道の下りが、夕方は上りが混みやすく、帰りは1〜2時間多くかかることもあります。
          </li>
          <li>
            近いスキー場でも、ICからの山道は雪や凍結で時間が延びます。スタッドレスタイヤかチェーンは必ず用意してください。チェーン規制の区間では、スタッドレスでもチェーンが必要になることがあります。
          </li>
          <li>
            高速代は土日祝の休日割引（地方部3割引）を当てた目安で、12/26〜1/11と3/20〜22の土日祝は割引がなく、もっと高くなります。往復の高速代とリフト券を合わせて比べると、少し遠くても安く済むことがあります。
          </li>
          <li>
            運転の疲れを減らすなら、朝早く出て15時ごろに切り上げるのがおすすめです。ナイターまで滑るなら
            <Link href="/night" className="tlink font-semibold">
              ナイター営業のスキー場
            </Link>
            も見てください。
          </li>
        </BulletList>
      </Panel>

      <Panel icon="deal" title="高速代を安くする割引">
        <ul className="flex flex-col gap-3">
          {ETC_DISCOUNTS.map((d) => (
            <li key={d.title} className="flex flex-col gap-0.5 text-sm">
              <a
                href={d.url}
                target="_blank"
                rel="noopener noreferrer"
                className="tlink inline-flex w-fit items-center gap-1 font-semibold text-navy-700"
              >
                {d.title}
                <ExternalIcon />
                <span className="sr-only">（新しいタブで開く）</span>
              </a>
              <span className="leading-[1.7] text-[#4B5563]">{d.detail}</span>
            </li>
          ))}
        </ul>
        <p className="text-xs text-sub">2026年12月25日にNEXCOの発表で確認</p>
      </Panel>

      <Panel icon="train" title="車がないときは（電車で日帰り）">
        <p className="text-sm leading-[1.8] text-[#4B5563]">
          新幹線の駅から近いスキー場なら、電車でも日帰りできます。東京駅からの時間は
          <Link href="/train" className="tlink font-semibold">
            電車で行けるスキー場
          </Link>
          に、駅から無料のバスが出ているところは
          <Link href="/shuttle" className="tlink font-semibold">
            シャトルバスで行けるスキー場
          </Link>
          にまとめています。
        </p>
      </Panel>

      <Panel icon="deal" title="日帰りの費用を比べるなら">
        <p className="text-sm leading-[1.8] text-[#4B5563]">
          リフト券と往復の高速代を足した「1日に最低かかる額」で比べると、近いのに安い所、遠いけれど合計は変わらない所が分かります。
          <Link href="/cost" className="tlink font-semibold">
            スキー・スノボ1日の費用（総額で比較）
          </Link>
          を見てください。
        </p>
      </Panel>

      <p className="text-xs leading-[1.7] text-sub">
        所要時間・高速料金は、地図をもとにした概算（
        {formatJaDate(DRIVE_MADE_AT)}
        作成）です。渋滞・積雪・チェーン規制は含みません。高速料金はETC・普通車で、首都高を含みます。各スキー場のページに、高崎・宇都宮・大宮など主要駅からの目安とGoogleマップの道のりへのリンクがあります。
      </p>
    </GuidePage>
  );
}
