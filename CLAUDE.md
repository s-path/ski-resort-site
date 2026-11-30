# ski-resort-site

関東から行けるスキー場の情報サイト（Next.js App Router / Tailwind v4 / Biome / pnpm）。

## 進め方

- ブランチは develop から切り、PR は develop 向け。リリースは develop → main の PR
- マージするときは、PR本文かコメントにコードレビューとセキュリティレビューを書く
- 確認：`pnpm exec biome check --write .` → `pnpm exec tsc --noEmit` → `pnpm build`

## 特集ページと動画

- 特集ページ（GuidePage を使うページ）を作るときは、ゲレンデ速報の動画も1本作る
  - `content/videos/<日付>-<名前>.json` に `related` で特集ページを紐付ける
  - 手順は `scripts/video/README.md`
- 料金・オープン日は出典と確認日を残し、昨季の値なら「昨季」と明記する。推測した値は入れない
