"""Maintenance commands: export the API contract, export golden texts, check a story file."""

import json
import sys
from pathlib import Path
from typing import Any

from .catalog import catalog
from .domain.canon import check
from .domain.document import SIDES, Personal, Story
from .domain.render import render_coda, render_volume
from .settings import settings

LONG_WORDS = "Extraordinairement vôtre, toujours et partout"
READERS = [
    {"a": "Élise", "b": "Gabriel", "place": "Strasbourg", "phrase": "On a encore le temps."},
    {"a": "Yves", "b": "Anne-Charlotte", "place": "Épinal", "phrase": "Tu viens ? Il pleut !"},
    {"a": "Yann", "b": "Œdipe", "place": "Orléans", "phrase": LONG_WORDS},
]
MEMORY = "Notre premier café sur le quai, servi dans deux tasses dépareillées."


def golden() -> list[dict[str, Any]]:
    """Texts rendered here and compared by the web tests, so both renderers stay identical."""
    cases = []
    for number, reader in zip((1, 27, 2, 31, 51), [*READERS, *READERS[1:]], strict=True):
        personal = Personal.model_validate({**reader, "memory": MEMORY})
        story = catalog().stories[number]
        volumes: dict[str, Any] = {
            side: render_volume(story, personal, side).model_dump(mode="json") for side in SIDES
        }
        coda = [b.model_dump(mode="json") for b in render_coda(story, personal)]
        cases.append({"story": number, "personal": personal.model_dump(), **volumes, "coda": coda})
    return cases


def openapi() -> dict[str, Any]:
    from .main import app

    return app.openapi()


def _check(path: str) -> int:
    sample = Personal.model_validate_json((settings().content_dir / "sample.json").read_text("utf-8"))
    findings = check(Story.model_validate_json(Path(path).read_text("utf-8")), sample)
    for finding in findings:
        print(finding.model_dump_json(exclude_none=True))
    print(f"{len(findings)} problem(s)")
    return min(len(findings), 1)


def main() -> int:
    command, *rest = sys.argv[1:] or ["help"]
    if command in ("golden", "openapi"):
        print(json.dumps({"golden": golden, "openapi": openapi}[command](), ensure_ascii=False, indent=1))
        return 0
    if command == "check" and rest:
        return _check(rest[0])
    print("Usage: python -m parallel.tools golden | openapi | check STORY_FILE")
    return 2


if __name__ == "__main__":
    raise SystemExit(main())
