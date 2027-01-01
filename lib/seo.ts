import type { Metadata } from "next";
import { lastCheckedText } from "./last-check";
import { openCoursesFor, shortDateTime } from "./open-courses";
import { outlookFor } from "./opening-outlook";
import { resortFaqs } from "./resort-faq";
import {
  formatShortDate,
  isPostponed,
  type Resort,
  snowValue,
} from "./resorts";
import { seasonEndFor } from "./season-end";
import { absoluteUrl, SITE_NAME, todayInTokyo } from "./site";
import { activeDeals, adultPriceLabel, type TicketInfo } from "./tickets";
import { resortUpdatedAt } from "./updated";

/** 早割・前売りとして売られているお得な買い方か */
const EARLY_DEAL = /早割|前売/;

/**
 * 詳細ページの title（「| SNOWLINE 関東」はレイアウトのテンプレートで付く）。
 * ページに載っている情報だけを並べる：料金はリフト券のデータがあるとき（営業中で今季の料金なら金額まで）、
 * 「早割」は今買える早割・前売り券があるとき、「割引」はそれ以外のお得な買い方があるときだけ
 */
export function resortTitle(r: Resort, t?: TicketInfo, today?: string) {
  if (r.status === "closed")
    return r.longClosed
      ? `${r.name} 休業中`
      : `${r.name} 2026-27 今季は営業休止`;
  const outlook = outlookTitlePart(r, today);
  const parts = [outlook || openingTitlePart(r)];
  // 営業中は「今日滑れるか」を探す人向けに、公式のゲレンデ積雪があれば入れる
  if (r.status === "open" && r.snow) parts.push("積雪");
  if (t) {
    parts.push(
      r.status === "open" && t.season === "current"
        ? `リフト券${adultPriceLabel(t)}`
        : "リフト券料金",
    );
    const deals = today ? activeDeals(t, today) : t.deals;
    if (deals.some((d) => EARLY_DEAL.test(`${d.title}${d.detail}`)))
      parts.push("早割");
    else if (deals.length > 0) parts.push("割引");
  }
  // 検索結果では後ろが切れるので、期日が出ているときは「2026-27」を後ろに回して答えを先に見せる
  return outlook
    ? `${r.name} ${parts.join("・")} 2026-27`
    : `${r.name} 2026-27 ${parts.join("・")}`;
}

/**
 * 延期中でも公式が期日を出しているとき（data/opening-outlook.ts）の title の先頭。
 * 例：「オープンはいつから？12/30までが目標、日程は未発表（12/27確認）」。公式は決まった予定としては書いていないので「予定」とは言わない
 */
function outlookTitlePart(r: Resort, today?: string): string {
  const o = outlookFor(r, today);
  if (!o) return "";
  const checked = recentCheck(r);
  return `オープンはいつから？${formatShortDate(o.by)}までが目標、日程は未発表${checked ? `（${checked}確認）` : ""}`;
}

/** 「5/5まで」：公式で営業終了（予定）日を確かめたときだけ */
function untilPart(r: Resort): string {
  const s = seasonEndFor(r.id);
  if (!s?.endDate) return "";
  return `${formatShortDate(s.endDate)}まで`;
}

/**
 * title の先頭に置く営業状況。検索結果を見ただけで状況が分かるように日付を入れる。
 * 例：「オープン日は12/24（12/21確認）」「営業中（5/5まで）」「一時休業中（12/18再開予定）」「オープン日は延期中（12/21確認）」
 * オープン後は「いつから」より「今滑れるか・いつまでか」を探す人が多いので、オープン日は入れない
 */
