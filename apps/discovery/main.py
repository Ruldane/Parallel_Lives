"""Rank the public stories by meaning. It never receives a reader's memory."""

import json
from collections.abc import AsyncIterator
from contextlib import asynccontextmanager
from pathlib import Path
from typing import Any

from fastapi import FastAPI
from pydantic import BaseModel, Field
from sentence_transformers import SentenceTransformer

STORIES: list[dict[str, Any]] = json.loads(Path("stories.json").read_text(encoding="utf-8"))


@asynccontextmanager
async def load(app: FastAPI) -> AsyncIterator[None]:
    encoder = SentenceTransformer("/model", local_files_only=True, trust_remote_code=False, device="cpu")
    texts = [f"passage: {s['title']} {s['genre']} {s['event']}" for s in STORIES]
    app.state.vectors = encoder.encode(texts, normalize_embeddings=True, batch_size=8)
    if app.state.vectors.shape != (len(STORIES), 384):
        raise RuntimeError("Unexpected corpus or model")
    app.state.encoder = encoder
    yield


class Search(BaseModel):
    text: str = Field(min_length=2, max_length=180)


app = FastAPI(lifespan=load)


@app.get("/health")
def health() -> dict[str, bool]:
    return {"ok": True}


@app.post("/find")
def find(search: Search) -> list[dict[str, Any]]:
    query = app.state.encoder.encode("query: " + search.text, normalize_embeddings=True)
    scores = app.state.vectors @ query
    best = sorted(range(len(scores)), key=lambda i: (-float(scores[i]), i))[:5]
    return [{"id": STORIES[i]["id"], "similarity": round(float(scores[i]), 4)} for i in best]
