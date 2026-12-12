export type PackageManager = "npm" | "pnpm" | "bun" | "yarn";

export interface ComponentEntry {
  name: string;
  slug: string;
  componentName: string;
  category: string;
  description: string;
  isNew: boolean;
  inCatalog: boolean;
  registryDependencies: string[];
  dependencies: string | null;
  includeUtils: boolean | null;
  manualNotes: string[] | null;
  usageCode: string | null;
  props: unknown[] | null;
  additionalPropSections: unknown[] | null;
}

export interface IconEntry {
  /** React component name, e.g. TrashIcon. */
  name: string;
  /** Registry install name, e.g. icon-trash. */
  registryName: string;
  category: string;
  description: string;
  keywords: string;
  /** The prop that changes the pose, or null for icons that only move on hover. */
  prop: string | null;
  states: string[] | null;
  movesOnHover: boolean;
  usageCode: string;
}

export interface RegistryEntry {
  name: string;
  type: string;
  dependencies: string[];
  inCatalog: boolean;
  slug: string | null;
  category: string | null;
  description: string | null;
}

export interface ComponentIndex {
  registryBaseUrl: string;
  categories: { name: string; count: number }[];
  components: ComponentEntry[];
  icons: IconEntry[];
  registry: RegistryEntry[];
  lookups: {
    bySlug: Record<string, string>;
    byComponentName: Record<string, string>;
  };
}
