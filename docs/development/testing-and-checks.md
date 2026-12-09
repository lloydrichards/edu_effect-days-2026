# Testing and checks

For developers and agents running tests, formatting, linting, or typechecking before handing work back.

## Commands

Run all commands from the repository root with Bun.

| Command                                      | What it runs                                                                                    |
| -------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| `bun run check`                              | Runs `bun run fmt`, `bun run lint`, and `bun run typecheck`. Run this before handing work back. |
| `bun run test`                               | Runs every workspace package's test suite through the root Turbo task.                          |
| `bun run --filter @workshop/app test <name>` | Runs matching test files in `@workshop/app`, such as `test Joining`.                            |
| `bun run fmt`                                | Checks formatting with `dprint`.                                                                |
| `bun run fmt:fix`                            | Formats files with `dprint`, including `tools/stack-chains.mjs`.                                |
| `bun run lint`                               | Runs type-aware linting with `effect-tsgo oxlint`.                                              |
| `bun run lint:fix`                           | Applies lint fixes with `effect-tsgo oxlint --fix`.                                             |
| `bun run typecheck`                          | Runs the afternoon packages’ TypeScript build checks through Turbo.                             |

## How tests run

Integration tests in `apps/workshop/test/` run the real API Layer in-process on Node. Each test creates a fresh in-memory SQLite database with `@effect/sql-sqlite-node` for the Workshop room service, then calls endpoints through typed `HttpApi` clients. See [portable SQLite](../architecture/overview.md#portable-sqlite) for why the same server code runs on both Node and Durable Object SQLite.

`apps/workshop/test/TestApp.ts` sets up that in-process test app. `@workshop/app` exports it as `@workshop/app/TestApp`, so other workspace packages like `@workshop/slidev-addon` can test against the real API too.

For frontend test placement and fixtures, see [web app structure](../architecture/web-app.md#tests).

## Formatting and `stack-chains.mjs`

The afternoon sources use `tools/config/dprint.json`; root support files use oxfmt. `bun run check` includes both. Use `bun run format:afternoon` for the afternoon app, deck, domain and addon.

For non-test `.ts` and `.tsx` files in `apps/workshop/src/web/`, `dprint` also runs `tools/stack-chains.mjs`. It keeps the start of a method chain on the first line and puts each following call on its own line, so Effect UI views read as a tree. Run `bun run fmt:fix` instead of laying chains out by hand.
