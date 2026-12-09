# Dependency source and pinned guidance

The upstream afternoon workshop vendors full Effect and Alchemy Git trees under `.repos/`. This monorepo avoids duplicating those 273 MB of dependency source.

- `docs/reference/effect/LLMS.md` and `docs/reference/effect/ai-docs/` preserve the upstream Effect teaching guides from the afternoon snapshot. They are read-only reference material, not workspace applications.
- The exact installed Effect source is available under `node_modules/effect/src/` after `bun install`.
- Alchemy and provider source is available under `node_modules/alchemy/src/` and `node_modules/@alchemy.run/*/src/`.
- Effect is pinned to 4.2.0 and Alchemy to 2.0.0-beta.87 in the afternoon workspace manifests. The root `bun.lock` records the complete resolution.

Never import application modules from `docs/reference/` or edit installed dependency files to implement application changes. When updating dependency versions, refresh the matching guidance intentionally and run `bun run check` and `bun run test`, plus the affected isolated afternoon stages. The pinned source commits and stage update procedure are recorded in `INTEGRATION.md` and `workshops/afternoon/README.md`.
