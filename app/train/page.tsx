import type { Metadata } from "next";
import Link from "next/link";
import { GuidePage, ResortList } from "@/components/GuidePage";
import { IconHeading } from "@/components/IconHeading";
import { BulletList, Panel } from "@/components/Panel";
import { legLabel } from "@/components/resort/TrainSection";
import { getResort, type Resort } from "@/lib/resorts";
import { pageMetadata } from "@/lib/seo";
import { formatJaDate } from "@/lib/site";
import { STATION_PAGES, stationPath } from "@/lib/station-pages";
import {
  allTrainRoutes,
  formatTrainMinutes,
  JR_CHECKED,
  JR_TIMETABLE,
  type TrainRoute,
} from "@/lib/trains";

const title = "電車で行けるスキー場【2026-27】東京駅からの時間が短い順";
const description =
  "新幹線と駅からのバス・徒歩で行ける関東近郊のスキー場を、東京駅からの最速の所要時間が短い順にまとめました。駅直結・徒歩圏から、無料シャトルバス、長野駅からのバスで行く白馬・志賀高原のスキー場まで。駅からの行き方は各スキー場・バス会社の公式サイト、新幹線の時間はJR東日本の時刻表で確認。";

export const metadata: Metadata = pageMetadata("/train", title, description);

export const revalidate = 21600;

const GROUPS: {
  key: string;
  heading: string;
  match: (r: TrainRoute) => boolean;
}[] = [
  {
    key: "90",
    heading: "東京駅から1時間30分以内",
    match: (r) => r.total !== undefined && r.total <= 90,
  },
  {
    key: "120",
    heading: "東京駅から1時間30分〜2時間",
    match: (r) => r.total !== undefined && r.total > 90 && r.total <= 120,
  },
  {
    key: "more",
    heading: "東京駅から2時間以上",
    match: (r) => r.total !== undefined && r.total > 120,
  },
  {
    key: "local",
    heading: "在来線の駅から行けるスキー場",
    match: (r) => r.total === undefined,
  },
];

function resortOf(r: TrainRoute): Resort[] {
  const x = getResort(r.resortId);
  return x ? [x] : [];
}

function noteFor(routes: TrainRoute[]) {
  return (res: Resort) => {
    const r = routes.find((x) => x.resortId === res.id);
    if (!r) return null;
    return (
      <span className="flex flex-col gap-0.5">
        <span>
          {r.total !== undefined && (
            <strong className="font-bold text-navy-950">
              最速 約{formatTrainMinutes(r.total)}
            </strong>
          )}
          {r.total !== undefined && "："}
          {r.station.fromTokyo !== undefined &&
            `東京駅→${r.station.line}${r.station.fromTokyo}分→`}
          {r.station.name}から{legLabel(r)}
        </span>
        {(r.fare || r.reservation) && (
          <span className="text-xs text-sub">
            {[r.fare, r.reservation].filter(Boolean).join("・")}
          </span>
        )}
      </span>
    );
  };
}

export default function TrainPage() {
  // 同じスキー場に複数の行き方があれば、東京駅からいちばん早いものだけ使う
  const seen = new Set<string>();
  const routes = allTrainRoutes().filter((r) => {
    if (seen.has(r.resortId)) return false;
    seen.add(r.resortId);
    return true;
  });
  const all = routes.flatMap(resortOf);
  const walk = routes.filter((r) => r.kind === "直結" || r.kind === "徒歩");
  const fastest = routes[0];
  return (
    <GuidePage
      path="/train"
      title={title}
      lead={`車がなくても、新幹線と駅からのバスで行けるスキー場は${all.length}か所あります。いちばん早いのは${getResort(fastest.resortId)?.name}で、東京駅から最速 約${formatTrainMinutes(fastest.total ?? 0)}。駅直結・駅から歩けるスキー場は${walk.length}か所です。時間は乗り継ぎの待ちを含まない目安なので、バスの時刻表とあわせて確かめてください。`}
      items={all}
      top={
        <Panel icon="train" title="駅から探す">
          <div className="flex flex-wrap gap-2">
            {STATION_PAGES.map((st) => (
              <Link
                key={st.id}
                href={stationPath(st)}
                className="chip inline-flex min-h-9 items-center rounded-lg border border-line bg-white px-3 text-[13px] font-semibold text-navy-700"
              >
                {st.name}
              </Link>
            ))}
          </div>
        </Panel>
      }
      prefFilter
    >
      {GROUPS.map((g) => {
        const rs = routes.filter(g.match);
        if (rs.length === 0) return null;
        return (
          <section key={g.key} className="flex flex-col gap-4">
            <IconHeading icon="train" count={`${rs.length}か所`}>
              {g.heading}
            </IconHeading>
            <ResortList items={rs.flatMap(resortOf)} note={noteFor(rs)} />
          </section>
        );
      })}

      <Panel icon="sparkle" title="電車で行くときのコツ" tone="mist">
        <BulletList>
          <li>
            駅からのバスは予約制が多く、前日の夕方で締め切るものもあります。各スキー場のページから公式の時刻表を開けます。
          </li>
          <li>
            新幹線の時間はいちばん早い列車です。各駅停車の新幹線だと10〜20分ほど長くなります。
          </li>
          <li>
            板やブーツは現地で借りると身軽です。料金は
            <Link href="/rental" className="tlink font-semibold">
              レンタル料金の比較
            </Link>
            にまとめています。
          </li>
        </BulletList>
      </Panel>

      <p className="text-[11px] leading-relaxed text-muted">
        駅からの行き方は各スキー場・バス会社（白馬はアルピコ交通、志賀高原・斑尾・赤倉温泉は長電バス、野沢温泉はのざわ温泉交通、杉ノ原は妙高市）の公式サイトで確認。新幹線の時間は
        <a
          href={JR_TIMETABLE.url}
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-2"
        >
          {JR_TIMETABLE.label}
        </a>
        （{formatJaDate(JR_CHECKED)}確認）。シャトルバスの運賃・運行日は
        <Link href="/shuttle" className="underline underline-offset-2">
          シャトルバスで行けるスキー場
        </Link>
        にもまとめています。
      </p>
    </GuidePage>
  );
}
