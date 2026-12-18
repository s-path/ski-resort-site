/**
 * データの点検：直したほうがいいところを一覧にする（build は止めない）。
 *   使い方: pnpm check:data
 * - 終わった一時休業（until が今日より前）が data/closures.ts に残っている
 * - 一時休業の from・until が逆
 * - オープン予定（planned）なのに、オープン日も目安（openingLabel）もない
 * - オープン予定日を過ぎたのに、その日以降に確かめていない（サイトでは「確認中」と出ている）
 * - 公式URLがない
 */
import { CLOSURES } from "../../data/closures";
import { RESORT_DATA } from "../../data/resorts";
import { todayInTokyo } from "../../lib/site";

const today = todayInTokyo();
const ids = new Set(RESORT_DATA.map((r) => r.id));
const problems: string[] = [];

for (const c of CLOSURES) {
  if (!ids.has(c.resortId))
    problems.push(`closures: 知らない resortId「${c.resortId}」`);
  if (c.until && c.until < c.from)
    problems.push(`closures: ${c.resortId} の until が from より前`);
  if (c.until && c.until < today)
    problems.push(
      `closures: ${c.resortId} の休業は ${c.until} に終わっている（消してよい）`,
    );
}
for (const r of RESORT_DATA) {
  if (r.status === "planned" && !r.openingDate && !r.openingLabel)
    problems.push(`resorts: ${r.id} はオープン予定なのに日付も目安もない`);
  if (
    r.status === "planned" &&
    r.openingDate &&
    r.openingDate <= today &&
    (!r.updatedAt || r.updatedAt < r.openingDate)
  )
    problems.push(
      `resorts: ${r.id} はオープン予定日（${r.openingDate}）を過ぎたが未確認（updatedAt: ${r.updatedAt ?? "なし"}）`,
    );
  if (!r.url && r.status !== "closed")
    problems.push(`resorts: ${r.id} に公式URLがない`);
}
console.log(problems.length ? problems.join("\n") : "問題なし");
