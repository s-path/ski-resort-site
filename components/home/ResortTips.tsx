"use client";

import {
  type ReactNode,
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";

export type ResortTip = {
  /** リフトの時間（平日と土日祝が違えば2行）。公式で確かめていなければ空 */
  hours: { label?: string; time: string }[];
  /** 大人1日券（「6,000〜7,500円」） */
  price?: string;
  /** 昨季・未確認の料金のときの断り */
  priceNote?: string;
};

/** 通り過ぎただけでは出さないための待ち時間（ミリ秒） */
const DELAY = 120;
/** チップと箱の間・画面の端との間（px） */
const GAP = 8;
/** 上に固定したヘッダーに隠れない位置（px） */
const HEADER = 72;

/**
 * 中にある [data-tip="スキー場のid"] のリンクにマウスを乗せる（またはキーボードで選ぶ）と、
 * リフトの時間とリフト券の料金の小さな箱をふわっと出す。
 * スマホは押すとそのままスキー場のページへ進むので、箱は出さない
 */
export function ResortTips({
  tips,
  children,
}: {
  tips: Record<string, ResortTip>;
  children: ReactNode;
}) {
  const id = useId();
  const box = useRef<HTMLDivElement>(null);
  const anchor = useRef<HTMLElement | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [tip, setTip] = useState<string | null>(null);
  const [shown, setShown] = useState(false);
  // 箱は body の直下に出す（親に transform があると、画面に対する位置がずれるため）
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const [pos, setPos] = useState({ left: 0, top: 0, above: true });

  const hide = useCallback(() => {
    clearTimeout(timer.current);
    anchor.current?.removeAttribute("aria-describedby");
    anchor.current = null;
    setShown(false);
  }, []);

  const show = (target: EventTarget, delay: number) => {
    const el = (target as Element).closest<HTMLElement>("[data-tip]");
    if (el === anchor.current) return;
    hide();
    const key = el?.dataset.tip;
    if (!el || !key || !tips[key]) return;
    anchor.current = el;
    timer.current = setTimeout(() => {
      el.setAttribute("aria-describedby", id);
      setTip(key);
      setShown(true);
    }, delay);
  };

  // 箱の大きさが決まってから、チップの上（入らなければ下）に、画面からはみ出さないように置く
  // biome-ignore lint/correctness/useExhaustiveDependencies: 中身（tip）が変わると箱の大きさも変わる
  useLayoutEffect(() => {
    if (!shown || !box.current || !anchor.current) return;
    const a = anchor.current.getBoundingClientRect();
    const { offsetWidth: w, offsetHeight: h } = box.current;
    const max = document.documentElement.clientWidth - w - GAP;
    const above = a.top - h - GAP >= HEADER;
    setPos({
      left: Math.max(GAP, Math.min(a.left + a.width / 2 - w / 2, max)),
      top: above ? a.top - h - GAP : a.bottom + GAP,
      above,
    });
  }, [shown, tip]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") hide();
    };
    window.addEventListener("scroll", hide, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(timer.current);
      window.removeEventListener("scroll", hide);
      window.removeEventListener("keydown", onKey);
    };
  }, [hide]);

  const t = tip ? tips[tip] : undefined;
  return (
    // biome-ignore lint/a11y/noStaticElementInteractions: 中のリンクへのマウスとフォーカスをまとめて受けるだけ
    <div
      onPointerOver={(e) => {
        if (e.pointerType === "mouse") show(e.target, DELAY);
      }}
      onPointerLeave={hide}
      onFocus={(e) => {
        if (e.target.matches(":focus-visible")) show(e.target, 0);
      }}
      onBlur={hide}
    >
      {children}
      {mounted &&
        createPortal(
          <div
            ref={box}
            id={id}
            role="tooltip"
            aria-hidden={!shown}
            className={`pointer-events-none fixed z-50 w-max rounded-xl border border-line bg-white px-3.5 py-2 text-navy-950 shadow-[0_10px_30px_-8px_rgba(15,35,71,0.28)] transition-[opacity,transform,visibility] duration-200 ease-out motion-reduce:transition-none ${
              shown
                ? "visible translate-y-0 opacity-100"
                : `invisible opacity-0 ${pos.above ? "translate-y-1.5" : "-translate-y-1.5"}`
            }`}
            style={{ left: pos.left, top: pos.top }}
          >
            {t && (
              <dl className="flex items-start gap-4 whitespace-nowrap text-[13px] leading-snug">
                {(t.hours.length > 0
                  ? t.hours
                  : [{ label: undefined, time: undefined }]
                ).map((h) => (
                  <div key={h.time ?? "none"}>
                    <dt className="text-[11px] text-sub">
                      リフト{h.label && `（${h.label}）`}
                    </dt>
                    <dd
                      className={
                        h.time ? "font-bold tabular-nums" : "text-[12px]"
                      }
                    >
                      {h.time ?? "公式で確認"}
                    </dd>
                  </div>
                ))}
                <div className="border-l border-line pl-4">
                  <dt className="text-[11px] text-sub">
                    大人1日券{t.priceNote && `（${t.priceNote}）`}
                  </dt>
                  <dd
                    className={
                      t.price ? "font-bold tabular-nums" : "text-[12px]"
                    }
                  >
                    {t.price ?? "公式で確認"}
                  </dd>
                </div>
              </dl>
            )}
          </div>,
          document.body,
        )}
    </div>
  );
}
