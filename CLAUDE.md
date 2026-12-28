# ski-resort-site

関東から行けるスキー場の情報サイト（Next.js App Router / Tailwind v4 / Biome / pnpm）。本番は https://snowline-ski.com（旧URLの ski-resort-site.vercel.app からは next.config.ts で転送）。

## 進め方

- ブランチは develop から切り、PR は develop 向け。リリースは develop → main の PR
- マージするときは、PR本文かコメントにコードレビューとセキュリティレビューを書く
- コミットの作成者は s-path（solid.path115@gmail.com）にする。Claude を作成者・共同作成者にしない（Co-Authored-By も付けない）
  - 理由：リポジトリを private にしたとき、Vercel Hobby は Vercel アカウントの持ち主以外が作成したコミットのデプロイを止めるため
- 確認：`pnpm exec biome check --write .` → `pnpm exec tsc --noEmit` → `pnpm build`
- Vercel がビルドするのは `main` だけ（`vercel.json` の `ignoreCommand`）。develop と PR ブランチにはプレビューがないので、見た目の確認は手元の `pnpm start` とスクリーンショットで行う

## 出典は公式だけ

- サイトに載せる出典リンクは、スキー場・お店・発行元の公式サイト（なければ公式SNS）にする。読んだ人を公式サイトに送るため
- 情報サイト・まとめ記事・旅行会社・プレスリリース配信サイト・チケット販売サイトは出典にしない（料金や日付の確認にも使わない）
- 市営・町営などは運営する自治体や公社のサイトを公式として扱う
- 公式で確かめられない値は載せない（「確認中」にする）。オープン日・休業を確かめる手順は `docs/official-check.md`
- 購入ページへのリンク（`buy`・早割の `url`）は販売サイトでもよい

## データの置き場所

- スキー場の基本データは `data/resorts/`（地域ごとのファイル。`index.ts` の並びが一覧の既定の順）、県・エリアの区分は `data/areas.ts`
- 出典付きの詳しい情報は `lib/resort-details.ts`、型は `lib/resort-types.ts`
- コース一覧（コース名・レベル・長さ・最大斜度）は `lib/resort-courses.ts`、型は `lib/course-types.ts`。公式のコース紹介にある項目だけ入れ、1つのスキー場の中でコース名が重ならないようにする（上部・下部などは名前に含める）
- その日のコースの滑走状況（滑走可・一部可・不可）は `data/course-status.ts`（公式のゲレンデ情報で確かめたものだけ。コース名は `lib/resort-courses.ts` と同じ表記。違う名前があると build が失敗する。確認した日が今日のものだけ表示される）
- その日に滑れるコースの本数（特集 /open-courses の順位）は `data/open-courses.ts`（公式で確かめたものだけ。数え方はファイルの先頭に書いてある）。`asOf` には公式の更新日時を入れる。当日と前日の値だけ表示され、それより古い値は残っていても出ない。確かめられなかった営業中のスキー場は `OPEN_COURSES_SKIPPED` に理由を入れる
- 延期中で公式が「〇日までに始められるよう準備」と出しているときの期日は `data/opening-outlook.ts`（title・説明文・「今季いつから？」の先頭に出る。公式のお知らせに書かれているときだけ。オープン日が決まったら `data/resorts/` の `openingDate` を直せば出なくなる）
- 雨・雪不足などの一時休業は `data/closures.ts`（公式サイトで確かめたものだけ。期間・理由・出典URL・確認日時を入れる）
- ナイターは `lib/night.ts`（初日・最終日を `start`・`end` に入れると、スキー場の営業状況と合わせて「営業中・これから・確認中」に自動で分かれる。スキー場は営業中でもナイターの開始を公式で確かめられないときは `hold` に理由と出典を入れ、確かめたら消す）
- スノーパーク・ハーフパイプは `data/parks.ts`（公式で確かめたものだけ。スキー場ページの「スノーパーク」と特集 /park に出る。今季の滑走開始が発表されたら `opening` に日付と出典を入れる。その日のアイテムごとの営業は入れない）
- 公式発表のゲレンデ積雪は `data/snow.ts`、シャトルバスは `data/shuttles.ts`（どちらも公式で確かめたものだけ。路線バス・旅行会社のツアーはシャトルに入れない）
- 公式のライブカメラは `data/livecams.ts`（スキー場の公式サイトか、公式が案内している配信ページだけ。情報サイトが独自に置いたカメラは入れない。知らない id があると build が失敗する）
- 期間や曜日で変わる大人1日券の「その日の料金」は `data/ticket-days.ts`（トップでマウスを乗せたときの箱に使う）。`lib/tickets.ts` の料金表を直したら、こちらも直す（金額が料金表にないと build が失敗する）
- スノーボードの試乗会は `data/test-rides.ts`（主催者かスキー場の公式で確かめたものだけ。今季は `CURRENT`、昨季の実績は `LAST_SEASON`。今季の日程が出たら `CURRENT` に足す）
- `lib/resorts.ts` はデータを読み込んで整える処理だけ（オープン日を過ぎたら営業中にする、並び順、日付の表示など）

## 特集ページと動画

- 特集ページ（GuidePage を使うページ）を作るときは、動画まとめの動画も1本作る
  - `content/videos/<日付>-<名前>.json` に `related` で特集ページを紐付ける
  - 手順は `scripts/video/README.md`
- 料金・オープン日は出典と確認日を残し、昨季の値なら「昨季」と明記する。推測した値は入れない
- オープン日のように直前に変わりやすい内容の動画は、前日か当日に作る。公開日より前に作る動画は `asOf`（内容を確かめた日）を入れる

## アフィリエイト

- Amazonアソシエイトは `AMAZON_ASSOCIATE_TAG`（例: `xxxx-22`）を Vercel の環境変数に入れると有効になる。未設定ならリンクも開示文も出ない
- リンクには `rel="sponsored noopener noreferrer"` を付け、商品ごとに選ぶ理由を書く（並べるだけにしない）
- 価格はサイトに載せない（Amazon側で変わるため）
- 楽天トラベルの「エリアの宿を探す」ボタンは A8.net の楽天プログラム経由（`lib/stay-links.ts`）。リンク先は楽天トラベルのエリアページ（`/yado/<県>/<エリア>.html`、`?` 以降は付けない）。新しいエリアを足すときは、そのページが開けることを確かめる

## 広告（Google AdSense）

- 広告の枠は `components/AdSlot.tsx`、置く場所と広告ユニットのIDは `lib/ads.ts`。IDが空の間は何も出ない
- 広告が返ってこない間は枠ごと畳む（`app/globals.css` の `.ad-slot`。gap-8 の縦並びに置く前提）
- 枠には「広告」のラベルを付け、公式サイト・道のり・購入のボタンのすぐ隣には置かない（押し間違いを誘わないため）
- 置く場所を手元で確かめるときは `NEXT_PUBLIC_AD_PREVIEW=1 pnpm build`（オレンジの見本の枠が出る。Vercel には入れない）
