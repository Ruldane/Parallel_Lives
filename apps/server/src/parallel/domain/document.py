"""One format for every story: authored, written by an agent, or written through MCP."""

from typing import Annotated, Literal, Self

from pydantic import BaseModel, ConfigDict, Field, StringConstraints, model_validator

Side = Literal["A", "B"]
SIDES: tuple[Side, Side] = ("A", "B")

# Hours go up to 27 so that a night can continue after midnight.
Time = Annotated[str, StringConstraints(pattern=r"^([01]\d|2[0-7]):[0-5]\d$")]
Line = Annotated[str, StringConstraints(strip_whitespace=True, min_length=1, max_length=240)]
Short = Annotated[str, StringConstraints(strip_whitespace=True, min_length=1, max_length=60)]
Paragraph = Annotated[str, StringConstraints(strip_whitespace=True, min_length=1, max_length=1400)]
Ink = Annotated[str, StringConstraints(pattern=r"^#[0-9a-fA-F]{6}$")]


class Strict(BaseModel):
    model_config = ConfigDict(extra="forbid")


def _reader_text(limit: int) -> StringConstraints:
    return StringConstraints(strip_whitespace=True, min_length=1, max_length=limit, pattern=r"^[^{}\r\n]*$")


class Personal(Strict):
    """What the buyer typed. Reader text is data, never an instruction."""

    a: Annotated[str, _reader_text(22)]
    b: Annotated[str, _reader_text(22)]
    place: Annotated[str, _reader_text(36)]
    phrase: Annotated[str, _reader_text(75)]
    memory: Annotated[str, _reader_text(135)]

    @model_validator(mode="after")
    def distinct_names(self) -> Self:
        if self.a.casefold() == self.b.casefold():
            raise ValueError("The two readers need different names")
        return self


class Quote(Strict):
    """An exact sentence supplied by the buyer, inserted by the renderer."""

    quote: Literal["memory", "phrase"]


class Torn(Strict):
    """Half of every line of the buyer's phrase. The other volume holds the rest."""

    torn: Literal["phrase"]


Block = Paragraph | Quote | Torn


class Scene(Strict):
    time: Time | None = None
    title: Short
    mark: Annotated[str, StringConstraints(max_length=24)] | None = None
    blocks: list[Block] = Field(min_length=1, max_length=16)


class ScenePair(Strict):
    A: Scene
    B: Scene

    def side(self, side: Side) -> Scene:
        return self.A if side == "A" else self.B


class Fact(Strict):
    """Something only one narrator knows."""

    id: Annotated[str, StringConstraints(pattern=r"^[a-z][a-z0-9_]{1,39}$")]
    owner: Side
    text: Line
    tells: list[Short] = Field(min_length=1, max_length=12)
    known_from: int | None = Field(default=None, ge=1, le=8)


class Holding(Strict):
    time: Time
    holder: Short


class Object(Strict):
    name: Short
    holders: list[Holding] = Field(min_length=1, max_length=8)


class Clock(Strict):
    name: Short
    seen_by: Side
    stops_at: Time | None = None


class Rule(Strict):
    id: Annotated[str, StringConstraints(pattern=r"^[a-z][a-z0-9_]{1,39}$")]
    text: Line
    forbidden: list[Short] = Field(min_length=1, max_length=16)


class Anchor(Strict):
    """Words of the ending, and the words that prepared them in each volume."""

    coda: Short
    A: Short
    B: Short


class Shared(Strict):
    scene: int = Field(ge=1, le=8)
    A: Short
    B: Short


class Canon(Strict):
    facts: list[Fact] = Field(min_length=2, max_length=10)
    objects: list[Object] = Field(default_factory=list, max_length=8)
    clocks: list[Clock] = Field(default_factory=list, max_length=2)
    rules: list[Rule] = Field(default_factory=list, max_length=8)
    anchors: list[Anchor] = Field(min_length=1, max_length=5)
    shared: Shared


class Cover(Strict):
    ink_a: Ink
    ink_b: Ink
    foil: Ink


class Story(Strict):
    id: int | None = None
    collection: int = Field(ge=0, le=9)
    title: Annotated[str, StringConstraints(strip_whitespace=True, min_length=2, max_length=48)]
    event: Line
    presentation: Literal["letter", "clocks", "bag", "string"] = "letter"
    cover: Cover | None = None
    scenes: list[ScenePair] = Field(min_length=1, max_length=8)
    coda: list[Block] = Field(min_length=1, max_length=8)
    canon: Canon | None = None

    @property
    def complete(self) -> bool:
        """A complete novella has a canon. A seed of the catalog is a single excerpt."""
        return self.canon is not None
