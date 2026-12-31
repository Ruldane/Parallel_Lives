import copy

import pytest

from parallel.agent.pipeline import Meter, advance
from parallel.agent.rehearsal_writer import RehearsalWriter
from parallel.agent.tasks import rules
from parallel.agent.writer import Answer, WriterError
from parallel.catalog import catalog
from parallel.domain.draft import Draft, Plan, packet, plan_findings


@pytest.fixture
def plan(script):
    return Plan.model_validate(script["plan"])


def test_a_packet_never_holds_the_other_secret(plan, sample):
    mine = packet(plan, sample, "A").model_dump_json()
    other = packet(plan, sample, "B").model_dump_json()
    assert "gel" not in mine and "échelle" not in mine and "ne cuisine jamais" in mine
    assert "gel" in other and "ne cuisine jamais" not in other


def test_a_plan_that_leaks_is_refused_before_any_writing(script, sample):
    leaky = copy.deepcopy(script["plan"])
    leaky["beats"][0]["public"] += " Il craint le gel."
    found = plan_findings(Plan.model_validate(leaky), sample)
    assert [(f.code, f.side) for f in found] == [("plan_leak", "A")]


def test_each_narrator_needs_a_manner_of_telling(script, sample):
    for broken in (None, script["plan"]["voice_a"]["form"].upper()):
        dull = copy.deepcopy(script["plan"])
        dull["voice_b"]["form"] = broken
        found = plan_findings(Plan.model_validate(dull), sample)
        assert [(f.code, f.side) for f in found] == [("style_missing", "B")]


def test_the_writer_receives_its_manner_and_the_guide_lists_those_already_used(plan, sample):
    assert packet(plan, sample, "A").voice.form == plan.voice_a.form
    novellas = [story.title for story in catalog().stories.values() if story.complete]
    assert len(novellas) == 3 and all(title in rules("volume") for title in novellas)


def run(draft, writer, meter):
    while (following := advance(draft, writer, meter)) is not None:
        draft = following
    return draft


def test_the_agent_repairs_its_own_leak(sample):
    meter = Meter(1.0)
    run(Draft(prompt="Un basilic disparaît.", personal=sample), RehearsalWriter(pause=0), meter)
    assert [c["name"] for c in meter.calls] == ["plan", "volume_A", "volume_B", "coda", "repair_A"]


class Expensive(RehearsalWriter):
    def ceiling_usd(self, task):
        return 0.3

    def write(self, task, remaining_usd):
        return Answer(super().write(task, remaining_usd).value, cost_usd=0.3)


def test_spending_never_crosses_the_ceiling(sample):
    meter = Meter(1.0)
    with pytest.raises(WriterError, match="budget"):
        run(Draft(prompt="Un basilic disparaît.", personal=sample), Expensive(pause=0), meter)
    assert meter.spent == pytest.approx(0.9)


class Stubborn(RehearsalWriter):
    def write(self, task, remaining_usd):
        name = "volume_A" if task.name == "repair_A" else task.name
        from parallel.agent.rehearsal_writer import script

        return Answer(task.answer.model_validate(script()[name]))


def test_two_failed_repairs_stop_the_agent(sample):
    meter = Meter(1.0)
    with pytest.raises(WriterError, match="bad_answer"):
        run(Draft(prompt="Un basilic disparaît.", personal=sample), Stubborn(pause=0), meter)
    assert meter.times("repair_A") == 2


class Lost(RehearsalWriter):
    def ceiling_usd(self, task):
        return 0.25

    def write(self, task, remaining_usd):
        raise WriterError("unreachable", uncertain=True)


def test_a_lost_request_counts_as_spent(sample):
    meter = Meter(1.0)
    with pytest.raises(WriterError):
        run(Draft(prompt="Un basilic disparaît.", personal=sample), Lost(pause=0), meter)
    assert meter.calls[0]["state"] == "uncertain" and meter.spent == 0.25
