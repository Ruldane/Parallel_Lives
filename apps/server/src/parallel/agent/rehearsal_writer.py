"""A free engine that replays a prepared story, mistakes included. Tests and demonstrations use it."""

import json
import time
from functools import lru_cache
from typing import Any

from ..settings import settings
from .writer import Answer, Task, WriterError


@lru_cache
def script() -> dict[str, Any]:
    path = settings().content_dir / "fixtures" / "rehearsal.json"
    read: dict[str, Any] = json.loads(path.read_text(encoding="utf-8"))
    return read


class RehearsalWriter:
    model = "aucun modèle"

    def __init__(self, pause: float = 0.7) -> None:
        self._pause = pause

    def ceiling_usd(self, task: Task) -> float:
        return 0.0

    def write(self, task: Task, remaining_usd: float) -> Answer:
        if task.name not in script():
            raise WriterError("bad_answer")
        time.sleep(self._pause)
        return Answer(task.answer.model_validate(script()[task.name]))
