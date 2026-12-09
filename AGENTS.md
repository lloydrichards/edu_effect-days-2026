# Workshop monorepo

Use Bun from the repository root. Preserve intentionally broken morning exercises and isolated afternoon starters; never merge their planted bugs into `apps/workshop`.

- Run `bun run check` and `bun run test` before handing changes back. `bun run workshop:check` grades the morning exercises and is intentionally red until they are completed.
- `apps/slides-morning` is the morning Astro site; `apps/slides-afternoon` is the afternoon Slidev deck. `apps/workshop`, `packages/domain` and `packages/slidev-addon` are the afternoon app and shared packages.
- Before writing Effect code, read [the pinned Effect guide](docs/reference/effect/LLMS.md) and [Effect guidance](docs/agents/effect-guidance.md). Look up APIs in the installed `node_modules/effect/src` and `node_modules/@alchemy.run/*/src`; do not guess. `docs/reference/effect` is read-only upstream teaching material, not application source.
- Before changing the web app, read [web-app.md](docs/architecture/web-app.md). Before changing storage or infrastructure, read [migrations.md](docs/development/migrations.md) and [running-locally.md](docs/development/running-locally.md).
- Afternoon type/lint/format guardrails live in `packages/config-typescript/afternoon.json`, `tools/afternoon.oxlintrc.json` and `tools/config/dprint.json`. Do not weaken checks to make a starter green.
- Use `bun run afternoon:stage --list` and [the stage guide](workshops/afternoon/README.md) instead of switching this monorepo to upstream exercise branches. Generated `.workshops/` directories contain participants' work: never reset or overwrite them.
- No deployment is part of local validation. Production requires your own `INFISICAL_PROJECT`, Cloudflare configuration and credentials; never use upstream production resources.
