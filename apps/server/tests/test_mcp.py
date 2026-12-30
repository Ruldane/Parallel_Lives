"""A full story written, refused, repaired and published through the MCP protocol."""

import asyncio

from mcp import Client

from parallel.mcp_server import mcp


def play(steps):
    async def run():
        async with Client(mcp) as client:

            async def call(name, **arguments):
                result = await client.call_tool(name, arguments)
                return result.is_error, result.structured_content or str(result.content)

            await steps(client, call)

    asyncio.run(run())


def test_write_repair_publish_and_give(database, script, sample):
    async def steps(client, call):
        personal = sample.model_dump()
        _, started = await call("start_story", request="Un basilic disparaît.", personal=personal)
        key = started["story_key"]
        assert (await call("submit_plan", story_key=key, plan=script["plan"]))[1]["accepted"]
        _, packet = await call("get_writing_packet", story_key=key, side="A")
        assert "échelle" not in str(packet)
        _, first = await call("submit_volume", story_key=key, side="A", scenes=script["volume_A"]["scenes"])
        assert [f["code"] for f in first["findings"]] == ["secret_leak"]
        await call("submit_volume", story_key=key, side="B", scenes=script["volume_B"]["scenes"])
        await call("submit_ending", story_key=key, blocks=script["coda"]["blocks"])
        refused, reason = await call("publish_story", story_key=key)
        assert refused and "findings_remain" in str(reason)
        await call("submit_volume", story_key=key, side="A", scenes=script["repair_A"]["scenes"])
        failed, published = await call("publish_story", story_key=key)
        assert not failed and published["title"] == "L’Affaire du basilic"
        _, gift = await call("create_gift", personal=personal, story_key=key)
        assert "/#/lire/" in gift["first_reader"] and gift["first_reader"] != gift["second_reader"]

    play(steps)


def test_a_leaking_plan_is_refused(database, script, sample):
    async def steps(client, call):
        _, started = await call("start_story", request="Un basilic.", personal=sample.model_dump())
        script["plan"]["event"] = "Une échelle dans la nuit."
        _, review = await call("submit_plan", story_key=started["story_key"], plan=script["plan"])
        assert not review["accepted"] and review["next_step"] == "plan"
        refused, reason = await call("get_writing_packet", story_key=started["story_key"], side="A")
        assert refused and "plan_missing" in str(reason)

    play(steps)


def test_tools_are_described(database):
    async def steps(client, call):
        tools = (await client.list_tools()).tools
        assert len(tools) == 10 and all(t.description for t in tools)

    play(steps)
