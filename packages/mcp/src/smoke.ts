#!/usr/bin/env node
/**
 * Local smoke checks for tool handlers (no stdio).
 * Run: node --import tsx  — or after build: node dist/smoke.js
 */
import {
  resolveComponent,
  resolveIcon,
  resolveRegistryName,
} from "./index-data.js";
import { getShadcnAddCommand, fetchComponentSource } from "./registry.js";
import {
  listCategories,
  searchComponents,
  searchIcons,
  listRegistry,
} from "./search.js";

function assert(cond: unknown, msg: string): asserts cond {
  if (!cond) throw new Error(msg);
}

const categories = listCategories();
assert(categories.length >= 1, "expected categories");

const search = searchComponents("animated button");
assert(
  search.some((c) => c.componentName === "animated-button"),
  "search should find animated-button",
);

const bySlug = resolveComponent("my-animated-button");
const byName = resolveComponent("animated-button");
const byDisplay = resolveComponent("Animated Button");
const byCase = resolveComponent("My-Animated-Button");
assert(bySlug?.componentName === "animated-button", "slug resolve failed");
assert(byName?.slug === "my-animated-button", "name resolve failed");
assert(byDisplay?.componentName === "animated-button", "display resolve failed");
assert(byCase?.componentName === "animated-button", "case resolve failed");
assert(
  bySlug === byName && byName === byDisplay && byDisplay === byCase,
  "resolve paths should return the same entry",
);

const install = getShadcnAddCommand(
  resolveRegistryName("my-animated-button")!,
);
assert(
  resolveRegistryName("ANIMATED-BUTTON") === "animated-button",
  "registry name case resolve failed",
);
assert(
  install ===
    "npx shadcn@latest add https://raw.githubusercontent.com/Ashutoshx11/VengeanceUI/main/public/r/animated-button.json",
  `unexpected install command: ${install}`,
);

assert(listRegistry().length >= 100, "registry list too small");

const firstIcon = (query: string) => searchIcons(query)[0]?.registryName;
assert(firstIcon("trash") === "icon-trash", "icon search by name failed");
assert(firstIcon("animated trash icon") === "icon-trash", "icon filler words failed");
assert(firstIcon("spinner") === "icon-status", "icon search by keyword failed");
assert(firstIcon("copy to clipboard") === "icon-copy", "icon phrase search failed");
assert(firstIcon("dark mode") === "icon-theme", "icon partial match failed");
assert(firstIcon("github logo") === "logo-github", "logo search failed");
assert(firstIcon("x") === "logo-x", "exact icon name should come first");
assert(searchIcons("").length >= 160, "icon list too small");
assert(
  searchIcons("logos").every((icon) => icon.category === "Logos"),
  "logos query should list only logos",
);
assert(searchIcons("no-such-thing").length === 0, "icon search should miss");
assert(searchIcons("🗑️").length === 0, "a query without words should miss");
assert(resolveIcon("TrashIcon") === resolveIcon("icon-trash"), "icon resolve failed");
assert(resolveRegistryName("TrashIcon") === "icon-trash", "icon install name failed");

const source = await fetchComponentSource("animated-button");
assert(source.name === "animated-button", "source name mismatch");
assert(Array.isArray(source.files) && source.files.length > 0, "no source files");

console.log("smoke ok", {
  categories: categories.length,
  searchHits: search.length,
  icons: searchIcons("").length,
  registry: listRegistry().length,
  install,
  sourceFiles: source.files?.length,
});
