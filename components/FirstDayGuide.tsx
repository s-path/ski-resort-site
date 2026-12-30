import Link from "next/link";
import type { ReactNode } from "react";
import { IconHeading } from "@/components/IconHeading";
import { BulletList } from "@/components/Panel";

/** ページの上のほうから飛べるようにするための id */
export const FIRST_DAY_ID = "first-day";

/** 出典（公的機関・競技団体・メーカーの公式サイトだけ。2026-12-30 に確認） */
const SOURCES = [
  {
    label: "消費者庁「スノースポーツ中の事故に注意」",
    url: "https://www.caa.go.jp/policies/policy/consumer_safety/caution/caution_074/",
  },
  {
    label: "日本スノーボード協会「安全とマナーについて」",
    url: "https://www.jsba.or.jp/safety/manners/",
  },
  {
    label: "日本鋼索交通協会「スキー場からのお願い」",
    url: "https://www.nikokyo.or.jp/pages/24/",
  },
  {
    label: "Burton「Learn to Snowboard」（英語）",
    url: "https://www.burton.com/en-us/blogs/the-burton-blog/learn-to-snowboard",
  },
] as const;

function Step({
  no,
  title,
  children,
}: {
  no: number;
  title: string;
  children: ReactNode;
}) {
  return (
    <li className="flex flex-col gap-3 rounded-xl border border-line p-5">
      <h3 className="flex items-center gap-2.5 text-base font-bold text-navy-950">
        <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-navy-100 text-sm font-bold text-navy-700">
          {no}
        </span>
        {title}
      </h3>
      {children}
    </li>
  );
}

function Text({ children }: { children: ReactNode }) {
  return <p className="text-sm leading-[1.8] text-[#4B5563]">{children}</p>;
}

function Term({ children }: { children: ReactNode }) {
  return <span className="font-bold text-navy-950">{children}</span>;
}

/** スノーボードが初めての人向けの「初日の滑り方」（/beginner の一覧のあとに出す） */
export function FirstDayGuide() {
  return (
    <section id={FIRST_DAY_ID} className="flex scroll-mt-24 flex-col gap-4">
      <IconHeading icon="check">
        スノボ初心者の滑り方：初日に覚える5つのこと
      </IconHeading>
      <Text>
        初日の目標は、自分で止まれるようになることです。きれいなターンは、止まれるようになってからで間に合います。
      </Text>

      <div className="flex flex-col gap-3 rounded-xl bg-mist p-5">
        <h3 className="text-base font-bold text-navy-950">滑る前の準備</h3>
        <BulletList>
          <li>
            <Term>ヘルメット：</Term>
            規格に合ったものを、正しくかぶりましょう。自分で転んだけがのうち頭のけがの割合は、スノーボードが10.9%で、スキー（5.9%）の約2倍です（2023年2月、46スキー場の報告）。
          </li>
          <li>
            <Term>流れ止め：</Term>
            板が流れて人に当たらないように、必ず付けます。
          </li>
          <li>
            <Term>練習する場所：</Term>
            片足の練習は平らな所で。次は、下から見渡せる、ゆるくて幅の広い初心者コースへ移ります。
          </li>
        </BulletList>
      </div>

      <ol className="flex flex-col gap-3">
        <Step no={1} title="小さく転ぶ">
          <Text>
            ふらついたら、無理に立ち続けないで、先にしゃがんで低くなります。
          </Text>
          <BulletList>
            <li>
              <Term>後ろに転ぶとき：</Term>
              ひざを曲げてしゃがみ、そのままお尻から座ります。
            </li>
            <li>
              <Term>前に転ぶとき：</Term>
              ひざをついてから、ひじから先で受けます。
            </li>
            <li>
              <Term>手：</Term>
              雪に手をついて体を支えようとしないこと。手首のけがにつながります。
            </li>
          </BulletList>
          <Text>
            スノーボードで自分で転んだけがは、肩・腕・手首が約7割です。手首のけがは、その約7割が骨折でした（上と同じ報告）。
          </Text>
        </Step>

        <Step no={2} title="片足で進む">
          <Text>
            前の足だけを板に付けて、後ろの足で雪をけって進みます。進み始めたら、後ろの足を板の上（ビンディングの間）に乗せて、ひざを軽く曲げたまま滑ります。リフトの乗り降りで使う動きです。
          </Text>
        </Step>

        <Step no={3} title="板を横にして止まる">
          <Text>
            ゆるい坂で板を真横に向け、かかと側の縁（エッジ）で立ちます。ひざは軽く曲げておきます。
          </Text>
          <BulletList>
            <li>
              <Term>下りる：</Term>
              つま先側を少しずつ下げると、板がずれて下り始めます。
            </li>
            <li>
              <Term>止まる：</Term>
              足首を曲げてつま先側を上げ、体重をかかと側の縁に戻します。
            </li>
          </BulletList>
          <Text>思った所で止まれるようになってから、次に進みましょう。</Text>
        </Step>

        <Step no={4} title="木の葉のように左右へ動く">
          <Text>
            板を横にしたまま、行きたい方の足に少しずつ体重を乗せると、そちらへ進みます。両足に同じだけ体重を戻し、かかと側の縁を使うと止まります。左右でくり返すと、舞い落ちる木の葉のように下りられます。
          </Text>
        </Step>

        <Step no={5} title="リフトに乗って降りる">
          <Text>片足で進めて、止まれるようになってから乗ります。</Text>
          <BulletList>
            <li>
              <Term>乗る前：</Term>
              流れ止めを付け、かかとの後ろの背もたれ（ハイバック）をたたみます。不安なら、係の人に伝えましょう。
            </li>
            <li>
              <Term>降りるとき：</Term>
              板をまっすぐ前に向けて準備し、降りたらまっすぐ進みます。板をはき直すのは、ほかの人のじゃまにならない所で。
            </li>
            <li>
              <Term>降りられなかったとき：</Term>
              飛び降りずに、いすに座ったままでいます。
            </li>
          </BulletList>
        </Step>
      </ol>

      <div className="flex flex-col gap-3 rounded-xl border border-line p-5">
        <h3 className="text-base font-bold text-navy-950">
          ゲレンデで守ること
        </h3>
        <BulletList>
          <li>止まるときや歩くときは、コースの端を使う。</li>
          <li>狭い所や、上から見えない所では立ち止まらない。</li>
          <li>転んだら、すばやくコースをあける。</li>
          <li>前の人との間を十分にあける。</li>
        </BulletList>
      </div>

      <Text>
        左右どちらにも進めて、思った所で止まれたら、次はターンです。早く覚えたいなら、
        <Link href="/school" className="tlink font-semibold">
          初心者向けのスクール
        </Link>
        で見てもらうのが近道です。
      </Text>

      <p className="text-xs leading-[1.7] text-sub">
        出典（2026年12月30日に確認）：
        {SOURCES.map((s, i) => (
          <span key={s.url}>
            {i > 0 && "、"}
            <a
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:text-navy-700"
            >
              {s.label}
              <span className="sr-only">（新しいタブで開く）</span>
            </a>
          </span>
        ))}
      </p>
    </section>
  );
}
