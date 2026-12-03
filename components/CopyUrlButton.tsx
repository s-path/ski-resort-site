"use client";

import { useEffect, useState } from "react";
import { Icon } from "./Icons";

/** 公式サイトのURLをクリップボードにコピーするボタン */
export function CopyUrlButton({ url }: { url: string }) {
  const [state, setState] = useState<"idle" | "done" | "error">("idle");

  useEffect(() => {
    if (state === "idle") return;
    const t = setTimeout(() => setState("idle"), 2000);
    return () => clearTimeout(t);
  }, [state]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setState("done");
    } catch {
      // クリップボードが使えない環境（古いブラウザや権限なし）では、選択してコピーする方法に切り替える
      try {
        const ta = document.createElement("textarea");
        ta.value = url;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        const ok = document.execCommand("copy");
        ta.remove();
        setState(ok ? "done" : "error");
      } catch {
        setState("error");
      }
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex h-11 items-center gap-2 rounded-lg border border-[#D5D9DF] bg-[#F1F3F5] px-[18px] text-sm font-semibold text-[#4B5563] transition-colors hover:bg-[#E4E7EB] focus-visible:bg-[#E4E7EB]"
    >
      <Icon
        name={state === "done" ? "check" : "link"}
        size={16}
        className="text-[#6B7280]"
      />
      <span aria-live="polite">
        {state === "done"
          ? "コピーしました"
          : state === "error"
            ? "コピーできませんでした"
            : "URLをコピー"}
      </span>
    </button>
  );
}
