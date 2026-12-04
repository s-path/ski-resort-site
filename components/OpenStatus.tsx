"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Chevron } from "@/components/Chevron";
import type { Resort } from "@/lib/resorts";
import { AREA_GROUPS, formatShortDate, openingSortKey } from "@/lib/resorts";
import { PrefChip } from "./Badges";
import { FavoriteStar } from "./FavoriteButton";

const TABS: { key: string; label: string; prefs: string[] | null }[] = [
  { key: "all", label: "すべて", prefs: null },
  { key: "gunma", label: "群馬", prefs: ["群馬"] },
  { key: "tochigi", label: "栃木", prefs: ["栃木"] },
  { key: "niigata", label: "新潟", prefs: ["新潟"] },
  { key: "nagano", label: "長野", prefs: ["長野"] },
  { key: "yamanashi", label: "山梨", prefs: ["山梨"] },
  { key: "other", label: "埼玉・静岡", prefs: ["埼玉", "静岡"] },
];

/** エリアのチップにする最少件数。これより少ないエリアは「その他」にまとめる */
const MIN_AREA = 3;

/** チップ用の短いエリア名。合わせて1つのチップにするエリアは同じ名前にする */
const CHIP: Record<string, { group: string; label: string }> = {
  minakami: { group: "minakami", label: "水上・尾瀬" },
  kusatsu: { group: "kusatsu", label: "草津・万座" },
  yuzawa: { group: "yuzawa", label: "湯沢・魚沼" },
  myoko: { group: "myoko", label: "妙高" },
  // 軽井沢は1か所だけなので、となりの佐久・小諸とまとめる
  karuizawa: { group: "karuizawa", label: "軽井沢・佐久" },
  saku: { group: "karuizawa", label: "軽井沢・佐久" },
  sugadaira: { group: "sugadaira", label: "菅平" },
  yatsu: { group: "yatsu", label: "白樺湖・蓼科" },
  hakuba: { group: "hakuba", label: "白馬" },
  shiga: { group: "shiga", label: "志賀高原・野沢" },
  madarao: { group: "madarao", label: "斑尾・飯山" },
  togakushi: { group: "togakushi", label: "戸隠・黒姫" },
};

/** AREA_GROUPS の並び順 */
const AREA_ORDER = AREA_GROUPS.flatMap((g) =>
  g.areas.map((a) => a.key as string),
);

type AreaChip = { key: string; label: string; keys: string[]; count: number };

/** 県のタブ内のスキー場を、エリアごとのチップに分ける */
function areaChips(rows: Resort[]): AreaChip[] {
  const groups = new Map<string, AreaChip>();
  for (const key of AREA_ORDER) {
    const n = rows.filter((r) => r.areaKey === key).length;
    if (n === 0) continue;
    const c = CHIP[key] ?? { group: key, label: key };
    const g = groups.get(c.group) ?? {
      key: c.group,
      label: c.label,
      keys: [],
      count: 0,
    };
    g.keys.push(key);
    g.count += n;
    groups.set(c.group, g);
  }
  // スキー場の多いエリアから順に並べる（同数ならエリアの並び順のまま）。「その他」は最後
  const big = [...groups.values()]
    .filter((g) => g.count >= MIN_AREA)
    .sort((a, b) => b.count - a.count);
  const small = [...groups.values()].filter((g) => g.count < MIN_AREA);
  if (small.length > 0 && big.length > 0) {
    big.push({
      key: "rest",
      label: "その他",
      keys: small.flatMap((g) => g.keys),
      count: small.reduce((n, g) => n + g.count, 0),
    });
  }
  // 1つしかないなら分ける意味がないので出さない
  return big.length > 1 ? big : [];
}

/** 自動で切り替える間隔（ミリ秒） */
const INTERVAL = 10_000;
/** 自動切り替えで回すタブ（「すべて」は長いので外す） */
const ROTATION = TABS.filter((t) => t.prefs).map((t) => t.key);

/**
 * オープン状況の表。県ごとにタブで切り替える。
 * 群馬から始めて10秒ごとに次の県へ。タブを押すと自動切り替えは止まる。
 */
