"""Claude through the Anthropic API. The key exists only in the worker container."""

import json
from typing import Any

import anthropic
from pydantic import ValidationError

from ..settings import settings
from .writer import Answer, Task, WriterError

MAX_TOKENS = 12_000
# USD per million tokens, input then output. An unlisted model is refused rather than billed blindly.
PRICES = {"claude-opus-5-6": (4.0, 20.0), "claude-sonnet-5-6": (2.0, 10.0)}


class AnthropicWriter:
    def __init__(self, client: anthropic.Anthropic | None = None) -> None:
        self.model = settings().anthropic_model
        if self.model not in PRICES:
            raise WriterError("engine_missing")
        # The SDK would retry a lost request, which could bill it twice. The user decides instead.
        self._client = client or anthropic.Anthropic(
            api_key=settings().anthropic_api_key, max_retries=0, timeout=600
        )

    def _cost(self, tokens_in: float, tokens_out: float) -> float:
        price_in, price_out = PRICES[self.model]
        return (tokens_in * price_in + tokens_out * price_out) / 1_000_000

    def ceiling_usd(self, task: Task) -> float:
        """Two characters per token is pessimistic for French. The schema is counted too."""
        size = len(task.system) + len(_material(task)) + len(json.dumps(task.answer.model_json_schema()))
        return self._cost(size / 2, MAX_TOKENS)

    def write(self, task: Task, remaining_usd: float) -> Answer:
        try:
            message = self._send(task)
        except (anthropic.AuthenticationError, anthropic.PermissionDeniedError) as error:
            raise WriterError("not_signed_in") from error
        except anthropic.RateLimitError as error:
            raise WriterError("limit") from error
        except anthropic.APIStatusError as error:
            raise WriterError("unreachable" if error.status_code >= 500 else "bad_answer") from error
        except anthropic.APIConnectionError as error:
            raise WriterError("unreachable", uncertain=True) from error
        return self._read(message, task)

    def _send(self, task: Task) -> Any:
        with self._client.messages.stream(
            model=self.model,
            max_tokens=MAX_TOKENS,
            thinking={"type": "adaptive"},
            output_config={
                "effort": settings().anthropic_effort,
                "format": {"type": "json_schema", "schema": anthropic.transform_schema(task.answer)},
            },
            system=task.system,
            messages=[{"role": "user", "content": _material(task)}],
        ) as stream:
            return stream.get_final_message()

    def _read(self, message: Any, task: Task) -> Answer:
        usage = message.usage
        cost = self._cost(usage.input_tokens, usage.output_tokens)
        troubles = {"refusal": "refused", "max_tokens": "too_long"}
        if message.stop_reason != "end_turn":
            raise WriterError(troubles.get(message.stop_reason, "bad_answer"), cost_usd=cost)  # type: ignore[arg-type]
        text = next((b.text for b in reversed(message.content) if b.type == "text"), "")
        try:
            value = task.answer.model_validate_json(text)
        except ValidationError as error:
            raise WriterError("bad_answer", cost_usd=cost) from error
        return Answer(value, usage.input_tokens, usage.output_tokens, cost)


def _material(task: Task) -> str:
    return json.dumps(task.material, ensure_ascii=False, indent=1)
