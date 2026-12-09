# Foundations of Quality Software

> Start with [README.md](README.md) for monorepo commands and [INTEGRATION.md](INTEGRATION.md) for upstream provenance.

A workshop on quality software when agents write much of the code. Effect Days 2026, Livorno. John De Goes takes the morning, 09:15 to 12:30. Max Brown takes the afternoon, 13:30 to 16:40. John and Max open the day together at 09:00 and close it together at 16:40.

## Start here

The original workshop website is at https://degoes.net/foundations-of-quality-software-2026/. This monorepo contains the teaching site in `apps/slides-morning` and each exercise directly under `apps/`. Run setup and site commands from the repository root.

You need Node 24.12 or later, Bun 1.4.2 and Git (the evals exercise uses `git apply`). In this folder:

```
bun install
bun run site
```

`bun run site` serves the same website offline, at http://localhost:4321/.

Every exercise lives in its own `apps/##-name` folder. Inside one:

- `bun run start` shows what is wrong.
- `bun run check` is red until you have fixed it. It never changes your code.

The exercises use Effect 4.2.0 and TypeScript 7.0.2. If you learned Effect 3, or none, [effect-4.md](effect-4.md) lists the names the exercises use.

## The morning

|     | Technique           | Folder                         | Exercise page                                                                            |
| --- | ------------------- | ------------------------------ | ---------------------------------------------------------------------------------------- |
| 00  | Type safety         | `apps/00-type-safety/`         | https://degoes.net/foundations-of-quality-software-2026/00-type-safety/exercise/         |
| 01  | Typed errors        | `apps/01-typed-errors/`        | https://degoes.net/foundations-of-quality-software-2026/01-typed-errors/exercise/        |
| 02  | Linting             | `apps/02-linting/`             | https://degoes.net/foundations-of-quality-software-2026/02-linting/exercise/             |
| 03  | Standard testing    | `apps/03-standard-testing/`    | https://degoes.net/foundations-of-quality-software-2026/03-standard-testing/exercise/    |
| 04  | Mutation testing    | `apps/04-mutation-testing/`    | https://degoes.net/foundations-of-quality-software-2026/04-mutation-testing/exercise/    |
| 05  | Property tests      | `apps/05-property-tests/`      | https://degoes.net/foundations-of-quality-software-2026/05-property-tests/exercise/      |
| 06  | Adversarial testing | `apps/06-adversarial-testing/` | https://degoes.net/foundations-of-quality-software-2026/06-adversarial-testing/exercise/ |
| 07  | Evals               | `apps/07-evals/`               | https://degoes.net/foundations-of-quality-software-2026/07-evals/exercise/               |
| 08  | State machines      | `apps/08-state-machines/`      | https://degoes.net/foundations-of-quality-software-2026/08-state-machines/exercise/      |
| 09  | A live report       | `apps/09-live-report/`         | https://degoes.net/foundations-of-quality-software-2026/09-live-report/exercise/         |
| 10  | Observability       | `apps/10-observability/`       | https://degoes.net/foundations-of-quality-software-2026/10-observability/exercise/       |

`bun run trial <name>` puts the same questions to a full copy of the polling server. See [trials/README.md](trials/README.md).

## The afternoon

Max Brown’s Agent-Ready Effect session is now included in this monorepo. It uses the Timed Poll to teach service boundaries, telemetry, durable Workflows and Effect Cluster.

| Piece                             | Where                                                |
| --------------------------------- | ---------------------------------------------------- |
| Current session plan and timings  | [Afternoon plan](docs/workshops/afternoon/README.md) |
| Timed Poll specification          | [Timed Poll](docs/internal/timed-poll.md)            |
| Nine demo/starter/solution stages | [Stage guide](workshops/afternoon/README.md)         |
| Polling app                       | `apps/workshop`                                      |
| Morning teaching site             | `apps/slides-morning`                                |
| Afternoon Slidev deck             | `apps/slides-afternoon`                              |

Run `TELEMETRY=off bun run dev:afternoon` from the root for the app and deck. See [README.md](README.md) for commands and [INTEGRATION.md](INTEGRATION.md) for source provenance and boundaries.
