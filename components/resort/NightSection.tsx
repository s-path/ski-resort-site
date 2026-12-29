import Link from "next/link";
import { IconHeading } from "@/components/IconHeading";
import { NightCard } from "@/components/NightCard";
import type { NightRow } from "@/lib/night-status";

/** スキー場ページの「ナイター」。営業日・時間・ナイター券は特集 /night と同じデータ */
export function NightSection({ row }: { row?: NightRow }) {
  if (!row) return null;
  return (
    <section className="flex flex-col gap-4" aria-labelledby="night-heading">
      <IconHeading icon="moon" id="night-heading" className="scroll-mt-24">
        ナイター
      </IconHeading>
      <ul>
        <NightCard row={row} hideResort />
      </ul>
      <p className="text-[11px] leading-relaxed text-muted">
        天候や雪の状況で中止になることがあります。ほかのスキー場は
        <Link href="/night" className="underline underline-offset-2">
          ナイター営業のスキー場
        </Link>
        で比べられます。
      </p>
    </section>
  );
}
