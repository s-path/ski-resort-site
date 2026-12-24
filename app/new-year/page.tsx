import type { Metadata } from "next";
import { GuidePage, ResortList } from "@/components/GuidePage";
import { IconHeading } from "@/components/IconHeading";
import { BulletList, Panel } from "@/components/Panel";
import { StayAreaLinks } from "@/components/StayAreaLinks";
import { NEW_YEAR_BY, newYearResorts } from "@/lib/guides";
import { NIGHT } from "@/lib/night";
import { getResort, type Resort } from "@/lib/resorts";
import { seasonSuffix } from "@/lib/season";
import { pageMetadata } from "@/lib/seo";

const title = "年末年始に滑れるスキー場【2026-27】関東から行ける・ナイターも";
const description =
  "2026年の年末から2027年のお正月に滑れる、関東から行けるスキー場をまとめました。すでに営業中のスキー場、年末までにオープン予定のスキー場、年末年始にナイター営業があるスキー場を一覧で確認できます。";

export const metadata: Metadata = pageMetadata("/new-year", title, description);

// オープン予定日を過ぎたら「営業中」に切り替わるよう、6時間ごとに作り直す
export const revalidate = 21600;

/** ナイター情報のうち、年末年始の営業が書かれているもの（「年末年始」「12/29〜」「12/31」など） */
const YEAR_END = /年末年始|12\/(29|30|31)|1\/[123](?!\d)/;

export default function NewYearPage() {
  const all = newYearResorts();
  const open = all.filter((r) => r.status === "open");
  const planned = all.filter((r) => r.status !== "open");
  const nights = NIGHT.filter((n) => YEAR_END.test(n.days)).flatMap((n) => {
    const r = getResort(n.id);
    return r ? [{ n, r }] : [];
  });
  const nightById = new Map(nights.map(({ n, r }) => [r.id, n]));
  const [, m, d] = NEW_YEAR_BY.split("-").map(Number);

  return (
    <GuidePage
      path="/new-year"
      title={title}
      lead={`年末年始に滑れる、関東から行けるスキー場${all.length}か所をまとめました。すでに営業中なのは${open.length}か所。${m}/${d}までにオープン予定のスキー場も、雪の量によってはオープンが延びたり、一部のコースだけの営業になったりします。年末年始のナイター営業がわかっているスキー場も載せています。`}
      items={all}
      prefFilter
    >
      <section className="flex flex-col gap-3" aria-labelledby="open-heading">
        <IconHeading icon="open" id="open-heading">
          もう営業中のスキー場（{open.length}か所）
        </IconHeading>
        <p className="text-sm leading-[1.8] text-[#4B5563]">
          すでに滑れるスキー場です。年末年始もコースが広がっていることが多く、予定を立てやすいのはこちらです。
        </p>
        <ResortList items={open} compact />
      </section>

      <StayAreaLinks
        id="newyear-stay-heading"
        title="年末年始に泊まるエリアの宿を探す"
        lead="もう営業中のスキー場があるエリアだけを並べています。年末年始は宿が早く埋まるので、すでに滑れるスキー場の近くから探すと、オープン延期に振り回されずに予定を立てられます。"
        resorts={open}
        rowLabel="営業中"
        max={10}
      />

      <section
        className="flex flex-col gap-3"
        aria-labelledby="planned-heading"
      >
        <IconHeading icon="calendar" id="planned-heading">
          年末までにオープン予定（{planned.length}か所）
        </IconHeading>
        <p className="text-sm leading-[1.8] text-[#4B5563]">
          オープンが近づいたら、公式サイトやSNSでオープン日と滑れるコースを確かめてから出かけてください。オープンが遅いスキー場ほど、雪不足で延期になることがあります。
        </p>
        <ResortList items={planned} />
      </section>

      {nights.length > 0 && (
        <section
          className="flex flex-col gap-3"
          aria-labelledby="night-heading"
        >
          <IconHeading icon="moon" id="night-heading">
            年末年始にナイター営業があるスキー場（{nights.length}か所）
          </IconHeading>
          <p className="text-sm leading-[1.8] text-[#4B5563]">
            年末年始は、ふだん週末だけのナイターを特別に営業するスキー場があります。昼に出発して夕方から滑ったり、大晦日の夜に滑ったりできます。
          </p>
          <ResortList
            items={nights.map(({ r }) => r)}
            compact
            note={(r: Resort) => {
              const n = nightById.get(r.id);
              return n
                ? `ナイター：${n.days} ${n.hours}${seasonSuffix(n.season)}`
                : null;
            }}
          />
        </section>
      )}

      <Panel icon="sparkle" title="年末年始に出かけるときのコツ" tone="mist">
        <BulletList>
          <li>
            年末年始はスキー場が特に混む時期です。朝いちばんに着くか、お昼どきをずらして滑ると、リフトの待ち時間が短くなります。
          </li>
          <li>
            帰省やスキーの車で高速道路が混みます。出発の前に、道路会社の渋滞予測を確かめておくと安心です。12/26・27と1/1〜3は、高速道路の休日割引（3割引）もありません。
          </li>
          <li>
            レンタルやスクールは、年末年始は予約でいっぱいになることがあります。早めに予約しておきましょう。
          </li>
          <li>
            リフト券は、ネットで先に買うと安くなったり、窓口に並ばずに済んだりするスキー場があります。
          </li>
          <li>
            大晦日や元日は、食堂や温泉の営業時間が変わることがあります。公式サイトのお知らせを見てから出かけてください。
          </li>
        </BulletList>
      </Panel>
    </GuidePage>
  );
}
