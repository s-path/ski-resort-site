#!/bin/sh
# 動画まとめの動画を作る: pnpm video <id>
#   content/videos/<id>.json → public/videos/<id>.mp4 と <id>.jpg（サムネイル）
#   stills を付けると確認用の静止画だけ作る: pnpm video <id> stills guide
set -eu
ID="$1"; shift
pnpm --dir scripts/video install --ignore-workspace --frozen-lockfile --loglevel=warn
pnpm dlx tsx scripts/video/export.ts "$ID" >/dev/null
node scripts/video/render.js "$ID" "$@"
