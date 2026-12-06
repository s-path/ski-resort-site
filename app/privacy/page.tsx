import type { Metadata } from "next";
import Link from "next/link";
import { amazonTag } from "@/lib/gear";
import { hotelsEnabled } from "@/lib/hotels";
import { gaId } from "@/lib/site";

const title = "プライバシーポリシー";
const description =
  "SNOWLINE 関東で使っているアクセス解析（Google アナリティクス・Vercel Analytics）、地図の埋め込み、お気に入りの保存、アフィリエイト広告について説明します。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/privacy" },
};

function Section({
  heading,
  children,
}: {
  heading: string;
  children: React.ReactNode;
}) {
  return (
    <section className="flex flex-col gap-3">
      <h2 className="text-xl font-bold text-navy-950">{heading}</h2>
      <div className="flex flex-col gap-3 text-[15px] leading-[1.9] text-[#4B5563]">
        {children}
      </div>
    </section>
  );
}

function Ext({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="tlink">
      {children}
      <span className="sr-only">（新しいタブで開く）</span>
    </a>
  );
}

/**
 * 計測の停止・再開のリンク。印は components/SiteAnalytics.tsx が最初の読み込み時に付けるので、
 * next/link（画面遷移だけ）ではなく通常のリンクでページを読み込み直す
 */
function NotrackLink({
  value,
  children,
}: {
  value: "0" | "1";
  children: React.ReactNode;
}) {
  return (
    // ページを読み込み直して印を付けるため、あえて通常のリンクにする
    <a href={`/?notrack=${value}`} className="tlink font-semibold">
      {children}
    </a>
  );
}

export default function PrivacyPage() {
  const affiliate = hotelsEnabled() || Boolean(amazonTag());
  return (
    <div className="mx-auto flex max-w-[760px] flex-col gap-10 px-4 pb-16 pt-6 sm:px-6 sm:pb-[88px] sm:pt-10">
      <div className="flex flex-col gap-2">
        <p className="text-[13px] text-sub">
          <Link href="/" className="tlink text-sub">
            トップ
          </Link>{" "}
          / {title}
        </p>
        <h1 className="text-[28px] font-bold text-navy-950 sm:text-[32px]">
          {title}
        </h1>
        <p className="text-[15px] leading-[1.9] text-[#4B5563]">
          SNOWLINE
          関東（以下「当サイト」）が、閲覧中に集める情報とその使い道をまとめました。当サイトには会員登録やお問い合わせフォームはなく、名前やメールアドレスなどを入力してもらうことはありません。
        </p>
      </div>

      {gaId() && (
        <Section heading="アクセス解析（Google アナリティクス）">
          <p>
            当サイトは、Google LLC の「Google
            アナリティクス」を使って、どのページがどれくらい見られているか、どこから来たかなどを集計しています。集計には
            Cookie
            を使います。集めた情報に、名前など個人を特定できるものは含まれません。
          </p>
          <p>
            集めたデータは Google
            のプライバシーポリシーに沿って管理されます。データの扱いは「
            <Ext href="https://policies.google.com/technologies/partner-sites?hl=ja">
              Google のサービスを使用するサイトやアプリから収集した情報の Google
              による使用
            </Ext>
            」をご覧ください。
          </p>
          <p>
            集計を止めたいときは、ブラウザの設定で Cookie を無効にするか、「
            <Ext href="https://tools.google.com/dlpage/gaoptout?hl=ja">
              Google アナリティクス オプトアウト アドオン
            </Ext>
            」を使ってください。
          </p>
        </Section>
      )}

      <Section heading="アクセス解析（Vercel Analytics）">
        <p>
          表示の速さやページごとの閲覧数を見るために、Vercel Inc. の Vercel
          Analytics と Speed Insights を使っています。これらは Cookie
          を使わず、個人を特定できる情報も集めません。計測を止める方法は下の「このサイトでの計測を止める」をご覧ください。
        </p>
      </Section>

      <Section heading="このサイトでの計測を止める">
        <p>
          このサイトでの計測だけを止めたいときは「
          <NotrackLink value="1">計測を止める</NotrackLink>
          」を開いてください。お使いのブラウザに印（localStorage）を残し、以降は
          {gaId() ? "Google アナリティクスと " : ""}
          Vercel Analytics・Speed Insights に送りません。元に戻すときは「
          <NotrackLink value="0">計測を再開する</NotrackLink>
          」を開いてください。
        </p>
        <p>
          印はブラウザごとに残ります。別のブラウザや端末で見るとき、閲覧データを消したときは、もう一度開いてください。
        </p>
      </Section>

      <Section heading="地図の埋め込み（Google マップ）">
        <p>
          スキー場の詳細ページでは、Google
          マップを埋め込んで表示しています。地図を表示すると、ブラウザから
          Google に通信が行われます。その扱いは Google
          のプライバシーポリシーに沿います。「Googleマップでルート」などのボタンは、Google
          マップを新しいタブで開くだけのリンクです。
        </p>
      </Section>

      <Section heading="お気に入り・表示の設定の保存">
        <p>
          お気に入りに追加したスキー場と、スキー場を探すで最後に選んだ県は、お使いのブラウザの中（localStorage）にだけ保存します。当サイトのサーバーには送られません。
        </p>
      </Section>

      {affiliate && (
        <Section heading="アフィリエイト広告">
          <p>
            当サイトはアフィリエイト広告（楽天アフィリエイト・Amazonアソシエイトなど）を利用しています。広告のリンクから商品の購入や宿の予約をすると、広告を出している会社が
            Cookie
            などで購入を確認し、当サイトに報酬が支払われることがあります。
          </p>
          {amazonTag() && (
            <p>
              Amazonのアソシエイトとして、当メディアは適格販売により収入を得ています。
            </p>
          )}
        </Section>
      )}

      <Section heading="このページの変更">
        <p>
          使うサービスが変わったときは、このページを更新します。最新の内容はこのページでご確認ください。
        </p>
      </Section>
    </div>
  );
}
