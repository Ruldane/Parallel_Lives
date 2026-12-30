"""Whole-word search that ignores case, accents and the kind of apostrophe."""

import re
from collections.abc import Iterator

from .document import Side, Story
from .text import fold


def _pattern(words: str) -> re.Pattern[str]:
    return re.compile(rf"(?<!\w){re.escape(fold(words))}(?:s|x|es)?(?!\w)")


def has(text: str, words: str) -> bool:
    return _pattern(words).search(fold(text)) is not None


def excerpt(text: str, words: str) -> str:
    """The sentence that holds the words, so that a repair can target it."""
    for sentence in re.split(r"(?<=[.!?…»])\s+", text):
        if has(sentence, words):
            return sentence.strip()[:240]
    return text.strip()[:240]


def scenes_of(story: Story, side: Side) -> Iterator[tuple[int, str]]:
    for number, pair in enumerate(story.scenes, 1):
        scene = pair.side(side)
        written = [b for b in scene.blocks if isinstance(b, str)]
        yield number, "\n".join([scene.title, scene.mark or "", *written])