export function OpenStatus({ resorts }: { resorts: Resort[] }) {
  const [tab, setTab] = useState("gunma");
  // エリアチップの選択。"" は「先頭（いちばん多いエリア）」、"all" は「すべて」
  const [area, setArea] = useState("");
  const [auto, setAuto] = useState(true);
  // 表にマウスが乗っている間・画面外にある間は一時停止
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  // 動きを減らす設定の人には自動切り替えをしない
  const reducedRef = useRef(false);
  useEffect(() => {
    reducedRef.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reducedRef.current) setAuto(false);
  }, []);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    // 止めていても、画面外に出たら自動切り替えを再開する
    const io = new IntersectionObserver(
      ([e]) => {
        setVisible(e.isIntersecting);
        if (!e.isIntersecting && !reducedRef.current) setAuto(true);
      },
      {
        threshold: 0.2,
      },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // スマホでタブが横にはみ出すとき、選ばれたタブが見えるように横だけスクロール
  useEffect(() => {
    const list = listRef.current;
    const btn = list?.querySelector<HTMLElement>(`[data-tab="${tab}"]`);
    if (!list || !btn || list.scrollWidth <= list.clientWidth) return;
    list.scrollTo({
      left: btn.offsetLeft - (list.clientWidth - btn.offsetWidth) / 2,
      behavior: "smooth",
    });
  }, [tab]);

  const next = () => {
    const i = ROTATION.indexOf(tab);
    setTab(ROTATION[(i + 1) % ROTATION.length]);
    setArea("");
  };
  const running = auto && visible && !hovered;

  // 切り替えはタイマーで行う（下のメーターは見た目だけ）。
  // 「動きを減らす」設定ではアニメーションが止まるため、アニメーションの終わりを待つと進まなくなる。
  // 一時停止しても経過時間を覚えておき、再開したら残りの時間だけ待つ。タブが変わったら0から
  const elapsedRef = useRef(0);
  const nextRef = useRef(next);
  nextRef.current = next;
  // biome-ignore lint/correctness/useExhaustiveDependencies: タブが変わったときに経過時間を0に戻すため tab を見る
  useEffect(() => {
    elapsedRef.current = 0;
  }, [tab]);
  // biome-ignore lint/correctness/useExhaustiveDependencies: タブが変わったら同じタイマーを作り直すため tab を見る
  useEffect(() => {
    if (!running) return;
    const start = Date.now();
    const id = window.setTimeout(
      () => nextRef.current(),
      Math.max(0, INTERVAL - elapsedRef.current),
    );
    return () => {
      window.clearTimeout(id);
      elapsedRef.current += Date.now() - start;
    };
  }, [running, tab]);

  // マウスが乗っている間は一時停止。ただし「再開」を押したあとは、一度マウスが外れるまで止めない。
  // タッチ操作では mouseleave が来ず止まったままになるため、マウスのときだけ見る
  const skipHoverRef = useRef(false);
  // 営業中 → オープン予定（日付順） → 確認中 → 今季休業 の順に並べる
  const ORDER = { open: 0, planned: 1, unknown: 2, closed: 3 } as const;
  const withDates = [...resorts].sort(
    (a, b) =>
      ORDER[a.status] - ORDER[b.status] ||
      openingSortKey(a).localeCompare(openingSortKey(b)),
  );

  const rowsFor = (prefs: string[] | null) =>
    withDates.filter((r) => !prefs || prefs.includes(r.prefecture));
  const active = TABS.find((t) => t.key === tab) ?? TABS[0];
  const prefRows = rowsFor(active.prefs);
  // 「すべて」タブは県が混ざるのでエリアのチップを出さない
  const chips = active.prefs ? areaChips(prefRows) : [];
  const chip =
    area === "all"
      ? undefined
      : (chips.find((c) => c.key === area) ?? chips[0]);
  // スマホ表示用にエリアのチップ＋「すべて」（最後）を2段に分ける（前半を上段、後半を下段）。
  // チップが少ない県（4つ以下）は1段のまま
  const chipItems = [
    ...chips,
    { key: "all", label: "すべて", count: prefRows.length },
  ];
  const half =
    chipItems.length <= 4 ? chipItems.length : Math.ceil(chipItems.length / 2);
  const chipRows = [chipItems.slice(0, half), chipItems.slice(half)].filter(
    (row) => row.length > 0,
  );
  const rows = chip
    ? prefRows.filter((r) => chip.keys.includes(r.areaKey))
    : prefRows;

  return (
    // マウスが乗っている間だけ自動切り替えを一時停止する補助で、操作は「自動切り替えを停止」ボタンでもできる
    <div
      ref={rootRef}
      className="flex flex-col gap-4"
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse" && !skipHoverRef.current)
          setHovered(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== "mouse") return;
        skipHoverRef.current = false;
        setHovered(false);
      }}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          ref={listRef}
          role="tablist"
          aria-label="オープン状況の県"
          className="no-scrollbar -mx-4 flex max-w-[calc(100%+2rem)] gap-1 self-start overflow-x-auto px-4 sm:mx-0 sm:max-w-full sm:flex-wrap sm:rounded-full sm:border sm:border-line sm:bg-mist sm:p-1"
        >
          {TABS.map((t) => {
            const on = t.key === tab;
            const count = rowsFor(t.prefs).length;
            return (
              <button
                key={t.key}
                type="button"
                role="tab"
                aria-selected={on}
                data-tab={t.key}
                onClick={() => {
                  setTab(t.key);
                  setArea("");
                  setAuto(false);
                }}
                className={`chip relative inline-flex min-h-10 shrink-0 items-center gap-2 overflow-hidden rounded-full border px-4 text-sm font-semibold ${
                  on
                    ? "border-navy-700 bg-navy-700 text-white"
                    : "border-line bg-white text-[#4B5563] sm:border-transparent sm:bg-transparent"
                }`}
              >
                {t.label}
                <span
                  className={`inline-flex h-5 min-w-5 items-center justify-center rounded-[10px] px-1.5 text-[11px] font-bold ${
                    on ? "bg-white/20 text-white" : "bg-line text-sub"
                  }`}
                >
                  {count}
                </span>
                {on && auto && (
                  <span
                    key={tab}
                    aria-hidden="true"
                    className="meter absolute inset-x-0 bottom-0 h-[3px] origin-left bg-sun-400"
                    style={{
                      animationDuration: `${INTERVAL}ms`,
                      animationPlayState: running ? "running" : "paused",
                    }}
                  />
                )}
              </button>
            );
          })}
        </div>
        <button
          type="button"
          onClick={() => {
            if (!auto) {
              // 再開：ボタンの上にマウスがあっても、すぐに進める
              skipHoverRef.current = true;
              setHovered(false);
            }
            setAuto((v) => !v);
          }}
          aria-pressed={auto}
          className="tlink inline-flex items-center gap-1.5 text-xs font-semibold text-sub"
        >
          <span aria-hidden="true">{auto ? "❚❚" : "▶"}</span>
          {auto ? "自動切り替えを停止" : "自動切り替えを再開"}
        </button>
      </div>

      {chips.length > 0 && (
        <fieldset
          // スマホは2段に分けて横スクロール（スクロールバーは出さない）。PCは折り返し
          // fieldset は既定で中身の幅まで広がるため min-w-0 で画面幅に収める
          className="no-scrollbar -mx-4 min-w-0 max-w-[100vw] overflow-x-auto px-4 sm:mx-0 sm:max-w-full sm:px-0"
        >
          <legend className="sr-only">{active.label}のエリア</legend>
          <div className="flex w-max flex-col gap-1.5 sm:w-auto sm:flex-row sm:flex-wrap">
            {chipRows.map((row) => (
              // PCでは段の区切りをなくし（contents）、すべてのチップを1つの折り返し行に並べる
              <div key={row[0]?.key} className="flex gap-1.5 sm:contents">
                {row.map((c) => {
                  const on = c.key === "all" ? !chip : c.key === chip?.key;
                  return (
                    <button
                      key={c.key}
                      type="button"
                      aria-pressed={on}
                      onClick={() => {
                        setArea(c.key);
                        setAuto(false);
                      }}
                      className={`chip inline-flex h-8 shrink-0 items-center whitespace-nowrap gap-1.5 rounded-full border px-3 text-xs font-semibold ${
                        on
                          ? "border-navy-700 bg-[#E6F2FF] text-navy-700"
                          : "border-line bg-white text-[#4B5563]"
                      }`}
                    >
                      {c.label}
                      <span className="chip-count tabular-nums text-[11px] font-medium text-sub">
                        {c.count}
                      </span>
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        </fieldset>
      )}

      <div
        key={`${tab}-${area}`}
        role="tabpanel"
        className="overflow-hidden rounded-xl border border-line"
      >
        <ul className="divide-y divide-line md:hidden">
          {rows.map((r, n) => (
            <li
              key={r.id}
              className="reveal flex items-center pr-1"
              style={{
                animationDelay: `${n * 0.04}s`,
                animationDuration: "0.45s",
              }}
            >
              <Link
                href={`/resorts/${r.id}`}
                className="flex min-w-0 flex-1 items-center justify-between gap-3 py-3.5 pl-4 pr-1 active:bg-mist"
              >
                <span className="flex min-w-0 flex-col gap-1">
                  <span className="text-[15px] font-semibold text-ink">
                    {r.name}
                  </span>
                  <span className="inline-flex items-center gap-2 text-xs">
                    <PrefChip prefecture={r.prefecture} />
                    <span className="text-sub">{r.areaLabel}</span>
                  </span>
                </span>
                <span className="flex shrink-0 items-center gap-2">
                  <span className="flex flex-col items-end gap-1">
                    <OpenBadge status={r.status} />
                    <span className="text-xs tabular-nums text-sub">
                      {r.openingDate
                        ? formatShortDate(r.openingDate)
                        : (r.openingLabel ?? "—")}
                      {r.status === "planned" && " 予定"}
                      {r.status === "open" && " から"}
                    </span>
                  </span>
                  <Chevron />
                </span>
              </Link>
              <FavoriteStar id={r.id} name={r.name} />
            </li>
          ))}
          {rows.length === 0 && (
            <li className="px-4 py-10 text-center text-sub">
              この県のスキー場はまだ登録されていません。
            </li>
          )}
        </ul>
        <table className="hidden w-full border-collapse text-sm md:table">
          <thead>
            <tr className="bg-mist text-left text-xs text-sub">
              <th scope="col" className="w-12 py-3.5 pl-3">
                <span className="sr-only">お気に入り</span>
              </th>
              <th scope="col" className="px-5 py-3.5 font-semibold">
                スキー場
              </th>
              <th scope="col" className="px-5 py-3.5 font-semibold">
                エリア
              </th>
              <th scope="col" className="px-5 py-3.5 font-semibold">
                状況
              </th>
              <th scope="col" className="px-5 py-3.5 font-semibold">
                営業開始
              </th>
              <th scope="col" className="px-5 py-3.5 text-right font-semibold">
                積雪
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, n) => (
              <tr
                key={r.id}
                className="reveal relative border-t border-line transition-colors hover:bg-mist"
                style={{
                  animationDelay: `${n * 0.05}s`,
                  animationDuration: "0.45s",
                }}
              >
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
                  <OpenBadge status={r.status} />
                </td>
                <td className="px-5 py-4 text-sub">
                  {r.openingDate
                    ? formatShortDate(r.openingDate)
                    : (r.openingLabel ?? "—")}
                  {r.status === "planned" && " 予定"}
                </td>
                <td className="px-5 py-4 text-right tabular-nums text-sub">
                  {r.stats[0]?.value}
                </td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr className="reveal relative border-t border-line transition-colors hover:bg-mist">
                <td colSpan={6} className="px-5 py-10 text-center text-sub">
                  この県のスキー場はまだ登録されていません。
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function OpenBadge({ status }: { status: Resort["status"] }) {
  return status === "open" ? (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#2EE06F] px-2.5 py-1 text-xs font-semibold text-[#05301A]">
      <span className="pulse h-1.5 w-1.5 rounded-full bg-[#05301A]" />
      営業中
    </span>
  ) : status === "planned" ? (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-sun-400 px-2.5 py-1 text-xs font-semibold text-[#3D2E00]">
      <span className="h-1.5 w-1.5 rounded-full bg-[#3D2E00]" />
      オープン予定
    </span>
  ) : status === "closed" ? (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E4E7EB] px-2.5 py-1 text-xs font-semibold text-[#4B5563]">
      今季休業
    </span>
  ) : (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-field px-2.5 py-1 text-xs font-semibold text-muted">
      確認中
    </span>
  );
}
