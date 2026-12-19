"use client";

import { useState } from "react";
import {
  areaChips,
  ROTATION,
  rowsForPrefs,
  sortByStatus,
  TABS,
} from "@/lib/open-status";
import type { Resort } from "@/lib/resorts";
import { AreaChipRows } from "./open-status/AreaChipRows";
import { OpenStatusList, OpenStatusTable } from "./open-status/OpenStatusRows";
import { StatusTabs } from "./open-status/StatusTabs";
import { useAutoRotate } from "./open-status/useAutoRotate";

/** 自動で切り替える間隔（ミリ秒） */
const INTERVAL = 10_000;

/**
 * オープン状況の表。県ごとにタブで切り替える。
 * 群馬から始めて10秒ごとに次の県へ。タブを押すと自動切り替えは止まる。
 */
export function OpenStatus({ resorts }: { resorts: Resort[] }) {
  const [tab, setTab] = useState("gunma");
  // エリアチップの選択。"" は「先頭（いちばん多いエリア）」、"all" は「すべて」
  const [area, setArea] = useState("");

  const rotate = useAutoRotate({
    interval: INTERVAL,
    step: tab,
    onNext: () => {
      const i = ROTATION.indexOf(tab);
      setTab(ROTATION[(i + 1) % ROTATION.length]);
      setArea("");
    },
  });

  const sorted = sortByStatus(resorts);
  const active = TABS.find((t) => t.key === tab) ?? TABS[0];
  const prefRows = rowsForPrefs(sorted, active.prefs);
  // 「すべて」タブと、少ない県をまとめたタブは県が混ざるのでエリアのチップを出さない
  const multi = (active.prefs?.length ?? 0) > 1;
  const chips = active.prefs && !multi ? areaChips(prefRows) : [];
  const chip =
    area === "all"
      ? undefined
      : (chips.find((c) => c.key === area) ?? chips[0]);
  const rows = chip
    ? prefRows.filter((r) => chip.keys.includes(r.areaKey))
    : prefRows;

  return (
    // マウスが乗っている間だけ自動切り替えを一時停止する補助で、操作は「自動切り替えを停止」ボタンでもできる
    <div
      ref={rotate.rootRef}
      className="flex flex-col gap-4"
      {...rotate.hoverHandlers}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <StatusTabs
          tabs={TABS}
          current={tab}
          countOf={(t) => rowsForPrefs(sorted, t.prefs).length}
          openCountOf={(t) =>
            rowsForPrefs(sorted, t.prefs).filter((r) => r.status === "open")
              .length
          }
          onSelect={(key) => {
            setTab(key);
            setArea("");
            rotate.stop();
          }}
          meter={
            rotate.auto
              ? { duration: INTERVAL, running: rotate.running }
              : undefined
          }
        />
        <button
          type="button"
          onClick={rotate.toggle}
          aria-pressed={rotate.auto}
          className="tlink hit inline-flex items-center gap-1.5 text-xs font-semibold text-sub"
        >
          <span aria-hidden="true">{rotate.auto ? "❚❚" : "▶"}</span>
          {rotate.auto ? "自動切り替えを停止" : "自動切り替えを再開"}
        </button>
      </div>

      {/* エリアのチップがないタブでも同じ高さを取っておき、タブを切り替えても表の位置が動かないようにする */}
      <div className="min-h-8">
        {chips.length > 0 && (
          <AreaChipRows
            legend={`${active.label}のエリア`}
            chips={chips}
            total={prefRows.length}
            selected={chip?.key}
            onSelect={(key) => {
              setArea(key);
              rotate.stop();
            }}
          />
        )}
      </div>

      <div
        key={`${tab}-${area}`}
        role="tabpanel"
        // 表の高さは一定（PC・スマホとも10行ほど）にして、行が多いときは中でスクロールする（タブを切り替えてもページの長さが変わらないように）
        className="thin-scroll h-[830px] overflow-y-auto overscroll-contain rounded-xl border border-line md:h-[628px]"
      >
        {/* まとめたタブは県ごとに分け、細い見出しで県名を出す */}
        <OpenStatusList
          rows={rows}
          groupPrefs={multi ? (active.prefs ?? undefined) : undefined}
        />
        <OpenStatusTable
          rows={rows}
          groupPrefs={multi ? (active.prefs ?? undefined) : undefined}
        />
      </div>
    </div>
  );
}
