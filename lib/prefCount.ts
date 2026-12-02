export type PrefCount = { pref: string; count: number };

/** 件数の多い順の県リスト（同数なら先に出てきた順） */
export function countPrefs(items: { prefecture: string }[]): PrefCount[] {
  const m = new Map<string, number>();
  for (const r of items) m.set(r.prefecture, (m.get(r.prefecture) ?? 0) + 1);
  return [...m]
    .map(([pref, count]) => ({ pref, count }))
    .sort((a, b) => b.count - a.count);
}
