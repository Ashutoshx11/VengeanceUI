import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { resolveComponent, resolveIcon, resolveRegistryName } from "./index-data.js";
import { fetchComponentSource, getShadcnAddCommand } from "./registry.js";
import {
  listCategories,
  listRegistry,
  searchComponents,
  searchIcons,
} from "./search.js";
import type { PackageManager } from "./types.js";

const NAME_INPUT =
  "Catalog slug or registry componentName (animated-button), or an icon or logo (TrashIcon, icon-trash, logo-github)";

function text(data: unknown) {
  return {
    content: [
      {
        type: "text" as const,
        text:
          typeof data === "string" ? data : JSON.stringify(data, null, 2),
      },
    ],
  };
}

/**
 * Tool input without its exact type: inferring it through the SDK's types
 * recurses too deeply for TypeScript. Each handler types its own arguments.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function input(fields: Record<string, z.ZodTypeAny>): any {
  return fields;
}

function errorText(message: string) {
  return {
    content: [{ type: "text" as const, text: message }],
    isError: true as const,
  };
}

export function registerTools(server: McpServer) {
  server.tool(
    "list_categories",
    "List VengeanceUI marketing catalog categories and component counts.",
    async () => text(listCategories()),
  );

  server.tool(
    "search_components",
    "Search VengeanceUI catalog components by name, slug, description, or category.",
    input({
      query: z
        .string()
        .describe("Search text (name, slug, description, category)"),
      category: z
        .string()
        .optional()
        .describe("Optional exact category name filter"),
    }),
    async ({ query, category }: { query: string; category?: string }) => {
      const results = searchComponents(query, category).map((c) => ({
        name: c.name,
        slug: c.slug,
        componentName: c.componentName,
        category: c.category,
        description: c.description,
        isNew: c.isNew,
      }));
      return text({ count: results.length, results });
    },
  );

  server.tool(
    "search_icons",
    "Search VengeanceUI animated icons and brand logos by name, keyword, or category. An empty query lists them all.",
    input({
      query: z
        .string()
        .describe("What the icon shows or means (trash, loading, github)"),
      category: z
        .string()
        .optional()
        .describe(
          "Optional: Interface, Actions, Status, Developer, Commerce, Social, Media, or Logos",
        ),
    }),
    async ({ query, category }: { query: string; category?: string }) => {
      const results = searchIcons(query, category).map((icon) => ({
        name: icon.name,
        registryName: icon.registryName,
        category: icon.category,
        description: icon.description,
        states: icon.states,
        movesOnHover: icon.movesOnHover,
      }));
      return text({ count: results.length, results });
    },
  );

  server.tool(
    "get_component",
    "Get full docs for a component by slug or registry componentName (e.g. my-animated-button or animated-button), or for an icon by name (TrashIcon or icon-trash).",
    input({
      name: z
        .string()
        .describe(NAME_INPUT),
    }),
    async ({ name }: { name: string }) => {
      const component = resolveComponent(name) ?? resolveIcon(name);
      if (!component) {
        return errorText(
          `Component not found in catalog: ${name}. Try search_components, search_icons or list_registry.`,
        );
      }
      return text(component);
    },
  );

  server.tool(
    "get_install_command",
    "Return the shadcn CLI add command for a VengeanceUI component, icon or logo.",
    input({
      name: z
        .string()
        .describe(NAME_INPUT),
      packageManager: z
        .enum(["npm", "pnpm", "bun", "yarn"])
        .optional()
        .describe("Package manager (default npm)"),
    }),
    async ({ name, packageManager }: { name: string; packageManager?: "npm" | "pnpm" | "bun" | "yarn" }) => {
      const componentName = resolveRegistryName(name);
      if (!componentName) {
        return errorText(`Unknown component or registry item: ${name}`);
      }
      const pm = (packageManager ?? "npm") as PackageManager;
      const command = getShadcnAddCommand(componentName, pm);
      return text({
        componentName,
        packageManager: pm,
        command,
      });
    },
  );

  server.tool(
    "get_component_source",
    "Fetch the live registry JSON for a component or icon, including its source files.",
    input({
      name: z
        .string()
        .describe(NAME_INPUT),
    }),
    async ({ name }: { name: string }) => {
      const componentName = resolveRegistryName(name);
      if (!componentName) {
        return errorText(`Unknown component or registry item: ${name}`);
      }
      try {
        const source = await fetchComponentSource(componentName);
        return text(source);
      } catch (err) {
        return errorText(
          err instanceof Error ? err.message : String(err),
        );
      }
    },
  );

  server.tool(
    "list_registry",
    "List all shadcn registry entry names (includes blocks not in the marketing catalog).",
    async () => text({ count: listRegistry().length, items: listRegistry() }),
  );
}
