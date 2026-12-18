/**
 * 公式サイトの確認の下準備：各スキー場の公式のお知らせ一覧（newsUrl、なければ url）を読み、
 * 「オープン・延期・再開・休業」を含む行を一覧にする。データは書き換えない（人が公式で確かめてから直す）。
 *   使い方: pnpm check:official            … オープン前・休業中のスキー場だけ
 *           pnpm check:official --all      … すべて
 * 公式サイトが JavaScript で中身を描くもの・画像やPDFで発表するものは拾えないので、ブラウザで確かめる。
 */
import { CLOSURES } from "../../data/closures";
import { resorts } from "../../lib/resorts";

const KEYWORDS =
  /(オープン|営業開始|営業再開|再開|延期|休業|運休|営業中止|見合わせ|観光営業)/;
const all = process.argv.includes("--all");
const closed = new Set(CLOSURES.map((c) => c.resortId));

function textOf(html: string): string {
  return html
    .replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, "")
    .replace(/<br\s*\/?>|<\/(p|div|li|h\d|tr|dd|dt)>/gi, "\n")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/[ \t]+/g, " ");
}

async function check(id: string, name: string, url: string): Promise<string> {
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(15000) });
    if (!res.ok)
      return `## ${name}（${id}）\n- 開けない：HTTP ${res.status} ${url}\n`;
    const lines = textOf(await res.text())
      .split("\n")
      .map((l) => l.trim())
      .filter((l) => KEYWORDS.test(l) && l.length < 200);
    const uniq = [...new Set(lines)].slice(0, 8);
    const body = uniq.length
      ? uniq.map((l) => `- ${l}`).join("\n")
      : "- 該当する行なし（ブラウザで確かめる）";
    return `## ${name}（${id}）\n${url}\n${body}\n`;
  } catch (e) {
    return `## ${name}（${id}）\n- 開けない：${(e as Error).message} ${url}\n`;
  }
}

const targets = resorts.filter(
  (r) =>
    (r.newsUrl || r.url) &&
    (all || r.status !== "open" || closed.has(r.id)) &&
    r.status !== "closed",
);
const out: string[] = [];
for (const r of targets) {
  out.push(await check(r.id, r.name, (r.newsUrl ?? r.url) as string));
}
console.log(out.join("\n"));
