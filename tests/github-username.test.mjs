import assert from "node:assert/strict"
import { execFileSync } from "node:child_process"
import { readFileSync } from "node:fs"
import path from "node:path"
import test from "node:test"
import { fileURLToPath } from "node:url"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")

// The project's GitHub account was renamed, and someone else can hold the old
// name. A link to it works only while GitHub redirects it, and an install
// command that uses it could one day fetch another account's code.
const OLD_LINK = /(?:github|githubusercontent)\.com\/(?:repos\/)?Ashutoshx7\b|\bAshutoshx7\/Ven/i

test("no file links to the project's old GitHub username", () => {
  const files = execFileSync("git", ["ls-files", "-z"], { cwd: root, encoding: "utf8" })
    .split("\0")
    .filter((file) => /\.(?:[cm]?[jt]sx?|json|mdx?)$/.test(file))
    .filter((file) => file !== "tests/github-username.test.mjs")

  assert.ok(files.length > 0)
  const stale = files.filter((file) => OLD_LINK.test(readFileSync(path.join(root, file), "utf8")))
  assert.deepEqual(stale, [])
})

test("the site and the registry name the same repository", () => {
  const github = readFileSync(path.join(root, "src/lib/github.ts"), "utf8")
  const registry = readFileSync(path.join(root, "src/lib/registry.ts"), "utf8")
  const repo = github.match(/GITHUB_REPO = '([^']+)'/)?.[1]

  assert.ok(repo)
  assert.ok(registry.includes(`https://raw.githubusercontent.com/${repo}/main/public/r`))
})
