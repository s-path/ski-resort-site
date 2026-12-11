"use client";

import { copyText } from "@/lib/clipboard";
import { useFlash } from "@/lib/use-flash";
import { Icon } from "./Icons";

type State = "idle" | "done" | "error";

const LABEL: Record<State, string> = {
  idle: "URLをコピー",
  done: "コピーしました",
  error: "コピーできませんでした",
};

/** 公式サイトのURLをクリップボードにコピーするボタン */
export function CopyUrlButton({ url }: { url: string }) {
  const [state, setState] = useFlash<State>("idle");
  const copy = async () => setState((await copyText(url)) ? "done" : "error");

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
      <span aria-live="polite">{LABEL[state]}</span>
    </button>
  );
}
