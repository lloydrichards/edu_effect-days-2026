# Afternoon exercise stages

The afternoon exercises use successive versions of the polling application, not the intentionally broken morning applications. All nine upstream stages are pinned in `stages/*.json` as cumulative source overlays against upstream main commit `cb92574cd03a7605c05388e777ee29f29ee77714`.

No Git checkout, merge, network download or source patching is needed to create a stage. From the original monorepo root:

```sh
bun run afternoon:stage --list
bun run afternoon:stage exercise/1-timed-poll
cd .workshops/afternoon/exercise-1-timed-poll
bun install
bun run check
bun run test
```

The generator prints the directory. It is an isolated Bun/Turbo workspace containing the afternoon app, domain, addon, slides, docs and telemetry configuration. Its dependencies install separately; npm’s/Bun’s package cache is reused. The initial install creates its own `bun.lock`.

**A stage directory is never overwritten.** Your code, database state and `.env` files stay there. To revisit a stage, enter its existing directory. To create the next starter or compare a reference solution, return to the original monorepo root and generate that named stage separately. Each later starter includes the preceding reference solution, exactly as upstream does. Stop the previous dev server before starting another stage: they use the same local ports.

## Stages and expected starting results

| Stage | Checks/tests on a fresh stage |
| --- | --- |
| `demo/lsp-bugs` | Typecheck passes; lint and three tests fail on purpose |
| `exercise/1-timed-poll` | Lint/typecheck/test fail because `PollTimer.layer` is absent; five tests are TODO |
| `exercise/1-timed-poll-solution` | Checks and tests pass |
| `exercise/2-telemetry` | Checks and tests pass; five instrumentation tests are TODO |
| `exercise/2-telemetry-solution` | Checks and tests pass |
| `exercise/3-workflow` | Checks and tests pass; two workflow tests are TODO |
| `exercise/3-workflow-solution` | Checks and tests pass |
| `exercise/4-cluster` | Static checks pass; the restart and eviction tests fail on purpose |
| `exercise/4-cluster-solution` | Checks and tests pass |

Generated stages disable Turbo caching because their Git-ignored location prevents reliable change detection. Checks and tests must always observe your edits.

`bun run check` in a generated stage checks afternoon formatting, strict linting and TypeScript. `bun run test` runs the real app and addon suites. Use the handouts in `docs/workshops/afternoon/exercises/` to complete the work. The `timed-poll` command is available from stage 2 onward:

```sh
TELEMETRY=off bun run dev
# In another terminal, in the same stage:
bun run seed
bun run timed-poll --seconds 10
```

To inspect telemetry, omit `TELEMETRY=off` and have Docker/Podman running; see `docs/development/telemetry.md`. No stage is deployed during generation or validation. Production configuration must use your own resources.

## Updating the snapshots

Each JSON records the upstream branch, immutable commit, main base, and changed source files. Application dependency pins, Bun commands and compiler/lint configuration come from the adapted main workspace, not upstream package-manager files. Stages do not modify `apps/workshop` or the monorepo’s Git branches. If you change main source that an overlay replaces, update and revalidate that overlay deliberately; generation is not a merge engine.

The snapshots were obtained from [Effect-TS/effect-days-2026-workshop](https://github.com/Effect-TS/effect-days-2026-workshop). Never merge the planted demo bugs or incomplete starter code into the main app.
