"""Export the fictional sample from the single-file edition. No server and no personal data."""

import os
from pathlib import Path

from playwright.sync_api import sync_playwright
from printing import pdf_of, texts

OUT = Path(os.environ.get("OUTPUT_DIR", "/out"))
STORIES = {
    "La Valse des heures": "valse",
    "Le Dernier Croissant": "croissant",
    "Le La du quatrième": "piano",
}

with sync_playwright() as playwright:
    browser = playwright.chromium.launch()
    page = browser.new_page(reduced_motion="reduce")
    for title, name in STORIES.items():
        page.goto("file:///offline/index.html#/bibliotheque")
        page.locator(".pair", has=page.get_by_text(title, exact=True)).first.click()
        page.get_by_role("link", name="Feuilleter").click()
        page.locator(".print-sheet", has_text=title).wait_for(state="attached")
        pdf = pdf_of(page)
        assert len(texts(pdf)) == 9, title
        (OUT / f"Parallel_Lives_{name}.pdf").write_bytes(pdf)
        print(name, len(texts(pdf)), "pages")
    browser.close()
