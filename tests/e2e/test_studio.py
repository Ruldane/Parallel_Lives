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
    fold = page.get_by_role("slider", name="Déplacer la pliure")
    fold.focus()
    page.keyboard.press("End")
    expect(page.locator(".verdict")).to_contain_text("livre I seul")
    page.keyboard.press("Home")
    expect(page.locator(".verdict")).to_contain_text("livre II seul")


INKS = """(canvas) => {
  const {width, height} = canvas;
  const at = x => [...canvas.getContext('2d').getImageData(width * x, height * .06 | 0, 1, 1).data.slice(0, 3)];
  return [.04, .96].map(at).map(([red, , blue]) => red > blue + 5 ? 'II' : 'I');
}"""


def test_one_sheet_holds_two_pictures(visit):
    page = visit()
    sheet = page.locator(".viewpoint canvas")
    place = page.get_by_role("slider", name="Passer devant l’image")
    assert sheet.evaluate(INKS) == ["I", "II"]
    place.focus()
    page.keyboard.press("Home")
    assert sheet.evaluate(INKS) == ["I", "I"]
    page.keyboard.press("End")
    assert sheet.evaluate(INKS) == ["II", "II"]
    expect(page.locator(".seen")).to_contain_text("Élise voit une horloge.")
    expect(page.locator(".seen")).to_contain_text("Gabriel voit une roue de train.")


def test_the_picture_follows_the_mouse_only_when_motion_is_welcome(visit):
    for motion, seen in (("no-preference", ["II", "II"]), ("reduce", ["I", "II"])):
        page = visit(reduced_motion=motion)
        box = page.locator(".screen").bounding_box()
        page.mouse.move(box["x"] + box["width"] * 0.5, box["y"] + 90)
        page.mouse.move(box["x"] + box["width"] * 0.99, box["y"] + 90)
        page.wait_for_timeout(1500)
        assert page.locator(".viewpoint canvas").evaluate(INKS) == seen, motion


def test_the_wall_turns_and_rests_out_of_sight(visit):
    page = visit(f"{SITE}/#/bibliotheque")
    first, last = page.locator(".wall canvas").first, page.locator(".wall canvas").last
    expect(page.locator(".wall canvas")).to_have_count(len(content("stories.json")))
    assert last.evaluate("canvas => canvas.width") == 0
    place = page.get_by_role("slider", name="Passer devant le mur")
    place.focus()
    page.keyboard.press("Home")
    assert first.evaluate(INKS) == ["I", "I"]
    page.keyboard.press("End")
    assert first.evaluate(INKS) == ["II", "II"]
    last.scroll_into_view_if_needed()
    expect(last).not_to_have_js_property("width", 0)
    expect(first).to_have_js_property("width", 0)


def test_every_cover_holds_long_names(visit):
    page = visit()
    type_names(page, LONG["a"], LONG["b"])
    for story in content("stories.json"):
        page.goto(f"{SITE}/#/bibliotheque")
        page.locator(".pair", has=page.get_by_text(story["title"], exact=True)).first.click()
        expect(page.get_by_test_id("cover-A")).to_contain_text(story["title"])
        assert not page.evaluate(SPILLS), story["title"]
        expect(page.locator(".cover .double")).to_have_count(2)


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
