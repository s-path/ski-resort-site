import openWeek20261130 from "@/content/videos/2026-11-30-open-week.json";
import cheapLift20261201 from "@/content/videos/2026-12-01-cheap-lift.json";
import kidsFree20261202 from "@/content/videos/2026-12-02-kids-free.json";
import shiga20261203 from "@/content/videos/2026-12-03-shiga.json";
import weekend20261204 from "@/content/videos/2026-12-04-weekend.json";
import rental20261205 from "@/content/videos/2026-12-05-rental.json";
import gear20261206 from "@/content/videos/2026-12-06-gear.json";
import nightCheap20261207 from "@/content/videos/2026-12-07-night-cheap.json";
import shops20261208 from "@/content/videos/2026-12-08-shops.json";
import newYear20261209 from "@/content/videos/2026-12-09-new-year.json";
import seasonPass20261211 from "@/content/videos/2026-12-11-season-pass.json";
import shuttle20261213 from "@/content/videos/2026-12-13-shuttle.json";
import nearTokyo20261215 from "@/content/videos/2026-12-15-near-tokyo.json";
import openThisWeekend20261215 from "@/content/videos/2026-12-15-open-this-weekend.json";
import reopen20261215 from "@/content/videos/2026-12-15-reopen.json";
import kandaShops20261216 from "@/content/videos/2026-12-16-kanda-shops.json";
import beginner20261217 from "@/content/videos/2026-12-17-beginner.json";
import train20261218 from "@/content/videos/2026-12-18-train.json";
import cost20261219 from "@/content/videos/2026-12-19-cost.json";
import fromSaitamaGunma20261219 from "@/content/videos/2026-12-19-from-saitama-gunma.json";
import fromSaitamaNagano20261219 from "@/content/videos/2026-12-19-from-saitama-nagano.json";
import fromSaitamaNiigata20261219 from "@/content/videos/2026-12-19-from-saitama-niigata.json";
import januaryHoliday20261219 from "@/content/videos/2026-12-19-january-holiday.json";
import school20261219 from "@/content/videos/2026-12-19-school.json";
import echigoYuzawa20261220 from "@/content/videos/2026-12-20-echigo-yuzawa.json";
import hakuba20261221 from "@/content/videos/2026-12-21-hakuba.json";
import longRun20261222 from "@/content/videos/2026-12-22-long-run.json";
import steep20261223 from "@/content/videos/2026-12-23-steep.json";
import courseCount20261224 from "@/content/videos/2026-12-24-course-count.json";
import advanced20261225 from "@/content/videos/2026-12-25-advanced.json";
import snowDepth20261225 from "@/content/videos/2026-12-25-snow-depth.json";
import parking20261226 from "@/content/videos/2026-12-26-parking.json";
import firstTricks20261227 from "@/content/videos/2026-12-27-first-tricks.json";
import spring20261228 from "@/content/videos/2026-12-28-spring.json";
import earlyMorning20261229 from "@/content/videos/2026-12-29-early-morning.json";
import gondola20261230 from "@/content/videos/2026-12-30-gondola.json";
import naebaStay20261231 from "@/content/videos/2026-12-31-naeba-stay.json";
import park20270101 from "@/content/videos/2027-01-01-park.json";
import weekend20270101 from "@/content/videos/2027-01-01-weekend.json";
import nearIc20270102 from "@/content/videos/2027-01-02-near-ic.json";
import testRide20270103 from "@/content/videos/2027-01-03-test-ride.json";
import shortTicket20270104 from "@/content/videos/2027-01-04-short-ticket.json";
import onsen20270105 from "@/content/videos/2027-01-05-onsen.json";
import weekday20270106 from "@/content/videos/2027-01-06-weekday.json";
import { historyFor } from "@/lib/history";
import { getResort, type Resort } from "@/lib/resorts";
import { todayInTokyo } from "@/lib/site";

/**
 * 動画まとめ（ショート動画）。
 * 1本ごとに content/videos/<id>.json を1つ書くと、同じ内容から
 * 動画（scripts/video）と、サイトの記事ページ（/videos/<id>）の両方を作る。
 */
export type VideoItem = {
  /** スキー場の行。スキー場ではない行（小物など）は resortId の代わりに name / sub を書く */
  resortId?: string;
  name?: string;
  /** name の下に出す短い説明（スキー場の行では県・エリアが出る） */
  sub?: string;
  /** 日付など、名前の横に出す短いラベル */
  label?: string;
  note?: string;
};

export type VideoSection = {
  heading: string;
  note?: string;
  items: VideoItem[];
};

