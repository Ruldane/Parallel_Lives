import json
import os
from collections.abc import Callable, Iterator
from pathlib import Path
from typing import Any

import pytest
from playwright.sync_api import Browser, Page, expect, sync_playwright

SITE = os.environ.get("SITE", "http://localhost:8080")
CONTENT = Path(os.environ.get("CONTENT_DIR", "/content"))
OFFLINE = "file:///offline/index.html"

expect.set_options(timeout=8000)


def content(name: str) -> Any:
    return json.loads((CONTENT / name).read_text(encoding="utf-8"))


@pytest.fixture(scope="session")
def browser() -> Iterator[Browser]:
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch()
        yield browser
        browser.close()


@pytest.fixture
def visit(browser: Browser) -> Iterator[Callable[..., Page]]:
    """Open an address in a fresh browser profile. Any script error fails the test."""
    problems: list[str] = []
    contexts = []

    def open_page(url: str = f"{SITE}/", width: int = 1280, height: int = 900, **options: Any) -> Page:
        options = {"reduced_motion": "reduce", **options}
        context = browser.new_context(viewport={"width": width, "height": height}, **options)
        contexts.append(context)
        page = context.new_page()
        page.on("pageerror", lambda error: problems.append(str(error)))
        page.goto(url)
        page.evaluate("document.fonts.ready")
        return page

    yield open_page
    for context in contexts:
        context.close()
    assert not problems
