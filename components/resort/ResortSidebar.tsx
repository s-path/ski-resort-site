import type { ReactNode } from "react";
import { Tag } from "@/components/Tag";
import type { Resort } from "@/lib/resorts";
import { card } from "./styles";

function SideCard({
  title,
  gap = "gap-4",
  children,
}: {
  title: string;
  gap?: string;
  children: ReactNode;
}) {
  return (
    <div className={`${card} flex flex-col ${gap} p-6`}>
      <span className="text-[15px] font-bold">{title}</span>
      {children}
    </div>
  );
}

/** 詳細ページ右側：リフト・設備（なければ特徴タグ）・アクセス */
export function ResortSidebar({ resort: r }: { resort: Resort }) {
  const d = r.detail;
  return (
    <aside
      className="reveal flex w-full flex-col gap-4 lg:max-w-[340px] lg:flex-[1_1_280px]"
      style={{ animationDelay: "0.3s" }}
    >
      {d?.lifts && (
        <SideCard title="リフト・索道">
          <ul className="flex flex-col gap-2.5 text-sm">
            {d.lifts.map((l) => (
              <li key={l.label} className="flex justify-between">
                <span>{l.label}</span>
                <span className="font-semibold">{l.count}</span>
              </li>
            ))}
          </ul>
        </SideCard>
      )}
      {d?.facilities ? (
        <SideCard title="設備">
          <ul className="flex flex-col gap-2.5 text-sm">
            {d.facilities.map((f) => (
              <li key={f.label} className="flex justify-between">
                <span>{f.label}</span>
                <span
                  className={`font-semibold ${f.available ? "text-navy-700" : "text-sub"}`}
                >
                  {f.available ? "あり" : "なし"}
                </span>
              </li>
            ))}
          </ul>
        </SideCard>
      ) : (
        r.tags.length > 0 && (
          <SideCard title="特徴">
            <div className="flex flex-wrap gap-2">
              {r.tags.map((t) => (
                <Tag key={t} label={t} />
              ))}
            </div>
          </SideCard>
        )
      )}
      {d?.access && (
        <SideCard title="アクセス" gap="gap-3">
          {d.access.map((a) => (
            <div key={a.label} className="flex flex-col gap-1 text-sm">
              <span className="text-xs text-sub">{a.label}</span>
              <span>{a.value}</span>
            </div>
          ))}
        </SideCard>
      )}
    </aside>
  );
}
