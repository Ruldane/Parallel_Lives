"""The promise of the product: nobody can read the other book before the end."""

import pytest
from sqlalchemy import text

from parallel.store.db import transaction


def bearer(token):
    return {"Authorization": f"Bearer {token}"}


@pytest.fixture
def gift(client, sample):
    answer = client.post("/api/v1/gifts", json={"story_id": 1, "personal": sample.model_dump()})
    assert answer.status_code == 201, answer.text
    return answer.json()["links"]


def finish(client, token):
    return client.put("/api/v1/volume/progress", json={"chapters_read": 3}, headers=bearer(token))


def test_each_link_opens_one_book_only(client, gift):
    first = client.get("/api/v1/volume", headers=bearer(gift["A"])).text
    second = client.get("/api/v1/volume", headers=bearer(gift["B"])).text
    assert "Le billet bleu" in first and "horloger" not in first and "deux horloges" not in first
    assert "horloger" in second and "Le billet bleu" not in second and "deux horloges" not in second


def test_ending_waits_for_both_readers(client, gift):
    assert client.get("/api/v1/together", headers=bearer(gift["A"])).status_code == 423
    assert finish(client, gift["A"]).json()["ending_open"] is False
    closed = client.get("/api/v1/together", headers=bearer(gift["A"]))
    assert closed.status_code == 423 and "horloger" not in closed.text
    assert finish(client, gift["B"]).json()["ending_open"] is True
    opened = client.get("/api/v1/together", headers=bearer(gift["A"])).json()
    assert opened["B"]["narrator"] == "Gabriel" and "horloges" in str(opened["coda"])


def test_progress_only_moves_forward(client, gift):
    finish(client, gift["A"])
    late = client.put("/api/v1/volume/progress", json={"chapters_read": 1}, headers=bearer(gift["A"])).json()
    assert late["chapters_read"] == 3 and late["finished"] is True


def test_buyer_can_open_the_ending(client, gift):
    assert client.post("/api/v1/gift/ending", headers=bearer(gift["owner"])).json()["unlocked"] is True
    assert client.get("/api/v1/together", headers=bearer(gift["B"])).status_code == 200


def test_roles_are_not_interchangeable(client, gift):
    assert client.get("/api/v1/gift", headers=bearer(gift["A"])).status_code == 404
    assert client.get("/api/v1/volume", headers=bearer(gift["owner"])).status_code == 404
    assert client.get("/api/v1/volume").status_code == 404
    assert client.delete("/api/v1/gift", headers=bearer(gift["B"])).status_code == 404


def test_replaced_link_stops_working(client, gift):
    fresh = client.post("/api/v1/gift/links/A", headers=bearer(gift["owner"])).json()["token"]
    assert client.get("/api/v1/volume", headers=bearer(gift["A"])).status_code == 404
    assert client.get("/api/v1/volume", headers=bearer(fresh)).status_code == 200


def test_deleted_and_expired_gifts_disappear(client, gift, sample):
    with transaction() as db:
        db.execute(text("UPDATE gifts SET expires_at = now() - interval '1 minute'"))
    assert client.get("/api/v1/volume", headers=bearer(gift["A"])).status_code == 404
    other = client.post("/api/v1/gifts", json={"story_id": 27, "personal": sample.model_dump()}).json()[
        "links"
    ]
    assert client.delete("/api/v1/gift", headers=bearer(other["owner"])).status_code == 204
    with transaction() as db:
        assert db.execute(text("SELECT count(*) FROM volumes")).scalar_one() == 0


def test_no_readable_link_is_stored(client, gift):
    with transaction() as db:
        dump = str(db.execute(text("SELECT gifts::text || volumes::text FROM gifts, volumes")).all())
    assert not any(token in dump for token in gift.values())


def test_errors_never_repeat_reader_text(client, sample):
    wrong = {**sample.model_dump(), "place": "un lieu secret " * 9}
    answer = client.post("/api/v1/gifts", json={"story_id": 1, "personal": wrong})
    assert answer.status_code == 422 and "secret" not in answer.text
    assert answer.json()["detail"][0]["field"] == "personal.place"


def test_public_catalog_keeps_the_secret(client):
    shelf = client.get("/api/v1/stories")
    assert len(shelf.json()) == 51 and shelf.headers["cache-control"] == "no-store"
    assert sum(s["complete"] for s in shelf.json()) == 3
    assert "payé l’horloger" not in shelf.text