export function openingTitlePart(r: Resort): string {
  if (r.status === "paused") {
    const until = r.closure?.until;
    return until
      ? `一時休業中（${formatShortDate(nextDay(until))}再開予定）`
      : "一時休業中・再開情報";
  }
  if (r.status === "open") {
    const u = untilPart(r);
    return u ? `営業中（${u}）` : "営業中";
  }
  // オープン前は「〇〇スキー場 オープン日」で探す人が多いので、延期中でも「オープン日」の語を入れ、
  // 公式で確かめた日が新しければ添える（いつの情報かが検索結果で分かるように）
  const checked = recentCheck(r);
  const suffix = checked ? `（${checked}確認）` : "";
  if (isPostponed(r))
    return checked
      ? `オープン日は延期中${suffix}`
      : "オープン日は延期中・最新情報";
  if (r.openingDate)
    return `オープン日は${formatShortDate(r.openingDate)}${suffix}`;
  if (r.openingLabel)
    return r.openingLabel.startsWith("オープン日")
      ? r.openingLabel
      : `オープン日は${r.openingLabel}`;
  return "オープン日";
}

/**
 * 公式サイトで確かめた日（「12/21」）。オープン前・延期中・確認中のスキー場で、ここ3日以内に確かめたときだけ。
 * 古い日付を出すと「放置されている」ように見えるので、それより前は空を返す
 */
function recentCheck(r: Resort): string {
  if (r.status !== "planned" && r.status !== "unknown") return "";
  if (!r.updatedAt) return "";
  const limit = new Date(`${todayInTokyo()}T00:00:00Z`);
  limit.setUTCDate(limit.getUTCDate() - 3);
  if (r.updatedAt < limit.toISOString().slice(0, 10)) return "";
  return formatShortDate(r.updatedAt);
}

/** "2026-12-17" → "2026-12-18"（休業の最終日の翌日が再開日） */
function nextDay(iso: string): string {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + 1);
  return d.toISOString().slice(0, 10);
}

/** 「今季は5/5まで営業予定です。」 */
function seasonEndSentence(r: Resort): string {
  const u = untilPart(r);
  return u ? `今季は${u}営業予定です。` : "";
}

/** 「公式発表のゲレンデ積雪は60〜120 cm。」 */
function snowSentence(r: Resort): string {
  if (r.status !== "open" || !r.snow) return "";
  return `公式発表のゲレンデ積雪は${snowValue(r.snow).replace(" cm", "cm")}。`;
}

/** 「〇〇はいつから？」の問い（ページの見出し・description・FAQの構造化データで同じ文を使う） */
export function openingQuestion(r: Resort): string {
  return `${r.name}は今季いつから？`;
}

/** 営業中のスキー場の最初の問い。オープン後は「いつから」より「今日滑れるか」を知りたい人が多い */
export function todayQuestion(r: Resort): string {
  return `${r.name}は今日滑れる？`;
}

/** 滑れるコースの本数の1文。いつの公式発表かを必ず書く。新しい値がなければ空 */
function openCoursesSentence(r: Resort, today = todayInTokyo()): string {
  const c = openCoursesFor(r, today);
  if (!c) return "";
  const lead = c.undated
    ? `${shortDateTime(c.asOf)}に公式サイトで確かめたときは`
    : `${shortDateTime(c.asOf)}の公式発表では`;
  return `${lead}、全${c.total}本のうち${c.open}本のコースが滑れます${c.partial ? `（うち${c.partial}本は一部だけ）` : ""}。`;
}

/** 「今日滑れる？」への答え（ページの本文と構造化データで同じ文）。営業中のときだけ使う */
export function todayAnswer(r: Resort, today = todayInTokyo()): string {
  const courses = openCoursesSentence(r, today);
  const checked = lastCheckedText(r);
  return [
    `営業中です${checked ? `（${checked}）` : ""}。`,
    courses || "滑れるコースの本数は確かめられていません。",
    "雪や風の状況で変わるので、出かける前に公式サイトで最新の情報を確認してください。",
  ].join("");
}

