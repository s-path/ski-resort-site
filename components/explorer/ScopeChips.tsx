import { Check } from "lucide-react";
import { prefColor } from "@/lib/prefectures";
import { AREA_NAME } from "@/lib/resort-filters";
import { Chip, ChipRow } from "./ChipRow";
import type { ResortFilters } from "./useResortFilters";

/** 一覧の上の、県・エリア・設備のボタン */
export function ScopeChips({ f, total }: { f: ResortFilters; total: number }) {
  const { pref, area, features } = f.state;
  const { choosePref, setArea, toggleFeature } = f.actions;
  const openOnly = features.has("open");
  return (
    <>
      <ChipRow
        legend="営業状況で絞り込む"
        first
        style={{ animationDelay: "0.12s" }}
      >
        <Chip
          size="md"
          on={openOnly}
          onClick={() => !openOnly && toggleFeature("open")}
          count={f.statusCounts.open}
        >
          <span
            aria-hidden="true"
            className="size-2 rounded-full bg-[#16A34A]"
          />
          営業中のみ
        </Chip>
        <Chip
          size="md"
          on={!openOnly}
          onClick={() => openOnly && toggleFeature("open")}
          count={f.statusCounts.all}
        >
          すべての状況
        </Chip>
      </ChipRow>

      <ChipRow legend="県で絞り込む">
        {[...f.prefButtons, { key: "すべて", count: total }].map((b) => {
          const value = b.key === "すべて" ? "all" : b.key;
          return (
            <Chip
              key={b.key}
              size="md"
              on={pref === value}
              onClick={() => choosePref(value)}
              count={b.count}
            >
              {value !== "all" && (
                <span
                  aria-hidden="true"
                  className="size-2 rounded-full"
                  style={{ background: prefColor(b.key).dot }}
                />
              )}
              {b.key}
            </Chip>
          );
        })}
      </ChipRow>

      {f.areaButtons.length > 1 && (
        <ChipRow legend={`${pref}のエリアで絞り込む`}>
          {[
            ...f.areaButtons,
            {
              key: "all" as const,
              count: f.areaButtons.reduce((n, a) => n + a.count, 0),
            },
          ].map((a) => (
            <Chip
              key={a.key}
              size="sm"
              on={area === a.key}
              onClick={() => setArea(a.key)}
              count={a.count}
            >
              {a.key === "all"
                ? `${pref}すべて`
                : (AREA_NAME.get(a.key) ?? a.key)}
            </Chip>
          ))}
        </ChipRow>
      )}

      {f.featureButtons.length > 0 && (
        <ChipRow legend="設備・特徴で絞り込む（複数選べます）">
          {f.featureButtons.map((x) => {
            const on = features.has(x.key);
            return (
              <Chip
                key={x.key}
                size="sm"
                rounded="rounded-md"
                on={on}
                onClick={() => toggleFeature(x.key)}
                count={x.count}
              >
                {on && <Check aria-hidden size={12} strokeWidth={3} />}
                {x.short ?? x.label}
              </Chip>
            );
          })}
        </ChipRow>
      )}
    </>
  );
}
