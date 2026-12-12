import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const root = fileURLToPath(new URL("../", import.meta.url));
const read = (file) => readFile(path.join(root, file), "utf8");
// Windows checkouts may convert the source to CRLF; the published payload is always LF.
const lf = (text) => text.replace(/\r\n/g, "\n");
// TypeScript asks for files with forward slashes on every platform.
const slash = (name) => name.replace(/\\/g, "/");

const aggregate = JSON.parse(await read("public/r/registry.json"));
const files = (await readdir(path.join(root, "src/components/icons"))).filter((file) => file.endsWith(".tsx")).sort();
// copy-icon.tsx is published as icon-copy and github-logo.tsx as logo-github; icon-swap.tsx keeps its name.
const icons = await Promise.all(files.map(async (file) => {
  const name = file.slice(0, -4).replace(/^(.+)-(icon|logo)$/, "$2-$1");
  return { file, name, item: JSON.parse(await read(`public/r/${name}.json`)) };
}));

for (const { file, name, item } of icons) {
  test(`${name} publishes its current source and is discoverable`, async () => {
    assert.equal(item.name, name);
    assert.equal(item.type, "registry:ui");
    assert.equal(item.files.length, 1);
    assert.equal(item.files[0].target, `components/icons/${file}`);
    assert.equal(lf(item.files[0].content), lf(await read(`src/components/icons/${file}`)));
    const entry = aggregate.find((candidate) => candidate.name === name);
    assert.ok(entry, `${name} must be in the aggregate registry`);
    assert.deepEqual(entry.files, [`public/r/${name}.json`]);
    assert.deepEqual(entry.dependencies, item.dependencies);
  });

  test(`${name} needs only React and cn, and works in server components`, () => {
    const { content } = item.files[0];
    const source = ts.createSourceFile(file, content, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
    const imports = source.statements.filter(ts.isImportDeclaration).map((node) => node.moduleSpecifier.text);
    assert.deepEqual(imports, ["react", "@/lib/utils"]);
    // cn from @/lib/utils needs these two in the consumer project.
    assert.deepEqual(item.dependencies, ["clsx", "tailwind-merge"]);
    assert.doesNotMatch(content, /["']use client["']|\buse[A-Z]\w*\(/);
  });

  test(`${name} gives every calculated dash offset a unit`, () => {
    // Firefox drops a stroke-dashoffset whose calc() has no unit, so the line would never move there.
    for (const [value] of item.files[0].content.matchAll(/strokeDashoffset: ["`]calc\(.*\)["`]/g)) {
      assert.match(value, /px/, value);
    }
  });
}

const isLogo = (file) => file.endsWith("-logo.tsx");
for (const [name, members] of [["icons", files.filter((file) => !isLogo(file))], ["logos", files.filter(isLogo)]]) {
  test(`the ${name} bundle holds all its files`, async () => {
    const bundle = JSON.parse(await read(`public/r/${name}.json`));
    assert.deepEqual(bundle.files.map((file) => file.target), members.map((file) => `components/icons/${file}`));
    for (const [index, file] of members.entries()) {
      assert.equal(lf(bundle.files[index].content), lf(await read(`src/components/icons/${file}`)));
    }
    assert.ok(aggregate.some((item) => item.name === name), `${name} must be in the aggregate registry`);
  });
}

test("the icons page lists every icon with its real states", async () => {
  const { outputText } = ts.transpileModule(await read("src/lib/icons-catalog.ts"), {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
  });
  const { ICONS, iconRegistryName } = await import(`data:text/javascript,${encodeURIComponent(outputText)}`);
  assert.deepEqual(
    ICONS.map(iconRegistryName).sort(),
    icons.map(({ name }) => name).filter((name) => name !== "icon-swap").sort(),
  );
  for (const icon of ICONS) {
    const { content } = icons.find(({ name }) => name === iconRegistryName(icon)).item.files[0];
    assert.ok(content.includes(`export function ${icon.componentName}(`), icon.componentName);
    assert.equal(Boolean(icon.movesOnHover), /^  active\?: boolean;$/m.test(content), `${icon.slug} movesOnHover`);
    if (!icon.prop) continue;
    const union = content.match(new RegExp(`^  ${icon.prop}\\?: (.+);$`, "m"))[1];
    assert.deepEqual(union.split(" | ").sort(), icon.states.map((state) => `"${state}"`).sort(), icon.slug);
    assert.ok(content.includes(`{ ${icon.prop} = "${icon.states[0]}",`), `${icon.slug} must list its default first`);
  }
});

test("installable icons typecheck as standalone consumer components", () => {
  const sources = new Map(icons.map(({ item }) =>
    [slash(path.join(root, ".registry-typecheck", item.files[0].target)), item.files[0].content]));
  const config = ts.readConfigFile(path.join(root, "tsconfig.json"), ts.sys.readFile);
  assert.equal(config.error, undefined);
  const parsed = ts.parseJsonConfigFileContent(config.config, ts.sys, root);
  assert.deepEqual(parsed.errors, []);
  // Keep the @/* alias: consumers resolve cn from @/lib/utils like any shadcn project.
  const options = { ...parsed.options, noEmit: true, incremental: false };
  const host = ts.createCompilerHost(options);
  const { fileExists, readFile: readSource, getSourceFile } = host;
  host.fileExists = (name) => sources.has(slash(name)) || fileExists(name);
  host.readFile = (name) => sources.get(slash(name)) ?? readSource(name);
  host.getSourceFile = (name, languageVersion, ...rest) => sources.has(slash(name))
    ? ts.createSourceFile(name, sources.get(slash(name)), languageVersion, true)
    : getSourceFile(name, languageVersion, ...rest);
  const program = ts.createProgram([...sources.keys()], options, host);
  const errors = ts.getPreEmitDiagnostics(program).map((diagnostic) => ({
    file: diagnostic.file?.fileName,
    code: diagnostic.code,
    message: ts.flattenDiagnosticMessageText(diagnostic.messageText, " "),
  }));
  assert.deepEqual(errors, []);
});
