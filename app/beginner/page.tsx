import type { Metadata } from "next";
import Link from "next/link";
import { FIRST_DAY_ID, FirstDayGuide } from "@/components/FirstDayGuide";
import { GuidePage, ResortList } from "@/components/GuidePage";
import { IconHeading } from "@/components/IconHeading";
import { BulletList, Panel } from "@/components/Panel";
import {
  beginnerAreaResorts,
  beginnerShareRows,
  courseSource,
  LONG_BEGINNER_MAX_SLOPE,
  LONG_BEGINNER_MIN_LENGTH,
  longBeginnerRows,
  SHARE_MIN_COURSES,
} from "@/lib/beginner";
import type { Resort } from "@/lib/resorts";
import { pageMetadata } from "@/lib/seo";
import { formatJaDate } from "@/lib/site";

const title = "初心者におすすめのスキー場【2026-27】関東から行ける";
const description =
  "関東から行けるスキー場から、ゆるやかで長い初級コースがあるスキー場、初級コースが半分以上のスキー場、初心者向けのゲレンデがあるスキー場をまとめました。スノボが初めての人向けに、初日の滑り方のコツも紹介しています。";

export const metadata: Metadata = pageMetadata("/beginner", title, description);

// オープン予定日を過ぎたら「営業中」に切り替わるよう、6時間ごとに作り直す
export const revalidate = 21600;

/** 1500 → "1.5km"（区切りの長さの表示） */
const km = (m: number) => `${m / 1000}km`;
/** 5280 → "5,280m"（コースの長さの表示） */
const meters = (m: number) => `${m.toLocaleString("ja-JP")}m`;

