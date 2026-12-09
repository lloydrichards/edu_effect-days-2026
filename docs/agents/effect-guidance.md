# Effect and Alchemy guidance

This guide is for agents writing or changing Effect, Effect UI, or Alchemy code in this repo. Read the relevant sections before editing, and look up APIs in the pinned guides and installed dependency source instead of guessing or searching the web.

## Core Effect

Read [`docs/reference/effect/LLMS.md`](../reference/effect/LLMS.md) first and follow it. When you are unsure about an API, read the installed source and pinned guides:

- [`node_modules/effect/`](../../node_modules/effect/)
- [`node_modules/@effect/platform-node/`](../../node_modules/@effect/platform-node/)
- [`node_modules/effect/src/sql/`](../../node_modules/effect/src/sql/)
- [`node_modules/effect/src/ui/`](../../node_modules/effect/src/ui/)
- [`docs/reference/effect/ai-docs/`](../reference/effect/ai-docs/)

## Effect UI

The web app follows the conventions in [`docs/reference/effect/ai-docs/src/90_ui/`](../reference/effect/ai-docs/src/90_ui/), so treat those files as design guides rather than only as an API reference. Where those guides disagree with this repo's layout, [web-app.md](../architecture/web-app.md) wins. For example, this repo puts shared Commands in `commands/` and splits large components by role.

Read these three files before changing `apps/workshop/src/web/`:

1. [`docs/reference/effect/ai-docs/src/90_ui/index.md`](../reference/effect/ai-docs/src/90_ui/index.md)
2. [`docs/reference/effect/ai-docs/src/90_ui/01_basics/LLMS.md`](../reference/effect/ai-docs/src/90_ui/01_basics/LLMS.md)
3. [`docs/reference/effect/ai-docs/src/90_ui/02_composition/LLMS.md`](../reference/effect/ai-docs/src/90_ui/02_composition/LLMS.md), with project structure in [`70_project-structure.ts`](../reference/effect/ai-docs/src/90_ui/02_composition/70_project-structure.ts)

Then read the `LLMS.md` for each chapter your change touches:

| Topic                                        | Chapter guides                                                                                                                                               |
| -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Headless components and the kit              | [`03_headless/LLMS.md`](../reference/effect/ai-docs/src/90_ui/03_headless/LLMS.md), [`11_kit/LLMS.md`](../reference/effect/ai-docs/src/90_ui/11_kit/LLMS.md) |
| Data and stream queries                      | [`04_data/LLMS.md`](../reference/effect/ai-docs/src/90_ui/04_data/LLMS.md)                                                                                   |
| Owning state, forms, and files               | [`05_state/LLMS.md`](../reference/effect/ai-docs/src/90_ui/05_state/LLMS.md), [`06_forms/LLMS.md`](../reference/effect/ai-docs/src/90_ui/06_forms/LLMS.md)   |
| Mounts, page-wide keys, canvas, and SVG      | [`07_browser/LLMS.md`](../reference/effect/ai-docs/src/90_ui/07_browser/LLMS.md)                                                                             |
| Routes and URLs                              | [`08_routing/LLMS.md`](../reference/effect/ai-docs/src/90_ui/08_routing/LLMS.md)                                                                             |
| Server rendering, hydration, and islands     | [`09_server/LLMS.md`](../reference/effect/ai-docs/src/90_ui/09_server/LLMS.md)                                                                               |
| Stories, Scenes, and Plays                   | [`10_testing/LLMS.md`](../reference/effect/ai-docs/src/90_ui/10_testing/LLMS.md)                                                                             |
| Terminal, native, devtools, and shared logic | [`12_hosts/LLMS.md`](../reference/effect/ai-docs/src/90_ui/12_hosts/LLMS.md)                                                                                 |

## Debugging the running web app

`bun run dev` starts `effect-ui-devtools` alongside the app. It serves the `effect-ui` MCP server at `http://127.0.0.1:4774/mcp`, as configured in [`.mcp.json`](../../.mcp.json). Use it to inspect the running web app's message log. If `bun run dev` is not running, the server refuses connections.

For server and browser traces, logs, and metrics from `bun run dev`, see [telemetry.md](./telemetry.md).

## Alchemy

For infrastructure changes in [`apps/workshop/alchemy.run.ts`](../../apps/workshop/alchemy.run.ts), read the installed Alchemy provider source (the full vendored trees are not copied here):

- [`node_modules/@alchemy.run/cloudflare/`](../../node_modules/@alchemy.run/cloudflare/)
- [`node_modules/alchemy/src/`](../../node_modules/alchemy/src/)
