import { searchComponents } from './search.js';

/**
 * Pure multi-facet filtering and sorting engine for the NOVA UI catalog.
 */
export function filterAndSortComponents(components, options = {}) {
  const {
    query = '',
    category = 'all',
    technology = 'all',
    tag = 'all',
    complexity = 'all',
    sort = 'newest',
    favorites = [],
  } = options;

  let list = query ? searchComponents(components, query) : [...components];

  if (category && category !== 'all') {
    list = list.filter((c) => c.category === category);
  }

  if (technology && technology !== 'all') {
    const target = technology.toLowerCase();
    list = list.filter((c) => (c.technologies || []).some((t) => t.toLowerCase() === target));
  }

  if (tag && tag !== 'all') {
    const target = tag.toLowerCase();
    list = list.filter((c) => (c.tags || []).some((t) => t.toLowerCase() === target));
  }

  if (complexity && complexity !== 'all') {
    const target = complexity.toLowerCase();
    list = list.filter((c) => (c.complexity || '').toLowerCase() === target);
  }

  const favSet = new Set(favorites);

  if (sort === 'alpha') {
    list.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sort === 'favorites') {
    list.sort((a, b) => {
      const af = favSet.has(a.id) ? 1 : 0;
      const bf = favSet.has(b.id) ? 1 : 0;
      if (af !== bf) return bf - af;
      return a.name.localeCompare(b.name);
    });
  } else if (sort === 'featured') {
    list.sort((a, b) => {
      const af = a.featured ? 1 : 0;
      const bf = b.featured ? 1 : 0;
      if (af !== bf) return bf - af;
      return (b.order || 0) - (a.order || 0);
    });
  } else {
    // 'newest' — preserve reverse registration index when no active search score ordering
    if (!query) {
      list.sort((a, b) => (b.order || 0) - (a.order || 0));
    }
  }

  return list;
}

export function extractFacetOptions(components) {
  const techSet = new Set();
  const tagCounts = new Map();
  const complexities = ['Beginner', 'Intermediate', 'Advanced'];

  for (const c of components) {
    for (const t of c.technologies || []) techSet.add(t);
    for (const tag of c.tags || []) {
      tagCounts.set(tag, (tagCounts.get(tag) || 0) + 1);
    }
  }

  const topTags = [...tagCounts.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, 32)
    .map(([tag]) => tag);

  return {
    technologies: [...techSet].sort((a, b) => a.localeCompare(b)),
    tags: topTags,
    complexities,
  };
}
