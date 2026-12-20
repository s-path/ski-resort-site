import { StayAreaLinks } from "@/components/StayAreaLinks";
import type { Resort } from "@/lib/resorts";

/**
 * オープン状況のページ用：いま営業中のスキー場があるエリアの宿。
 * 泊まりで行く人が、滑れるエリアの宿をそのまま探せるようにする。営業中がなければ何も出さない
 */
export function OpenStayAreas({ open }: { open: Resort[] }) {
  return (
    <StayAreaLinks
      id="open-stay-heading"
      title="いま滑れるエリアの宿を探す"
      lead="営業中のスキー場があるエリアだけを並べています。泊まりで行くときは、滑れるスキー場の近くから宿を選ぶと、オープン延期の影響を受けにくくなります。"
      resorts={open}
      rowLabel="営業中"
    />
  );
}
