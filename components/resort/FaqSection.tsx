import { IconHeading } from "@/components/IconHeading";
import type { Faq } from "@/lib/resort-faq";
import { card } from "./styles";

/** スキー場ページの「よくある質問」。ページの各欄と同じ公式のデータから作った答え（構造化データと同じ文） */
/**
 * 画面に出す質問文。どの質問も「○○スキー場は…」で始まり長くなるので、先頭のスキー場名を省く
 * （構造化データには省かない元の文を使う）
 */
function shortQuestion(q: string, resortName?: string): string {
  if (!resortName) return q;
  for (const head of [`${resortName}は`, `${resortName}の`]) {
    if (q.startsWith(head)) return q.slice(head.length);
  }
  return q;
}

export function FaqSection({
  faqs,
  resortName,
}: {
  faqs: Faq[];
  /** 指定すると、質問の先頭のスキー場名を省いて短く見せる */
  resortName?: string;
}) {
  if (faqs.length < 2) return null;
  return (
    <section className="flex flex-col gap-4" aria-labelledby="faq-heading">
      <IconHeading icon="list" id="faq-heading" className="scroll-mt-24">
        {resortName ? `${resortName}のよくある質問` : "よくある質問"}
      </IconHeading>
      <div className={`${card} divide-y divide-line`}>
        {faqs.map((f) => (
          <details key={f.q} className="group px-4 py-3 sm:px-5">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-3 text-[15px] font-bold text-navy-950">
              <span>
                <span className="mr-1.5 text-navy-700">Q.</span>
                {shortQuestion(f.q, resortName)}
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
