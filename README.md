# edu_effect-days-2026

Both Effect Days 2026 workshop sessions in one Bun/Turborepo monorepo.

## Get started

Use Bun 1.4.2 and Node.js 24.12 or later. From the repository root:

```sh
bun install
bun run dev:morning
# Or run the afternoon app, slides and Effect UI devtools:
TELEMETRY=off bun run dev:afternoon
```

| Service                     | Local URL                                                |
| --------------------------- | -------------------------------------------------------- |
| Morning Astro teaching site | http://localhost:4321/                                   |
| Afternoon Slidev deck       | http://localhost:3030/                                   |
| Polling app / dashboard     | http://localhost:1337/ / http://localhost:1337/dashboard |
| Effect UI devtools MCP      | http://127.0.0.1:4774/mcp                                |

`bun run dev` starts both sessions together. The polling app starts empty; run `bun run seed` in another terminal to create example data. For local Grafana telemetry, omit `TELEMETRY=off` and have Docker/Podman running. No Cloudflare account is needed for local work. See [running locally](docs/development/running-locally.md).

## Layout

- `apps/00-type-safety` through `apps/10-observability`: the eleven morning exercise applications.
- `apps/slides-morning`: the morning Astro teaching site and downloadable monorepo snapshot.
- `apps/slides-afternoon`: Max Brown’s Slidev deck, pointing at the local polling app.
- `apps/workshop`: the afternoon polling app, Worker, Durable Object and integration/web tests.
- `packages/domain`: shared schemas, identifiers and `HttpApi` definition.
- `packages/slidev-addon`: live polling components and tests for the afternoon deck.
- `packages/config-typescript`: separate morning, afternoon and base compiler settings.
- `workshops/afternoon`: pinned demo/starter/solution source overlays and the [stage guide](workshops/afternoon/README.md).
- `tools`, `trials`, `docs`, `telemetry`: shared checks, morning trials, afternoon guides and local Grafana provisioning.

[WORKSHOP.md](WORKSHOP.md) describes the morning session; [the afternoon plan](docs/workshops/afternoon/README.md) covers the second half. [effect-4.md](effect-4.md) introduces the Effect APIs, and [INTEGRATION.md](INTEGRATION.md) records upstream provenance and integration decisions.

## Checks

```sh
bun run check           # formatting, strict afternoon lint, and workspace types
bun run test            # morning examples, afternoon app/addon, and stage-runner regression test
bun run build           # both slide sites and the polling frontend
bun run check:afternoon # afternoon-only formatting, lint and types
bun run workshop:check  # grade the morning exercises; intentionally red initially
```

The morning teaching materials retain their deliberately faulty code and are excluded from generic lint/format. Afternoon application sources keep the upstream dprint/Effect lint/TypeScript guardrails. `bun run format` formats monorepo support files; `bun run format:afternoon` formats the afternoon sources using their own conventions.

## Afternoon exercises

The nine upstream demo/starter/solution stages are **not merged into main**. Generate an isolated editable workspace without switching Git branches:

```sh
bun run afternoon:stage --list
bun run afternoon:stage exercise/1-timed-poll
cd .workshops/afternoon/exercise-1-timed-poll
bun install
bun run check
bun run test
```

If that stage already exists, enter its directory instead; generation refuses to overwrite your work. Starter failures and TODO tests are intentional. See [the stage guide](workshops/afternoon/README.md) for expected results and transitions between exercises.

Target a package directly with Bun, for example:

```sh
bun run --filter @workshop/00-type-safety start
bun run --filter @workshop/slides-morning check
bun run --filter @workshop/app test PresenterTokens
```

Deployment is not automatic. It requires your own Cloudflare and Infisical resources; see [deployment boundaries](docs/development/deploying.md).
