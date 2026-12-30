"""Write what is missing, check, repair twice at most. Each call returns one more piece of the draft."""

from collections.abc import Callable
from dataclasses import dataclass, field
from typing import Any, cast

from ..domain.canon import Finding
from ..domain.document import Side
from ..domain.draft import Draft, Plan, findings, plan_findings
from .tasks import Ending, Volume, coda_task, plan_task, repair_task, volume_task
from .writer import Answer, Task, Writer, WriterError

MAX_REPAIRS = 2

Call = dict[str, Any]


@dataclass
class Meter:
    """Spending guard. A call that could cross the ceiling is never sent."""

    budget_usd: float
    calls: list[Call] = field(default_factory=list)
    save: Callable[[list[Call]], None] = lambda _: None

    @property
    def spent(self) -> float:
        return float(sum(call.get("cost_usd", 0) for call in self.calls))

    def times(self, name: str) -> int:
        return sum(call["name"] == name and call["state"] == "done" for call in self.calls)

    def run(self, writer: Writer, task: Task) -> Any:
        remaining, ceiling = self.budget_usd - self.spent, writer.ceiling_usd(task)
        if ceiling > remaining:
            raise WriterError("budget")
        self.calls.append({"name": task.name, "state": "sent"})
        self.save(self.calls)
        try:
            answer = writer.write(task, remaining)
        except WriterError as error:
            # A lost request counts at its highest price until the user checks the bill.
            cost = ceiling if error.uncertain else error.cost_usd
            self.calls[-1].update(state="uncertain" if error.uncertain else "failed", cost_usd=round(cost, 6))
            self.save(self.calls)
            raise
        self._record(answer)
        return answer.value

    def _record(self, answer: Answer) -> None:
        tokens = {"input_tokens": answer.input_tokens, "output_tokens": answer.output_tokens}
        self.calls[-1].update(state="done", cost_usd=round(answer.cost_usd, 6), **tokens)
        self.save(self.calls)


def _plan(draft: Draft, writer: Writer, meter: Meter) -> Draft:
    problems: list[Finding] = []
    for _ in range(1 + MAX_REPAIRS):
        plan = cast(Plan, meter.run(writer, plan_task(draft, problems)))
        problems = plan_findings(plan, draft.personal)
        if not problems:
            return draft.model_copy(update={"plan": plan})
    raise WriterError("bad_answer")


def _volume(draft: Draft, side: Side, value: Volume) -> Draft:
    if draft.plan is None or len(value.scenes) != len(draft.plan.beats):
        raise WriterError("bad_answer")
    return draft.model_copy(update={side: value.scenes})


def _repair(draft: Draft, writer: Writer, meter: Meter, problems: list[Finding]) -> Draft:
    side: Side | None = next((p.side for p in problems if p.side), None)
    if side is None:
        if meter.times("coda") > MAX_REPAIRS:
            raise WriterError("bad_answer")
        return draft.model_copy(update={"coda": None})
    if meter.times(f"repair_{side}") >= MAX_REPAIRS:
        raise WriterError("bad_answer")
    mine = [p for p in problems if p.side == side]
    return _volume(draft, side, meter.run(writer, repair_task(draft, side, mine)))


def advance(draft: Draft, writer: Writer, meter: Meter) -> Draft | None:
    """Do one step. None means the story is finished and clean."""
    step = draft.next_step()
    if step == "plan":
        return _plan(draft, writer, meter)
    if step == "A" or step == "B":
        return _volume(draft, step, meter.run(writer, volume_task(draft, step)))
    if step == "coda":
        ending = cast(Ending, meter.run(writer, coda_task(draft)))
        return draft.model_copy(update={"coda": ending.blocks})
    problems = findings(draft)
    return _repair(draft, writer, meter, problems) if problems else None
