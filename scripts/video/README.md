# ゲレンデ速報（動画＋記事ページ）

1本ごとに `content/videos/<id>.json` を1つ書くと、同じ内容から次の2つができます。

- 動画：`public/videos/<id>.mp4` と サムネイル `<id>.jpg`（SNS用・縦型 1080×1920・音なし）
- 記事ページ：`/videos/<id>`（動画＋同じ内容の文章・スキー場一覧。検索からも来られる）

## 手順

1. `content/videos/<id>.json` を作る（既存の JSON をコピーして書き換える）
   - `sections[0].items` が動画の一覧の場面に出る（`resortId` は `lib/resorts.ts` の id）
   - `stat` があると「数字の場面」が入る
   - `video` は動画だけの表記（タイトル画面の文字など）
2. `lib/videos.ts` の `SPECS` に JSON を1行追加する
3. 動画を作る：`pnpm video <id>`
   - 先に確認用の静止画だけ見るとき：`pnpm video <id> stills guide`（赤枠＝SNSのボタン等で隠れる範囲）
4. `pnpm build` で記事ページを確認してコミット

## 動画の仕様（SNS向け）

- 大事な文字は画面の下20%・右端150pxに置かない
- 最後は「プロフィールのリンクから」で締める（動画内のURLはタップできないため）
- 音は入れない（各アプリで音楽を付ける）

必要なもの：Python 3（Pillow）、ffmpeg、Noto Sans CJK フォント
