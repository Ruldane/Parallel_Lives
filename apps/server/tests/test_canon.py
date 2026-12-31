"""Continuity rules. These tests existed before the engine and before any model was connected."""

import pytest

from parallel.domain.canon import check, clock_reading
from parallel.domain.document import Story


def codes(story, personal=None):
    return {finding.code for finding in check(story, personal)}


@pytest.mark.parametrize("name", ["valse", "croissant", "piano"])
def test_authored_novellas_are_clean(name, request, sample):
    story = Story.model_validate(request.getfixturevalue(name))
    assert check(story, sample) == []


def test_forbidden_knowledge_is_found_with_its_place(valse, edit):
    story = edit(valse, 2, "A", "Je savais que l’horloger avait reçu sa montre.")
    leaks = [f for f in check(story) if f.code == "secret_leak"]
    assert {(f.side, f.scene) for f in leaks} == {("A", 2)}
    assert "horloger" in leaks[0].excerpt


def test_the_owner_may_tell_their_own_secret(valse, edit):
    assert "secret_leak" not in codes(edit(valse, 2, "B", "L’horloger gardait ma montre."))


def test_a_secret_can_become_shared_from_a_scene(valse, edit):
    valse["canon"]["facts"][0]["known_from"] = 3
    text = "L’horloger me salua."
    assert "secret_leak" not in codes(edit(valse, 3, "A", text))
    assert "secret_leak" in codes(edit(valse, 2, "A", text))


def test_accents_and_apostrophes_do_not_hide_a_leak(valse, edit):
    assert "secret_leak" in codes(edit(valse, 1, "A", "J'ai vu l'HORLOGER."))


def test_the_public_summary_cannot_reveal_a_secret(valse):
    valse["event"] = "L’horloger accepte une montre."
    assert "public_leak" in codes(Story.model_validate(valse))


def test_changed_quote_is_found(valse, edit, sample):
    story = edit(valse, 3, "A", "« On a toujours le temps. »")
    assert "quote_changed" in codes(story, sample)


def test_missing_quote_is_found(valse):
    blocks = valse["scenes"][1]["A"]["blocks"]
    valse["scenes"][1]["A"]["blocks"] = [b for b in blocks if b != {"quote": "memory"}]
    assert "quote_missing" in codes(Story.model_validate(valse))


def test_two_clocks_disagree_and_both_are_right(valse):
    story = Story.model_validate(valse)
    assert clock_reading(story, "A", "22:50") == ("Horloge du bal", "22:50", False)
    assert clock_reading(story, "A", "23:04") == ("Horloge du bal", "23:00", True)
    assert clock_reading(story, "B", "23:04") == ("Horloge des chemins de fer", "23:04", False)


def test_the_train_never_waits(valse, edit):
    story = edit(valse, 3, "B", "Grâce à moi, le train a attendu quatre minutes.")
    assert "rule_broken" in codes(story)


def test_clocks_that_agree_leave_nothing_to_reveal(valse):
    del valse["canon"]["clocks"][0]["stops_at"]
    assert "clocks_agree" in codes(Story.model_validate(valse))


def test_an_object_has_one_holder_at_a_time(croissant):
    croissant["canon"]["objects"][0]["holders"].append({"time": "08:04", "holder": "B"})
    assert "object_order" in codes(Story.model_validate(croissant))


def test_time_does_not_go_back(croissant):
    croissant["scenes"][2]["A"]["time"] = "07:00"
    assert "time_order" in codes(Story.model_validate(croissant))


def test_unknown_placeholder_is_found(valse, edit):
    assert "placeholder" in codes(edit(valse, 1, "A", "Bonjour {prenom}."))


def test_the_ending_must_be_prepared(croissant):
    croissant["canon"]["anchors"][0]["B"] = "un parapluie rouge"
    assert "anchor_missing" in codes(Story.model_validate(croissant))


def test_the_shared_moment_must_appear_in_both_books(valse):
    valse["canon"]["shared"]["B"] = "une valse sur la lune"
    assert "shared_missing" in codes(Story.model_validate(valse))


def test_a_torn_sentence_is_never_whole_in_one_book(croissant, edit):
    assert "torn_spoiled" in codes(edit(croissant, 3, "A", {"quote": "phrase"}))


def test_the_second_voice_must_not_repeat_the_first(valse, edit):
    text = valse["scenes"][0]["A"]["blocks"][0]
    assert "retold" in codes(edit(valse, 1, "B", text))
