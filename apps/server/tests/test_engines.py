"""The two real engines against local stand-ins. No test here reaches a model or spends money."""

import json
import stat
import threading
from http.server import BaseHTTPRequestHandler, HTTPServer

import anthropic
import pytest

from parallel.agent.anthropic_writer import AnthropicWriter
from parallel.agent.claude_code_writer import ClaudeCodeWriter
from parallel.agent.tasks import plan_task, volume_task
from parallel.agent.writer import WriterError
from parallel.domain.draft import Draft, Plan
from parallel.settings import settings


def events(text, stop):
    usage = {"input_tokens": 1000, "output_tokens": 0}
    head = {"id": "msg_1", "type": "message", "role": "assistant", "model": "claude-opus-5-6", "content": []}
    yield "message_start", {"message": {**head, "stop_reason": None, "stop_sequence": None, "usage": usage}}
    yield "content_block_start", {"index": 0, "content_block": {"type": "text", "text": ""}}
    yield "content_block_delta", {"index": 0, "delta": {"type": "text_delta", "text": text}}
    yield "content_block_stop", {"index": 0}
    yield (
        "message_delta",
        {"delta": {"stop_reason": stop, "stop_sequence": None}, "usage": {"output_tokens": 500}},
    )
    yield "message_stop", {}


@pytest.fixture
def api():
    """A local HTTP server that speaks the streaming protocol and keeps the request it received."""
    seen = {"text": "{}", "stop": "end_turn", "status": 200}

    class Handler(BaseHTTPRequestHandler):
        def do_POST(self):
            seen["body"] = json.loads(self.rfile.read(int(self.headers["content-length"])))
            self.send_response(seen["status"])
            self.send_header(
                "content-type", "text/event-stream" if seen["status"] == 200 else "application/json"
            )
            self.end_headers()
            if seen["status"] != 200:
                error = {"type": "error", "error": {"type": "error", "message": "no"}}
                self.wfile.write(json.dumps(error).encode())
                return
            for name, data in events(seen["text"], seen["stop"]):
                self.wfile.write(f"event: {name}\ndata: {json.dumps({'type': name, **data})}\n\n".encode())

        def log_message(self, *_):
            pass

    server = HTTPServer(("127.0.0.1", 0), Handler)
    threading.Thread(target=server.serve_forever, daemon=True).start()
    seen["url"] = f"http://127.0.0.1:{server.server_port}"
    yield seen
    server.shutdown()


@pytest.fixture
def writer(api):
    return AnthropicWriter(anthropic.Anthropic(api_key="test", base_url=api["url"], max_retries=0, timeout=5))


@pytest.fixture
def draft(sample):
    return Draft(prompt="Un basilic disparaît.", personal=sample)


def test_anthropic_request_and_cost(api, writer, draft, script):
    api["text"] = json.dumps(script["plan"])
    task = plan_task(draft, [])
    answer = writer.write(task, 1)
    assert isinstance(answer.value, Plan)
    assert answer.cost_usd == pytest.approx(
        1000 * 4e-6 + 500 * 20e-6
    ) and answer.cost_usd < writer.ceiling_usd(task)
    body = api["body"]
    assert body["model"] == "claude-opus-5-6" and body["output_config"]["format"]["type"] == "json_schema"
    assert "tools" not in body and "temperature" not in body and "fallbacks" not in body
    assert "Un basilic disparaît." not in body["system"], "reader text is data, not a rule"


def test_the_request_for_one_voice_never_carries_the_other_secret(api, writer, draft, script):
    api["text"] = json.dumps(script["volume_A"])
    planned = draft.model_copy(update={"plan": Plan.model_validate(script["plan"])})
    writer.write(volume_task(planned, "A"), 1)
    sent = json.dumps(api["body"], ensure_ascii=False)
    assert "ne cuisine jamais" in sent and "échelle" not in sent and "sous zéro" not in sent


@pytest.mark.parametrize(
    ("change", "code", "billed"),
    [
        ({"stop": "refusal"}, "refused", True),
        ({"stop": "max_tokens"}, "too_long", True),
        ({"stop": "schema_enforcement_failed"}, "bad_answer", True),
        ({"text": "pas du JSON"}, "bad_answer", True),
        ({"status": 401}, "not_signed_in", False),
        ({"status": 429}, "limit", False),
        ({"status": 529}, "unreachable", False),
    ],
)
def test_anthropic_troubles_have_a_name(api, writer, draft, change, code, billed):
    api.update(change)
    with pytest.raises(WriterError) as caught:
        writer.write(plan_task(draft, []), 1)
    assert caught.value.code == code and (caught.value.cost_usd > 0) is billed


FAKE = """#!/usr/bin/env python3
import json, os, sys
seen = {"args": sys.argv[1:], "in": sys.stdin.read(), "env": list(os.environ)}
open(os.environ["FAKE_SEEN"], "w").write(json.dumps(seen))
print(open(os.environ["FAKE_SAYS"]).read())
"""


@pytest.fixture
def program(tmp_path, monkeypatch):
    path = tmp_path / "claude"
    path.write_text(FAKE)
    path.chmod(path.stat().st_mode | stat.S_IEXEC)
    monkeypatch.setenv("FAKE_SEEN", str(tmp_path / "seen.json"))
    monkeypatch.setenv("FAKE_SAYS", str(tmp_path / "says.json"))
    monkeypatch.setenv("ANTHROPIC_API_KEY", "must not be used")
    settings.cache_clear()
    yield path
    settings.cache_clear()


def test_claude_code_runs_without_tools_or_api_key(program, tmp_path, draft, script):
    said = {"is_error": False, "structured_output": script["plan"], "total_cost_usd": 0.02, "usage": {}}
    (tmp_path / "says.json").write_text(json.dumps(said))
    answer = ClaudeCodeWriter(str(program)).write(plan_task(draft, []), 0.75)
    seen = json.loads((tmp_path / "seen.json").read_text())
    args = seen["args"]
    assert answer.value.title == "L’Affaire du basilic"
    assert args[args.index("--tools") + 1] == "" and "--restricted" in args and "--strict-mcp-config" in args
    assert args[args.index("--max-budget-usd") + 1] == "0.75"
    assert "ANTHROPIC_API_KEY" not in seen["env"] and "DATABASE_URL" not in seen["env"]
    assert "Un basilic disparaît." in seen["in"] and "Un basilic disparaît." not in " ".join(args)


@pytest.mark.parametrize(
    ("said", "code"),
    [("Invalid API key · Please run /login", "not_signed_in"), ("usage limit reached", "limit")],
)
def test_claude_code_troubles_have_a_name(program, tmp_path, draft, said, code):
    (tmp_path / "says.json").write_text(json.dumps({"is_error": True, "result": said}))
    with pytest.raises(WriterError, match=code):
        ClaudeCodeWriter(str(program)).write(plan_task(draft, []), 1)
