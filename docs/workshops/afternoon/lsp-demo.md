# Demo: Effect rules that say no

## What you'll see

At the end of Lecture 1, Max switches to `demo/lsp-bugs`, a branch that plants five bugs in the `PresenterTokens` service. That service issues, lists, revokes, and verifies the Presenter Tokens a Slidev deck uses to drive live Polls. Every bug is valid TypeScript, so `bun run typecheck` passes, while the Effect rules in `bun run lint` catch all five and name the fix for each one.

The demo takes about 5 minutes. You can watch or follow along in your own checkout with the steps below. Nothing you do here carries over into Exercise 1.

## Before you start

Start from the repo root on `main`, install dependencies, and confirm the checks pass:

```bash
bun install
bun run check
```

`bun install` prints `Packages awaiting approval: @slidev/cli skills` and suggests running `bun run approve`. You can ignore it, since nothing in this demo needs those build scripts.

## The five bugs

All five bugs live in `apps/workshop/src/server/PresenterTokens.ts`, each marked with a `// Bug N:` comment.

| Bug | Where    | What's wrong                                                                                                            | Lint rule                                                  |
| --- | -------- | ----------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------- |
| 1   | `hash`   | A plain function returns `Effect.gen`, so calls to `hash` get no trace span.                                            | `effect-fn-opportunity`, `unnecessary-effect-gen`          |
| 2   | `create` | A `try`/`catch` wraps the SQL insert inside a generator, where it never catches an Effect failure.                      | `try-catch-in-effect-gen`                                  |
| 3   | `create` | The `catch` block calls `Effect.runPromise` inside a service, which starts a second runtime outside the request's span. | `run-effect-inside-effect`                                 |
| 4   | `list`   | `Effect.catch` flattens the typed SQL error into a global `Error` instead of keeping a typed failure.                   | `global-error-in-effect-failure`, `catch-all-to-map-error` |
| 5   | `revoke` | The `UPDATE` is missing `yield*`, so it never runs and revoked tokens keep working. That makes it a security bug.       | `floating-effect`                                          |

## Steps

### Step 1: Tour the guardrails

Stay on `main` and open each piece from the lecture to see how the repo sets up feedback for an agent:

- `AGENTS.md` stays short and routes the agent to the right guide for each area instead of listing every rule inline.
- `docs/reference/effect/` holds the pinned teaching guides; `node_modules/effect/src` and installed Alchemy/provider source match the workspace versions. Start with `docs/reference/effect/LLMS.md`. The full upstream `.repos/` trees are not duplicated here.
- `packages/config-typescript/afternoon.json` configures the `@effect/language-service` plugin. It sets `"diagnostics": false` to leave Effect rules to `bun run lint`, so `bun run check` doesn't run them twice.
- `tools/afternoon.oxlintrc.json` loads the strict `effecttsgo/*` preset through `"extends"`. It turns off the unstable and experimental API rules on purpose, with a comment explaining why.
- `package.json` defines `bun run check` as `bun run fmt && bun run lint && bun run typecheck`, The root check also validates the morning site; isolated stages run afternoon-only checks.

### Step 2: Switch to the demo branch

Switch to `demo/lsp-bugs` and inspect the commit that adds the bugs:

```bash
bun run afternoon:stage demo/lsp-bugs
cd .workshops/afternoon/demo-lsp-bugs
bun install
diff -u ../../../apps/workshop/src/server/PresenterTokens.ts apps/workshop/src/server/PresenterTokens.ts
```

That diff is the whole branch. It touches one file and marks each bug with a `// Bug N:` comment.

### Step 3: Plain TypeScript says yes

Run the typechecker on the buggy branch:

```bash
bun run typecheck
```

It passes because all five bugs are valid TypeScript and Effect diagnostics are off in `packages/config-typescript/afternoon.json`. Without the Effect rules, an agent sees nothing wrong.

### Step 4: Effect says no

Now run the linter with the strict Effect rules enabled:

```bash
bun run lint
```

It fails with 7 `effecttsgo(...)` errors in `PresenterTokens.ts`, reporting at least one error per bug. Look for `floating-effect` on line 111, which flags the `revoke` `UPDATE` that never runs.

Running `bun run test` also catches bug 5, with 3 failures across `PresenterTokens.test.ts` and `Telemetry.test.ts`. Lint catches all five in seconds and points straight to the exact line.

### Step 5: Switch the rules off and on

See how one line of config toggles these guardrails, and how the same rules can report through TypeScript instead of Oxlint:

1. Comment out the `"extends"` line in `tools/afternoon.oxlintrc.json` and run `bun run lint`. It passes with no errors, even though the same five bugs are still in the file.
2. Restore the line and run `bun run lint` again. All 7 errors come back.
3. Set `"diagnostics": true` in `packages/config-typescript/afternoon.json` and run `bun run typecheck`. The same Effect rules now report as TypeScript diagnostics, which is also what your editor shows.

Leave `"diagnostics": true` set for Step 6, because the diagnostics CLI reads that setting.

### Step 6: One engine, many outputs

The same engine also ships a standalone CLI. Run it on `PresenterTokens.ts` in all three output formats:

```bash
bun run effect-tsgo diagnostics --file $PWD/apps/workshop/src/server/PresenterTokens.ts --format pretty
bun run effect-tsgo diagnostics --file $PWD/apps/workshop/src/server/PresenterTokens.ts --format json
bun run effect-tsgo diagnostics --file $PWD/apps/workshop/src/server/PresenterTokens.ts --format github-actions
```

`pretty` formats output for humans, `json` gives agents and tools the rule name and exact source span, and `github-actions` produces inline annotations on a pull request.

### Step 7 (optional): Hand it to your agent

If you have time, give your coding agent this prompt: "Run bun run check and fix what it reports." Watch it work through the diagnostics until the checks pass.

## Clean up

Revert your config edits and any agent fixes, then switch back to `main` before Exercise 1:

```bash
# Keep the isolated stage and any work in it; no reset is needed.
cd ../../..  # return to the original monorepo root
```

## Questions to take into Lecture 2

1. Which of the five bugs would you have caught in code review? Which would an agent have caught without the lint rules?
2. Which rules in your own codebase live only as prose in a markdown file? Could any of them move into a type or a lint rule?
