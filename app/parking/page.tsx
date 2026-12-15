import type { Metadata } from "next";
import Link from "next/link";
import { GuidePage, ResortList } from "@/components/GuidePage";
import { IconHeading } from "@/components/IconHeading";
import { BulletList, Panel } from "@/components/Panel";
import {
  PARKING,
  PARKING_KIND,
  type Parking,
  type ParkingKind,
  parkingByKind,
} from "@/lib/parking";
import { getResort, type Resort } from "@/lib/resorts";
import { pageMetadata } from "@/lib/seo";
import { formatJaDate } from "@/lib/site";

const title = "駐車場が無料のスキー場【2026-27】土日も無料・平日だけ無料";
const description =
  "関東から行けるスキー場の駐車場料金を、全日無料・平日だけ無料・有料に分けてまとめました。土日の料金、収容台数、無料になる条件（4人乗車・15時以降など）も。料金は各スキー場の公式サイトで確認。";

export const metadata: Metadata = pageMetadata("/parking", title, description);

export const revalidate = 21600;

const ORDER: ParkingKind[] = ["free", "weekday-free", "paid"];

const resortsOf = (list: Parking[]): Resort[] =>
  list.flatMap((p) => {
    const r = getResort(p.resortId);
    return r ? [r] : [];
  });

function noteFor(list: Parking[]) {
  return (r: Resort) => {
    const p = list.find((x) => x.resortId === r.id);
    if (!p) return null;
    return (
      <span className="flex flex-col gap-0.5">
        <span>
          <strong className="font-bold text-navy-950">{p.summary}</strong>
          {p.capacity && `（${p.capacity}）`}
        </span>
        {p.note && <span className="text-xs text-sub">{p.note}</span>}
        <a
          href={p.source.url}
          target="_blank"
          rel="noopener noreferrer"
          className="relative z-10 self-start text-xs text-sub underline underline-offset-2 hover:text-navy-700"
        >
          出典：{p.source.label}
          <span className="sr-only">（新しいタブで開く）</span>
        </a>
      </span>
    );
  };
}

export default function ParkingPage() {
  const free = parkingByKind("free");
  const weekday = parkingByKind("weekday-free");
  const all = resortsOf(PARKING);
  const fees = weekday.flatMap((p) => (p.fee ? [p.fee] : []));
  const common = fees.filter((f) => f === 1000).length;
  return (
    <GuidePage
      path="/parking"
      title={title}
      lead={`公式サイトで駐車場の料金を確かめられた${all.length}か所のうち、土日も含めて全日無料なのは${free.length}か所、平日だけ無料で土日祝は有料なのは${weekday.length}か所です。土日祝に有料のスキー場は1台1,000円のところが多く（${fees.length}か所中${common}か所）、4人以上の乗車や15時以降で無料になるスキー場もあります。`}
      items={all}
      prefFilter
    >
      {ORDER.map((k) => {
        const list = parkingByKind(k);
        if (list.length === 0) return null;
        return (
          <section key={k} className="flex flex-col gap-4">
            <IconHeading icon="car" count={`${list.length}か所`}>
              {PARKING_KIND[k].heading}
            </IconHeading>
            <ResortList items={resortsOf(list)} note={noteFor(list)} />
          </section>
        );
      })}

      <Panel icon="sparkle" title="駐車場で気をつけること" tone="mist">
        <BulletList>
          <li>
            土日祝は朝早くに満車になるスキー場があります。遅く着くと、ゲレンデから遠い駐車場やシャトルバスで移動する駐車場に案内されることがあります。
          </li>
          <li>
            年末年始は土日祝と同じ扱い（有料）のスキー場が多いです。対象の日はスキー場ごとに違うので、各スキー場の公式サイトで確かめてください。
          </li>
          <li>
            車なしで行くなら
            <Link href="/train" className="tlink font-semibold">
              電車で行けるスキー場
            </Link>
            、高速代と時間の目安は
            <Link href="/near-tokyo" className="tlink font-semibold">
              東京から近いスキー場
            </Link>
            にまとめています。
          </li>
        </BulletList>
      </Panel>

      <p className="text-[11px] leading-relaxed text-muted">
        普通車1台・1日の料金。{formatJaDate(PARKING[0].checkedAt)}
        に各スキー場の公式サイト（アクセス・駐車場のページ）で確認。公式サイトで料金を確かめられなかったスキー場は入っていません。
      </p>
    </GuidePage>
  );
}