export type VideoSpec = {
  id: string;
  /** 動画の作り。"story" = 雪だるまが案内する作り（scripts/video）。"list" は以前の作りで、動画は作り直せない */
  template: string;
  title: string;
  /** 公開日（YYYY-MM-DD） */
  date: string;
  /** 内容を確かめた日（YYYY-MM-DD）。公開日より前に作る動画で入れる。省略時は公開日 */
  asOf?: string;
  /** 再生時間（秒） */
  duration: number;
  /** 一覧・検索結果に出す説明 */
  description: string;
  /** 記事ページの導入文 */
  intro: string;
  /** 動画だけで使う台本（story）。書き方は scripts/video/README.md */
  video: Record<string, unknown>;
  sections: VideoSection[];
  stat?: { label: string; value: number; unit: string; caption?: string };
  /** この動画のもとになった特集ページ（特集ページを作ったら動画を1本作り、ここで紐付ける） */
  related?: { href: string; label: string };
};

export type ShortVideo = VideoSpec & {
  /** public/ 以下のパス */
  src: string;
  poster: string;
};

// 新しい動画を作ったら、JSON をここに1行追加する
const SPECS: VideoSpec[] = [
  openWeek20261130,
  cheapLift20261201,
  kidsFree20261202,
  shiga20261203,
  weekend20261204,
  rental20261205,
  gear20261206,
  nightCheap20261207,
  shops20261208,
  newYear20261209,
  seasonPass20261211,
  shuttle20261213,
  nearTokyo20261215,
  openThisWeekend20261215,
  reopen20261215,
  kandaShops20261216,
  beginner20261217,
  train20261218,
  school20261219,
  cost20261219,
  januaryHoliday20261219,
  fromSaitamaGunma20261219,
  fromSaitamaNiigata20261219,
  fromSaitamaNagano20261219,
  echigoYuzawa20261220,
  hakuba20261221,
  longRun20261222,
  steep20261223,
  courseCount20261224,
  advanced20261225,
  parking20261226,
  firstTricks20261227,
  spring20261228,
  earlyMorning20261229,
  gondola20261230,
  naebaStay20261231,
  park20270101,
  nearIc20270102,
  testRide20270103,
  shortTicket20270104,
  onsen20270105,
  weekday20270106,
  weekend20270101,
  snowDepth20261225,
];

// 新しい順。同じ公開日なら、あとから SPECS に足したものを先にする
const ALL: ShortVideo[] = [...SPECS]
  .reverse()
  .map((s) => ({
    ...s,
    src: `/videos/${s.id}.mp4`,
    poster: `/videos/${s.id}.jpg`,
  }))
  .sort((a, b) => b.date.localeCompare(a.date));

/**
 * 公開日（東京の日付）を過ぎた動画だけを新しい順に返す。
 * 先の日付の動画は前もって入れておけば、その日になると自動で出る（使う側のページは定期的に作り直す）
 */
export function publishedVideos(): ShortVideo[] {
  const today = todayInTokyo();
  return ALL.filter((v) => v.date <= today);
}

export function getVideo(id: string) {
  return publishedVideos().find((v) => v.id === id);
}

/** セクションのスキー場をデータと結びつける（見つからない id は飛ばす） */
export function sectionResorts(section: VideoSection) {
  return section.items.flatMap((item) => {
    const resort = item.resortId ? getResort(item.resortId) : undefined;
    return resort ? [{ item, resort }] : [];
  }) as { item: VideoItem; resort: Resort }[];
}

/** "2026-11-29" → "11/29" */
export function videoDateLabel(date: string) {
  const [, m, d] = date.split("-");
  return `${Number(m)}/${Number(d)}`;
}

/** 特集ページに紐付いた、公開済みの最新の動画 */
export function videoForPath(path: string) {
  return publishedVideos().find((v) => v.related?.href === path);
}

/** 動画の内容がいつ時点のものか（asOf がなければ公開日） */
export function videoAsOf(v: { date: string; asOf?: string }) {
  return v.asOf ?? v.date;
}

/**
 * 動画の内容を確かめた日（asOf）より後に、オープン日・営業状況が変わったスキー場（data/history.ts の記録から）。
 * 動画は作り直せないので、ページに「その後変わった」と出すのに使う
 */
export function changedSince(v: VideoSpec): { id: string; name: string }[] {
  const asOf = videoAsOf(v);
  const ids = new Set(
    v.sections.flatMap((s) =>
      s.items.flatMap((i) => (i.resortId ? [i.resortId] : [])),
    ),
  );
  return [...ids].flatMap((id) => {
    const changed = historyFor(id).some((h) => h.date > asOf);
    const r = changed ? getResort(id) : undefined;
    return r ? [{ id, name: r.name }] : [];
  });
}
