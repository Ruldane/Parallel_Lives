# Parallel Lives · project instructions

To install, start or host the project, or to write a story through MCP, follow docs/RUN_IT.md. To change it, read README.md, PARALLEL_LIVES_PLAN.md and docs/PROMPTS.md. Inspect the checkout before making assumptions. Preserve user edits. Keep source identifiers and technical comments in English. Maintain French as the primary editorial and UI locale.

## Product invariants

- Each book must work on its own. Both books share the same observable history. The second viewpoint must reinterpret at least one action through new information.
- Every story has its own writing style, not only its own subject. Follow `content/prompts/guide.md` and add the manner of each new library story to it.
- Story numbers never change. New stories are added after the 50 authored seeds, at the end of `content/stories.txt`.
- Preserve the 50 authored seeds, the 10 collections, the six-scene demonstration and local print path. The current demo intentionally contains both viewpoints. Never present it as a confidential production reader.
- Distinguish approved memories, exact quotes, proposed fictional transformations, narrator beliefs and private facts. Never assert a fictional character’s thoughts as the actual thoughts of a real person.
- Keep the browser-only path functional without accounts, network calls or API keys. Do not log, persist or share reader memories by default. Never send an invitation, submit an order or start a paid generation without the required user action.
- Prefer deterministic state, explicit visibility rules and testable projections. Only a scoped writer should see a narrator’s packet. A validator can review the two authorized scenes together. A model cannot grant access, spend beyond the application budget or trigger printing.
- Use only local open-source embeddings. The optional generator must support one selected Anthropic or OpenAI key. Never send browser secrets or silently replace a model.

## Architecture and verification

- React, strict TypeScript, FastAPI. All services, development, tests and document generation must have Docker targets. Preserve the deterministic local demo. The production plan adds PostgreSQL and pgvector separately.
- Keep functions focused. Target 10–35 lines per function and 40–120 lines per UI component. Review hand-written application modules near 220 lines. Split by reason to change. Keep literary content and generated data separate from behavior.
- Keep story IDs stable. Move new extended manuscripts to dedicated story folders with editorial data, presentation, explicit chronology and tests.
- Run the appropriate checks from README.md. Check both volumes, both directions of the reader, long names, narrow screens and the printed result. Inspect PDF extraction and visible layout.
- Record actual commands, results, unresolved limitations and cost. Never claim that Docker, hosted writing or real printing ran without evidence. Keep release and migration decisions in docs/adr when implementing production capabilities.

## Where things live

- `apps/web` holds the interface, `apps/server` the API, the MCP server and the worker, `content` the stories and prompts used by both. The frontend and the backend share data and never import each other.
- Story text is rendered twice, in `apps/server/src/parallel/domain/render.py` and `apps/web/src/domain/render.ts`. Change both and regenerate `content/fixtures/golden.json`.
- `apps/web/src/api/schema.ts` is generated from `apps/server/openapi.json`. Never edit it by hand.
- Shared prompts are in `content/prompts`. The MCP server and the agent read the same files.
- Only the worker may receive a model credential.
