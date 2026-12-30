"""Checks on the exact words supplied by the buyer and on repeated writing."""

import re
from collections.abc import Iterator
from difflib import SequenceMatcher
from typing import Any

from .document import SIDES, Personal, Quote, Side, Story, Torn
from .search import scenes_of
from .text import fold

Issue = dict[str, Any]
_SLOT = re.compile(r"\{[^{}]*\}?|\}")
# "On a toujours le temps" against "On a encore le temps" scores 0.77.
CLOSE = 0.74
_KNOWN = {"{a}", "{b}", "{place}"}


def _likeness(one: str, two: str) -> float:
    return SequenceMatcher(None, fold(one), fold(two), autojunk=False).ratio()


def unknown_slots(story: Story) -> Iterator[Issue]:
    places: list[tuple[Side | None, int | None, str]] = [(None, None, story.title), (None, None, story.event)]
    places += [(None, None, b) for b in story.coda if isinstance(b, str)]
    places += [(side, number, text) for side in SIDES for number, text in scenes_of(story, side)]
    for side, number, text in places:
        for slot in _SLOT.findall(text):
            if slot not in _KNOWN:
                message = "Only {a}, {b} and {place} can be used here."
                yield Issue(code="placeholder", message=message, side=side, scene=number, excerpt=slot)


def missing_quotes(story: Story) -> Iterator[Issue]:
    """Both books carry the memory and the phrase. A torn phrase is never whole in one book."""
    for side in SIDES:
        blocks = [b for pair in story.scenes for b in pair.side(side).blocks]
        quoted = {b.quote for b in blocks if isinstance(b, Quote)}
        torn = any(isinstance(b, Torn) for b in blocks)
        if torn and "phrase" in quoted:
            yield Issue(code="torn_spoiled", message="The torn phrase is also written in full.", side=side)
        for name in ("memory", "phrase"):
            if name not in quoted and not (name == "phrase" and torn):
                yield Issue(code="quote_missing", message=f"This volume never quotes the {name}.", side=side)


def changed_quotes(story: Story, personal: Personal) -> Iterator[Issue]:
    """A sentence close to the buyer's words must be the buyer's words, inserted by a quote block."""
    originals = [q for q in (personal.phrase, personal.memory) if len(q.split()) >= 3]
    for side in SIDES:
        for number, text in scenes_of(story, side):
            for sentence in re.split(r"(?<=[.!?…»])\s+|\n", text):
                if any(_likeness(sentence.strip("«» \u00a0"), quote) >= CLOSE for quote in originals):
                    message = "This rewrites the reader's own words. Use a quote block."
                    yield Issue(
                        code="quote_changed",
                        message=message,
                        side=side,
                        scene=number,
                        excerpt=sentence.strip(),
                    )


def retold(story: Story) -> Iterator[Issue]:
    """The second voice brings information. It does not copy a paragraph of the first."""
    for number, pair in enumerate(story.scenes, 1):
        first = [b for b in pair.A.blocks if isinstance(b, str) and len(b) > 60]
        for text in (b for b in pair.B.blocks if isinstance(b, str) and len(b) > 60):
            if any(_likeness(text, other) > 0.85 for other in first):
                message = "Both volumes contain the same paragraph."
                yield Issue(code="retold", message=message, side="B", scene=number, excerpt=text[:240])
