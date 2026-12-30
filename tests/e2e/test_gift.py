"""Two people, two browsers. The server must never send one the other's words."""

import pytest
from conftest import SITE
from playwright.sync_api import expect

ONLY_IN_A = "j’ai dessiné une flèche vers le buffet"
ONLY_IN_B = "il a accepté ma montre"
ENDING = "La gare possédait deux horloges."
CARDS_FIT = """() => document.documentElement.scrollWidth <= innerWidth
  && [...document.querySelectorAll('.reader-card')].every(e => e.scrollWidth <= e.clientWidth)"""


def make_gift(page):
    page.get_by_role("button", name="Créer les deux liens").click()
    expect(page.get_by_text("Pas encore ouvert")).to_have_count(2)
    return [page.get_by_label(f"Lien de {name}").input_value() for name in ("Élise", "Gabriel")]


def record(page):
    received = []
    page.on("response", lambda r: received.append(r.text()) if "/api/" in r.url else None)
    return received


def read_all(page):
    page.get_by_role("button", name="Ouvrir mon livre").click()
    for number in (1, 2, 3):
        expect(page.get_by_text(f"Page {number} sur 3")).to_be_visible()
        with page.expect_response(lambda r: r.url.endswith("/volume/progress") and r.ok):
            page.keyboard.press("ArrowRight")


def test_two_readers_then_one_ending(visit):
    buyer = visit()
    link_a, link_b = make_gift(buyer)
    elise, gabriel = visit(), visit()
    for_elise, for_gabriel = record(elise), record(gabriel)

    elise.goto(link_a)
    read_all(elise)
    expect(elise.get_by_text("Vous avez lu votre moitié.")).to_be_visible()
    expect(elise.locator(".seam-waiting")).to_be_visible()
    received = "".join(for_elise)
    assert ONLY_IN_A in received and ONLY_IN_B not in received and ENDING not in received

    elise.goto(link_a.replace("/lire/", "/ensemble/"))
    expect(elise.get_by_role("heading", name="Pas encore.")).to_be_visible()

    gabriel.goto(link_b)
    read_all(gabriel)
    received = "".join(for_gabriel)
    assert ONLY_IN_B in received and ONLY_IN_A not in received and ENDING not in received
    gabriel.get_by_role("button", name="Lire ensemble").click()
    expect(gabriel.get_by_test_id("coda")).to_contain_text(ENDING)

    elise.get_by_role("button", name="Revenir à mon livre").click()
    elise.get_by_role("button", name="Reprendre ma lecture").click()
    elise.get_by_role("button", name="Lire ensemble").click()
    expect(elise.get_by_test_id("coda")).to_contain_text(ENDING)

    buyer.reload()
    expect(buyer.get_by_text("Livre terminé")).to_have_count(2)


@pytest.mark.parametrize("width", [320, 768, 1024, 1440])
def test_the_gift_and_the_invitation_fit(visit, width):
    page = visit(width=width)
    page.get_by_label("Livre I, raconté par").fill("Maximilienne-Victorine")
    page.get_by_label("Livre II, raconté par").fill("Bartholomé-Alexandrine")
    page.get_by_role("button", name="Créer les deux liens").click()
    link = page.get_by_label("Lien de Maximilienne-Victorine")
    expect(link).to_be_visible()
    assert page.evaluate(CARDS_FIT)
    guest = visit(link.input_value(), width=width)
    expect(guest.get_by_role("button", name="Ouvrir mon livre")).to_be_visible()
    assert guest.evaluate("document.documentElement.scrollWidth <= innerWidth")


def test_an_invited_reader_can_print_one_book_only(visit):
    link_a, _ = make_gift(visit())
    page = visit(link_a)
    page.get_by_role("button", name="Ouvrir mon livre").click()
    expect(page.locator(".printed-book")).to_have_count(1)
    assert ONLY_IN_B not in page.content()


def test_a_replaced_link_closes_and_a_deleted_gift_disappears(visit):
    buyer = visit()
    link_a, _ = make_gift(buyer)
    buyer.get_by_role("button", name="Remplacer ce lien").first.click()
    field = buyer.get_by_label("Lien de Élise")
    expect(field).not_to_have_value(link_a)
    new_link = field.input_value()
    reader = visit(link_a)
    expect(reader.get_by_text("Ce lien n’ouvre plus aucun livre")).to_be_visible()
    buyer.get_by_role("button", name="Supprimer ce cadeau").click()
    buyer.get_by_role("button", name="Supprimer définitivement").click()
    expect(buyer.get_by_role("heading", name="Le cadeau est supprimé")).to_be_visible()
    reader = visit(new_link)
    expect(reader.get_by_text("Ce lien n’ouvre plus aucun livre")).to_be_visible()


def test_private_words_never_reach_an_address(visit):
    page = visit()
    seen = []
    page.on("request", lambda r: seen.append(r.url))
    link_a, _ = make_gift(page)
    page.goto(link_a)
    expect(page.get_by_role("button", name="Ouvrir mon livre")).to_be_visible()
    token = link_a.rsplit("/", 1)[1]
    assert not [url for url in seen if token in url.split("#")[0] or "encore" in url]
    assert page.evaluate("localStorage.length + sessionStorage.length + document.cookie.length") == 0
    assert page.url.startswith(SITE)
