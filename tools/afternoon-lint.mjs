import { spawnSync } from "node:child_process"
import { readdirSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"

const root = fileURLToPath(new URL("..", import.meta.url))
const excluded = new Set(["node_modules", "dist", "build", "coverage", ".alchemy", ".turbo", ".cache", ".git"])
function sources(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name)
    if (entry.isDirectory()) return excluded.has(entry.name) ? [] : sources(path)
    return entry.isFile() && /\.[cm]?[jt]sx?$/.test(entry.name) ? [path] : []
  })
}

// Explicit files keep lint active inside .workshops/, despite its ancestor Git ignore rule.
const files = ["apps/workshop", "packages/domain", "packages/slidev-addon"].flatMap((path) => sources(join(root, path)))
const cli = join(dirname(fileURLToPath(import.meta.resolve("@effect/tsgo/package.json"))), "dist/effect-tsgo.cjs")
const result = spawnSync(process.execPath, [cli, "--tsrs-lint", "oxlint", "--type-aware", "--disable-nested-config", "-c", "tools/afternoon.oxlintrc.json", ...files, ...process.argv.slice(2)], { cwd: root, stdio: "inherit" })
if (result.error) console.error(result.error.message)
process.exitCode = result.status ?? 1
