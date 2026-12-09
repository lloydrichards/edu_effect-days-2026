# edu_effect-days-2026

A TypeScript workspace built with Effect. Runtime: `bun`. Package manager: `bun@1.4.2`.

## Get started

Use Bun 1.4.2 and Node.js 24 or later. Run from the project root:

```sh
bun install
```

## Workspaces

This workspace has no application yet. Add targets with `stack-effect add`.

Shared compiler configuration lives in `packages/config-typescript`. Workspace READMEs describe local setup, configuration, and development commands.

## Commands

Run from the project root. Build and test commands run in workspaces that define the corresponding script. Without a monorepo tool, use the commands in each workspace README.

| Command              | Purpose                    |
| -------------------- | -------------------------- |
| `bun run build`      | Build workspaces           |
| `bun run type-check` | Check workspace TypeScript |

- `bun run lint` lints source files.
- `bun run format` formats files.
  When a package has tests, add a `"test": "vitest run"` script to its `package.json`. Run it from the package or use the workspace test command from the root.

## Initial scaffold recipe

From a separate parent directory, create a new `edu_effect-days-2026` directory:

```sh
bunx stack-effect@latest create edu_effect-days-2026 --target workspace/edu_effect-days-2026:workspace-devenv-nix-flake --monorepo turbo --yes
```

This records the stack selection when this README was first generated. It does not include later code changes or targets added with `stack-effect add`. `@latest` and catalog updates can change the generated output.

See the [Stack Effect documentation](https://stack-effect.lloydrichards.dev) for CLI commands, targets, modules, and catalog options.
