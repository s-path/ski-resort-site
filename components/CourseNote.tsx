import { courseSourceOf, meters } from "@/lib/course-rankings";
import type { Course, CourseLevel } from "@/lib/course-types";

const LEVEL: Record<CourseLevel, string> = {
  beginner: "初級",
  intermediate: "中級",
  advanced: "上級",
};

export function levelText(c: Course) {
  if (c.level === undefined) return undefined;
  const l = Array.isArray(c.level) ? c.level : [c.level];
  return l.map((x) => LEVEL[x]).join("〜");
}

/** 特集の一覧で、1本のコースを「コース名・レベル・長さ・最大斜度」で出す（出典リンクつき） */
export function CourseNote({
  resortId,
  course: c,
  lead,
}: {
  resortId: string;
  course: Course;
  lead?: string;
}) {
  const src = courseSourceOf(resortId);
  const facts = [
    levelText(c),
    c.length !== undefined && meters(c.length),
    c.maxSlope !== undefined && `最大斜度${c.maxSlope}°`,
  ].filter(Boolean);
  return (
    <span className="flex flex-col gap-0.5">
      <span>
        {lead && <strong className="font-bold text-navy-950">{lead}</strong>}
        {lead && "："}「{c.name}」
        {facts.length > 0 && `（${facts.join("・")}）`}
      </span>
      {src && (
        <a
          href={src.url}
          target="_blank"
          rel="noopener noreferrer"
          className="relative z-10 self-start text-xs text-sub underline underline-offset-2 hover:text-navy-700"
        >
          出典：{src.label}
          <span className="sr-only">（新しいタブで開く）</span>
        </a>
      )}
    </span>
  );
}
