"""Generated files must match the code. The commands that rebuild them are in the README."""

from conftest import load

from parallel.tools import golden


def test_golden_texts_are_current():
    assert load("fixtures/golden.json") == golden()
