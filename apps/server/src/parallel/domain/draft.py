"""A story being written. An agent of the app and an MCP client follow the same steps."""

from typing import Annotated, Literal

from pydantic import Field, StringConstraints

from .canon import Finding, check
from .document import (
    SIDES,
    Block,
    Canon,
    Cover,
    Line,
    Personal,
    Scene,
    ScenePair,
    Short,
    Side,
    Story,
    Strict,
    Time,
)
from .search import has
from .text import fold

Notes = Annotated[str, StringConstraints(strip_whitespace=True, min_length=1, max_length=700)]
Step = Literal["plan", "A", "B", "coda", "review"]


class Voice(Strict):
    """`form` is the manner of telling: to whom, in which shape. Drafts from before this rule have none."""

    form: Line | None = None
    notices: Line
    avoids: Line
    rhythm: Line


class Beat(Strict):
    """One minute of the story, seen from outside, then from each side."""

    time_a: Time
    time_b: Time
    public: Notes
    a: Notes
    b: Notes


class Plan(Strict):
    title: Annotated[str, StringConstraints(strip_whitespace=True, min_length=2, max_length=48)]
    event: Line
    collection: int = Field(ge=0, le=9)
    presentation: Literal["letter", "clocks", "bag"]
    cover: Cover
    voice_a: Voice
    voice_b: Voice
    beats: list[Beat] = Field(min_length=3, max_length=5)
    canon: Canon


class WrittenScene(Strict):
    title: Short
    blocks: list[Block] = Field(min_length=2, max_length=16)


class PacketScene(Strict):
    number: int
    time: Time
    what_happens: str
    what_you_live: str


class Packet(Strict):
    """Everything one narrator may know. The other narrator's secrets never appear here."""

    side: Side
    you: str
    other: str
    title: str
    event: str
    voice: Voice
    scenes: list[PacketScene]
    your_secrets: list[str]
    learned_later: list[str]
    facts_nobody_can_change: list[str]
    exact_words_to_use: list[str]
    your_clock: str | None
    quote_blocks: list[dict[str, str]]
    personal: Personal


class Draft(Strict):
    prompt: Annotated[str, StringConstraints(strip_whitespace=True, min_length=1, max_length=1200)]
    personal: Personal
    plan: Plan | None = None
    A: list[WrittenScene] | None = None
    B: list[WrittenScene] | None = None
    coda: list[Block] | None = None

    def next_step(self) -> Step:
        missing = [step for step in ("plan", "A", "B", "coda") if getattr(self, step) is None]
        return missing[0] if missing else "review"  # type: ignore[return-value]


def _clock(plan: Plan, side: Side) -> str | None:
    clock = next((c for c in plan.canon.clocks if c.seen_by == side), None)
    if clock is None:
        return None
    return (
        f"{clock.name}, arrêtée à {clock.stops_at}" if clock.stops_at else f"{clock.name}, toujours à l’heure"
    )


def packet(plan: Plan, personal: Personal, side: Side) -> Packet:
    first = side == "A"
    shared = plan.canon.shared
    facts = plan.canon.facts
    return Packet(
        side=side,
        you="{a}" if first else "{b}",
        other="{b}" if first else "{a}",
        title=plan.title,
        event=plan.event,
        voice=plan.voice_a if first else plan.voice_b,
        scenes=[
            PacketScene(
                number=number,
                time=beat.time_a if first else beat.time_b,
                what_happens=beat.public,
                what_you_live=beat.a if first else beat.b,
            )
            for number, beat in enumerate(plan.beats, 1)
        ],
        your_secrets=[f.text for f in facts if f.owner == side],
        learned_later=[f"Scène {f.known_from} : {f.text}" for f in facts if f.owner != side and f.known_from],
        facts_nobody_can_change=[rule.text for rule in plan.canon.rules],
        exact_words_to_use=[
            f"Scène {shared.scene} : {getattr(shared, side)}",
            *(getattr(anchor, side) for anchor in plan.canon.anchors),
        ],
        your_clock=_clock(plan, side),
        quote_blocks=[
            {"quote": "memory"},
            {"torn": "phrase"} if plan.presentation == "bag" else {"quote": "phrase"},
        ],
        personal=personal,
    )


def _style_findings(plan: Plan) -> list[Finding]:
    """Every story is told in its own manner, and its two narrators do not share one."""
    message = "Describe in voice.form how this narrator tells the story, unlike the other narrator."
    first, second = (fold(voice.form or "") for voice in (plan.voice_a, plan.voice_b))
    missing: list[Side] = [side for side, form in (("A", first), ("B", second)) if not form]  # type: ignore[misc]
    if first and first == second:
        missing = ["B"]
    return [Finding(code="style_missing", message=message, side=side) for side in missing]


def plan_findings(plan: Plan, personal: Personal) -> list[Finding]:
    """A plan is refused if the packet of one narrator already holds the other one's secret."""
    found = _style_findings(plan)
    for side in SIDES:
        text = packet(plan, personal, side).model_dump_json(
            exclude={"your_secrets", "learned_later", "personal"}
        )
        for fact in plan.canon.facts:
            told = [
                tell for tell in fact.tells if fact.owner != side and not fact.known_from and has(text, tell)
            ]
            if told:
                message = f"The packet of {side} reveals '{fact.id}'. Move it out of the shared parts."
                found.append(Finding(code="plan_leak", message=message, side=side, excerpt=told[0]))
    if plan.canon.shared.scene > len(plan.beats):
        found.append(
            Finding(code="shared_missing", message="The shared moment points to a scene that does not exist.")
        )
    owners = {fact.owner for fact in plan.canon.facts}
    if len(owners) < 2:
        found.append(Finding(code="one_sided", message="Each narrator needs at least one secret."))
    return found


def _scene(written: list[WrittenScene] | None, plan: Plan, side: Side, index: int) -> Scene:
    beat = plan.beats[index]
    time = beat.time_a if side == "A" else beat.time_b
    if written is None:
        return Scene(time=time, title="En attente", blocks=["En attente."])
    return Scene(time=time, title=written[index].title, blocks=written[index].blocks)


def assemble(draft: Draft) -> Story:
    """Times come from the plan, never from the writer."""
    plan = draft.plan
    if plan is None:
        raise ValueError("Write the plan first")
    for written in (draft.A, draft.B):
        if written is not None and len(written) != len(plan.beats):
            raise ValueError(f"Write exactly {len(plan.beats)} scenes")
    count = range(len(plan.beats))
    pairs = [ScenePair(A=_scene(draft.A, plan, "A", i), B=_scene(draft.B, plan, "B", i)) for i in count]
    fields = plan.model_dump(include={"title", "event", "collection", "presentation", "cover", "canon"})
    return Story.model_validate({**fields, "scenes": pairs, "coda": draft.coda or ["En attente."]})


def findings(draft: Draft) -> list[Finding]:
    """Problems of the parts already written. Parts still missing are not reported as mistakes."""
    if draft.plan is None:
        return []
    problems = plan_findings(draft.plan, draft.personal) + check(assemble(draft), draft.personal)
    absent = {side for side in SIDES if getattr(draft, side) is None}
    kept = [f for f in problems if f.side not in absent]
    if draft.coda is None:
        kept = [f for f in kept if not (f.code == "anchor_missing" and f.side is None)]
    return kept