/** 今季の営業状況を1文で */
export function openingSentence(r: Resort) {
  if (r.status === "closed")
    return r.longClosed
      ? "営業を休止しています。"
      : "今季は営業を休止しています。";
  if (r.status === "paused")
    return `今季は営業を始めていますが、現在は一時休業中です${r.closure ? `（${r.closure.reason}）` : ""}。`;
  if (r.status === "open" && r.openingDate)
    return `${formatShortDate(r.openingDate)}から営業中です。`;
  if (r.status === "planned" && r.openingDate)
    return `今季は${formatShortDate(r.openingDate)}にオープン予定です。`;
  const outlook = outlookFor(r);
  if (outlook)
    return `今季のオープン日はまだ発表されていません。公式は${formatShortDate(outlook.by)}までの営業開始を目指して準備を進めています。`;
  if (isPostponed(r)) {
    const detail = postponedDetail(r);
    return detail
      ? `今季のオープンは延期されています（${detail}）。`
      : "今季のオープンは延期され、新しいオープン日はまだ発表されていません。";
  }
  if (r.status === "planned" && r.openingLabel)
    return `今季は${r.openingLabel}にオープン予定です。`;
  return "今季のオープン日は確認中です。";
}

/** 「オープン延期（12/23前後を予定）」の、かっこの中（公式の見込み）。「日程未定」だけのときは空 */
function postponedDetail(r: Resort): string {
  const m = r.openingLabel?.match(/（(.+)）\s*$/);
  if (!m || m[1].startsWith("日程未定")) return "";
  return m[1];
}

/**
 * 当初のオープン予定日の1文。公式の営業期間に書かれていた開始日（data/season-end.ts の startDate）が、
 * 延期中か、今の予定日より前のときだけ出す（「例年いつごろ開くか」を知りたい人向け）
 */
function originalPlanSentence(r: Resort): string {
  if (r.status !== "planned") return "";
  const start = seasonEndFor(r.id)?.startDate;
  if (!start) return "";
  if (isPostponed(r))
    return `当初は${formatShortDate(start)}にオープンする予定でした。`;
  if (r.openingDate && start < r.openingDate)
    return `当初の予定（${formatShortDate(start)}）から延期されています。`;
  return "";
}

/** 「この内容は12/17に公式サイトで確かめたものです。」：確かめた日が新しいときだけ */
function confirmedSentence(r: Resort): string {
  const checked = recentCheck(r);
  return checked ? `この内容は${checked}に公式サイトで確かめたものです。` : "";
}

/** 公式のお知らせの補足と、昨季の営業開始日（data/opening-outlook.ts にあるときだけ） */
function outlookSentence(r: Resort): string {
  const o = outlookFor(r);
  if (!o) return "";
  const last = o.lastSeasonStart
    ? `昨季（2025-26）は${formatShortDate(o.lastSeasonStart)}に営業を始めました。`
    : "";
  return `${o.note ?? ""}${last}`;
}

/** 「いつから？」への答え（ページの本文と構造化データで同じ文） */
export function openingAnswer(r: Resort): string {
  if (r.status === "open")
    return `${openingSentence(r)}滑れる範囲は雪の状況で変わるので、出かける前に公式サイトで最新の情報を確認してください。`;
  return `${openingSentence(r)}${originalPlanSentence(r)}${outlookSentence(r)}${confirmedSentence(r)}オープン日は積雪によって変わることがあるので、出かける前に公式サイトで最新の情報を確認してください。`;
}

/** 「（12/21に公式サイトで確認）」：description の営業状況の直後に添える */
function checkedNote(r: Resort): string {
  const checked = recentCheck(r);
  return checked ? `（${checked}に公式サイトで確認）` : "";
}

/** description の営業状況。期日が出ているときは、検索結果で切れないように短く言い切る */
function descriptionOpening(r: Resort): string {
  const o = outlookFor(r);
  if (!o) return `${openingSentence(r)}${checkedNote(r)}`;
  const start = seasonEndFor(r.id)?.startDate;
  const from = start ? `（当初の${formatShortDate(start)}から延期）` : "";
  return `オープン日は未発表${from}。公式は${formatShortDate(o.by)}までの営業開始を目指して準備中です${checkedNote(r)}。`;
}

