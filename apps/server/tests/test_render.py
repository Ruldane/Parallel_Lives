import pytest

from parallel.catalog import catalog
from parallel.domain.document import Personal, Story
from parallel.domain.render import render_coda, render_volume
from parallel.domain.text import fill, tear


@pytest.mark.parametrize(
    ("template", "expected"),
    [
        ("un cadeau de {a}.", "un cadeau d’Élise."),
        ("Il fallait que {a} reste", "Il fallait qu’Élise reste"),
        ("De {b}, rien", "De Gabriel, rien"),
        ("la place de {place}", "la place d’Épinal"),
        ("« Bonjour ! »", "«\u00a0Bonjour\u00a0!\u00a0»"),
    ],
)
def test_french_details(template, expected):
    p = Personal(a="Élise", b="Gabriel", place="Épinal", phrase="Oui.", memory="Un lac.")
    assert fill(template, p) == expected


@pytest.mark.parametrize(("name", "expected"), [("Yves", "d’Yves"), ("Yann", "de Yann"), ("Hugo", "de Hugo")])
def test_elision_rules(name, expected):
    p = Personal(a=name, b="Zoé", place="Metz", phrase="Oui.", memory="Un lac.")
    assert fill("de {a}", p) == expected


def test_torn_halves_rebuild_the_exact_phrase(sample):
    halves = [tear(sample.phrase, side) for side in ("A", "B")]
    joined = " ".join(a + b for a, b in zip(*halves, strict=True))
    assert joined == sample.phrase
    assert sample.phrase not in " ".join(halves[0])


def test_one_volume_never_holds_the_other(valse, sample):
    story = Story.model_validate(valse)
    text = render_volume(story, sample, "A").model_dump_json()
    assert "horloger" not in text and "chemins de fer" not in text
    assert "deux horloges" in str(render_coda(story, sample))


def test_every_story_of_the_catalog_renders_for_both_sides(sample):
    assert list(catalog().stories) == list(range(1, 52))
    for story in catalog().stories.values():
        for side in ("A", "B"):
            volume = render_volume(story, sample, side)
            assert volume.chapters
            assert "{" not in "".join(b.text for c in volume.chapters for b in c.blocks)


def test_names_must_differ():
    with pytest.raises(ValueError):
        Personal(a="Nora", b=" nora ", place="Colmar", phrase="Oui.", memory="Un lac.")
