"""The writing agent from the HTTP request to the published story, with the free engine."""

import pytest
from sqlalchemy import text

from parallel.agent import worker
from parallel.agent.rehearsal_writer import RehearsalWriter
from parallel.agent.writer import WriterError
from parallel.store.db import transaction
from parallel.store.stories import announce_engine


def bearer(token):
    return {"Authorization": f"Bearer {token}"}


@pytest.fixture
def engine(database, monkeypatch):
    with transaction() as db:
        announce_engine(db, "rehearsal", True, "aucun modèle")
        announce_engine(db, "anthropic", False, "claude-opus-5-6")
    monkeypatch.setitem(worker.BUILDERS, "rehearsal", lambda: RehearsalWriter(pause=0))


def order(client, sample, name="rehearsal"):
    body = {"prompt": "Un basilic disparaît.", "personal": sample.model_dump(), "engine": name}
    return client.post("/api/v1/commissions", json=body)


def test_from_prompt_to_gift(client, engine, sample):
    key = order(client, sample).json()["key"]
    assert client.get("/api/v1/story", headers=bearer(key)).json()["job"]["status"] == "queued"
    assert worker.run_one(["rehearsal"]) is True
    page = client.get("/api/v1/story", headers=bearer(key)).json()
    assert page["published"] and page["job"]["status"] == "done" and page["job"]["spent_usd"] == 0
    assert page["story"]["title"] == "L’Affaire du basilic"
    gift = client.post("/api/v1/gifts", json={"story_key": key, "personal": sample.model_dump()})
    assert gift.status_code == 201


def test_an_engine_without_a_key_cannot_be_ordered(client, engine, sample):
    answer = order(client, sample, "anthropic")
    assert answer.status_code == 409 and answer.json()["code"] == "engine_unavailable"
    assert worker.run_one(["rehearsal"]) is False


def test_a_vanished_worker_never_restarts_a_paid_call(client, engine, sample):
    key = order(client, sample).json()["key"]
    with transaction() as db:
        db.execute(text("UPDATE jobs SET status = 'running', lease_until = now() - interval '1 second'"))
    assert worker.run_one(["rehearsal"]) is False
    job = client.get("/api/v1/story", headers=bearer(key)).json()["job"]
    assert (job["status"], job["error"]) == ("interrupted", "interrupted")


def test_relaunch_keeps_what_was_written(client, engine, sample, monkeypatch):
    class Fragile(RehearsalWriter):
        def write(self, task, remaining_usd):
            if task.name == "coda":
                raise WriterError("limit")
            return super().write(task, remaining_usd)

    key = order(client, sample).json()["key"]
    monkeypatch.setitem(worker.BUILDERS, "rehearsal", lambda: Fragile(pause=0))
    worker.run_one(["rehearsal"])
    stopped = client.get("/api/v1/story", headers=bearer(key)).json()
    assert stopped["job"]["error"] == "limit" and stopped["next_step"] == "coda"
    monkeypatch.setitem(worker.BUILDERS, "rehearsal", lambda: RehearsalWriter(pause=0))
    assert client.post("/api/v1/story/relaunch", headers=bearer(key)).status_code == 202
    worker.run_one(["rehearsal"])
    done = client.get("/api/v1/story", headers=bearer(key)).json()
    names = [c["name"] for c in done["job"]["calls"] if c["state"] == "done"]
    assert done["published"] and names.count("plan") == 1 and names.count("volume_A") == 1
