"""Turn the screen into a PDF, the way the print button does."""

import io

from playwright.sync_api import Page
from pypdf import PdfReader


def pdf_of(page: Page) -> bytes:
    page.emulate_media(media="print")
    page.evaluate("document.fonts.ready")
    printed = page.pdf(prefer_css_page_size=True, print_background=True)
    page.emulate_media(media="screen")
    return printed


def texts(pdf: bytes) -> list[str]:
    return [" ".join(page.extract_text().split()) for page in PdfReader(io.BytesIO(pdf)).pages]
