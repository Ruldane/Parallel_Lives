"""French typography and the torn phrase. Mirrored by apps/web/src/domain/text.ts."""

import re
import unicodedata

from .document import Personal, Side

NBSP = "\u00a0"
VOWELS = "aeiouyœæ"
TORN_WIDTH = 16
_SLOT = re.compile(r"(?:\b(d|qu|lorsqu|puisqu|jusqu)(e) )?\{(a|b|place)\}", re.IGNORECASE)


def fold(text: str) -> str:
    """Lowercase without accents, with one kind of apostrophe and single spaces."""
    plain = unicodedata.normalize("NFD", text.casefold().replace("’", "'").replace(NBSP, " "))
    return " ".join("".join(c for c in plain if not unicodedata.combining(c)).split())


def elides(name: str) -> bool:
    """True before a vowel. H stays unelided, because names with a silent h cannot be told apart."""
    letters = fold(name)
    if not letters or letters[0] not in VOWELS:
        return False
    return letters[0] != "y" or (len(letters) > 1 and letters[1] not in VOWELS)


def _slot(personal: Personal, match: re.Match[str]) -> str:
    stem, vowel, key = match.groups()
    name: str = getattr(personal, key)
    if not stem:
        return name
    return f"{stem}’{name}" if elides(name) else f"{stem}{vowel} {name}"


def spacing(text: str) -> str:
    text = re.sub(r"« ?", "«" + NBSP, text)
    return re.sub(r" ([»;:!?])", NBSP + r"\1", text)


def fill(template: str, personal: Personal) -> str:
    return spacing(_SLOT.sub(lambda m: _slot(personal, m), template))


def _wrap(phrase: str) -> list[str]:
    lines: list[str] = []
    for word in phrase.split():
        if lines and len(lines[-1]) + 1 + len(word) <= TORN_WIDTH:
            lines[-1] += " " + word
        else:
            lines.append(word)
    return lines


def tear(phrase: str, side: Side) -> list[str]:
    """Return the half of every line held by one side."""
    lines = _wrap(unicodedata.normalize("NFC", phrase))
    return [line[: (len(line) + 1) // 2] if side == "A" else line[(len(line) + 1) // 2 :] for line in lines]
