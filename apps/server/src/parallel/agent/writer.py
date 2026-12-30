"""The port between the pipeline and whichever engine the user chose."""

from dataclasses import dataclass
from typing import Any, Literal, Protocol

from pydantic import BaseModel

Trouble = Literal[
    "not_signed_in", "refused", "limit", "too_long", "unreachable", "bad_answer", "budget", "engine_missing"
]


class WriterError(Exception):
    """`uncertain` means the request may have been billed although no answer came back."""

    def __init__(self, code: Trouble, uncertain: bool = False, cost_usd: float = 0.0) -> None:
        super().__init__(code)
        self.code = code
        self.uncertain = uncertain
        self.cost_usd = cost_usd


@dataclass(frozen=True)
class Task:
    """One call. `system` holds the rules, `material` holds data and never instructions."""

    name: str
    system: str
    material: dict[str, Any]
    answer: type[BaseModel]


@dataclass(frozen=True)
class Answer:
    value: BaseModel
    input_tokens: int = 0
    output_tokens: int = 0
    cost_usd: float = 0.0


class Writer(Protocol):
    model: str

    def ceiling_usd(self, task: Task) -> float:
        """The most this call can cost."""
        ...

    def write(self, task: Task, remaining_usd: float) -> Answer: ...
