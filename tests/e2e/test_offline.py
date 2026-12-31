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


def test_every_story_opens_in_both_directions(visit):
    page = visit(OFFLINE)
    for story in content("stories.json"):
        open_story(page, story["title"])
        for name in ("Livre I,", "Livre II,"):
            page.get_by_role("button", name=name).click()
            text = page.locator(".reader").inner_text()
            assert story["title"] in text and "{" not in text


def test_one_string_joins_the_two_volumes(visit):
    page = visit(OFFLINE)
    open_story(page, "Le La du quatrième")
    expect(page.locator(".reader .half-string")).to_have_count(1)
    page.get_by_role("button", name="Ensemble").click()
    for scene in page.locator(".minute").all():
        ends = [scene.locator(f".half-string.end-{side}") for side in ("A", "B")]
        slack = [end.get_attribute("data-slack") for end in ends]
        assert slack[0] == slack[1]
        left, right = (end.locator(".wire").bounding_box() for end in ends)
        assert abs(left["x"] + left["width"] - right["x"]) <= 5 and abs(left["y"] - right["y"]) < 1
    expect(page.get_by_role("region", name="Fin commune").locator(".key")).to_have_count(2)


@pytest.mark.parametrize("title", ["La Valse des heures", "Le Dernier Croissant", "Le La du quatrième", "Le Ruban de Bath"])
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


def test_the_longest_details_keep_each_string_page_on_one_sheet(visit):
    page = visit(OFFLINE)
    page.get_by_label("Livre I, raconté par").fill("Maximilienne-Victorine")
    page.get_by_label("Livre II, raconté par").fill("Bartholomé-Alexandrine")
    page.get_by_label("Tout commence à").fill("Saint-Remy-en-Bouzemont-Saint-Genest"[:36])
    page.get_by_label("Vous vous dites souvent").fill("On garde toujours la meilleure place pour la personne qui arrive en retard."[:75])
    page.get_by_label("Et vous n’avez jamais oublié").fill(("Le soir où nous avons traversé la ville entière sous la pluie. " * 3)[:135])
    open_story(page, "Le La du quatrième")
    page.get_by_label("Imprimer en A5").select_option("both")
    assert len(texts(pdf_of(page))) == 9
    page.emulate_media(media="print")
    margins = page.evaluate("""() => [...document.querySelectorAll('.print-sheet .page.string')].map(sheet =>
      Math.min(...[...sheet.querySelectorAll('.key *')].map(e => e.getBoundingClientRect().top))
        - sheet.getBoundingClientRect().top)""")
    assert len(margins) == 6 and min(margins) > 11, margins  # 3 mm, what a printer may trim
