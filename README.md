<div align="center">

# Parallel Lives

### One story. Two books. Neither one knows everything.

You give one book to each person. Both tell the same minute.<br>
Each one hides something the other book explains.

<img src="docs/assets/parallel-lives.webp" width="900" alt="A large sheet of pleated paper shows a clock from the left and a train wheel from the right. Then a wall of small pleated pictures, one per story, turns in a wave: a ribbon becomes a butterfly, opera glasses become a bicycle">

[Try it](#try-it) · [How the secret holds](#how-the-secret-holds) · [Write a story with Claude Code, Codex or the built in agent](#three-ways-to-write-a-story) · [Architecture](#architecture)

</div>

## The idea in one croissant

It is 8:04. Two people pull on the same paper bag. It tears.

| Élise's book | Gabriel's book |
|---|---|
| « I got the last croissant. I call that a negotiation. » | « I bought all twelve at 7:30 and had one put back in the window. » |
| On this half of the bag, a few letters that make no sense: `On a en` / `tem` | On this half, the end of a sentence known by heart: `core le` / `ps.` |

Alone, each book is a complete comedy. Side by side, the two halves of the page fit together and the sentence appears. It is **their** sentence, the one typed by the person who made the gift.

<img src="docs/assets/bag.webp" alt="Le Dernier Croissant, both books side by side, printed on the two halves of a torn paper bag">

*La Valse des heures* does the same thing with time. The ballroom clock stops at 23:00. The railway clock keeps going. Each reader sees one clock and has no reason to doubt it.

<img src="docs/assets/clocks.webp" alt="La Valse des heures, both books side by side, each with its own clock">

*Le La du quatrième* is a piano story. One note keeps going flat and nobody knows why. Each page holds a tuning key and half of the note, drawn with threads. You can play it. You can turn the key, and the note tangles while the title sags. Then it goes back by itself. Put the two books together and you see why: someone is holding the other key.

<img src="docs/assets/string-moves.webp" alt="Le La du quatrième, both books side by side. The left key turns, the note drawn with threads tangles and the titles sag. Then the right key turns by itself and the note is true again">

Every complete story has its own object and its own way of telling. One is a restrained novel from 1897, one is two files full of bad faith, and in the last one a narrator talks to a piano.

The interface follows the same rule. There is one vertical line on the screen, the fold. Its position says whose side you are on. When both people have finished, it moves to the middle.

## Try it

**Without installing anything.** Download [`dist/index.html`](dist/index.html) and open it. One file, 51 stories, no network, no account, nothing saved. It contains both books, so it is for the person who gives, not for the people who read.

**With private links, the agent and the MCP server.** You need Docker. No key is required.

```bash
docker compose up --build -d
```

Open <http://localhost:4370>.

1. Walk past the picture with your mouse: each book sees another object. Type two first names. They appear on the covers as you type.
2. Drag the brass fold over "La même minute".
3. Choose **Offrir ces deux livres**, then **Créer les deux liens**.
4. Open each link in its own private window and read. The last page opens when both books are finished.

<img src="docs/assets/phone.webp" width="720" alt="The studio, the library and the reader on a phone">

**On a server, or by an agent.** Clone the repository, open Claude Code or Codex in it and say: "Read docs/RUN_IT.md and make it run." [That page](docs/RUN_IT.md) has every command, what to expect after each one, and what to do on a server.

The interface and the stories are in French. The code and this documentation are in English.

## Three ways to write a story

All three produce the same document and pass through the same checks.

| | Who writes | What it needs |
|---|---|---|
| **From your terminal** | your own Claude Code or Codex session, through MCP | nothing more than your usual session |
| **In the app, with Anthropic** | the built in agent, with the Anthropic API | `ANTHROPIC_API_KEY` in `.env`, billed per use |
| **In the app, with Claude Code** | the built in agent, with your Claude subscription | `CLAUDE_CODE_OAUTH_TOKEN` in `.env`, no API key |

A fourth engine, **Répétition**, is free and calls no model. It replays a prepared story, including one leaked secret and its repair, so you can watch the whole path.

### From Claude Code

```bash
claude mcp add --transport http parallel-lives http://127.0.0.1:4372/mcp
```

### From Codex

```bash
codex mcp add parallel-lives --url http://127.0.0.1:4372/mcp
```

Then ask, in any language:

> Write a Parallel Lives story about two neighbours and a basil plant that changes windows at night. Give each narrator to a separate subagent.

The server offers ten tools. They run in this order: `writing_guide`, `start_story`, `submit_plan`, then `get_writing_packet` and `submit_volume` for each side, `submit_ending`, `check_story`, `publish_story`, `create_gift`. `list_stories` shows the library.

### From the app

Copy the settings file, fill in one engine, and restart the worker.

```bash
cp .env.example .env
docker compose up -d worker
```

For the Claude Code engine, `claude setup-token` creates the token. Then open **Écrire une histoire**, type an idea and choose who writes.

<img src="docs/assets/agent.webp" alt="The agent page after a free rehearsal: the plan, both books, the ending, one repair, and a clean check">

- Nothing starts before you press the button. With Anthropic, the button shows the maximum amount, and the agent stops before a call that could go over it.
- Each call appears with its cost. A finished step is never paid twice if you resume.
- The key stays in the worker container. The browser, the API and the MCP server never receive it.
- The model you choose is the model that writes. If it refuses or fails, the agent says so and does not switch to another one.
- The default model, Claude Opus 5.6, requires 30 day data retention at Anthropic. Set `ANTHROPIC_MODEL` if your organization cannot accept that.

## How the secret holds

A prompt that says "do not reveal this" is not a lock. Here the secret is absent from the places where it could leak.

```mermaid
flowchart LR
  idea([Your idea]) --> plan[Plan<br>two secrets, shared facts, two clocks]
  plan -->|packet A<br>without B's secret| A[Book I]
  plan -->|packet B<br>without A's secret| B[Book II]
  A --> check{Check<br>plain code, no model}
  B --> check
  check -->|the exact passage| repair[Repair that book]
  repair --> check
  check -->|0 problems| publish([Two books, one ending])
```

**While writing.** Each narrator is written from a packet that does not contain the other one's secret. The plan itself is refused if a packet would give it away.

**After writing.** Ordinary code checks the text. It finds a secret named too early, a sentence of yours that was altered, an object used by someone who no longer has it, and a clock that shows an impossible time. It quotes the passage to fix.

**While reading.** Each book is a separate row in the database. The query that opens book I never reads book II, and the ending is refused until both are finished.

```mermaid
sequenceDiagram
  participant E as Élise
  participant S as Server
  participant G as Gabriel
  E->>S: opens link I
  S-->>E: book I, and nothing else
  E->>S: finished. The ending?
  S-->>E: 423, not yet
  G->>S: opens link II, reads, finishes
  S-->>G: both books and the common ending
  S-->>E: the ending opens by itself
```

**On the wire.** A link carries its token after the `#`, which browsers do not send. It then travels in a header. The database only stores its SHA-256 digest, and the web server keeps no access log.

These checks compare words, not meaning. A clever paraphrase of a secret can pass, and so can a contradiction between two scenes. The first real story had four, all found by reading. So read both books before you give them.

## It prints

A5, one book, the other, or both with the ending. The torn edge is on the right in book I and on the left in book II, so the printed pages face each other.

<img src="docs/assets/print.webp" alt="Printed pages of Le Dernier Croissant, with both halves of the bag and the common ending">

Sample files: [La Valse des heures](dist/Parallel_Lives_Exemple.pdf), [Le Dernier Croissant](dist/Parallel_Lives_Croissant.pdf) and [Le La du quatrième](dist/Parallel_Lives_Piano.pdf). An invited reader can only print their own book.

## Architecture

```mermaid
flowchart LR
  browser([Browser]) --> web[web<br>nginx + React]
  terminal([Claude Code or Codex]) --> mcp[mcp]
  web --> api[api<br>FastAPI]
  api --> db[(db<br>PostgreSQL)]
  mcp --> db
  worker[worker<br>the only one with a key] --> db
  worker --> model([Anthropic API or Claude Code])
  api -.optional.-> discovery[discovery<br>local E5 embeddings]
```

```text
apps/
  web/            React and strict TypeScript
    src/domain/     rendering rules, no React
    src/features/   studio, library, reader, gift, agent, print
    src/api/        client, with types generated from the server contract
  server/         one Python package, three entry points: api, mcp, worker
    src/parallel/
      domain/       canon, rendering and checks. No database, no HTTP
      gifts/ stories/ agent/     use cases
      store/ http/ mcp_server.py the edges
  discovery/      optional search by meaning, on your machine
content/          stories, prompts and fixtures, shared by both sides
infra/            Dockerfiles and nginx
```

The frontend and the backend share data, never code. Both know how to print a story, because the offline file has no server. `content/fixtures/golden.json` holds texts rendered by Python, and the TypeScript tests must produce exactly the same ones.

Why it has this shape, with the arithmetic and the failure cases: [ADR 0001](docs/adr/0001-system-shape.md). The visual system: [The fold](docs/design/THE_FOLD.md). The product vision, in French: [the master plan](PARALLEL_LIVES_PLAN.md).

## Work on it

Everything runs in containers.

| Goal | Command |
|---|---|
| Interface with live reload, on port 4371 | `docker compose --profile dev up dev` |
| Server: lint, types, tests with a disposable database | `docker compose --profile qa run --build --rm test-server` |
| Web: contract, types, lint, unit tests | `docker compose --profile qa run --build --rm test-web` |
| Browser: two readers, agent, MCP over HTTP, print | `docker compose --profile qa run --build --rm test-browser` |
| Search by meaning, about 3 GB | `docker compose --profile discovery up --build -d` |
| Rebuild the single file | `docker build -f infra/docker/web.Dockerfile --target offline --output dist .` |
| Sample PDFs, into `exports/` | `docker compose --profile print run --build --rm print` |
| Stop | `docker compose down` |

If Docker answers "all predefined address pools have been fully subnetted", it has no free network left. Stop a project you no longer need, or [give this one its own range](docs/RUN_IT.md#when-something-fails).

`docker compose down` keeps the gifts. Adding `--volumes` erases them for good.

<details>
<summary><b>Add a story by hand</b></summary>

1. Add a line at the end of `content/stories.txt`, under a repeated genre line, and rebuild the catalog with `python content/build_catalog.py`. Numbers never change once published.
2. For a complete novella, copy `content/stories/027-le-dernier-croissant.json`. Its `canon` lists the secrets, the objects and the clocks. Give it a manner of telling that no other story uses, and add that manner to `content/prompts/guide.md`.
3. Check it:

   ```bash
   docker compose run --build --no-deps --rm api python -m parallel.tools check ../content/stories/027-le-dernier-croissant.json
   ```

4. In Bash, refresh the shared texts, then register the story in `apps/web/src/domain/catalog.ts`:

   ```bash
   docker compose build api
   docker compose run --no-deps --rm api python -m parallel.tools golden > content/fixtures/golden.json
   ```

</details>

<details>
<summary><b>Change the API</b></summary>

In Bash:

```bash
docker compose build api
docker compose run --no-deps --rm api python -m parallel.tools openapi > apps/server/openapi.json
npm --prefix apps/web run types
```

`test-web` fails if the TypeScript types no longer match the contract. The contract is also readable at <http://localhost:4370/api/docs>, which loads its viewer from a public CDN.

</details>

## What was checked, and what was not

Checked on 31 December 2026, with Docker on Windows 11:

| What | Result |
|---|---|
| Server: lint, strict types, tests with PostgreSQL | 70 passed |
| Web: contract, strict types, lint, unit tests | 20 passed |
| Browser: 38 scenarios in Chromium, 320 to 1440 px, two separate readers, agent, MCP over HTTP, print | 38 passed |
| Start from a fresh copy of the project, on 30 December | all services healthy |
| Open a volume, 1,000 requests in a row on one computer, on 30 December | 13 ms median, 34 ms at p99 |
| Search by meaning with the local model | a search for an untuned piano finds the new story first |
| Paid model calls made by the app | 0 |

Not checked, or not built:

- **The agent inside the app has not written a real story yet.** Its Anthropic and Claude Code engines were tested against local stand ins that answer like the real ones. Your first story there will also be its first real call.
- *Le La du quatrième* was planned in a Claude Code session and written through the MCP tools, one book per subagent, then rewritten in the same session for the library. That session called the server through a small script. Codex accepted the configuration, but no Codex conversation was run.
- No physical copy was printed. The PDF pages were inspected on screen.
- There is no OpenAI engine inside the app. Codex works through MCP.
- There are no accounts and no payment. Whoever holds a link can open that book. The ports listen on this computer only. Before you put it on the internet, add HTTPS, rate limits and a real database password.
- Three stories are complete. The other 48 are single scenes.

## Privacy

Names and memories stay in the browser tab until you create links or launch the agent. A gift is then kept for a year, or until you delete it from its page. The software never sends an invitation: you copy the links. A character's thoughts are always fiction, never a claim about a real person.

## Credits

Fonts under the SIL Open Font License: Cormorant Garamond, Ysabeau, Lora, Bricolage Grotesque, Caveat, Bebas Neue, DM Mono. Embeddings: `intfloat/multilingual-e5-small`. This repository has no license yet, so all rights are reserved until one is added.