export default function BeginnerPage() {
  const long = longBeginnerRows();
  const share = beginnerShareRows();
  const areas = beginnerAreaResorts();
  const all = [
    ...new Map(
      [
        ...long.map((x) => x.resort),
        ...share.map((x) => x.resort),
        ...areas,
      ].map((r) => [r.id, r]),
    ).values(),
  ];
  const top = long[0];
  const checked = [
    ...new Set(
      all.flatMap((r) => {
        const s = courseSource(r.id);
        return s ? [s.checkedAt] : [];
      }),
    ),
  ].sort();

  const longNote = (r: Resort) => {
    const row = long.find((x) => x.resort.id === r.id);
    if (!row) return null;
    return (
      <span>
        <span className="font-bold text-navy-950">
          初級「{row.course.name}」{meters(row.course.length)}
        </span>
        ・最大斜度{row.course.maxSlope}度
      </span>
    );
  };

  const shareNote = (r: Resort) => {
    const row = share.find((x) => x.resort.id === r.id);
    if (!row) return null;
    return (
      <span>
        <span className="font-bold text-navy-950">
          初級を含むコース {row.beginner}本／{row.total}本
        </span>
        {row.official !== undefined && `（公式の初級の割合 ${row.official}%）`}
      </span>
    );
  };

  return (
    <GuidePage
      path="/beginner"
      title={title}
      lead={`初めてや久しぶりのスキー・スノーボードなら、ゆるやかな初級コースが長く続くか、初級コースがたくさんあるかで選ぶと安心です。長さ${km(LONG_BEGINNER_MIN_LENGTH)}以上・最大斜度${LONG_BEGINNER_MAX_SLOPE}度以下の初級コースがあるスキー場は${long.length}か所${top ? `で、いちばん長いのは${top.resort.name}の「${top.course.name}」（${meters(top.course.length)}）` : ""}です。初級コースが半分以上のスキー場は${share.length}か所あります。`}
      items={all}
      prefFilter
      top={
        <p className="text-sm leading-[1.8] text-[#4B5563]">
          スノーボードが初めてなら、
          <a href={`#${FIRST_DAY_ID}`} className="tlink font-semibold">
            初日の滑り方のコツ
          </a>
          も先に見ておくと安心です。
        </p>
      }
    >
      <section className="flex flex-col gap-4">
        <IconHeading icon="mountain" count={`${long.length}か所`}>
          ゆるやかで長い初級コースがあるスキー場
        </IconHeading>
        <p className="text-sm leading-[1.8] text-[#4B5563]">
          長さ{km(LONG_BEGINNER_MIN_LENGTH)}以上・最大斜度
          {LONG_BEGINNER_MAX_SLOPE}
          度以下の初級コースを、長い順に並べました。リフトに何度も乗らずに長く滑れるので、ターンの練習がしやすいコースです。最大斜度はコースでいちばん急なところの角度で、10度前後ならかなりゆるやか、20度ほどになると初心者には少し急に感じます。
        </p>
        <ResortList items={long.map((x) => x.resort)} note={longNote} />
      </section>

      <section className="flex flex-col gap-4">
        <IconHeading icon="layers" count={`${share.length}か所`}>
          初級コースが半分以上のスキー場
        </IconHeading>
        <p className="text-sm leading-[1.8] text-[#4B5563]">
          公式のコース紹介でレベルの分かるコースが{SHARE_MIN_COURSES}
          本以上あり、そのうち初級を含むコース（初級〜中級も含む）が半分以上のスキー場です。滑れるコースを選びやすく、グループで上達の差があっても一緒に回りやすいのが利点です。本数で数えているので、ゲレンデの面積の割合とは違います。
        </p>
        <ResortList
          items={share.map((x) => x.resort)}
          note={shareNote}
          compact
        />
      </section>

      {areas.length > 0 && (
        <section className="flex flex-col gap-4">
          <IconHeading icon="star" count={`${areas.length}か所`}>
            初心者向けのゲレンデがあるスキー場
          </IconHeading>
          <p className="text-sm leading-[1.8] text-[#4B5563]">
            初心者向けのゲレンデや練習エリアがあるスキー場です。小さめのスキー場も多く、まずは雪の上に慣れたいときに向いています。
          </p>
          <ResortList items={areas} />
        </section>
      )}

      <FirstDayGuide />

      <Panel icon="sparkle" title="初心者が選ぶときのポイント" tone="mist">
        <BulletList>
          <li>
            初級コースでも、上のほうや途中に短い急斜面があることがあります。最大斜度の数字と、各スキー場のページのコース一覧を見て、無理なく下りられるコースか確かめてください。
          </li>
          <li>
            山頂からの長い初級コースは、ゴンドラやリフトを乗り継いで上がることが多く、天気が悪い日は上のほうが吹雪いて見通しが悪くなります。最初は麓の短い初級コースで慣れてから上がるのがおすすめです。
          </li>
          <li>
            12月の営業開始直後や雪の少ない時期は、山頂からの長いコースがまだ滑れないことがあります。出かける前に、各スキー場の公式サイトでコースの滑走状況を確かめてください。
          </li>
          <li>
            初めてならスクールのレッスンを受けると、転び方や止まり方から教えてもらえて上達が早くなります。週末は満員になりやすいので、予約できるスキー場では前もって予約を。
          </li>
        </BulletList>
      </Panel>

      <Panel icon="rental" title="あわせて読みたい">
        <ul className="flex flex-col gap-2 text-sm leading-[1.7] text-[#4B5563]">
          <li>
            板やウェアを持っていないなら、
            <Link href="/rental" className="tlink font-semibold">
              レンタル料金の比較
            </Link>
            で、セットの料金を比べられます。
          </li>
          <li>
            こどもと一緒なら、
            <Link href="/kids" className="tlink font-semibold">
              子連れ・ファミリー向けのスキー場
            </Link>
            も見てください。
          </li>
          <li>
            車で日帰りするなら、
            <Link href="/near-tokyo" className="tlink font-semibold">
              東京から近いスキー場
            </Link>
            に所要時間の目安をまとめています。
          </li>
        </ul>
      </Panel>

      <p className="text-xs leading-[1.7] text-sub">
        コース名・レベル・長さ・最大斜度は、各スキー場の公式サイトのコース紹介・ゲレンデマップに載っている値です
        {checked.length > 0 &&
          `（${checked.map(formatJaDate).join("・")}に確認）`}
        。初級・中級・上級の分け方はスキー場ごとに違います。出典は各スキー場のページのコース一覧から開けます。
      </p>
    </GuidePage>
  );
}
