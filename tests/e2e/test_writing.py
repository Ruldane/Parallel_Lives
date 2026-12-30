"""The agent inside the application, and the MCP server used by Claude Code and Codex. No paid call."""

import asyncio
import os

from conftest import SITE, content
from mcp import Client
from playwright.sync_api import expect

SECRET_OF_B = "échelle"


def test_the_agent_leaks_repairs_and_publishes(visit):
    page = visit(f"{SITE}/#/ecrire")
    page.get_by_label("Votre idée").fill("Un pot de basilic change de fenêtre.")
    page.get_by_role("radio", name="Répétition").check()
    page.get_by_role("button", name="Lancer l’écriture").click()
    expect(page.get_by_role("heading", name="L’Affaire du basilic")).to_be_visible(timeout=30_000)
    expect(page.locator('[data-step="repair_A"]')).to_contain_text("Écrit")
    expect(page.get_by_text("Aucun problème")).to_be_visible()
    page.get_by_role("button", name="Lire les deux livres").click()
    expect(page.locator(".reader")).to_contain_text("L’Affaire du basilic")
    assert SECRET_OF_B not in page.locator(".reader").inner_text()


def test_an_engine_without_a_key_cannot_start(visit):
    page = visit(f"{SITE}/#/ecrire")
    expect(page.locator(".engine")).to_have_count(3)
    for name in ("Anthropic", "Claude Code"):
        expect(page.get_by_role("radio", name=name)).to_be_disabled()


async def write_through_mcp() -> dict:
    """The exact order that Claude Code or Codex follows, over HTTP."""
    script, personal = content("fixtures/rehearsal.json"), content("sample.json")
    async with Client(os.environ["MCP"]) as client:

        async def call(name, **arguments):
            result = await client.call_tool(name, arguments)
            assert not result.is_error, result.content
            return result.structured_content

        story = await call("start_story", request="Un basilic.", personal=personal)
        key = story["story_key"]
        await call("submit_plan", story_key=key, plan=script["plan"])
        assert SECRET_OF_B not in str(await call("get_writing_packet", story_key=key, side="A"))
        leak = await call("submit_volume", story_key=key, side="A", scenes=script["volume_A"]["scenes"])
        assert [f["code"] for f in leak["findings"]] == ["secret_leak"]
        await call("submit_volume", story_key=key, side="A", scenes=script["repair_A"]["scenes"])
        await call("submit_volume", story_key=key, side="B", scenes=script["volume_B"]["scenes"])
        await call("submit_ending", story_key=key, blocks=script["coda"]["blocks"])
        await call("publish_story", story_key=key)
        return await call("create_gift", personal=personal, story_key=key)


def test_a_story_written_through_mcp_opens_in_the_browser(visit):
    from concurrent.futures import ThreadPoolExecutor

    with ThreadPoolExecutor(1) as pool:
        gift = pool.submit(asyncio.run, write_through_mcp()).result()
    page = visit(SITE + gift["first_reader"].split("4370")[-1])
    page.get_by_role("button", name="Ouvrir mon livre").click()
    expect(page.locator(".reader")).to_contain_text("L’Affaire du basilic")
