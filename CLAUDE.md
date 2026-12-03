# ski-resort-site

関東から行けるスキー場の情報サイト（Next.js App Router / Tailwind v4 / Biome / pnpm）。本番は https://snowline-ski.com（旧URLの ski-resort-site.vercel.app からは next.config.ts で転送）。

## 進め方

- ブランチは develop から切り、PR は develop 向け。リリースは develop → main の PR
- マージするときは、PR本文かコメントにコードレビューとセキュリティレビューを書く
- コミットの作成者は s-path（solid.path115@gmail.com）にする。Claude を作成者・共同作成者にしない（Co-Authored-By も付けない）
  - 理由：リポジトリを private にしたとき、Vercel Hobby は Vercel アカウントの持ち主以外が作成したコミットのデプロイを止めるため
- 確認：`pnpm exec biome check --write .` → `pnpm exec tsc --noEmit` → `pnpm build`

## 特集ページと動画

- 特集ページ（GuidePage を使うページ）を作るときは、ゲレンデ速報の動画も1本作る
  - `content/videos/<日付>-<名前>.json` に `related` で特集ページを紐付ける
  - 手順は `scripts/video/README.md`
- 料金・オープン日は出典と確認日を残し、昨季の値なら「昨季」と明記する。推測した値は入れない

## アフィリエイト

- Amazonアソシエイトは `AMAZON_ASSOCIATE_TAG`（例: `xxxx-22`）を Vercel の環境変数に入れると有効になる。未設定ならリンクも開示文も出ない
- リンクには `rel="sponsored noopener noreferrer"` を付け、商品ごとに選ぶ理由を書く（並べるだけにしない）
- 価格はサイトに載せない（Amazon側で変わるため）
