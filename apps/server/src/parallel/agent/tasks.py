"""What each call receives. Each narrator is written from a separate, filtered packet."""

from functools import lru_cache
from typing import Any

from pydantic import Field

from ..domain.canon import Finding
from ..domain.document import Block, Side, Strict
from ..domain.draft import Draft, Plan, WrittenScene, packet
from ..settings import settings
from .writer import Task


class Volume(Strict):
    scenes: list[WrittenScene] = Field(min_length=3, max_length=5)


class Ending(Strict):
    blocks: list[Block] = Field(min_length=2, max_length=6)


@lru_cache
def prompt(name: str) -> str:
    return (settings().content_dir / "prompts" / f"{name}.md").read_text(encoding="utf-8")


def rules(name: str) -> str:
    return f"{prompt('guide')}\n\n# Ta tâche\n\n{prompt(name)}"


def plan_task(draft: Draft, problems: list[Finding]) -> Task:
    material: dict[str, Any] = {"demande": draft.prompt, "elements": draft.personal.model_dump()}
    if problems:
        material["problemes_du_plan_precedent"] = [f"{p.message} {p.excerpt}" for p in problems]
    return Task("plan", rules("plan"), material, Plan)


def _planned(draft: Draft) -> Plan:
    assert draft.plan is not None
    return draft.plan


def volume_task(draft: Draft, side: Side) -> Task:
    dossier = packet(_planned(draft), draft.personal, side).model_dump()
    return Task(f"volume_{side}", rules("volume"), {"dossier": dossier}, Volume)


def coda_task(draft: Draft) -> Task:
    volumes = {side: [s.model_dump() for s in getattr(draft, side)] for side in ("A", "B")}
    anchors = [anchor.coda for anchor in _planned(draft).canon.anchors]
    return Task("coda", rules("coda"), {"livres": volumes, "suites_de_mots": anchors}, Ending)


def repair_task(draft: Draft, side: Side, problems: list[Finding]) -> Task:
    """The writer learns which passage is wrong, never the secret behind it."""
    flagged = [
        {"scene": p.scene, "passage": p.excerpt, "raison": "secret" if p.code == "secret_leak" else p.message}
        for p in problems
    ]
    dossier = packet(_planned(draft), draft.personal, side).model_dump()
    text = [s.model_dump() for s in getattr(draft, side)]
    material = {"dossier": dossier, "livre": text, "passages_signales": flagged}
    return Task(f"repair_{side}", rules("repair"), material, Volume)
