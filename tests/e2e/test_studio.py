import pytest
from conftest import SITE, content
from playwright.sync_api import expect

LONG = {"a": "Maximilienne-Victorine", "b": "Bartholomé-Alexandrine"}
FITS = "document.documentElement.scrollWidth <= innerWidth"
SPILLS = """() => [...document.querySelectorAll('.cover .gilding')]
  .some(e => e.scrollWidth - e.clientWidth > 3 || e.scrollHeight - e.clientHeight > 3)"""


def type_names(page, a, b):
    page.get_by_label("Livre I, raconté par").fill(a)
    page.get_by_label("Livre II, raconté par").fill(b)


def test_a_name_changes_its_cover_at_once(visit):
    page = visit()
    type_names(page, "Nora", "Noé")
    expect(page.get_by_test_id("cover-A")).to_contain_text("Nora")
    expect(page.get_by_test_id("cover-B")).to_contain_text("Noé")
    expect(page.locator(".stage")).to_contain_text("Noé a lâché ma main")


def test_the_fold_moves_with_the_keyboard(visit):
    page = visit()
    fold = page.get_by_role("slider")
    fold.focus()
    page.keyboard.press("End")
    expect(page.locator(".verdict")).to_contain_text("livre I seul")
    page.keyboard.press("Home")
    expect(page.locator(".verdict")).to_contain_text("livre II seul")


def test_every_cover_holds_long_names(visit):
    page = visit()
    type_names(page, LONG["a"], LONG["b"])
    for story in content("stories.json"):
        page.goto(f"{SITE}/#/bibliotheque")
        page.locator(".pair", has=page.get_by_text(story["title"], exact=True)).first.click()
        expect(page.get_by_test_id("cover-A")).to_contain_text(story["title"])
        assert not page.evaluate(SPILLS), story["title"]


@pytest.mark.parametrize("width", [320, 390, 768, 1024, 1440])
def test_nothing_overflows(visit, width):
    page = visit(width=width)
    type_names(page, LONG["a"], LONG["b"])
    assert page.evaluate(FITS)
    for route in ("bibliotheque", "ecrire", "apercu"):
        page.goto(f"{SITE}/#/{route}")
        expect(page.locator("main > *").first).to_be_visible()
        assert page.evaluate(FITS), route
    page.get_by_role("button", name="Ensemble").click()
    expect(page.get_by_role("region", name="Fin commune")).to_be_visible()
    assert page.evaluate(FITS)


def test_search_ignores_accents(visit):
    page = visit(f"{SITE}/#/bibliotheque")
    page.get_by_label("Chercher").fill("croissant")
    expect(page.locator(".pair")).to_have_count(1)
    page.get_by_label("Chercher").fill("zzz")
    expect(page.get_by_role("status")).to_have_text("Aucune histoire")


def test_two_identical_names_cannot_make_a_gift(visit):
    page = visit()
    type_names(page, "Noé", "noé")
    expect(page.get_by_text("Les deux prénoms sont identiques")).to_be_visible()
    expect(page.get_by_role("button", name="Créer les deux liens")).to_be_disabled()