/** 詳細ページの description。データから自動で組み立てる（120字前後） */
export function resortDescription(r: Resort, t?: TicketInfo, today?: string) {
  const parts = [
    r.status === "closed"
      ? `${r.prefecture}・${r.areaLabel}の${r.name}。${openingSentence(r)}`
      : r.status === "open" || r.status === "paused"
        ? `${r.prefecture}・${r.areaLabel}の${r.name}。${openingSentence(r)}${openCoursesSentence(r, today)}${seasonEndSentence(r)}${snowSentence(r)}`
        : `${openingQuestion(r)}${descriptionOpening(r)}${r.prefecture}・${r.areaLabel}のスキー場です。`,
  ];
  // 今季休業のスキー場は昨季の料金を出さない
  if (r.status !== "closed") {
    if (t) {
      const season = t.season === "previous" ? "（昨季）" : "";
      parts.push(`大人1日券は${adultPriceLabel(t)}${season}。`);
      const deal = today ? activeDeals(t, today)[0] : t.deals[0];
      if (deal) parts.push(`${deal.title}など、お得な買い方も紹介。`);
    } else {
      parts.push("今季のリフト券料金は確認中です。");
    }
  }
  // 特徴（タグ）を3つまで。「志賀高原全山共通券」のような長いものは料金の文と重なるので外す
  const features = r.tags.filter((x) => x.length <= 8).slice(0, 3);
  if (features.length > 0) parts.push(`特徴：${features.join("・")}。`);
  parts.push("地図・ルート案内と公式サイト・SNSへのリンクもまとめています。");
  return parts.join("");
}

const yen = (n: number) => String(n);

/** 詳細ページの構造化データ（SkiResort とパンくず） */
export function resortJsonLd(r: Resort, t?: TicketInfo) {
  const url = absoluteUrl(`/resorts/${r.id}`);
  const skiResort: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "SkiResort",
    "@id": `${url}#resort`,
    name: r.name,
    url,
    description: resortDescription(r, t, todayInTokyo()),
    address: {
      "@type": "PostalAddress",
      addressRegion: `${r.prefecture}県`,
      addressCountry: "JP",
    },
    isAccessibleForFree: false,
    amenityFeature: r.tags.map((tag) => ({
      "@type": "LocationFeatureSpecification",
      name: tag,
      value: true,
    })),
  };
  if (r.url) skiResort.sameAs = [r.url];
  if (t) {
    skiResort.priceRange = `¥${t.adultMin.toLocaleString("ja-JP")}〜¥${t.adultMax.toLocaleString("ja-JP")}`;
    skiResort.makesOffer = {
      "@type": "Offer",
      name: "大人リフト1日券",
      priceCurrency: "JPY",
      price: yen(t.adultMin),
      ...(t.buy ? { url: t.buy.url } : {}),
    };
  }

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "トップ",
        item: absoluteUrl("/"),
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "スキー場を探す",
        item: absoluteUrl("/resorts"),
      },
      { "@type": "ListItem", position: 3, name: r.name, item: url },
    ],
  };

  const page = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    url,
    name: `${resortTitle(r, t, todayInTokyo())} | ${SITE_NAME}`,
    dateModified: resortUpdatedAt(r),
    inLanguage: "ja",
    about: { "@id": `${url}#resort` },
  };

  // ページの「よくある質問」と同じ問いと答え（休業のスキー場は出さない）
  const faqs = resortFaqs(r, t, todayInTokyo());
  const faq =
    faqs.length === 0
      ? []
      : [
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          },
        ];

  return [skiResort, breadcrumb, page, ...faq];
}

/** JSON-LD を script タグに入れる文字列。</script> で閉じられないようにエスケープ */
export function jsonLdString(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

/** 特集などのページの metadata（タイトル・説明・正規URL・OGP）。どのページも同じ形なのでここで作る */
export function pageMetadata(
  path: string,
  title: string,
  description: string,
): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { url: path, title, description },
  };
}
