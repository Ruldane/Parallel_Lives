"""The 50 public fictions shipped with the project."""

import json
from dataclasses import dataclass
from functools import lru_cache
from pathlib import Path
from typing import Any

from .domain.document import SIDES, Scene, ScenePair, Story
from .settings import settings


@dataclass(frozen=True)
class Catalog:
    stories: dict[int, Story]
    seeds: dict[int, dict[str, Any]]


def _excerpt(seed: dict[str, Any], template: dict[str, Any]) -> Story:
    """Wrap a seed in the shared letter so that all 50 stories have the same shape."""
    scenes = {}
    for index, side in enumerate(SIDES):
        tale = seed["right" if side == "B" else "left"]
        blocks = [tale if block == "{tale}" else block for block in template[side]]
        scenes[side] = Scene(title=template["titles"][seed["collection"]][index], blocks=blocks)
    return Story(
        id=seed["id"],
        collection=seed["collection"],
        title=seed["title"],
        event=seed["event"],
        scenes=[ScenePair(A=scenes["A"], B=scenes["B"])],
        coda=[seed["joint"]],
    )


def _read(path: Path) -> Any:
    return json.loads(path.read_text(encoding="utf-8"))


@lru_cache
def catalog() -> Catalog:
    root = settings().content_dir
    seeds = {seed["id"]: seed for seed in _read(root / "stories.json")}
    template = _read(root / "excerpt.json")
    stories = {number: _excerpt(seed, template) for number, seed in seeds.items()}
    for path in sorted((root / "stories").glob("*.json")):
        story = Story.model_validate(_read(path))
        assert story.id in seeds, path.name
        stories[story.id] = story
    return Catalog(stories=stories, seeds=seeds)
