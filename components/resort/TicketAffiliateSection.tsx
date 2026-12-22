import { ExternalIcon } from "@/components/Badges";
import {
  type TicketAffiliate,
  ticketAffiliateLink,
} from "@/lib/ticket-affiliates";
import { card } from "./styles";

/**
 * 楽天トラベル 観光体験で買えるリフト券への案内（楽天アフィリエイト）。
 * 公式の「リフト券を買う」ボタンと取り違えないよう、別の枠にして「PR」を付ける。価格は載せない
 */
export function TicketAffiliateSection({
  affiliate: a,
  resortName,
}: {
  affiliate?: TicketAffiliate;
  resortName: string;
}) {
  if (!a) return null;
  return (
    <section
      className={`${card} flex flex-col gap-3 p-5`}
      aria-labelledby="ticket-affiliate-heading"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h3
          id="ticket-affiliate-heading"
          className="text-[15px] font-bold text-navy-950"
        >
          楽天トラベルで買えるリフト券
        </h3>
        <span className="rounded border border-line px-1.5 py-0.5 text-[11px] font-semibold text-sub">
          PR
        </span>
      </div>
      <p className="text-sm leading-relaxed text-ink">
        {resortName}の「{a.label}」は、楽天トラベル 観光体験でも
        {a.kind === "set" ? "セットで" : ""}
        売られています。楽天ポイントが貯まり、支払いにも使えます。
      </p>
      <a
        href={ticketAffiliateLink(a)}
        target="_blank"
        rel="sponsored noopener noreferrer"
        className="btn inline-flex min-h-11 items-center justify-center gap-2 self-start rounded-lg border border-navy-700 bg-white px-[18px] py-2 text-sm font-semibold text-navy-700"
      >
        楽天トラベルで料金と利用日を見る
        <ExternalIcon />
        <span className="sr-only">（新しいタブで開く）</span>
      </a>
      <p className="text-xs leading-relaxed text-sub">
        料金・使える日・受け取り方は楽天トラベルのページで確かめてください。リンク先で購入すると、当サイトに紹介料が入ることがあります。
      </p>
    </section>
  );
}
