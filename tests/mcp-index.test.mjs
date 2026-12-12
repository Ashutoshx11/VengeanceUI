import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import test from "node:test"

const read = (file) => JSON.parse(readFileSync(new URL(`../${file}`, import.meta.url), "utf8"))

test("the MCP index lists every icon and logo in the registry", () => {
  // Two components that share the prefix but are not icons.
  const others = ["icon-swap", "logo-slider"]
  const published = read("public/r/registry.json")
    .map((item) => item.name)
    .filter((name) => /^(?:icon|logo)-/.test(name) && !others.includes(name))
  const indexed = read("packages/mcp/data/index.json").icons.map((icon) => icon.registryName)

  assert.deepEqual(indexed.sort(), published.sort())
})
