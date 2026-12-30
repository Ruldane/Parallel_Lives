"""Deterministic continuity checks. No model takes part in this verdict."""

from collections.abc import Callable, Iterator

from .color import contrast
from .document import SIDES, Canon, Personal, Side, Story, Strict, Torn
from .quotes import changed_quotes, missing_quotes, retold, unknown_slots
from .search import excerpt, has, scenes_of


class Finding(Strict):
    code: str
    message: str
    side: Side | None = None
    scene: int | None = None
    excerpt: str = ""


def clock_reading(story: Story, side: Side, time: str | None) -> tuple[str, str, bool] | None:
    """What this narrator's clock shows at a given moment: name, reading, stopped."""
    clock = next((c for c in story.canon.clocks if c.seen_by == side), None) if story.canon else None
    if clock is None or time is None:
        return None
    stopped = clock.stops_at is not None and time >= clock.stops_at
    return clock.name, clock.stops_at if stopped and clock.stops_at else time, stopped


def _leaks(story: Story, canon: Canon) -> Iterator[Finding]:
    for fact in canon.facts:
        reader: Side = "B" if fact.owner == "A" else "A"
        for number, text in scenes_of(story, reader):
            if fact.known_from is not None and number >= fact.known_from:
                continue
            for tell in fact.tells:
                if has(text, tell):
                    message = f"Volume {reader} knows '{fact.id}', a secret of {fact.owner}."
                    yield Finding(
                        code="secret_leak",
                        message=message,
                        side=reader,
                        scene=number,
                        excerpt=excerpt(text, tell),
                    )


def _public(story: Story, canon: Canon) -> Iterator[Finding]:
    for text in (story.title, story.event):
        for fact in canon.facts:
            if any(has(text, tell) for tell in fact.tells):
                yield Finding(code="public_leak", message=f"The cover reveals '{fact.id}'.", excerpt=text)


def _rules(story: Story, canon: Canon) -> Iterator[Finding]:
    for side in SIDES:
        for number, text in scenes_of(story, side):
            for rule in canon.rules:
                for words in rule.forbidden:
                    if has(text, words):
                        yield Finding(
                            code="rule_broken",
                            message=rule.text,
                            side=side,
                            scene=number,
                            excerpt=excerpt(text, words),
                        )


def _objects(_: Story, canon: Canon) -> Iterator[Finding]:
    for item in canon.objects:
        for before, after in zip(item.holders, item.holders[1:], strict=False):
            if after.time <= before.time or after.holder == before.holder:
                message = (
                    f"'{item.name}' passes from {before.holder} to {after.holder} at an impossible time."
                )
                yield Finding(code="object_order", message=message)


def _times(story: Story, _: Canon) -> Iterator[Finding]:
    for side in SIDES:
        times = [pair.side(side).time for pair in story.scenes]
        for number, time in enumerate(times, 1):
            if time is None:
                yield Finding(code="time_missing", message="This scene has no time.", side=side, scene=number)
            elif number > 1 and time < (times[number - 2] or ""):
                yield Finding(
                    code="time_order", message="This scene goes back in time.", side=side, scene=number
                )


def _clocks(story: Story, canon: Canon) -> Iterator[Finding]:
    if story.presentation != "clocks" and not canon.clocks:
        return
    last = [clock_reading(story, side, story.scenes[-1].side(side).time) for side in SIDES]
    if None in last or last[0] is None or last[1] is None or last[0][1] == last[1][1]:
        yield Finding(code="clocks_agree", message="The two clocks must disagree in the last scene.")


def _look(story: Story, canon: Canon) -> Iterator[Finding]:
    """A composition needs its material: torn paper for the bag, readable foil for a new cover."""
    if story.presentation == "bag":
        for side in SIDES:
            if not any(isinstance(b, Torn) for pair in story.scenes for b in pair.side(side).blocks):
                yield Finding(code="torn_missing", message="The bag needs its torn phrase.", side=side)
    if story.cover:
        for ink in (story.cover.ink_a, story.cover.ink_b):
            if contrast(ink, story.cover.foil) < 4.5:
                message = "The title is hard to read on this cover (contrast under 4.5)."
                yield Finding(code="cover_contrast", message=message, excerpt=f"{ink} {story.cover.foil}")


def _anchors(story: Story, canon: Canon) -> Iterator[Finding]:
    texts = {side: " ".join(text for _, text in scenes_of(story, side)) for side in SIDES}
    ending = " ".join(b for b in story.coda if isinstance(b, str))
    for anchor in canon.anchors:
        if not has(ending, anchor.coda):
            yield Finding(code="anchor_missing", message="The ending lost this detail.", excerpt=anchor.coda)
        for side in SIDES:
            if not has(texts[side], getattr(anchor, side)):
                message = "The ending uses a detail this volume never prepared."
                yield Finding(
                    code="anchor_missing", message=message, side=side, excerpt=getattr(anchor, side)
                )


def _shared(story: Story, canon: Canon) -> Iterator[Finding]:
    for side in SIDES:
        text = dict(scenes_of(story, side)).get(canon.shared.scene, "")
        words = getattr(canon.shared, side)
        if not has(text, words):
            message = "The shared moment is not in this scene."
            yield Finding(
                code="shared_missing", message=message, side=side, scene=canon.shared.scene, excerpt=words
            )


def _writing(story: Story, personal: Personal | None) -> Iterator[Finding]:
    for issue in (*unknown_slots(story), *missing_quotes(story), *retold(story)):
        yield Finding.model_validate(issue)
    if personal:
        for issue in changed_quotes(story, personal):
            yield Finding.model_validate(issue)


CHECKS: tuple[Callable[[Story, Canon], Iterator[Finding]], ...] = (
    _leaks,
    _public,
    _rules,
    _objects,
    _times,
    _clocks,
    _look,
    _anchors,
    _shared,
)


def check(story: Story, personal: Personal | None = None) -> list[Finding]:
    """Every problem that forbids publication. An empty list means the two books agree."""
    findings = list(_writing(story, personal))
    if story.canon:
        for run in CHECKS:
            findings.extend(run(story, story.canon))
    return findings
