import type { Metadata } from "next";
import { formatShortDate, isPostponed, type Resort } from "./resorts";
import { absoluteUrl, SITE_NAME, todayInTokyo } from "./site";
import { activeDeals, adultPriceLabel, type TicketInfo } from "./tickets";
import { resortUpdatedAt } from "./updated";

/** 早割・前売りとして売られているお得な買い方か */
const EARLY_DEAL = /早割|前売/;

/**
 * 詳細ページの title（「| SNOWLINE 関東」はレイアウトのテンプレートで付く）。
 * ページに載っている情報だけを並べる：料金はリフト券のデータがあるとき、
 * 「早割」は今買える早割・前売り券があるとき、「割引」はそれ以外のお得な買い方があるときだけ
 */
export function resortTitle(r: Resort, t?: TicketInfo, today?: string) {
  if (r.status === "closed") return `${r.name} 2026-27 今季は営業休止`;
  const parts = [openingTitlePart(r)];
  if (t) {
    parts.push("リフト券料金");
    const deals = today ? activeDeals(t, today) : t.deals;
    if (deals.some((d) => EARLY_DEAL.test(`${d.title}${d.detail}`)))
      parts.push("早割");
    else if (deals.length > 0) parts.push("割引");
  }
  return `${r.name} 2026-27 ${parts.join("・")}`;
}

/**
 * title の先頭に置く営業状況。検索結果を見ただけでオープン日が分かるように日付を入れる。
 * 例：「オープン日は12/19」「オープン日12/6・営業中」「オープン延期」「一時休業中」
 */
export function openingTitlePart(r: Resort): string {
  if (r.status === "paused") return "一時休業中";
  if (r.status === "open" && r.openingDate)
    return `オープン日${formatShortDate(r.openingDate)}・営業中`;
  if (r.status === "open") return "営業中";
  if (isPostponed(r)) return "オープン延期";
  if (r.openingDate) return `オープン日は${formatShortDate(r.openingDate)}`;
  if (r.openingLabel) return `オープン日は${r.openingLabel}`;
  return "オープン日";
}

/** 「〇〇はいつから？」の問い（ページの見出し・description・FAQの構造化データで同じ文を使う） */
export function openingQuestion(r: Resort): string {
  return `${r.name}は今季いつから？`;
}

/** 今季の営業状況を1文で */
export function openingSentence(r: Resort) {
  if (r.status === "closed") return "今季は営業を休止しています。";
  if (r.status === "paused")
    return "今季は営業を始めていますが、現在は雨や雪不足などで一時休業中です。";
  if (r.status === "open" && r.openingDate)
    return `${formatShortDate(r.openingDate)}から営業中です。`;
  if (r.status === "planned" && r.openingDate)
    return `今季は${formatShortDate(r.openingDate)}にオープン予定です。`;
  if (isPostponed(r))
    return "今季のオープンは延期され、新しいオープン日はまだ発表されていません。";
  if (r.status === "planned" && r.openingLabel)
    return `今季は${r.openingLabel}にオープン予定です。`;
  return "今季のオープン日は確認中です。";
}

/** 「いつから？」への答え（ページの本文と構造化データで同じ文） */
export function openingAnswer(r: Resort): string {
  return `${openingSentence(r)}オープン日は積雪によって変わることがあるので、出かける前に公式サイトで最新の情報を確認してください。`;
}

/** 詳細ページの description。データから自動で組み立てる（120字前後） */
export function resortDescription(r: Resort, t?: TicketInfo, today?: string) {
  const parts = [
    r.status === "closed"
      ? `${r.prefecture}・${r.areaLabel}の${r.name}。${openingSentence(r)}`
      : `${openingQuestion(r)}${openingSentence(r)}${r.prefecture}・${r.areaLabel}のスキー場です。`,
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

  // ページの「今季いつから？」と同じ問いと答え（休業のスキー場は出さない）
  const faq =
    r.status === "closed"
      ? []
      : [
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: openingQuestion(r),
                acceptedAnswer: {
                  "@type": "Answer",
                  text: openingAnswer(r),
                },
              },
            ],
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
