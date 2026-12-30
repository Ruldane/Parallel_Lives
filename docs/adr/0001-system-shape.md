# ADR 0001: shape of the first private edition

Date: 2026-12-30. Status: accepted.

## Context

The original kit shipped both viewpoints in one HTML file. That is a good demo and cannot keep a secret. The product promise needs a server that refuses to give one reader the other reader's book.

Targets for this step, per user action:

| Action | Target |
|---|---|
| Open my volume | under 300 ms at p99 on one machine |
| Both books closed, common ending appears | under 15 s for the reader who is waiting |
| One reader obtains the other volume early | never, enforced by the server |
| Write a new story from Claude Code or Codex | no API key, no paid call made by this project |
| Write a new story from a prompt in the app | minutes of work that survive a closed tab, never above the budget shown |

## Inputs

No traffic exists yet. Every number below is **assumed** and used only to check that the simple design has room.

| Input | Value |
|---|---|
| Gifts created on the busiest day | 500 |
| Readers waiting for the other one, at the same moment | 200 |
| Waiting page refresh | 10 s |
| Stored size of one gift, two volumes and an ending | 25 kB |
| Retention | 365 days |

## Arithmetic

```text
gift writes     500 per day / 86,400 s              = 0.006 writes/s
waiting reads   200 readers / 10 s                  = 20 requests/s
storage         500 per day * 25 kB * 365 days      = 4.6 GB per year, if every day were the busiest one
```

The first load to grow is the waiting page, one indexed lookup by token hash. One API process and one PostgreSQL node hold this with room even if each assumption is three times higher. No load test has been run.

## Options

| | A. Modular API + PostgreSQL, with a worker that reads its queue from the same database | B. A broker, a cache and object storage next to it |
|---|---|---|
| Meets the targets | yes | yes |
| Processes to operate | API, MCP, worker, web, database | eight or more |
| Database down for 5 min | reading stops, the offline studio still works | same |
| Needed when | now | more than one worker machine, or files too large for a row |

**Choice: A.** The API, the MCP server and the worker are three entry points of the same Python package. They share the use cases, the continuity checks and the database. Writing takes minutes, so it cannot live inside an HTTP request. A few commissions a day do not justify a broker: a `jobs` table read with `FOR UPDATE SKIP LOCKED` is enough.

## Decisions

1. **The secret is held by the shape of the data.** Each volume is a row with its own text. Reading volume A runs a query that never selects volume B. The common ending is another column, selected only when the gate is open.
2. **Links are capabilities.** Three random tokens per gift: owner, reader I, reader II. Only their SHA-256 digests are stored. They travel in the URL fragment, which browsers do not send to servers, then in an `Authorization` header.
3. **An edition is frozen at creation.** The rendered text is copied into the gift. Editing the catalog later never changes a book already given.
4. **Stories are data.** The two novellas in `content/` and any story written through MCP use the same document, the same renderer and the same checks.
5. **The model is the client.** Claude Code or Codex writes. The MCP server gives each narrator a filtered packet, checks what comes back and refuses to publish a story that leaks or contradicts itself.
6. **The agent is a fixed pipeline.** Plan, book I, book II, ending, check, then at most a few targeted repairs. The model writes and never decides what happens next, what it may read or what it may spend.
7. **One credential, one process.** Only the worker receives the Anthropic key or the Claude Code token. It reports which engines are ready with a heartbeat in the database, so the API can answer without holding a key.
8. **Spending is bounded before each call.** The worker computes the highest possible cost of the next call and stops if it would pass the budget. A call that never answered counts at that highest cost. Each finished step is saved, so a resumed job does not pay for it again.
9. **A story key is a capability**, like the gift links.
10. **The browser-only studio stays.** It is a second build of the same React code with no network access.

## Failure walk

Database unavailable for five minutes: volume requests return 503 and the reader keeps the page already on screen. Progress is saved again on the next page turn, and progress only moves forward, so a repeated request changes nothing. Waiting pages retry every 10 s, so the return produces at most the usual 20 requests/s.

Worker stopped in the middle of a call: its lease expires after 12 minutes and the job is marked as interrupted. It is not restarted automatically, because the lost call may have been billed. The person decides.

## Trigger for the next design

Move the queue out of PostgreSQL when commissions wait more than five minutes with two workers running. Add a cache only if p99 for opening a volume goes above 300 ms after checking the index.

## Deliberately not built

Accounts, payment, print orders, private RAG, an OpenAI engine, row level security. See `docs/PLAN.md`.
