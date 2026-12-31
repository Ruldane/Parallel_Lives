import copy
import json
import os
from collections.abc import Callable
from pathlib import Path
from typing import Any

import pytest

from parallel.domain.document import Personal, Story

CONTENT = Path(os.environ.get("CONTENT_DIR", "/content"))


def load(name: str) -> dict[str, Any]:
    return json.loads((CONTENT / name).read_text(encoding="utf-8"))


@pytest.fixture
def valse() -> dict[str, Any]:
    return load("stories/001-la-valse-des-heures.json")


@pytest.fixture
def croissant() -> dict[str, Any]:
    return load("stories/027-le-dernier-croissant.json")


@pytest.fixture
def piano() -> dict[str, Any]:
    return load("stories/051-le-la-du-quatrieme.json")


@pytest.fixture
def sample() -> Personal:
    return Personal.model_validate(load("sample.json"))


@pytest.fixture
def edit() -> Callable[..., Story]:
    """Return a story with one paragraph added to one narrator's scene."""

    def apply(raw: dict[str, Any], scene: int, side: str, text: Any) -> Story:
        changed = copy.deepcopy(raw)
        changed["scenes"][scene - 1][side]["blocks"].append(text)
        return Story.model_validate(changed)

    return apply


@pytest.fixture(scope="session")
def _schema() -> None:
    """Integration tests need PostgreSQL. They fail without it, they are never skipped."""
    from alembic import command
    from alembic.config import Config

    command.upgrade(Config(str(Path(__file__).parents[1] / "alembic.ini")), "head")


@pytest.fixture
def database(_schema: None) -> None:
    from parallel.store.db import transaction
    from parallel.store.tables import metadata

    with transaction() as db:
        for table in reversed(metadata.sorted_tables):
            db.execute(table.delete())


@pytest.fixture
def client(database: None):
    from fastapi.testclient import TestClient

    from parallel.main import app

    return TestClient(app)


@pytest.fixture
def script() -> dict[str, Any]:
    return load("fixtures/rehearsal.json")
