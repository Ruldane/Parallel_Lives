"""The single-file edition: no server, no network, both books, print."""

import pytest
from conftest import OFFLINE, content
from playwright.sync_api import expect
from printing import pdf_of, texts


def open_story(page, title):
    page.goto(f"{OFFLINE}#/bibliotheque")
    page.locator(".pair", has=page.get_by_text(title, exact=True)).first.click()
    page.goto(f"{OFFLINE}#/apercu")


def test_it_makes_no_request_and_hides_the_server_features(visit):
    page = visit(OFFLINE)
    requests = []
    page.on("request", lambda r: requests.append(r.url) if r.url.startswith("http") else None)
    page.get_by_label("Livre I, raconté par").fill("Nora")
    page.goto(f"{OFFLINE}#/apercu")
    expect(page.locator(".reader")).to_contain_text("Nora")
    page.goto(f"{OFFLINE}#/ecrire")
    expect(page.get_by_role("button", name="Créer les deux liens")).to_have_count(0)
    expect(page.get_by_role("link", name="Écrire une histoire")).to_have_count(0)
    assert not requests


def test_the_fifty_stories_open_in_both_directions(visit):
    page = visit(OFFLINE)
    for story in content("stories.json"):
        open_story(page, story["title"])
        for name in ("Livre I,", "Livre II,"):
            page.get_by_role("button", name=name).click()
            text = page.locator(".reader").inner_text()
            assert story["title"] in text and "{" not in text


@pytest.mark.parametrize("title", ["La Valse des heures", "Le Dernier Croissant", "Le Ruban de Bath"])
def test_each_volume_prints_alone(visit, title):
    page = visit(OFFLINE)
    open_story(page, title)
    scenes = 1 if "Ruban" in title else 3
    for value, narrator, other in (("A", "Élise", "II"), ("B", "Gabriel", "I")):
        page.get_by_label("Imprimer en A5").select_option(value)
        pages = texts(pdf_of(page))
        assert len(pages) == 1 + scenes, [p[:60] for p in pages]
        assert narrator in pages[0] and f"VOLUME {other} " not in pages[0] + " "
        assert all(len(text) > 60 for text in pages[1:])
    page.get_by_label("Imprimer en A5").select_option("both")
    assert len(texts(pdf_of(page))) == 2 * (1 + scenes) + 1
