import { SnowAreas } from "@/components/SnowReport";
import { getSnowReport } from "@/lib/amedas";
import { SectionHeading } from "./SectionHeading";

/** トップのエリアごとの、ふもとの降雪・積雪（アメダス） */
export async function SnowSection() {
  const snow = await getSnowReport();
  return (
    <section
      id="snow"
      className="reveal mx-auto flex max-w-[1200px] scroll-mt-4 flex-col gap-6 px-4 sm:px-6 pb-[88px] pt-14"
      style={{ animationDelay: "0.4s" }}
    >
      <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-2">
        <SectionHeading
          eyebrow="SNOW"
          icon="snow"
          title="ふもとの降雪・積雪"
          lead="アメダス観測点の値です。公式発表のゲレンデ積雪は、スキー場のカードと各ページに出しています"
        />
      </div>
      <SnowAreas report={snow} />
    </section>
  );
}
