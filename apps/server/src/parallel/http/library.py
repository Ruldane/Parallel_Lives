"""Public fiction and the optional local search."""

from typing import Annotated, Any

import httpx
from fastapi import APIRouter, Query

from ..catalog import catalog
from ..domain.document import Strict
from ..errors import Problem
from ..settings import settings

router = APIRouter(tags=["library"])


class CatalogEntry(Strict):
    """What a visitor may see. The two texts and the ending stay out of this list."""

    id: int
    collection: int
    genre: str
    title: str
    event: str
    complete: bool


@router.get("/stories")
def stories() -> list[CatalogEntry]:
    shelf = catalog()
    return [
        CatalogEntry(
            id=number,
            collection=story.collection,
            genre=shelf.seeds[number]["genre"],
            title=story.title,
            event=story.event,
            complete=story.complete,
        )
        for number, story in shelf.stories.items()
    ]


@router.get("/discover")
def discover(q: Annotated[str, Query(min_length=2, max_length=180)]) -> list[dict[str, Any]]:
    """Search by meaning with a local open model. Nothing leaves the machine."""
    if not settings().discovery_url:
        raise Problem("discovery_disabled", 503)
    try:
        answer = httpx.post(settings().discovery_url, json={"text": q}, timeout=20).raise_for_status()
    except httpx.HTTPError as error:
        raise Problem("discovery_disabled", 503) from error
    hits: list[dict[str, Any]] = answer.json()
    return hits
