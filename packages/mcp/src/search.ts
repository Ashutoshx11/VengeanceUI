import type { ComponentEntry, ComponentIndex, IconEntry } from "./types.js";
import { loadIndex } from "./index-data.js";

function haystack(entry: ComponentEntry): string {
  return [
    entry.name,
    entry.slug,
    entry.componentName,
    entry.category,
    entry.description,
  ]
    .join(" ")
    .toLowerCase();
}

export function listCategories(index: ComponentIndex = loadIndex()) {
  return index.categories;
}

export function searchComponents(
  query: string,
  category?: string,
  index: ComponentIndex = loadIndex(),
): ComponentEntry[] {
  const q = query.trim().toLowerCase();
  const cat = category?.trim().toLowerCase();

  return index.components.filter((entry) => {
    if (cat && entry.category.toLowerCase() !== cat) return false;
    if (!q) return true;
    return haystack(entry).includes(q);
  });
}

/** Words that say what is wanted, not which one. */
const ICON_FILLER = /^(?:an?|the|for|to|of|with|animated|icons?|logos?|brand)$/;

/** How well one word fits an icon: its name, then a keyword, then any text. */
function wordScore(icon: IconEntry, word: string): number {
  if (icon.registryName.split("-").includes(word)) return 5;
  const name = `${icon.name} ${icon.registryName}`.toLowerCase();
  if (word.length > 2 && name.includes(word)) return 4;
  const keywords = icon.keywords.toLowerCase();
  if (keywords.split(/\s+/).includes(word)) return 3;
  return word.length > 2 && `${keywords} ${icon.description.toLowerCase()}`.includes(word) ? 1 : 0;
}

/** Icons that match every word, or those that match the most when none do. Best match first. */
export function searchIcons(
  query: string,
  category?: string,
  index: ComponentIndex = loadIndex(),
): IconEntry[] {
  const cat = category?.trim().toLowerCase();
  const all = query.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
  const wanted = all.filter((word) => !ICON_FILLER.test(word));

  const pool = index.icons.filter(
    (icon) => !cat || icon.category.toLowerCase() === cat,
  );
  if (all.length === 0 && query.trim()) return [];
  if (wanted.length === 0) {
    return all.some((word) => /^(?:logos?|brand)$/.test(word))
      ? pool.filter((icon) => icon.category === "Logos")
      : pool;
  }

  const matches = pool.map((icon) => {
    const scores = wanted.map((word) => wordScore(icon, word));
    return {
      icon,
      hits: scores.filter(Boolean).length,
      score: scores.reduce((sum, score) => sum + score, 0),
    };
  });
  const best = Math.max(0, ...matches.map((match) => match.hits));

  return best === 0
    ? []
    : matches
        .filter((match) => match.hits === best)
        .sort((a, b) => b.score - a.score)
        .map((match) => match.icon);
}

export function listRegistry(index: ComponentIndex = loadIndex()) {
  return index.registry.map((r) => ({
    name: r.name,
    type: r.type,
    dependencies: r.dependencies,
    inCatalog: r.inCatalog,
    slug: r.slug,
    category: r.category,
    description: r.description,
  }));
}
