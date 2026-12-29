# SNOWLINE（スキー場情報サイト）

関東から行けるスキー場の、オープン・営業状況、積雪、リフト券・レンタルの料金などをまとめて見られるサイト。

- 本番：https://snowline-ski.com（旧URLの `ski-resort-site.vercel.app` からは `next.config.ts` で転送）
- 対象：群馬・栃木・新潟・長野・山梨・静岡・埼玉のスキー場（約100か所）
- Next.js 16（App Router）/ Tailwind CSS 4 / TypeScript / Biome / pnpm / Vercel

## 開発

```bash
pnpm install
pnpm dev          # http://localhost:3000
```

変更したら、次の3つが通ることを確認する。

```bash
pnpm exec biome check --write .
pnpm exec tsc --noEmit
pnpm build
```

## ブランチとリリース

- ブランチは `develop` から切り、PR は `develop` 向けに出す
- リリースは `develop` → `main` の PR（`main` にマージすると Vercel で本番に出る）
- Vercel がビルドするのは `main`（本番）と `develop` だけ。ほかのブランチ（PR）はプレビューを作らない（`vercel.json` の `ignoreCommand`。デプロイの保存容量を節約するため）。PR の確認は手元の `pnpm build` で行う
- マージするときは、PR本文かコメントにコードレビューとセキュリティレビューを書く
- コミットの作成者は s-path にする（Vercel Hobby は、Vercel アカウントの持ち主以外が作ったコミットをデプロイしないため）

## ディレクトリ

| 場所                                                  | 中身                                                                                               |
| ----------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| `data/resorts/`                                       | スキー場の基本データ（地域ごとのファイル。`index.ts` の並びが一覧の既定の順）                      |
| `data/areas.ts`                                       | 県・エリアの区分                                                                                   |
| `data/closures.ts`                                    | 雨・雪不足などの一時休業（公式サイトで確かめたものだけ。期間・理由・出典URL・確認日時を入れる）    |
| `data/snow.ts` `data/shuttles.ts`                     | 公式発表のゲレンデ積雪、シャトルバス（どちらも出典・確認日つき）                                   |
| `lib/resort-details.ts`                               | 出典付きの詳しい情報（ゲレンデ・アクセスなど）                                                     |
| `lib/resorts.ts`                                      | データを読み込んで整える処理（オープン日を過ぎたら営業中にする、休業中の判定、並び順、日付の表示） |
| `lib/tickets.ts` `lib/rentals.ts` `lib/night.ts` ほか | 特集ページ用のデータ（料金・営業時間など。出典と確認日つき）                                       |
| `lib/site.ts`                                         | サイト名・URL・データの更新日（`DATA_UPDATED_AT`）                                                 |
| `app/`                                                | ページ。特集ページは `components/GuidePage.tsx` を使う                                             |
| `components/`                                         | 共通の部品                                                                                         |
| `content/videos/`                                     | 動画まとめの元データ（1本1ファイルの JSON）                                                        |
| `scripts/video/`                                      | 動画の作成スクリプト（手順は `scripts/video/README.md`）                                           |

## データのルール

- 料金・オープン日は、出典URLと確認日を残す。昨季の値なら「昨季」と明記する
- 推測した値は入れない。公式サイトで確かめられないものは「—」のままにする
- オープン予定日を過ぎると、`lib/resorts.ts` が自動で「営業中」として表示する。休業は `data/closures.ts` の期間で自動的に切り替わる
- 積雪は気象庁アメダスのデータを1時間ごとに取得して表示する（`lib/amedas.ts`）
- 天気予報は気象庁の府県天気予報を1時間ごとに取得し、文を変えずに表示する（`lib/forecast.ts`）

## 特集ページと動画

- 特集ページ（`GuidePage` を使うページ）を作るときは、動画も1本作る
- `content/videos/<日付>-<名前>.json` を書き、`related` で特集ページを紐付ける
- `pnpm video <id>` で `public/videos/` に mp4 とサムネイルを作る（ffmpeg が必要。描画の部品とフォントは `scripts/video/package.json` から自動で入る）

## 定期的な作業（Claude の定期タスク）

- **毎朝 6:47**：全スキー場のオープン・営業状況と休業情報を公式サイトで確認し、変わっていれば `develop` 向けの PR を作る（木曜はレンタル料金とナイターの昨季分も確認）
- **2日に1回 13:23**：特集ページと動画を1本作り、`develop` 向けの PR を作る

どちらもマージはしない。「マージお願いします」と頼んだときだけマージする。

## 環境変数（Vercel）

どれも未設定でもサイトは動く（その機能が出ないだけ）。

| 変数                                                                          | 内容                                                                                    |
| ----------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`                                                        | サイトのURL（省略時は `https://snowline-ski.com`）                                      |
| `NEXT_PUBLIC_GA_ID`                                                           | Google アナリティクス 4 の測定ID（`G-XXXXXXXXXX`）。形が違うときは使わない              |
| `GOOGLE_SITE_VERIFICATION`                                                    | Google Search Console の所有権確認コード                                                |
| `NEXT_PUBLIC_GOOGLE_MAPS_EMBED_KEY`                                           | スキー場ページの地図（Maps Embed API）。下の「Googleマップ」                            |
| `RAKUTEN_APP_ID` `RAKUTEN_ACCESS_KEY` `RAKUTEN_AFFILIATE_ID` `RAKUTEN_ORIGIN` | スキー場ページの「周辺の宿」。下の「楽天トラベル」                                      |
| `AMAZON_ASSOCIATE_TAG`                                                        | Amazonアソシエイトのタグ（例：`xxxx-22`）。入れると小物リストに商品リンクと開示文が出る |

プレビュー環境（`VERCEL_ENV` が `production` 以外）では、`robots.txt` で検索エンジンに載らないようにしている。

### Googleマップ（スキー場詳細の地図）

詳細ページの地図は [Maps Embed API](https://developers.google.com/maps/documentation/embed/get-started)（無料・回数無制限）で埋め込みます。キーが未設定のときは地図を出さず、「Googleマップでルートを調べる／開く」のリンクだけを表示します。

キーはブラウザに見えるため、Google Cloud コンソールで必ず制限をかけてください。

- アプリケーションの制限：ウェブサイト（`https://snowline-ski.com/*`、`https://ski-resort-site.vercel.app/*`、プレビュー用に `https://*-solid11235llcs-projects.vercel.app/*`）
- APIの制限：Maps Embed API のみ

### 楽天トラベル（近くの宿）

詳細ページの「周辺の宿」は楽天トラベルのキーワード検索APIから取得します。

- `RAKUTEN_ACCESS_KEY` は `pk_` で始まるアクセスキー
- `RAKUTEN_AFFILIATE_ID` を入れると、リンクがアフィリエイトURLになる
- `RAKUTEN_ORIGIN` はアプリに登録したサイトURL（省略時は `NEXT_PUBLIC_SITE_URL`）
- アプリは「Webアプリケーション」で登録し、サイトURLに本番のURLを入れる
- スキー場ごとの検索キーワードは `lib/hotels.ts` の `HOTEL_KEYWORD`

### Amazonアソシエイト

- リンクには `rel="sponsored noopener noreferrer"` を付け、商品ごとに選ぶ理由を書く
- 価格はサイトに載せない（Amazon 側で変わるため）
