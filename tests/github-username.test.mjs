import assert from "node:assert/strict"
import { spawnSync } from "node:child_process"
import { readFileSync } from "node:fs"
import path from "node:path"
import test from "node:test"
import { fileURLToPath } from "node:url"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")

// The project's GitHub account was renamed, and someone else can hold the old
// name. A link to it works only while GitHub redirects it, and an install
// command that uses it could one day fetch another account's code.
const OLD_LINK =
  "(github|githubusercontent)\\.com/(repos/)?Ashutoshx7($|[^0-9A-Za-z-])|Ashutoshx7/Ven"

test("no file links to the project's old GitHub username", () => {
  // Every tracked text file, whatever its extension. git grep exits with 1 when
  // nothing matches, and with more than 1 when the search itself fails.
  const search = spawnSync(
    "git",
    ["grep", "-IliE", OLD_LINK, "--", ".", ":!tests/github-username.test.mjs"],
    { cwd: root, encoding: "utf8" }
  )

  assert.equal(search.stdout, "")
  assert.equal(search.status, 1, search.stderr)
})

test("the site and the registry name the same repository", () => {
  const github = readFileSync(path.join(root, "src/lib/github.ts"), "utf8")
  const registry = readFileSync(path.join(root, "src/lib/registry.ts"), "utf8")
  const repo = github.match(/GITHUB_REPO = ["'`]([^"'`]+)["'`]/)?.[1]

  assert.ok(repo)
  assert.ok(registry.includes(`https://raw.githubusercontent.com/${repo}/main/public/r`))
})
