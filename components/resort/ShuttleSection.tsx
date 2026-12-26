import { ExternalIcon } from "@/components/Badges";
import { IconHeading } from "@/components/IconHeading";
import { SHUTTLE_KIND, type Shuttle } from "@/lib/shuttles";
import { card } from "./styles";

/** 1本のシャトルについて、値のある項目だけを並べる */
const FIELDS = [
  { key: "fare", label: "運賃" },
  { key: "schedule", label: "運行" },
  { key: "duration", label: "所要時間" },
  { key: "reservation", label: "予約" },
] as const;

/** スキー場ページの「シャトルバス」。公式で確かめたシャトルがあるときだけ出す */
export function ShuttleSection({ shuttles }: { shuttles: Shuttle[] }) {
  if (shuttles.length === 0) return null;
  return (
    <section className="flex flex-col gap-4" aria-labelledby="shuttle-heading">
      <IconHeading icon="bus" id="shuttle-heading" className="scroll-mt-24">
        シャトルバス
      </IconHeading>
      <ul className="flex flex-col gap-3">
        {shuttles.map((s) => (
          <li
            key={`${s.kind}-${s.from}`}
            className={`${card} flex flex-col gap-2.5 p-4 sm:p-5`}
          >
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-navy-100 px-2 py-0.5 text-xs font-semibold text-navy-700">
                {SHUTTLE_KIND[s.kind].label}
              </span>
              {s.guestsOnly && (
                <span className="rounded-md bg-mist px-2 py-0.5 text-xs font-semibold text-sub">
                  宿泊者専用
                </span>
              )}
              {s.season === "unverified" && (
                <span className="rounded-md bg-sun-100 px-2 py-0.5 text-xs font-semibold text-sun-700">
                  今季分か未確認
                </span>
              )}
            </div>
            <p className="text-base font-bold text-navy-950">{s.from}</p>
            <dl className="grid gap-x-6 gap-y-1.5 text-sm sm:grid-cols-[auto_1fr]">
              {FIELDS.flatMap((f) => {
                const v = s[f.key];
                return v
                  ? [
                      <div key={f.key} className="contents">
                        <dt className="text-sub">{f.label}</dt>
                        <dd className="text-navy-950">{v}</dd>
                      </div>,
                    ]
                  : [];
              })}
            </dl>
            {s.note && (
              <p className="text-[13px] leading-[1.7] text-[#4B5563]">
                {s.note}
              </p>
            )}
            <p className="text-xs text-sub">
              出典：
              <a
                href={s.source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="tlink text-sub [&>svg]:ml-0.5 [&>svg]:inline [&>svg]:align-[-1px]"
              >
                {s.source.label}
                <ExternalIcon />
                <span className="sr-only">（新しいタブで開く）</span>
              </a>
              （{s.checkedAt.replaceAll("-", "/")}確認）
            </p>
          </li>
        ))}
      </ul>
      <p className="text-xs leading-[1.7] text-sub">
        運行日・時刻は変わることがあります。乗る前に公式サイトで最新の時刻表を確認してください。
      </p>
    </section>
  );
}
