import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs"
import { basename, dirname, join, resolve } from "node:path"
import { fileURLToPath } from "node:url"

const root = fileURLToPath(new URL("..", import.meta.url))
const stages = join(root, "workshops/afternoon/stages")
export const stageNames = readdirSync(stages).filter((name) => name.endsWith(".json"))
  .map((name) => JSON.parse(readFileSync(join(stages, name), "utf8")).branch).sort()

const excluded = new Set(["node_modules", "dist", "build", ".alchemy", ".astro", ".turbo", ".cache", ".git"])
const copyFilter = (path) => {
  const name = basename(path)
  return !excluded.has(name) && !name.endsWith(".tsbuildinfo") &&
    ![".check-", ".lint-", ".emit-"].some((prefix) => name.startsWith(prefix)) &&
    !(name === ".env" || (name.startsWith(".env.") && name !== ".env.example"))
}

export function createStage(name, destination) {
  if (!stageNames.includes(name)) throw new Error(`Unknown stage: ${name}. Use --list.`)
  const snapshot = JSON.parse(readFileSync(join(stages, `${name.replaceAll("/", "-")}.json`), "utf8"))
  mkdirSync(dirname(destination), { recursive: true })
  // Never reset an existing stage: it may contain a participant's solution or SQLite state.
  mkdirSync(destination)
  for (const path of ["apps/workshop", "apps/slides-afternoon", "packages/domain", "packages/slidev-addon", "packages/config-typescript", "telemetry", "docs"]) {
    cpSync(join(root, path), join(destination, path), { recursive: true, filter: copyFilter })
  }
  for (const path of ["turbo.json", "tools/config/dprint.json", "bunfig.toml", "flake.nix", "flake.lock", ".envrc", ".gitignore", ".gcx.yaml", ".mcp.json", "workshops/afternoon/README.md", "tools/afternoon.oxlintrc.json", "tools/afternoon-lint.mjs", "tools/stack-chains.mjs"]) {
    const target = join(destination, path)
    mkdirSync(dirname(target), { recursive: true })
    cpSync(join(root, path), target)
  }
  for (const [path, contents] of Object.entries(snapshot.files)) {
    if ((!path.startsWith("apps/workshop/") && !path.startsWith("packages/domain/")) || path.includes("\\") || path.split("/").includes("..")) {
      throw new Error(`Invalid stage path: ${path}`)
    }
    const target = join(destination, path)
    if (contents === null) rmSync(target, { force: true })
    else {
      mkdirSync(dirname(target), { recursive: true })
      writeFileSync(target, contents)
    }
  }
  const pkg = JSON.parse(readFileSync(join(root, "package.json"), "utf8"))
  const scripts = {
    dev: "turbo run dev dev:devtools",
    "dev:afternoon": "turbo run dev dev:devtools",
    "dev:slides": pkg.scripts["dev:slides"],
    build: "turbo run build",
    test: "turbo run test",
    check: "bun run fmt && bun run lint && bun run typecheck",
    typecheck: pkg.scripts["type-check:afternoon"],
    "type-check": pkg.scripts["type-check:afternoon"],
    lint: pkg.scripts["lint:afternoon"],
    "lint:fix": `${pkg.scripts["lint:afternoon"]} --fix`,
    fmt: pkg.scripts["format:afternoon:check"],
    "fmt:fix": pkg.scripts["format:afternoon"],
    seed: pkg.scripts.seed,
    prepare: pkg.scripts.prepare
  }
  if (existsSync(join(destination, "apps/workshop/scripts/timed-poll.ts"))) {
    const appPath = join(destination, "apps/workshop/package.json")
    const app = JSON.parse(readFileSync(appPath, "utf8"))
    app.scripts["timed-poll"] = "node scripts/timed-poll.ts"
    writeFileSync(appPath, JSON.stringify(app, null, 2) + "\n")
    scripts["timed-poll"] = "bun run --filter @workshop/app timed-poll"
  }
  writeFileSync(join(destination, "package.json"), JSON.stringify({
    name: `afternoon-${name.replaceAll("/", "-")}`,
    private: true,
    type: "module",
    packageManager: pkg.packageManager,
    engines: pkg.engines,
    overrides: pkg.overrides,
    trustedDependencies: pkg.trustedDependencies,
    workspaces: ["apps/*", "packages/*"],
    devDependencies: pkg.devDependencies,
    scripts
  }, null, 2) + "\n")
  const turboPath = join(destination, "turbo.json")
  const turbo = JSON.parse(readFileSync(turboPath, "utf8"))
  for (const key of Object.keys(turbo.tasks)) if (key.startsWith("@workshop/slides-morning#")) delete turbo.tasks[key]
  // Turbo cannot reliably hash edits beneath the ancestor's Git-ignored .workshops directory.
  for (const task of Object.values(turbo.tasks)) task.cache = false
  writeFileSync(turboPath, JSON.stringify(turbo, null, 2) + "\n")
  writeFileSync(join(destination, "README.md"), `# ${name}\n\nUpstream commit: ${snapshot.commit}\n\nThis is an isolated, editable Bun workspace. From this folder:\n\n\`\`\`sh\nbun install\nbun run check\nbun run test\nTELEMETRY=off bun run dev\n\`\`\`\n\nSee docs/workshops/afternoon/ for the handouts. Create other stages from the original monorepo root; this folder is never overwritten.\n`)
  writeFileSync(join(destination, "AGENTS.md"), `# Afternoon stage: ${name}\n\nRun bun run check and bun run test from this folder. Starter failures and TODO tests are intentional; follow docs/workshops/afternoon/exercises/ and do not weaken checks to hide them.\n\nBefore writing Effect code read docs/reference/effect/LLMS.md and docs/agents/effect-guidance.md; read docs/architecture/web-app.md before changing UI code. Installed dependency source is under node_modules.\n\nThis is an isolated stage, not the original monorepo. Do not switch or reset Git branches to advance exercises. Create other stages from the original root, and never overwrite another participant workspace. No deployment is part of validation.\n`)
  return destination
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [name] = process.argv.slice(2)
  if (!name || name === "--list") console.log(stageNames.join("\n"))
  else {
    try {
      const destination = createStage(name, join(root, ".workshops/afternoon", name.replaceAll("/", "-")))
      console.log(`Created ${name}.\n\ncd ${destination}\nbun install\nbun run check\nbun run test`)
    } catch (error) {
      console.error(error.message)
      process.exitCode = 1
    }
  }
}
