/**
 * トップの見出しの文字が、hero-fonts.css に書いた範囲に全部入っているかのテスト。
 *   使い方: pnpm test
 */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

const read = (p: string) =>
  readFileSync(new URL(`../../${p}`, import.meta.url), "utf8");

/** "U+3042, U+3044-3046" に入っているか */
function inRange(range: string, code: number): boolean {
  return range.split(",").some((part) => {
    const [from, to = from] = part.trim().slice(2).split("-");
    return parseInt(from, 16) <= code && code <= parseInt(to, 16);
  });
}

test("トップの見出しの文字は、明朝のフォントに全部入っている", () => {
  const h1 = read("components/home/HomeHero.tsx").match(
    /<h1[\s\S]*?>([\s\S]*?)<\/h1>/,
  );
  assert.ok(h1);
  const text = h1[1].replace(/<[^>]*>|\s/g, "");
  assert.ok(text.length > 5);
  const ranges = [
    ...read("components/home/hero-fonts.css").matchAll(
      /unicode-range:([^;]+);/g,
    ),
  ].map((m) => m[1]);
  const missing = [...text].filter(
    (c) => !ranges.some((r) => inRange(r, c.codePointAt(0) ?? 0)),
  );
  assert.deepEqual(missing, []);
});
