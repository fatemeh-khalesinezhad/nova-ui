/**
 * Instant multi-field search engine for NOVA UI components.
 * Scores matches across component name, tags, category, technologies, and description.
 */
export function normalizeQuery(query) {
  return String(query || '').trim().toLowerCase();
}

export function scoreComponentMatch(component, query) {
  const q = normalizeQuery(query);
  if (!q) return 1;

  const tokens = q.split(/\s+/).filter(Boolean);
  const name = (component.name || '').toLowerCase();
  const desc = (component.description || '').toLowerCase();
  const category = (component.category || '').toLowerCase();
  const tags = (component.tags || []).map((t) => String(t).toLowerCase());
  const techs = (component.technologies || []).map((t) => String(t).toLowerCase());
  const id = (component.id || '').toLowerCase();

  let score = 0;

  for (const token of tokens) {
    let tokenMatched = false;

    if (name === token) {
      score += 120;
      tokenMatched = true;
    } else if (name.startsWith(token)) {
      score += 80;
      tokenMatched = true;
    } else if (name.includes(token)) {
      score += 55;
      tokenMatched = true;
    }

    if (id.includes(token)) {
      score += 30;
      tokenMatched = true;
    }

    if (tags.some((t) => t === token)) {
      score += 45;
      tokenMatched = true;
    } else if (tags.some((t) => t.includes(token))) {
      score += 28;
      tokenMatched = true;
    }

    if (techs.some((t) => t.includes(token))) {
      score += 30;
      tokenMatched = true;
    }

    if (category.includes(token)) {
      score += 22;
      tokenMatched = true;
    }

    if (desc.includes(token)) {
      score += 14;
      tokenMatched = true;
    }

    if (!tokenMatched) {
      return 0;
    }
  }

  return score;
}

export function searchComponents(components, query) {
  const q = normalizeQuery(query);
  if (!q) return [...components];

  return components
    .map((component) => ({ component, score: scoreComponentMatch(component, q) }))
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score || a.component.name.localeCompare(b.component.name))
    .map((entry) => entry.component);
}
