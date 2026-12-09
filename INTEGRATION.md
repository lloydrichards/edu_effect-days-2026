# Workshop integration

## Sources

- Morning: [jdegoes/foundations-of-quality-software-2026](https://github.com/jdegoes/foundations-of-quality-software-2026), commit `251f1305949572463ff85015b712cffcda117298`.
- Afternoon: [Effect-TS/effect-days-2026-workshop](https://github.com/Effect-TS/effect-days-2026-workshop), main commit `cb92574cd03a7605c05388e777ee29f29ee77714`.
- Afternoon demo and four starter/solution pairs: the nine immutable commits and cumulative source overlays in `workshops/afternoon/stages/*.json`.

These are source snapshots, not submodules or merged upstream histories. There is no automatic upstream synchronization. Root manifests and `bun.lock` are authoritative; package-manager files and production deployment workflows were not imported.

## Workspace boundaries

Each numbered morning exercise, both slide sites, the afternoon app, domain and Slidev addon are direct Bun workspaces and Turbo packages. `apps/slides-morning` was formerly `apps/website`; the afternoon deck is `apps/slides-afternoon`.

Morning exercises retain their intentional bugs. `packages/config-typescript/workshop.json` and `tools/workshop.oxlintrc.json` enforce their exercise-specific requirements. Root tests run their six existing example-test suites; `bun run workshop:check` runs the deliberately red grading checks.

The afternoon app retains the upstream strict compiler settings, Effect-aware lint rules, dprint conventions and `tools/stack-chains.mjs` formatting pass. Configuration lives in `packages/config-typescript/afternoon.json`, `tools/afternoon.oxlintrc.json`, `tools/config/dprint.json`. Root checks include these guardrails; Turbo groups the package-level TypeScript checks without a root project-reference wrapper. The dedicated lint launcher passes explicit source files so lint still sees tests inside Git-ignored generated stages, and uses the upstream tsrs engine rather than the morning tsgolint engine.

The afternoon main app and addon run their real API/SQLite integration and frontend tests on Node. Slidev builds the Vue deck/addon. Twoslash is disabled because the deck contains no Twoslash blocks and its legacy compiler API is incompatible with TypeScript 7.

The old morning trial host remains an independent Bun workspace: trial runners copy it outside this repository, preserving the original experiments rather than coupling them to the newer afternoon app/domain. It has its own `bun.lock`. The trial reader-copy commands retain their Git/rsync requirements.

## Afternoon stages

`bun run afternoon:stage` creates an isolated Bun workspace under `.workshops/afternoon/`. It copies the adapted afternoon main workspace, applies the selected pinned source overlay, and adds stage-specific commands such as `timed-poll`. Each later starter contains the preceding reference solution. Main is never patched, no Git branch is switched, no dependency is installed automatically, and an existing destination is never overwritten. Generated stages disable Turbo caching so checks, tests and builds see edits beneath the Git-ignored `.workshops` directory.

Tests verify all nine snapshots, refusal to overwrite solutions, rejection of unknown stage names, exclusion of environment files and runtime state, preservation of main, and lint detection of the first starter’s missing export. See [the stage guide](workshops/afternoon/README.md) for the expected pass/fail baselines.

## References and local runtime

Instead of duplicating the upstream’s 273 MB `.repos/` trees, `docs/reference/effect` preserves the pinned Effect teaching guides and their license. Exact installed API source is available under `node_modules/effect/src`, `node_modules/alchemy/src` and the installed Alchemy provider packages. These references are read-only, never application imports.

Local app development uses Alchemy/workerd; a Cloudflare account is unnecessary. Grafana provisioning and `.gcx.yaml` are preserved, but container startup is optional (`TELEMETRY=off`). Docker telemetry containers and volumes retain the upstream lifecycle and outlive the dev process; the docs explain how to stop them without accidentally deleting data. Production requires your own `INFISICAL_PROJECT` with no upstream fallback. No deployment is part of validation.

## Download and build cache

The morning site’s ZIP contains both sessions, shared packages, docs, telemetry configuration and all nine stage overlays, plus the root Bun manifest/lockfile and check configuration. It excludes installed dependencies, build output, local environment files, `.alchemy` state and generated `.workshops` directories; `.env.example` is retained. It is a runnable monorepo snapshot, not the upstream folder layout.

Turbo’s morning-site inputs include both sessions, shared configuration, tools, docs, telemetry, stage overlays and root manifests. Generated/cache/state directories are excluded. `SITE_BASE` and `SITE_URL` remain supported build inputs. The morning type check regenerates metadata so it also works on a fresh checkout.

No license file was present at the root of either workshop snapshot. Preserve notices from included references and dependencies, and do not assume additional redistribution permission from this import.
