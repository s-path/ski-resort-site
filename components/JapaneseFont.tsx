"use client";

/**
 * 本文の日本語フォント（Noto Sans JP）を、最初の表示を待たせずに読み込む。
 * CSS は文字の区分けが多く、3つの太さで圧縮後94KBある。layout で import すると、
 * 全部届くまで画面が出ない。先に端末の日本語フォントで出し、届いたら置き換える（font-display: swap と同じ動き）。
 * useEffect ではなくここで始めるのは、画面の準備（hydration）を待たずに早く取りに行くため
 */
if (typeof window !== "undefined") {
  import("@/lib/noto-sans-jp").catch(() => {
    // 届かなければ端末の日本語フォントのまま
  });
}

export function JapaneseFont() {
  return null;
}
