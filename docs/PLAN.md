# Build plan

The full product vision is in [PARALLEL_LIVES_PLAN.md](../PARALLEL_LIVES_PLAN.md) (French). This page says what exists and what comes next.

## Slice 1: a gift that keeps its secret. Built on 2026-12-30

| Step | Result | Proof |
|---|---|---|
| 1. Split | `apps/web`, `apps/server`, `content` | each side builds and tests alone |
| 2. Stories as data | three complete novellas and 48 scenes in one format | Python and TypeScript render the same text from the same file |
| 3. Continuity checks | leaks, altered quotes, impossible objects, the two clocks | failing tests written first |
| 4. Private gift | three links, one volume per reader, gated ending | tests against PostgreSQL and with two separate browsers |
| 5. MCP server | write, check and publish a story from Claude Code or Codex | a full story published over HTTP in a test |
| 6. Agent in the app | one prompt, Anthropic or Claude Code, budget and repairs | a free engine that leaks once, tests against local stand ins |
| 7. The fold | one seam organizes the whole interface | keyboard, 320 to 1440 px, reduced motion |
| 8. Docker | every service, test and PDF runs in Compose | recorded results in the README |

## Slice 2: a first real story. Built on 2026-12-31

*Le La du quatrième*, number 51, was written through the MCP tools with one subagent per narrator, then rewritten so that it does not sound like the other comedy. It has its own composition. Each plan must now describe how each narrator tells the story.

What it taught: no secret leaked, but the two books contradicted each other four times on visible gestures. The word checks cannot see that.

## Next slices

1. A review that reads the two books together and reports contradictions, for the agent and for MCP clients.
2. A first real story with each engine of the app, read by a person, to measure the cost.
3. Private memories with approvals, then retrieval limited to the approved ones.
4. One PDF per volume for a printer, then a physical proof.
5. Accounts, payment and orders.

## Rules kept from the project instructions

- The two books share the same observable history. The second one changes the meaning of at least one action.
- French is the language of the interface and of the stories. Code and technical documentation are in English.
- The offline studio works without an account, a network or a key.
- No invitation is ever sent by the software. The buyer copies the links.
