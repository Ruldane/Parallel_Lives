from fastapi import APIRouter

from ..agent import service
from ..agent.service import Commission, EngineState, StoryPage
from ..domain.document import Strict
from ..stories.service import delete as delete_story
from .app import Token

router = APIRouter(tags=["agent"])


class StoryKey(Strict):
    key: str


@router.get("/engines")
def engines() -> list[EngineState]:
    return service.list_engines()


@router.post("/commissions", status_code=202)
def commission(request: Commission) -> StoryKey:
    return StoryKey(key=service.commission(request))


@router.get("/story")
def story(token: Token) -> StoryPage:
    return service.story_page(token)


@router.post("/story/relaunch", status_code=202)
def relaunch(token: Token) -> StoryPage:
    service.relaunch(token)
    return service.story_page(token)


@router.delete("/story", status_code=204)
def delete(token: Token) -> None:
    delete_story(token)
