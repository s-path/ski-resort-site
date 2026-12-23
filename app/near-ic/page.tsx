import type { Metadata } from "next";
import Link from "next/link";
import { GuidePage, ResortList } from "@/components/GuidePage";
import { IconHeading } from "@/components/IconHeading";
import { BulletList, Panel } from "@/components/Panel";
import { DRIVE_MADE_AT, driveFrom, formatMinutes } from "@/lib/drive";
import { type Resort, resorts } from "@/lib/resorts";
import { pageMetadata } from "@/lib/seo";
import { formatJaDate } from "@/lib/site";

const title = "高速ICから近いスキー場【2026-27】雪道の運転が短い順（関東から）";
const description =
  "関東から車で行けるスキー場を、高速道路のICを降りてからスキー場までの時間の目安が短い順にまとめました。ICから10分以内・20分以内に分け、降りるIC・距離・東京駅からの所要時間も比べられます。雪道の運転に慣れていない人向けの注意点も。";

export const metadata: Metadata = pageMetadata("/near-ic", title, description);

// オープン予定日を過ぎたら「営業中」に切り替わるよう、6時間ごとに作り直す
export const revalidate = 21600;

/** ICを降りてからの時間で分ける区切り（分） */
const BANDS = [
  { max: 10, heading: "ICから10分以内" },
  { max: 20, heading: "ICから20分以内" },
] as const;

type Row = {
  resort: Resort;
  exit: string;
  exitMinutes: number;
  exitKm: number;
  /** 東京駅からの所要時間の目安（分） */
  total: number;
};

/** 東京駅から高速で行くときに降りるICと、そこからの時間（高速を使わないスキー場は入れない） */
function rows(): Row[] {
  return resorts
    .filter((r) => r.status !== "closed")
    .flatMap((r) => {
      const d = driveFrom(r, "tokyo");
      const h = d?.estimate.highway;
      if (!d || !h) return [];
      return [
        {
          resort: r,
          exit: h.exit,
          exitMinutes: h.exitMinutes,
          exitKm: h.exitKm,
          total: d.minutes,
        },
      ];
    })
    .sort(
      (a, b) =>
        a.exitMinutes - b.exitMinutes ||
        a.total - b.total ||
        a.resort.name.localeCompare(b.resort.name, "ja"),
    );
}

function noteFor(list: Row[]) {
  return (r: Resort) => {
    const row = list.find((x) => x.resort.id === r.id);
    if (!row) return null;
    return (
      <span className="flex flex-col gap-0.5">
        <span>
          <span className="font-bold text-navy-950">
            {row.exit}から約{row.exitMinutes}分
          </span>
          （約{row.exitKm}km）
        </span>
        <span className="text-xs text-sub">
          東京駅から約{formatMinutes(row.total)}
        </span>
      </span>
    );
  };
}

export default function NearIcPage() {
  const all = rows();
  const groups = BANDS.map((b, i) => ({
    ...b,
    items: all.filter(
      (x) =>
        x.exitMinutes <= b.max && (i === 0 || x.exitMinutes > BANDS[i - 1].max),
    ),
  })).filter((g) => g.items.length > 0);
  const listed = groups.flatMap((g) => g.items);
  const within5 = all.filter((x) => x.exitMinutes <= 5);
  const within10 = all.filter((x) => x.exitMinutes <= 10).length;
  const yuzawaArea = listed.filter((x) =>
    /湯沢IC|塩沢石打IC|六日町IC/.test(x.exit),
  ).length;
  const far = all.filter((x) => x.exitMinutes >= 30);
  return (
    <GuidePage
      path="/near-ic"
      title={title}
      lead={`雪道の運転に慣れていないなら、高速道路を降りてから山道を走る時間が短いスキー場が安心です。東京駅から車で行くときに降りるICから、スキー場までの時間の目安が20分以内のスキー場${listed.length}か所を短い順に並べました。10分以内は${within10}か所${within5.length > 0 ? `で、5分ほどで着くのは${within5.map((x) => x.resort.name).join("・")}です` : "です"}。${listed.length}か所のうち${yuzawaArea}か所は、関越道の湯沢・塩沢石打・六日町ICで降りる新潟の湯沢・南魚沼エリアに集まっています。`}
      items={listed.map((x) => x.resort)}
      prefFilter
    >
      {groups.map((g) => (
        <section key={g.heading} className="flex flex-col gap-4">
          <IconHeading icon="car" count={`${g.items.length}か所`}>
            {g.heading}
          </IconHeading>
          <ResortList
            items={g.items.map((x) => x.resort)}
            note={noteFor(g.items)}
          />
        </section>
      ))}

      <Panel
        icon="sparkle"
        title="ICから近いスキー場を選ぶときの注意"
        tone="mist"
      >
        <BulletList>
          <li>
            ICから近くても、雪道がないわけではありません。関越道の湯沢IC周辺のように、高速道路そのものが雪や凍結になる区間もあります。スタッドレスタイヤかチェーンは必ず用意し、チェーン規制が出たときはスタッドレスでもチェーンが必要になることがあります。
          </li>
          <li>
            雪不足でオープンを延期しているスキー場もあります。出かける前に、各スキー場のバッジや
            <Link href="/postponed" className="tlink font-semibold">
              オープン延期・一時休業中
            </Link>
            で営業しているかを確かめてください。
          </li>
          <li>
            時間は渋滞・雪道・チェーン規制を含まない目安です。ICを降りてからの道は、雪の日や朝の凍結で倍近くかかることもあります。
          </li>
          <li>
            ICから30分以上かかるスキー場（{far.length}
            か所）は、峠道や細い山道を上ることが多いです。
            {far
              .slice(0, 3)
              .map((x) => x.resort.name)
              .join("・")}
            などに行くときは、明るいうちに着くよう早めに出ると安心です。
          </li>
          <li>
            雪道を運転したくないなら、
            <Link href="/train" className="tlink font-semibold">
              電車で行けるスキー場
            </Link>
            や
            <Link href="/shuttle" className="tlink font-semibold">
              シャトルバスで行けるスキー場
            </Link>
            も選べます。全体の所要時間で比べるなら
            <Link href="/near-tokyo" className="tlink font-semibold">
              東京から近いスキー場
            </Link>
            を見てください。
          </li>
        </BulletList>
      </Panel>

      <p className="text-[11px] leading-relaxed text-muted">
        東京駅から車で行くときに使う出口のICからの一般道の目安です。地図をもとにした概算（
        {formatJaDate(DRIVE_MADE_AT)}
        作成）で、各スキー場の公式のアクセス案内と少し違うことがあります。出かける前に各スキー場の公式サイトで道順と道路の状況を確かめてください。
      </p>
    </GuidePage>
  );
}
