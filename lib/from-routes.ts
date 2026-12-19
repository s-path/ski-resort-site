import type { Prefecture } from "./resort-types";

// 「◯◯県から行きやすい◯◯のスキー場」のページ（/from/<出発地>/<行き先>）。
// 所要時間は data/drive.ts の概算（主要駅から）を使う。組み合わせは、スキー場が十分にあるものだけ足す。

export type FromRoute = {
  /** URL の出発地（例：saitama） */
  origin: string;
  /** 出発する県の名前（例：埼玉） */
  originLabel: string;
  /** 所要時間の起点にする駅（data/drive.ts の STATIONS の id と名前） */
  stationId: string;
  stationName: string;
  /** URL の行き先（例：gunma。/area/<dest> と同じ） */
  dest: string;
  prefecture: Prefecture;
  /** 所要時間で分ける区切り（分）。最後の区切りより遠い所は「それより遠い」にまとめる */
  bands: number[];
  /** 主に使う高速道路（リード文用） */
  highway: string;
  /** 行くときのコツ（この組み合わせの道路事情） */
  tips: string[];
  /** 電車で行くときの案内 */
  train: string;
};

export const FROM_ROUTES: FromRoute[] = [
  {
    origin: "saitama",
    originLabel: "埼玉",
    stationId: "omiya",
    stationName: "大宮駅",
    dest: "gunma",
    prefecture: "群馬",
    bands: [150, 165],
    highway: "関越道",
    tips: [
      "時間は大宮駅を出て、高速道路を渋滞なしで走ったときの目安です。川越・所沢・熊谷など関越道のICに近い所から出れば、そのぶん短くなります。",
      "ほとんどのスキー場は関越道の沼田IC・水上IC・渋川伊香保ICで降ります。土日の朝は関越道の下りが、夕方は上りが混みやすく、帰りは1〜2時間多くかかることもあります。",
      "ICからスキー場までは山道です。雪や凍結で時間が延びるので、スタッドレスタイヤかチェーンは必ず用意してください。チェーン規制の区間では、スタッドレスでもチェーンが必要になることがあります。",
      "嬬恋・万座・草津は、関越道と上信越道のどちらからも行けます。ICを降りてからの一般道が長いので、ほかのエリアより時間に余裕をみてください。",
    ],
    train:
      "大宮駅からは上越新幹線で上毛高原駅へ行けます。駅からバスで行けるスキー場もあります。",
  },
];

export function fromRoutePath(r: Pick<FromRoute, "origin" | "dest">) {
  return `/from/${r.origin}/${r.dest}`;
}

export function getFromRoute(origin: string, dest: string) {
  return FROM_ROUTES.find((r) => r.origin === origin && r.dest === dest);
}

export function fromRouteLabel(r: FromRoute) {
  return `${r.originLabel}から行きやすい${r.prefecture}のスキー場`;
}
