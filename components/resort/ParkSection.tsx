import { ExternalIcon } from "@/components/Badges";
import { IconHeading } from "@/components/IconHeading";
import { parkOpeningText, type SnowPark } from "@/lib/parks";
import { SEASON_LABEL } from "@/lib/season";
import { card } from "./styles";

function SourceLink({
  source,
  checkedAt,
}: {
  source: { label: string; url: string };
  checkedAt: string;
}) {
  return (
    <p className="text-xs text-sub">
      出典：
      <a
        href={source.url}
        target="_blank"
        rel="noopener noreferrer"
        className="tlink text-sub [&>svg]:ml-0.5 [&>svg]:inline [&>svg]:align-[-1px]"
      >
        {source.label}
        <ExternalIcon />
        <span className="sr-only">（新しいタブで開く）</span>
      </a>
      （{checkedAt.replaceAll("-", "/")}確認）
    </p>
  );
}

/** 1つの項目について、値のあるものだけを並べる */
const FIELDS = [
  { key: "features", label: "アイテム" },
  { key: "halfpipe", label: "ハーフパイプ" },
  { key: "beginner", label: "初心者向け" },
  { key: "springOnly", label: "春だけ" },
  { key: "rules", label: "利用の決まり" },
] as const;

/** スキー場ページの「スノーパーク」。公式で確かめたパークがあるときだけ出す */
export function ParkSection({
  park,
  today,
}: {
  park?: SnowPark;
  today: string;
}) {
  if (!park) return null;
  const opening = parkOpeningText(park, today);
  const season = SEASON_LABEL[park.season].info;
  return (
    <section className="flex flex-col gap-4" aria-labelledby="park-heading">
      <IconHeading icon="sparkle" id="park-heading" className="scroll-mt-24">
        スノーパーク
      </IconHeading>
      <div className={`${card} flex flex-col gap-3 p-4 sm:p-5`}>
        <div className="flex flex-wrap items-center gap-2">
          <p className="text-base font-bold text-navy-950">
            {park.parks.join("・")}
          </p>
          {season && (
            <span className="rounded-md bg-sun-100 px-2 py-0.5 text-xs font-semibold text-sun-700">
              {season}
            </span>
          )}
        </div>
        {park.opening && (
          <div className="flex flex-col gap-1.5 rounded-lg bg-navy-100/60 px-3.5 py-3">
            <p className="text-sm font-bold text-navy-950">{opening}</p>
            {park.opening.note && (
              <p className="text-[13px] leading-[1.7] text-[#4B5563]">
                {park.opening.note}
              </p>
            )}
            <SourceLink
              source={park.opening.source}
              checkedAt={park.opening.checkedAt}
            />
          </div>
        )}
        <dl className="grid gap-x-6 gap-y-1.5 text-sm sm:grid-cols-[auto_1fr]">
          {FIELDS.flatMap((f) => {
            const v = park[f.key];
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
        <SourceLink source={park.source} checkedAt={park.checkedAt} />
      </div>
      <p className="text-xs leading-[1.7] text-sub">
        その日に使えるアイテムは雪の具合や整備で変わります。行く前に公式サイトのパーク営業情報を確認してください。
      </p>
    </section>
  );
}
