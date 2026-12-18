#!/bin/sh
# develop → main のリリースPRの本文の下書きを出す（コードレビュー・セキュリティレビューは手で書き足す）。
#   使い方: sh scripts/release-body.sh > /tmp/release.md
# main にまだ入っていない develop のマージ（PR）と、変わったファイルを一覧にする。
set -e
git fetch -q origin +refs/heads/main:refs/remotes/origin/main +refs/heads/develop:refs/remotes/origin/develop
echo "## リリース内容"
git log --merges --format='%s%n%b' origin/main..origin/develop \
  | awk '/^Merge pull request #/ { n=$4; getline; if ($0 != "") print "- " n " " $0 }'
echo
echo "## 変わったファイル"
git diff --stat origin/main...origin/develop | tail -n 1
git diff --name-only origin/main...origin/develop | sed 's/^/- /'
echo
echo "## コードレビュー"
echo "- （書き足す）"
echo
echo "## セキュリティレビュー"
echo "- （書き足す）"
