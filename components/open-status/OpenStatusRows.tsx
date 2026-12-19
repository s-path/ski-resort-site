import Link from "next/link";
import { PrefChip } from "@/components/Badges";
import { Chevron } from "@/components/Chevron";
import { FavoriteStar } from "@/components/FavoriteButton";
import { openingDateCell } from "@/lib/open-status";
import { formatShortDate, type Resort, snowValue } from "@/lib/resorts";
import { OpenBadge } from "./OpenBadge";

/** スマホの一覧で、日付の後ろに付ける言葉（「12/19 予定」「12/3 から」） */
const DATE_SUFFIX: Partial<Record<Resort["status"], string>> = {
  planned: " 予定",
  open: " から",
};

/** 日付のときだけ「予定」「から」を付ける（「オープン延期（日程未定）」などの文には付けない） */
function dateSuffix(r: Resort): string {
  return r.openingDate ? (DATE_SUFFIX[r.status] ?? "") : "";
}

/** 最後に公式で確かめた日（「12/17 確認」）。営業中・今季休業のものは出さない */
function CheckedNote({ resort: r }: { resort: Resort }) {
  if (!r.updatedAt || r.status === "open" || r.status === "closed") return null;
  return (
    <span className="block text-[11px] text-muted">
      {formatShortDate(r.updatedAt)} 確認
    </span>
  );
}

/** 県ごとに分ける（県の並びは groupPrefs の順。県の中は元の並びのまま） */
function groupRows(rows: Resort[], prefs: string[]) {
  return prefs
    .map((pref) => ({ pref, rows: rows.filter((r) => r.prefecture === pref) }))
    .filter((g) => g.rows.length > 0);
}

/** まとめたタブで、県の区切りに出す細い見出し */
const GROUP_LABEL =
  "bg-navy-950 px-4 py-1 text-[11px] font-bold tracking-[0.08em] text-white";

const EMPTY = "この県のスキー場はまだ登録されていません。";

/** 行ごとに少しずつ遅らせて表示する */
const rowAnimation = (n: number, step: number) => ({
  animationDelay: `${n * step}s`,
  animationDuration: "0.45s",
});

/** スマホ向けのリスト */
export function OpenStatusList({
  rows,
  groupPrefs,
}: {
  rows: Resort[];
  /** 指定すると県ごとに分け、県名の細い見出しを入れる */
  groupPrefs?: string[];
}) {
  if (groupPrefs) {
    return (
      <div className="md:hidden">
        {groupRows(rows, groupPrefs).map((g) => (
          <section key={g.pref} aria-label={g.pref}>
            <h3 className={`${GROUP_LABEL} sticky top-0 z-10`}>{g.pref}</h3>
            <OpenStatusList rows={g.rows} />
          </section>
        ))}
      </div>
    );
  }
  return (
    <ul className="divide-y divide-line md:hidden">
      {rows.map((r, n) => (
        <li
          key={r.id}
          className="reveal flex items-center pr-1"
          style={rowAnimation(n, 0.04)}
        >
          <Link
            href={`/resorts/${r.id}`}
            className="flex min-w-0 flex-1 items-center justify-between gap-3 py-3.5 pl-4 pr-1 active:bg-mist"
          >
            {/* 名前の列は最低でも半分の幅を取り、日付の代わりに長い文が入っても縦に潰れないようにする */}
            <span className="flex min-w-[50%] flex-1 flex-col gap-1">
              <span className="text-[15px] font-semibold text-ink">
                {r.name}
              </span>
              <span className="inline-flex min-w-0 items-center gap-2 text-xs">
                <PrefChip prefecture={r.prefecture} />
                <span className="truncate text-sub">{r.areaLabel}</span>
                {r.snow && (
                  <span className="shrink-0 tabular-nums text-sub">
                    積雪 {snowValue(r.snow)}
                  </span>
                )}
              </span>
            </span>
            <span className="flex min-w-0 items-center gap-2">
              <span className="flex min-w-0 flex-col items-end gap-1">
                <OpenBadge status={r.status} longClosed={r.longClosed} />
                <span className="text-right text-xs leading-snug tabular-nums text-sub">
                  {/* 延期の理由などの長い文は2行で切る（全文はスキー場のページにある） */}
                  <span
                    className="line-clamp-2 max-w-[11em]"
                    title={openingDateCell(r)}
                  >
                    {openingDateCell(r)}
                    {dateSuffix(r)}
                  </span>
                  <CheckedNote resort={r} />
                </span>
              </span>
              <Chevron className="shrink-0 text-muted" />
            </span>
          </Link>
          <FavoriteStar id={r.id} name={r.name} />
        </li>
      ))}
      {rows.length === 0 && (
        <li className="px-4 py-10 text-center text-sub">{EMPTY}</li>
      )}
    </ul>
  );
}

