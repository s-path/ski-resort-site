"use client";

import { type ReactNode, useId, useState } from "react";
import { SectionHeading } from "./SectionHeading";

export type DayTab = {
  key: string;
  /** ボタンの文字（今日・明日・今週末） */
  label: string;
  /** このタブを選んだときの見出し（英字の小見出しと、日本語の見出し） */
  eyebrow: string;
  title: string;
  /** その日の件数 */
  count: number;
  /** ボタンの下に出す説明（日付など） */
  note: ReactNode;
  /** その日の一覧（サーバー側で作ったもの） */
  content: ReactNode;
};

/**
 * トップの「滑れるスキー場」の、今日・明日・今週末の切り替え。
 * タブを押すと、見出しもそのタブのもの（今日／明日／今週末滑れるスキー場）に変わる。
 * 一覧は3つともサーバー側で作っておき、ここでは見せるものを切り替えるだけ（JavaScript が動かなくても最初の1つは見える）
 */
export function DayTabs({
  tabs,
  initial,
  initialHead,
  legend,
}: {
  tabs: DayTab[];
  initial: string;
  /** 開いた直後の見出し。タブを押すまではこれを出す（「今日・週末滑れるスキー場」のように、時間帯で変わるため） */
  initialHead: { eyebrow: string; title: string };
  /** 丸や札の意味の説明。説明文と一覧の間に出す */
  legend?: ReactNode;
}) {
  const [sel, setSel] = useState(initial);
  // タブを押したら、見出しもそのタブのものに変える
  const [touched, setTouched] = useState(false);
  const id = useId();
  const current = tabs.find((t) => t.key === sel);
  const head = touched && current ? current : initialHead;
  return (
    <div className="flex flex-col gap-5">
      <SectionHeading
        eyebrow={head.eyebrow}
        icon="calendar"
        title={head.title}
      />
      <div className="flex flex-col gap-4">
        <div
          role="tablist"
          aria-label="いつ滑れるスキー場を見るか"
          className="flex w-fit gap-1 rounded-full border border-line bg-mist p-1"
        >
          {tabs.map((t) => {
            const on = t.key === sel;
            return (
              <button
                key={t.key}
                type="button"
                role="tab"
                id={`${id}-tab-${t.key}`}
                aria-selected={on}
                aria-controls={`${id}-panel-${t.key}`}
                onClick={() => {
                  setSel(t.key);
                  setTouched(true);
                }}
                className={`inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-full px-4 text-[13px] font-bold transition-colors motion-reduce:transition-none ${
                  on
                    ? "bg-navy-700 text-white shadow-sm"
                    : "text-[#4B5563] hover:text-navy-950"
                }`}
              >
                {t.label}
                <span
                  className={`text-[11px] font-semibold tabular-nums ${on ? "text-white/85" : "text-sub"}`}
                >
                  {t.count}
                </span>
              </button>
            );
          })}
        </div>
        {tabs.map((t) => (
          <div
            key={t.key}
            role="tabpanel"
            id={`${id}-panel-${t.key}`}
            aria-labelledby={`${id}-tab-${t.key}`}
            hidden={t.key !== sel}
            className="flex flex-col gap-4"
          >
            <p className="text-[13px] leading-relaxed text-sub">{t.note}</p>
            {legend}
            {t.content}
          </div>
        ))}
      </div>
    </div>
  );
}
