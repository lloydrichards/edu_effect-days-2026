# edu_effect-days-2026

Effect Days 2026 workshop monorepo, managed with Bun and Turborepo.

## Get started

Use Bun 1.4.2 and Node.js 24.12 or later. From the repository root:

```sh
bun install
bun run dev
```

The teaching website runs at http://localhost:4321/.

## Layout

- `apps/00-type-safety` through `apps/10-observability`: eleven independent exercise applications.
- `apps/website`: the Astro teaching site.
- `tools`: shared grading and mutation-testing tools.
- `packages/config-typescript`: shared compiler configuration, including `workshop.json` for the exercises.
- `trials`: larger polling-server experiments. The host fixture is an isolated Bun workspace so it can be copied into temporary folders.

[WORKSHOP.md](WORKSHOP.md) describes the workshop, [effect-4.md](effect-4.md) covers the Effect APIs it uses, and [INTEGRATION.md](INTEGRATION.md) records the upstream source and integration boundaries. The separate afternoon repository is not imported.

## Commands

Run from the repository root:

| Command                        | Purpose                                                                     |
| ------------------------------ | --------------------------------------------------------------------------- |
| `bun run dev`                  | Serve the teaching website                                                  |
| `bun run build`                | Build the website and downloadable monorepo snapshot                        |
| `bun run type-check`           | Check website TypeScript                                                    |
| `bun run test`                 | Run the six existing exercise example-test suites                           |
| `bun run workshop:check`       | Grade every exercise sequentially; intentionally red before completing them |
| `bun run lint`                 | Lint monorepo support configuration                                         |
| `bun run format:check`         | Check formatting outside imported teaching materials                        |
| `bun run trial errors --check` | Run a larger polling-server trial                                           |

Target one application without changing directories:

```sh
bun run --filter @workshop/00-type-safety start
bun run --filter @workshop/00-type-safety check
bun run --filter @workshop/02-linting lint
bun run --filter @workshop/website check
```

Root lint/format exclude teaching materials and fixtures so they do not rewrite deliberately faulty examples. Each exercise’s grading script enforces its own compiler, lint and behavioural requirements.