const TH = "px-5 py-3.5 font-semibold";
const ROW =
  "reveal relative border-t border-line transition-colors hover:bg-mist";

/** PC向けの表 */
export function OpenStatusTable({
  rows,
  groupPrefs,
}: {
  rows: Resort[];
  /** 指定すると県ごとに分け、県名の細い見出しの行を入れる */
  groupPrefs?: string[];
}) {
  const groups = groupPrefs
    ? groupRows(rows, groupPrefs)
    : [{ pref: "", rows }];
  return (
    <table className="hidden w-full border-collapse text-sm md:table">
      <thead className="sticky top-0 z-20">
        <tr className="bg-mist text-left text-xs text-sub">
          <th scope="col" className="w-12 py-3.5 pl-3">
            <span className="sr-only">お気に入り</span>
          </th>
          <th scope="col" className={TH}>
            スキー場
          </th>
          <th scope="col" className={TH}>
            エリア
          </th>
          <th scope="col" className={TH}>
            状況
          </th>
          <th scope="col" className={TH}>
            営業開始
          </th>
          <th scope="col" className="px-5 py-3.5 text-right font-semibold">
            積雪
          </th>
        </tr>
      </thead>
      {groups.map((g) => (
        <tbody key={g.pref || "all"}>
          {g.pref && (
            <tr>
              <th
                scope="colgroup"
                colSpan={6}
                className={`${GROUP_LABEL} sticky top-[44px] z-10 text-left`}
              >
                {g.pref}
              </th>
            </tr>
          )}
          {g.rows.map((r, n) => (
            <tr key={r.id} className={ROW} style={rowAnimation(n, 0.05)}>
              <td className="relative z-10 py-2 pl-3">
                <FavoriteStar id={r.id} name={r.name} />
              </td>
              <td className="px-5 py-4 font-semibold">
                <Link
                  href={`/resorts/${r.id}`}
                  className="tlink group inline-flex items-center gap-0.5 text-ink after:absolute after:inset-0 after:content-['']"
                >
                  {r.name}
                  <Chevron size={16} />
                </Link>
              </td>
              <td className="px-5 py-4">
                <span className="inline-flex flex-wrap items-center gap-2">
                  <PrefChip prefecture={r.prefecture} />
                  <span className="text-sub">{r.areaLabel}</span>
                </span>
              </td>
              <td className="px-5 py-4">
                <OpenBadge status={r.status} longClosed={r.longClosed} />
              </td>
              <td className="px-5 py-4 text-sub">
                {openingDateCell(r)}
                {r.status === "planned" && dateSuffix(r)}
                <CheckedNote resort={r} />
              </td>
              <td className="px-5 py-4 text-right tabular-nums text-sub">
                {r.snow ? snowValue(r.snow) : r.stats[0]?.value}
              </td>
            </tr>
          ))}
        </tbody>
      ))}
      <tbody>
        {rows.length === 0 && (
          <tr className={ROW}>
            <td colSpan={6} className="px-5 py-10 text-center text-sub">
              {EMPTY}
            </td>
          </tr>
        )}
      </tbody>
    </table>
  );
}
