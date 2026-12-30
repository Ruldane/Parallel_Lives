"""HTTP entry point for the web application."""

from typing import Annotated, Any

from fastapi import Depends, FastAPI, Request
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from sqlalchemy import text
from sqlalchemy.exc import OperationalError

from ..errors import Problem
from ..store.db import transaction

_bearer = HTTPBearer(auto_error=False)


def token(credentials: Annotated[HTTPAuthorizationCredentials | None, Depends(_bearer)]) -> str:
    """Links travel in this header only, so they never appear in a URL or a log."""
    if credentials is None or not 20 <= len(credentials.credentials) <= 100:
        raise Problem("unknown_link", 404)
    return credentials.credentials


Token = Annotated[str, Depends(token)]


def _answer(status: int, code: str, detail: Any = None) -> JSONResponse:
    return JSONResponse({"code": code, "detail": detail}, status, headers={"Cache-Control": "no-store"})


async def _problem(_: Request, error: Exception) -> JSONResponse:
    assert isinstance(error, Problem)
    return _answer(error.status, error.code, error.detail)


async def _invalid(_: Request, error: Exception) -> JSONResponse:
    """Name the wrong fields without sending the reader's text back."""
    assert isinstance(error, RequestValidationError)
    fields = [{"field": ".".join(str(p) for p in e["loc"][1:]), "type": e["type"]} for e in error.errors()]
    return _answer(422, "invalid_fields", fields)


async def _database(_: Request, __: Exception) -> JSONResponse:
    return _answer(503, "database_unavailable")


def create_app() -> FastAPI:
    from . import agent, gifts, library

    app = FastAPI(
        title="Parallel Lives", version="0.2.0", docs_url="/api/docs", openapi_url="/api/openapi.json"
    )
    app.add_exception_handler(Problem, _problem)
    app.add_exception_handler(RequestValidationError, _invalid)
    app.add_exception_handler(OperationalError, _database)
    for module in (library, gifts, agent):
        app.include_router(module.router, prefix="/api/v1")

    @app.middleware("http")
    async def never_cache(request: Request, call_next: Any) -> Any:
        response = await call_next(request)
        response.headers["Cache-Control"] = "no-store"
        return response

    @app.get("/api/health")
    def health() -> dict[str, bool]:
        with transaction() as db:
            db.execute(text("SELECT 1"))
        return {"ok": True}

    return app
