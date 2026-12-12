import type { Resort } from "@/lib/resort-types";
import { MORE_FUKUSHIMA } from "./fukushima";
import { MORE_GUNMA_TOCHIGI } from "./gunma-tochigi";
import { MORE_HAKUBA_HOKUSHIN } from "./hakuba-hokushin";
import { INITIAL_RESORTS } from "./initial";
import { MORE_MYOKO } from "./myoko";
import { MORE_TOSHIN } from "./toshin";
import { MORE_YUZAWA } from "./yuzawa";

// スキー場のマスタデータ。
// 標高・コース数・アクセス時間・営業開始日などは、公開情報で確認できた値だけを入れている。
// 積雪や当日の営業状況はまだ取得していないので、表示は「—」になる。
// データソースが決まったら（Linear APP-8）、積雪・営業状況を実データの取得に置き換える。

/** 全スキー場（この順が一覧の既定の並び順） */
export const RESORT_DATA: Resort[] = [
  ...INITIAL_RESORTS,
  ...MORE_GUNMA_TOCHIGI,
  ...MORE_YUZAWA,
  ...MORE_MYOKO,
  ...MORE_HAKUBA_HOKUSHIN,
  ...MORE_TOSHIN,
  ...MORE_FUKUSHIMA,
];
