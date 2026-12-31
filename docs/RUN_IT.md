# Run it: instructions for an agent

You are an agent (Claude Code, Codex or another) in a fresh clone of this repository, on a computer or a server. This page takes you from the clone to a story written through MCP. Run the steps in order. Each one says what you must see before you go on.

The interface and the stories are in French. Code and documentation are in English. To change the code, read [AGENTS.md](../AGENTS.md) first.

## Rules

- **Never ask for a key or a token in the conversation, and never print one.** The user writes it in `.env`.
- **Never start a paid engine without a clear yes from the user.** Writing through MCP uses your own session and needs no key here.
- **Never publish port 4372.** The MCP server has no password.
- **Never run `docker compose down --volumes`** unless the user asks to erase every story and gift.
- **Never send a gift link to anyone.** Give the links to the user.

## 1. Check the machine

```bash
docker --version && docker compose version && docker info --format '{{.OSType}} {{.MemTotal}}'
```

You need Docker with Compose v2, Linux containers, and an internet connection for the first build. The five services use about 310 MB of memory at rest. Their images take about 2 GB, so keep 6 GB of disk free for the build. Nothing else is needed on the host: no Node, no Python.

If Docker is missing, tell the user. Installing it needs administrator rights.

## 2. Settings

```bash
[ -f .env ] || cp .env.example .env
```

Everything works with this file as it is. Change a line only for a reason:

| Line | When |
|---|---|
| `WEB_PORT`, `MCP_PORT` | port 4370 or 4372 is already used |
| `PUBLIC_URL` | readers open the site at another address than `http://localhost:4370`. No slash at the end |
| `ANTHROPIC_API_KEY` or `CLAUDE_CODE_OAUTH_TOKEN` | the user wants the agent inside the app to write. MCP does not need them |

The rest of this page uses 4370 and 4372. Replace them if you changed them.

## 3. Start

```bash
docker compose up --build -d --wait --wait-timeout 180 web mcp worker
```

The first build downloads images and packages, and can take several minutes. The command ends when the services are up. The database is created and migrated by itself.

## 4. Prove that it works

The site and the API:

```bash
curl -fsS http://127.0.0.1:4370/api/health; echo
curl -fsS -o /dev/null -w '%{http_code}\n' http://127.0.0.1:4370/
```

Expected: `{"ok":true}`, then `200`.

The MCP server:

```bash
curl -fsS http://127.0.0.1:4372/mcp \
  -H 'Content-Type: application/json' -H 'Accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}' | grep -o '"name":"[a-z_]*"'
```

Expected: ten names, among them `writing_guide`, `start_story` and `create_gift`.

The worker, with the free engine. It calls no model, replays a prepared story, then deletes it:

```bash
docker compose exec -T api python - <<'PY'
import json, time, urllib.request

def call(method, path, body=None, key=None):
    headers = {"Content-Type": "application/json"} | ({"Authorization": f"Bearer {key}"} if key else {})
    data = json.dumps(body).encode() if body else None
    request = urllib.request.Request(f"http://127.0.0.1:8000/api/v1/{path}", data, headers, method=method)
    with urllib.request.urlopen(request, timeout=10) as answer:
        text = answer.read()
        return json.loads(text) if text else None

personal = json.load(open("/content/sample.json", encoding="utf-8"))
while not any(e["id"] == "rehearsal" and e["ready"] for e in call("GET", "engines")):
    print("waiting for the worker", flush=True)
    time.sleep(3)
key = call("POST", "commissions", {"engine": "rehearsal", "prompt": "Installation check", "personal": personal})["key"]
for _ in range(60):
    state = call("GET", "story", key=key)["job"]["status"]
    if state in ("done", "failed", "interrupted"):
        break
    time.sleep(1)
call("DELETE", "story", key=key)
print("worker:", state)
PY
```

Expected: `worker: done`. If it keeps waiting for more than a minute, stop it and read `docker compose logs --tail 80 worker`.

## 5. Connect yourself to the MCP server

Claude Code:

```bash
claude mcp add --transport http parallel-lives http://127.0.0.1:4372/mcp
claude mcp list
```

Codex:

```bash
codex mcp add parallel-lives --url http://127.0.0.1:4372/mcp
codex mcp list
```

A session that is already open may not see the new tools. Ask the user to start a new one in this folder.

## 6. Write a story

