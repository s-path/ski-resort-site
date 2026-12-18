"""主要ページのスクリーンショットを撮る（PR ブランチにはプレビューがないので、見た目の確認に使う）。

使い方:
    pnpm build && pnpm start -p 3100   # 別のターミナルで
    python3 scripts/check/shots.py [ページ ...]   # 例: / /open-status /resorts/naeba

出力: .shots/<ページ名>-pc.png（1280px幅）と -sp.png（390px幅）。ページを指定しなければ主要ページを撮る。
Playwright（pip install playwright && playwright install chromium）が必要。
"""

import sys
from pathlib import Path

from playwright.sync_api import sync_playwright

BASE = "http://localhost:3100"
DEFAULT = ["/", "/open-status", "/postponed", "/opening", "/resorts", "/livecam"]
OUT = Path(".shots")


def name_of(path: str) -> str:
    return path.strip("/").replace("/", "_") or "home"


def main() -> None:
    pages = sys.argv[1:] or DEFAULT
    OUT.mkdir(exist_ok=True)
    with sync_playwright() as p:
        browser = p.chromium.launch()
        for label, width in (("pc", 1280), ("sp", 390)):
            page = browser.new_page(viewport={"width": width, "height": 900})
            for path in pages:
                page.goto(BASE + path, wait_until="networkidle")
                page.wait_for_timeout(800)
                file = OUT / f"{name_of(path)}-{label}.png"
                page.screenshot(path=str(file), full_page=True)
                print(file)
            page.close()
        browser.close()


if __name__ == "__main__":
    main()
