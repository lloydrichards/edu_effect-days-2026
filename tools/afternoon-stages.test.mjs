import assert from "node:assert/strict"
import { spawnSync } from "node:child_process"
import { randomUUID } from "node:crypto"
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, symlinkSync, writeFileSync } from "node:fs"
import { createRequire } from "node:module"
import { tmpdir } from "node:os"
import { dirname, join } from "node:path"
import { test } from "node:test"
import { fileURLToPath } from "node:url"
import { createStage, stageNames } from "./afternoon-stages.mjs"
import { bundle, TOP, ZIP_NAME } from "../apps/slides-morning/scripts/bundle.mjs"

const root = fileURLToPath(new URL("..", import.meta.url))
const { unzipSync } = createRequire(new URL("../apps/slides-morning/package.json", import.meta.url))("fflate")

test("all nine stages are isolated, runnable snapshots and never overwrite a solution", () => {
  assert.equal(stageNames.length, 9)
  const scratch = mkdtempSync(join(tmpdir(), "afternoon-stages-test-"))
  const secretName = `.env.stage-self-check-${randomUUID()}`
  const secret = join(root, "apps/workshop", secretName)
  const baseline = readFileSync(join(root, "apps/workshop/src/server/Api.ts"), "utf8")
  writeFileSync(secret, "TEST_SENTINEL=not-for-copying\n", { flag: "wx" })
  try {
    assert.throws(() => createStage("../main", join(scratch, "invalid")), /Unknown stage/)
    assert.equal(existsSync(join(scratch, "invalid")), false)
    for (const name of stageNames) {
      const destination = join(scratch, name.replaceAll("/", "-"))
      createStage(name, destination)
      const snapshot = JSON.parse(readFileSync(join(root, "workshops/afternoon/stages", `${name.replaceAll("/", "-")}.json`), "utf8"))
      for (const [path, contents] of Object.entries(snapshot.files)) {
        if (contents === null) assert.equal(existsSync(join(destination, path)), false)
        else assert.equal(readFileSync(join(destination, path), "utf8"), contents)
      }
      const app = JSON.parse(readFileSync(join(destination, "apps/workshop/package.json"), "utf8"))
      assert.equal(app.dependencies["@workshop/domain"], "workspace:*")
      assert.equal(app.dependencies.effect, "4.2.0")
      assert.equal(existsSync(join(destination, "tools/config/dprint.json")), true)
      assert.equal(existsSync(join(destination, "tsconfig.afternoon.json")), false)
      assert.equal(existsSync(join(destination, "dprint.afternoon.json")), false)
      const manifest = JSON.parse(readFileSync(join(destination, "package.json"), "utf8"))
      assert.match(manifest.scripts.typecheck, /^turbo run type-check /)
      const turbo = JSON.parse(readFileSync(join(destination, "turbo.json"), "utf8"))
      assert.ok(Object.values(turbo.tasks).every((task) => task.cache === false))
      assert.equal(Boolean(app.scripts["timed-poll"]), name.startsWith("exercise/") && !name.startsWith("exercise/1-"))
      assert.equal(existsSync(join(destination, "apps/workshop", secretName)), false)
      assert.equal(existsSync(join(destination, "apps/workshop/.env.example")), true)
      assert.equal(existsSync(join(destination, "apps/workshop/node_modules")), false)
      assert.equal(existsSync(join(destination, "apps/workshop/.alchemy")), false)
      const marker = join(destination, "my-solution.txt")
      writeFileSync(marker, "keep my work")
      assert.throws(() => createStage(name, destination), /EEXIST/)
      assert.equal(readFileSync(marker, "utf8"), "keep my work")
    }
    assert.equal(readdirSync(scratch).length, 9)
    const starter = join(scratch, "exercise-1-timed-poll")
    symlinkSync(join(root, "node_modules"), join(starter, "node_modules"), "junction")
    const lint = spawnSync(process.execPath, [join(starter, "tools/afternoon-lint.mjs")], { encoding: "utf8", timeout: 30_000 })
    assert.equal(lint.status, 1)
    assert.match(`${lint.stdout}${lint.stderr}`, /PollTimer\.test\.ts.*"layer" not found/)
    assert.equal(readFileSync(join(root, "apps/workshop/src/server/Api.ts"), "utf8"), baseline)
  } finally {
    rmSync(secret)
    rmSync(scratch, { recursive: true, force: true })
  }
})

test("the offline archive contains both sessions and stages, never secrets, builds or runtime state", async () => {
  const suffix = randomUUID()
  const app = join(root, "apps/workshop")
  const files = [join(app, `.env.archive-test-${suffix}`), join(app, "dist", `archive-test-${suffix}`), join(app, ".alchemy", `archive-test-${suffix}`)]
  try {
    for (const path of files) {
      mkdirSync(dirname(path), { recursive: true })
      writeFileSync(path, "PRIVATE_SENTINEL", { flag: "wx" })
    }
    await bundle({ quiet: true })
    const archive = unzipSync(readFileSync(join(root, "apps/slides-morning/public/downloads", ZIP_NAME)))
    const names = Object.keys(archive)
    for (const path of ["AGENTS.md", "bun.lock", "flake.nix", ".mcp.json", "tools/afternoon-lint.mjs", "tools/config/dprint.json", "apps/slides-morning/package.json", "apps/slides-afternoon/package.json", "apps/workshop/.env.example", "packages/domain/src/Api.ts"]) {
      assert.ok(archive[`${TOP}/${path}`], path)
    }
    assert.equal(Boolean(archive[`${TOP}/tsconfig.afternoon.json`]), false)
    assert.equal(Boolean(archive[`${TOP}/dprint.afternoon.json`]), false)
    assert.equal(names.filter((name) => name.startsWith(`${TOP}/workshops/afternoon/stages/`) && name.endsWith(".json")).length, 9)
    assert.equal(names.some((name) => name.includes(suffix)), false)
    assert.equal(names.some((name) => name.split("/").some((part) => ["node_modules", "dist", ".alchemy", ".workshops"].includes(part))), false)
  } finally {
    for (const path of files) rmSync(path, { force: true })
  }
})