Call `writing_guide` first and follow it. Then, in this order:

1. `start_story`. Keep the `story_key` it returns: it is the only way back to the story.
2. `submit_plan`.
3. For side `A`, then for side `B`: `get_writing_packet`, write from that packet only, then `submit_volume`. If you can start subagents, give each side to its own subagent. The one who writes A must not see the packet of B.
4. `submit_ending`.
5. `check_story`. Repair the passages it quotes, and submit that part again, until there are no findings.
6. `publish_story`. It returns the page where the user can read both books.
7. `create_gift`, only if the user wants the private links.

Each story needs its own manner of telling. The guide lists those already used. The checks compare words, not meaning, so read both books before you say that the story is ready.

A story written this way is private. To add it to the public library, see "Add a story by hand" in the [README](../README.md#work-on-it).

## On a server

The ports listen on `127.0.0.1` only. That is deliberate: there are no accounts, no rate limits, and the MCP server has no password.

**For one person: an SSH tunnel.** Nothing is published. From the user's computer:

```bash
ssh -N -L 4370:127.0.0.1:4370 -L 4372:127.0.0.1:4372 USER@SERVER
```

`USER@SERVER` is their usual SSH address. While it runs, the site is at <http://localhost:4370> on their computer, and their own Claude Code or Codex can use `http://127.0.0.1:4372/mcp`. Leave `PUBLIC_URL` as it is.

**For readers on the internet: a reverse proxy with HTTPS, in front of port 4370 only.** Ask the user before you do this. For example with Caddy, installed on the server, for a domain that already points to it:

```text
stories.example.com {
	reverse_proxy 127.0.0.1:4370
}
```

Then set `PUBLIC_URL=https://stories.example.com` in `.env` and run the command of step 3 again, so the links made through MCP use that address. Tell the user two things before you open it:

- Anyone who finds the site can use it. **With a key in `.env`, any visitor can start a paid story.** Leave both keys empty on a public server and write through MCP, or protect the whole site with a password in the proxy.
- There is no rate limit. Add one in the proxy.

The services start again after a reboot if Docker itself does (`systemctl is-enabled docker`).

## Keep it running

| Goal | Command |
|---|---|
| State | `docker compose ps` |
| Logs | `docker compose logs --tail 80 api mcp worker` |
| Update | `git pull --ff-only`, then the command of step 3 |
| Apply a change of `.env` | the command of step 3 |
| Stop, and keep the data | `docker compose down` |
| Save the database | `docker compose exec -T db pg_dump -U parallel -Fc parallel > parallel.dump` |
| Restore it, replacing what is there | `docker compose exec -T db pg_restore -U parallel -d parallel --clean --if-exists < parallel.dump` |

The dump holds first names, memories and stories. Keep it private, and never commit it.

## When something fails

| You see | Do |
|---|---|
| `port is already allocated` | choose another port in `.env`, then step 3 |
| `all predefined address pools have been fully subnetted` | Docker has no free network range. Do not stop other projects. Give this one its own range, as shown below |
| `container ... is unhealthy` | `docker compose logs --tail 80 migrate api` |
| The site opens, but creating a link fails | `docker compose ps`: `api` and `db` must be healthy |
| `worker: queued` or `worker: failed` in step 4 | `docker compose logs --tail 80 worker` |
| MCP answers `421` | the address is not `localhost` or `127.0.0.1`. Use the tunnel |
| Links from `create_gift` open the wrong address | set `PUBLIC_URL`, then step 3. Links already made keep the old address: replace the start of the link by hand |
| A second clone on the same machine disturbs the first | give it other ports, and set `COMPOSE_PROJECT_NAME=another-name` in its `.env` |

To give the project its own network range, create `compose.override.yaml` next to `compose.yaml`. Git ignores it, and Docker reads it by itself. First check that no network of the machine already uses this range (`ip route`, `docker network inspect`):

```yaml
networks:
  default:
    ipam:
      config:
        - subnet: 10.231.77.0/24
```

## What was tested

On 31 December 2026, steps 1 to 4, the network range, `PUBLIC_URL`, the backup and the restore were run from a new clone, with Docker 29 on Windows 11 and part of the images already in the build cache. A complete story, *Le La du quatrième*, was written earlier through the same MCP tools. Not run: a real Linux server, the SSH tunnel, the Caddy example, and a Codex conversation.
