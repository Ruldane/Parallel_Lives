"""Which engines this worker can use. Only the worker knows, because only the worker has the keys."""

import shutil
from collections.abc import Callable

from ..settings import Settings, settings
from ..store.db import transaction
from ..store.stories import announce_engine
from .anthropic_writer import AnthropicWriter
from .claude_code_writer import ClaudeCodeWriter
from .rehearsal_writer import RehearsalWriter
from .writer import Writer

BUILDERS: dict[str, Callable[[], Writer]] = {
    "anthropic": AnthropicWriter,
    "claude-code": ClaudeCodeWriter,
    "rehearsal": RehearsalWriter,
}


def readiness(config: Settings) -> dict[str, tuple[bool, str]]:
    engines = {
        "anthropic": (bool(config.anthropic_api_key), config.anthropic_model),
        "claude-code": (
            bool(config.claude_code_oauth_token) and shutil.which("claude") is not None,
            config.claude_code_model,
        ),
    }
    if config.enable_rehearsal:
        engines["rehearsal"] = (True, RehearsalWriter.model)
    return engines


def announce() -> list[str]:
    """Publish availability, never the reason or the key. Return the engines that can work."""
    state = readiness(settings())
    with transaction() as db:
        for name, (ready, model) in state.items():
            announce_engine(db, name, ready, model)
    return [name for name, (ready, _) in state.items() if ready]
