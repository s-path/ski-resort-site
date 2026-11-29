#!/bin/sh
# ゲレンデ速報の動画を作る: pnpm video <id>
#   content/videos/<id>.json → public/videos/<id>.mp4 と <id>.jpg（サムネイル）
#   stills を付けると確認用の静止画だけ作る: pnpm video <id> stills guide
set -eu
ID="$1"; shift
pnpm dlx tsx scripts/video/export.ts "$ID" >/dev/null
python3 scripts/video/make.py "$ID" "$@"
