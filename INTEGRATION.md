# Workshop integration

## Source

Imported from [jdegoes/foundations-of-quality-software-2026](https://github.com/jdegoes/foundations-of-quality-software-2026) at commit [`251f1305949572463ff85015b712cffcda117298`](https://github.com/jdegoes/foundations-of-quality-software-2026/commit/251f1305949572463ff85015b712cffcda117298). This is a source snapshot, not a submodule; upstream Git history and automatic synchronization are not included.

The snapshot contains John De Goes’s morning materials. The afternoon Timed Poll application is in [Effect-TS/effect-days-2026-workshop](https://github.com/Effect-TS/effect-days-2026-workshop), not this repository.

## Monorepo conventions

- Each numbered exercise and `apps/website` is a direct Bun workspace and Turbo package. There is no enclosing workshop package.
- Install from the repository root using `bun install`. Root commands and per-application examples are in [README.md](README.md).
- Exercises run on Node.js 24.12 or later, not Bun’s runtime, and retain their intentional bugs. The six example-test suites are distinct from the grading checks, which start red.
- `packages/config-typescript/workshop.json` preserves the exercises’ compiler settings independently of the stricter application defaults. `tools/workshop.oxlintrc.json` preserves their lint rules.
- Root lint/format exclude teaching materials, shared grading tools and trial fixtures. Exercise checks and the website’s `check` script validate those materials separately.
- Turbo includes application sources, tools, fixtures, compiler configuration, root manifests and documentation in the website build inputs. Generated output, installed dependencies and scratch directories are excluded. `SITE_BASE` and `SITE_URL` participate in the build cache key.
- The website’s downloadable ZIP contains the runnable Bun monorepo layout, including its root manifest and lockfile. It excludes local environment files, installed dependencies and build output.
- The trial host is deliberately an independent Bun workspace with its own `bun.lock`: trial runners copy it outside the repository. Its dependencies are installed on first use. Trials require Git and rsync; reader-copy commands initialize disposable Git repositories in the system temporary directory.
- Historical measurement records retain the original command names where relevant; those records do not add a package-manager dependency.

No license file was present in the imported upstream snapshot. Do not assume redistribution permission beyond what the author grants.
