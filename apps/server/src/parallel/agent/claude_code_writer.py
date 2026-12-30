"""Claude Code in print mode, signed in with the user's own subscription. It gets no tool at all."""

import json
import os
import shutil
import subprocess
import tempfile
from pathlib import Path
from typing import Any

from pydantic import ValidationError

from ..settings import settings
from .writer import Answer, Task, WriterError

TIMEOUT_SECONDS = 600
# With an API key in its environment, Claude Code would bill the key instead of the subscription.
HIDDEN = ("ANTHROPIC_API_KEY", "ANTHROPIC_AUTH_TOKEN", "DATABASE_URL")


class ClaudeCodeWriter:
    def __init__(self, program: str | None = None) -> None:
        self.model = settings().claude_code_model
        found = program or shutil.which("claude")
        if found is None:
            raise WriterError("engine_missing")
        self._program = found

    def ceiling_usd(self, task: Task) -> float:
        """The subscription covers the call. `--max-budget-usd` still limits it."""
        return 0.0

    def write(self, task: Task, remaining_usd: float) -> Answer:
        with tempfile.TemporaryDirectory(prefix="parallel-") as folder:
            rules = Path(folder, "rules.md")
            rules.write_text(task.system, encoding="utf-8")
            done = self._run(self._command(task, rules, remaining_usd), task, folder)
        return self._read(done.stdout, task)

    def _command(self, task: Task, rules: Path, remaining_usd: float) -> list[str]:
        schema = json.dumps(task.answer.model_json_schema())
        return [
            *(self._program, "-p", "--restricted", "--strict-mcp-config", "--no-session-persistence"),
            *("--tools", "", "--output-format", "json", "--model", self.model),
            *("--effort", settings().anthropic_effort, "--max-budget-usd", f"{remaining_usd:.2f}"),
            *("--system-prompt-file", str(rules), "--json-schema", schema),
        ]

    def _run(self, command: list[str], task: Task, folder: str) -> subprocess.CompletedProcess[str]:
        env = {k: v for k, v in os.environ.items() if k not in HIDDEN}
        env["CLAUDE_CODE_OAUTH_TOKEN"] = settings().claude_code_oauth_token
        material = json.dumps(task.material, ensure_ascii=False, indent=1)
        try:
            return subprocess.run(
                command,
                input=material,
                cwd=folder,
                env=env,
                capture_output=True,
                encoding="utf-8",
                timeout=TIMEOUT_SECONDS,
                check=False,
            )
        except subprocess.TimeoutExpired as error:
            raise WriterError("unreachable", uncertain=True) from error

    def _read(self, output: str, task: Task) -> Answer:
        try:
            said: dict[str, Any] = json.loads(output)
        except json.JSONDecodeError as error:
            raise WriterError("bad_answer") from error
        if said.get("is_error"):
            raise WriterError(_trouble(str(said.get("result", ""))))
        usage = said.get("usage", {})
        cost = float(said.get("total_cost_usd") or 0)
        try:
            value = task.answer.model_validate(said.get("structured_output"))
        except ValidationError as error:
            raise WriterError("bad_answer", cost_usd=cost) from error
        return Answer(value, usage.get("input_tokens", 0), usage.get("output_tokens", 0), cost)


def _trouble(said: str) -> Any:
    words = said.casefold()
    if any(sign in words for sign in ("login", "log in", "auth", "credential", "api key")):
        return "not_signed_in"
    return "limit" if "limit" in words else "bad_answer"
