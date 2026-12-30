from fastapi import APIRouter
from pydantic import Field

from ..domain.document import Side, Strict
from ..gifts import service
from ..gifts.service import CreatedGift, GiftRequest, GiftStatus, OpenVolume, Together
from .app import Token

router = APIRouter(tags=["gifts"])


class NewLink(Strict):
    token: str


class Reading(Strict):
    chapters_read: int = Field(ge=0, le=8)


@router.post("/gifts", status_code=201)
def create(request: GiftRequest) -> CreatedGift:
    return service.create_gift(request)


@router.get("/gift")
def status(token: Token) -> GiftStatus:
    return service.gift_status(token)


@router.delete("/gift", status_code=204)
def delete(token: Token) -> None:
    service.delete_gift(token)


@router.post("/gift/ending")
def open_ending(token: Token) -> GiftStatus:
    return service.open_ending(token)


@router.post("/gift/links/{side}")
def replace_link(side: Side, token: Token) -> NewLink:
    return NewLink(token=service.replace_link(token, side))


@router.get("/volume")
def volume(token: Token) -> OpenVolume:
    return service.read_volume(token)


@router.put("/volume/progress")
def progress(reading: Reading, token: Token) -> OpenVolume:
    return service.record_progress(token, reading.chapters_read)


@router.get("/together")
def together(token: Token) -> Together:
    return service.read_together(token)
