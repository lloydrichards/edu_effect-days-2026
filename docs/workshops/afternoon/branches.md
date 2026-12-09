# Afternoon stages in this monorepo

Upstream distributes one demo and four starter/solution pairs as Git branches. Here those branches are preserved as pinned, isolated Bun workspaces rather than merged into main or installed as nine duplicate applications.

See [the stage guide](../../../workshops/afternoon/README.md) for the complete list, expected failures, provenance and safety rules.

From the **original monorepo root**:

```sh
bun run afternoon:stage exercise/1-timed-poll
cd .workshops/afternoon/exercise-1-timed-poll
bun install
bun run check
bun run test
```

To compare a solution, create `exercise/1-timed-poll-solution` from the original root and compare the two generated source directories. Do not run upstream `git switch`/merge/reset instructions against this monorepo. Existing stage directories are never overwritten, so participants’ work and database state survive.

Each later starter already contains the preceding solution. All original stage names and their cumulative source changes are preserved, including the deliberately broken `demo/lsp-bugs` stage. The original branch-maintenance notes remain available [upstream](https://github.com/Effect-TS/effect-days-2026-workshop/blob/cb92574cd03a7605c05388e777ee29f29ee77714/docs/workshops/afternoon/branches.md).
