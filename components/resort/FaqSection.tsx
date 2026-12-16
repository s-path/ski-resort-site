import { IconHeading } from "@/components/IconHeading";
import type { Faq } from "@/lib/resort-faq";
import { card } from "./styles";

/** スキー場ページの「よくある質問」。ページの各欄と同じ公式のデータから作った答え（構造化データと同じ文） */
export function FaqSection({ faqs }: { faqs: Faq[] }) {
  if (faqs.length < 2) return null;
  return (
    <section className="flex flex-col gap-4" aria-labelledby="faq-heading">
      <IconHeading icon="list" id="faq-heading" className="scroll-mt-24">
        よくある質問
      </IconHeading>
      <div className={`${card} divide-y divide-line`}>
        {faqs.map((f) => (
          <details key={f.q} className="group px-4 py-3 sm:px-5">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-3 text-[15px] font-bold text-navy-950">
              <span>
                <span className="mr-1.5 text-navy-700">Q.</span>
                {f.q}
              </span>
              <span
                aria-hidden="true"
                className="mt-0.5 text-sub transition-transform group-open:rotate-45"
              >
                ＋
              </span>
            </summary>
            <p className="mt-2 text-sm leading-[1.8] text-[#4B5563]">
              <span className="mr-1.5 font-bold text-navy-700">A.</span>
              {f.a}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
