import { hoursText, liftHoursFor } from "./lift-hours";
import { parkingFor } from "./parking";
import type { Resort } from "./resorts";
import { monthDay, seasonEndFor } from "./season-end";
import {
  openingAnswer,
  openingQuestion,
  todayAnswer,
  todayQuestion,
} from "./seo";
import { activeDeals, adultPriceLabel, type TicketInfo } from "./tickets";
import { fastestTrainRoute, formatTrainMinutes } from "./trains";

export type Faq = { q: string; a: string };

/**
 * スキー場ページの「よくある質問」。ページに載せている公式のデータだけから作る
 * （ページの表示と FAQPage の構造化データで同じ文を使う）。データがない質問は出さない
 */
export function resortFaqs(
  r: Resort,
  t: TicketInfo | undefined,
  today: string,
): Faq[] {
  if (r.status === "closed") return [];
  const list: Faq[] = [{ q: openingQuestion(r), a: openingAnswer(r) }];
  // 営業中は「今日滑れる？」を先頭にする
  if (r.status === "open")
    list.unshift({ q: todayQuestion(r), a: todayAnswer(r, today) });

  const end = seasonEndFor(r.id);
  if (end) {
    const when = end.endDate ? `${monthDay(end.endDate)}まで` : end.endLabel;
    list.push({
      q: `${r.name}は今季いつまで営業？`,
      a: `今季は${when}営業する予定です${end.area ? `（${end.area}）` : ""}。${end.note ? `${end.note}。` : ""}雪の状況で早く終わったり延びたりすることがあります。`,
    });
  }

  const hours = liftHoursFor(r.id);
  if (hours) {
    list.push({
      q: `${r.name}のリフトの営業時間は？`,
      a: `${hours.period ? `${hours.period}は、` : ""}${hoursText(hours)}です。${hours.note ? `${hours.note}。` : ""}`,
    });
  }

  if (t) {
    const season = t.season === "previous" ? "（昨季の料金）" : "";
    const deals = activeDeals(t, today);
    list.push({
      q:
        deals.length > 0
          ? `${r.name}のリフト券はいくら？安く買う方法は？`
          : `${r.name}のリフト券はいくら？`,
      a: `大人1日券は${adultPriceLabel(t)}${season}です。${
        deals.length > 0
          ? `安く買う方法として、${deals
              .slice(0, 3)
              .map((d) => `「${d.title}」`)
              .join("")}があります。`
          : ""
      }`,
    });
  }

  const p = parkingFor(r.id);
  if (p) {
    list.push({
      q: `${r.name}の駐車場は無料？`,
      a: `${p.summary}です。${p.capacity ? `収容台数は${p.capacity}。` : ""}${p.note ? `${p.note}。` : ""}`,
    });
  }

  const train = fastestTrainRoute(r.id);
  if (train?.total !== undefined) {
    list.push({
      q: `${r.name}は電車で行ける？`,
      a: `行けます。東京駅から最速で約${formatTrainMinutes(train.total)}（${train.station.name.replace(/駅$/, "")}駅経由）です。`,
    });
  }
  return list.map((f) => ({ q: f.q, a: f.a.replace(/。。/g, "。") }));
}
