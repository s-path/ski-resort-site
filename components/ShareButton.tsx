"use client";

import { copyText } from "@/lib/clipboard";
import { useFlash } from "@/lib/use-flash";
import { Icon } from "./Icons";

type State = "idle" | "copied" | "error";

const LABEL: Record<State, string> = {
  idle: "共有",
  copied: "リンクをコピーしました",
  error: "コピーできませんでした",
};

/** いま見ているページのURL（クエリやハッシュは付けない） */
function pageUrl() {
  return `${location.origin}${location.pathname}`;
}

/**
 * ページを共有するボタン。
 * スマホなど共有メニューがある端末では OS の共有メニュー（LINE・メッセージなど）を開き、
 * ない端末（多くのPC）ではリンクをコピーする
 */
export function ShareButton({ title }: { title: string }) {
  const [state, setState] = useFlash<State>("idle");

  const share = async () => {
    const url = pageUrl();
    if (navigator.share) {
      // 共有メニューを閉じただけのとき（AbortError）も含め、何もしない
      await navigator.share({ title, url }).catch(() => {});
      return;
    }
    setState((await copyText(url)) ? "copied" : "error");
  };

  return (
    <button
      type="button"
      onClick={share}
      className="btn inline-flex h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-field bg-white px-[18px] text-sm font-semibold text-ink"
    >
      <Icon name={state === "copied" ? "check" : "share"} size={16} />
      <span aria-live="polite">{LABEL[state]}</span>
    </button>
  );
}
