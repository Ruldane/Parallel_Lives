# syntax=docker/dockerfile:1
FROM python:3.12-slim AS base
COPY --from=ghcr.io/astral-sh/uv:0.13.7 /uv /bin/uv
ENV UV_COMPILE_BYTECODE=1 UV_LINK_MODE=copy UV_PROJECT_ENVIRONMENT=/venv PATH=/venv/bin:$PATH \
    PYTHONUNBUFFERED=1 PYTHONDONTWRITEBYTECODE=1 CONTENT_DIR=/content
WORKDIR /app
COPY apps/server/pyproject.toml apps/server/uv.lock ./

FROM base AS deps
RUN uv sync --frozen --no-dev --no-install-project

FROM deps AS runtime
COPY apps/server/ ./
COPY content/ /content/
RUN uv sync --frozen --no-dev && useradd --uid 10001 --create-home app
USER app
EXPOSE 8000
CMD ["uvicorn", "parallel.main:app", "--host", "0.0.0.0", "--port", "8000", "--no-access-log"]

# The writer needs the Claude Code program. No other service carries it.
FROM node:24-bookworm-slim AS claude
RUN npm install -g @anthropic-ai/claude-code@2.1.358

FROM runtime AS worker
USER root
COPY --from=claude /usr/local/lib/node_modules/@anthropic-ai /opt/anthropic-ai
RUN ln -s "$(find /opt/anthropic-ai/claude-code/bin -type f | head -1)" /usr/local/bin/claude && claude --version
USER app
CMD ["python", "-m", "parallel.agent.worker"]

FROM deps AS tests
RUN uv sync --frozen --no-install-project
COPY apps/server/ ./
COPY content/ /content/
RUN uv sync --frozen
CMD ["sh", "-c", "ruff check . && ruff format --check . || exit 1; mypy & types=$!; pytest; tests=$?; wait $types && exit $tests"]
