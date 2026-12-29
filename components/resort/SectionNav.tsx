"use client";

import { useEffect, useRef, useState } from "react";

/** 目次に出す項目。ids は見出しの id で、ページにある最初のものへ飛ぶ（なければ項目ごと出さない） */
const ITEMS: { label: string; ids: string[] }[] = [
  { label: "営業", ids: ["status-heading"] },
  { label: "天気", ids: ["forecast-heading"] },
  { label: "積雪", ids: ["gelande-snow-heading", "snow-near-heading"] },
  { label: "ゲレンデ", ids: ["specs-heading"] },
  { label: "コース", ids: ["course-heading"] },
  { label: "パーク", ids: ["park-heading"] },
  { label: "ナイター", ids: ["night-heading"] },
  { label: "リフト券", ids: ["ticket-heading"] },
  { label: "レンタル", ids: ["rental-heading"] },
  { label: "スクール", ids: ["school-heading"] },
  { label: "アクセス", ids: ["map-heading"] },
  { label: "駐車場", ids: ["parking-heading"] },
  { label: "宿", ids: ["hotels-heading"] },
  { label: "質問", ids: ["faq-heading"] },
];

/** 見出しがこの位置（帯の下端からの余白）より上に来たら、その項目を「いま見ている所」にする */
const MARGIN = 32;

/**
 * スキー場ページの目次。最初の見出しがヘッダーの下に隠れるまでスクロールすると、ヘッダーのすぐ下に帯で出る。
 * 押すとその見出しへ飛び、いま見ている所の項目に印が付く（スマホは横にスクロールできる）。
 */
export function SectionNav() {
  const bar = useRef<HTMLElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const [items, setItems] = useState<{ label: string; id: string }[]>([]);
  const [shown, setShown] = useState(false);
  const [current, setCurrent] = useState("");

  useEffect(() => {
    setItems(
      ITEMS.flatMap(({ label, ids }) => {
        const id = ids.find((x) => document.getElementById(x));
        return id ? [{ label, id }] : [];
      }),
    );
  }, []);

  useEffect(() => {
    if (items.length === 0) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = (bar.current?.getBoundingClientRect().bottom ?? 0) + MARGIN;
      const top = (id: string) =>
        document.getElementById(id)?.getBoundingClientRect().top ?? 0;
      const passed = items.filter(({ id }) => top(id) <= line);
      setShown(top(items[0].id) < line - MARGIN);
      setCurrent((passed.at(-1) ?? items[0]).id);
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [items]);

  // いま見ている項目が帯の中で隠れないように、横にスクロールする（ページは動かさない）
  useEffect(() => {
    const ul = list.current;
    const a = ul?.querySelector<HTMLElement>(`[href="#${current}"]`);
    if (!ul || !a) return;
    const x =
      a.getBoundingClientRect().left -
      ul.getBoundingClientRect().left +
      ul.scrollLeft;
    ul.scrollTo({ left: x - (ul.clientWidth - a.offsetWidth) / 2 });
  }, [current]);

  if (items.length < 3) return null;
  return (
    <nav
      ref={bar}
      aria-label="このページの目次"
      className={`fixed inset-x-0 top-14 z-30 h-11 border-b border-line bg-white transition-[opacity,visibility,translate] duration-200 ease-out motion-reduce:transition-none md:top-[68px] ${
        shown ? "opacity-100" : "invisible -translate-y-2 opacity-0"
      }`}
    >
      <ul
        ref={list}
        className="no-scrollbar mx-auto flex h-full max-w-[1200px] items-center gap-5 overflow-x-auto scroll-smooth px-4 motion-reduce:scroll-auto sm:px-6 md:gap-7"
      >
        {items.map(({ label, id }) => {
          const on = id === current;
          return (
            <li key={id} className="h-full">
              {/* 押せる範囲は帯の高さいっぱい。下線は文字のすぐ下に引く */}
              <a
                href={`#${id}`}
                aria-current={on ? "location" : undefined}
                className={`flex h-full items-center whitespace-nowrap text-[13px] font-semibold ${on ? "text-navy-700" : "text-[#4B5563] hover:text-navy-700"}`}
              >
                <span
                  className={`border-b-2 pb-[3px] pt-[5px] leading-5 ${on ? "border-navy-700" : "border-transparent"}`}
                >
                  {label}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
