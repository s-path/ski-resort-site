import { ExternalIcon } from "@/components/Badges";
import { Icon } from "@/components/Icons";
import type { Resort } from "@/lib/resorts";
import { stayAreaFor, stayLink } from "@/lib/stay-links";
import {
  ticketAffiliateFor,
  ticketAffiliateLink,
} from "@/lib/ticket-affiliates";

const link =
  "relative flex min-h-11 items-center gap-2 rounded-lg border border-line bg-white px-3.5 py-2 text-[13px] font-semibold text-navy-700 hover:border-navy-700";

/**
 * 営業状況のすぐ下に置く、宿とリフト券への小さなリンク（どちらも楽天トラベルのアフィリエイト）。
 * くわしい案内はページの下の「周辺の宿」「楽天トラベルで買えるリフト券」にある。
 * まだ滑れないスキー場では、泊まる予定や券の購入を急がせないように出さない
 */
export function PlanLinks({ resort: r }: { resort: Resort }) {
  if (r.status !== "open") return null;
  const area = stayAreaFor(r);
  const ticket = ticketAffiliateFor(r.id);
  if (!area && !ticket) return null;
  return (
    <div className="flex flex-col gap-1.5">
      <ul className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
        {area && (
          <li>
            <a
              href={stayLink(area)}
              target="_blank"
              rel="sponsored noopener noreferrer"
              className={link}
            >
              <Icon name="hotel" size={16} className="shrink-0" />
              <span className="min-w-0">{area.label}の宿を探す</span>
              <ExternalIcon />
              <span className="sr-only">
                （楽天トラベルを新しいタブで開く）
              </span>
            </a>
          </li>
        )}
        {ticket && (
          <li>
            <a
              href={ticketAffiliateLink(ticket)}
              target="_blank"
              rel="sponsored noopener noreferrer"
              className={link}
            >
              <Icon name="ticket" size={16} className="shrink-0" />
              <span className="min-w-0">{ticket.label}を見る</span>
              <ExternalIcon />
              <span className="sr-only">
                （楽天トラベルを新しいタブで開く）
              </span>
            </a>
          </li>
        )}
      </ul>
      <p className="text-[11px] leading-relaxed text-sub">
        <span className="mr-1.5 rounded border border-line px-1.5 py-0.5 font-semibold">
          PR
        </span>
        楽天トラベルのページが開きます。予約や購入で、当サイトに紹介料が入ることがあります。
      </p>
    </div>
  );
}
