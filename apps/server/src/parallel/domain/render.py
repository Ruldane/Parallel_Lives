"""Turn a story and its personal details into the text of one volume."""

from typing import Literal

from pydantic import Field

from .canon import clock_reading
from .document import Block, Cover, Personal, Quote, Scene, Side, Story, Strict, Torn
from .text import fill, spacing, tear


class Rendered(Strict):
    kind: Literal["text", "quote", "torn"]
    text: str = ""
    lines: list[str] = Field(default_factory=list)


class ClockFace(Strict):
    name: str
    reading: str
    stopped: bool


class Chapter(Strict):
    title: str
    time: str | None
    mark: str | None
    clock: ClockFace | None
    blocks: list[Rendered]


class StoryCard(Strict):
    """Public facts printed on both covers."""

    id: int | None
    collection: int
    title: str
    event: str
    presentation: Literal["letter", "clocks", "bag", "string"]
    cover: Cover | None


class Volume(Strict):
    story: StoryCard
    side: Side
    narrator: str
    other: str
    place: str
    chapters: list[Chapter]


def card(story: Story) -> StoryCard:
    return StoryCard.model_validate(story.model_dump(include=set(StoryCard.model_fields)))


def render_block(block: Block, personal: Personal, side: Side) -> Rendered:
    if isinstance(block, Quote):
        return Rendered(kind="quote", text=spacing(getattr(personal, block.quote)))
    if isinstance(block, Torn):
        return Rendered(kind="torn", lines=tear(personal.phrase, side))
    return Rendered(kind="text", text=fill(block, personal))


def _chapter(story: Story, scene: Scene, personal: Personal, side: Side) -> Chapter:
    reading = clock_reading(story, side, scene.time)
    return Chapter(
        title=fill(scene.title, personal),
        time=scene.time,
        mark=scene.mark,
        clock=ClockFace(name=reading[0], reading=reading[1], stopped=reading[2]) if reading else None,
        blocks=[render_block(b, personal, side) for b in scene.blocks],
    )


def render_volume(story: Story, personal: Personal, side: Side) -> Volume:
    """Only the chosen side of each scene is read. The coda is never part of a volume."""
    return Volume(
        story=card(story),
        side=side,
        narrator=personal.a if side == "A" else personal.b,
        other=personal.b if side == "A" else personal.a,
        place=personal.place,
        chapters=[_chapter(story, pair.side(side), personal, side) for pair in story.scenes],
    )


def render_coda(story: Story, personal: Personal) -> list[Rendered]:
    return [render_block(b, personal, "A") for b in story.coda]
