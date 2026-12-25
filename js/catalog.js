import categoriesData from '../data/categories.json';
import { BUTTON_COMPONENTS } from '../components/buttons/index.js';
import { FORM_COMPONENTS } from '../components/forms/index.js';
import { CARD_COMPONENTS } from '../components/cards/index.js';
import { NAVIGATION_COMPONENTS } from '../components/navigation/index.js';
import { ANIMATION_COMPONENTS } from '../components/animations/index.js';
import { THREE_D_COMPONENTS } from '../components/3d/index.js';
import { INTERACTION_COMPONENTS } from '../components/interactions/index.js';
import { LOADER_COMPONENTS } from '../components/loaders/index.js';
import { BACKGROUND_COMPONENTS } from '../components/backgrounds/index.js';
import { EXPERIMENT_COMPONENTS } from '../components/experiments/index.js';

/**
 * Centralized data-driven component registry.
 * Adding a new component to any category module automatically registers it across
 * Dashboard, Explore, Category views, Search, Filters, Detail pages, and Playground.
 */
const RAW_COMPONENTS = [
  ...BUTTON_COMPONENTS,
  ...FORM_COMPONENTS,
  ...CARD_COMPONENTS,
  ...NAVIGATION_COMPONENTS,
  ...ANIMATION_COMPONENTS,
  ...THREE_D_COMPONENTS,
  ...INTERACTION_COMPONENTS,
  ...LOADER_COMPONENTS,
  ...BACKGROUND_COMPONENTS,
  ...EXPERIMENT_COMPONENTS,
];

export const CATEGORIES = categoriesData;

export const COMPONENTS = RAW_COMPONENTS.map((comp, index) => ({
  ...comp,
  order: index + 1,
  responsive: comp.responsive !== false,
  dependencies: comp.dependencies || 'None',
  customizable: true,
  sourceFiles: {
    html: `components/${comp.category}/${comp.id}/index.html`,
    css: `components/${comp.category}/${comp.id}/style.css`,
    js: `components/${comp.category}/${comp.id}/script.js`,
    metadata: `components/${comp.category}/${comp.id}/metadata.json`,
  },
}));

const COMPONENT_MAP = new Map(COMPONENTS.map((c) => [c.id, c]));
const CATEGORY_MAP = new Map(CATEGORIES.map((c) => [c.id, c]));

export function getAllComponents() {
  return COMPONENTS;
}

export function getComponentById(id) {
  return COMPONENT_MAP.get(id) || null;
}

export function getCategoryById(id) {
  return CATEGORY_MAP.get(id) || null;
}

export function getComponentsByCategory(categoryId) {
  return COMPONENTS.filter((c) => c.category === categoryId);
}

export function getFeaturedComponents(limit = 6) {
  const priorityIds = [
    'interactive-3d-cube',
    'gradient-button',
    '3d-tilt-card',
    'reptile-interactive-cursor',
    'glowing-flower-animation',
    'interactive-canvas-waves',
  ];
  const picked = [];
  const seen = new Set();
  for (const id of priorityIds) {
    const item = COMPONENT_MAP.get(id);
    if (item && !seen.has(item.id)) {
      picked.push(item);
      seen.add(item.id);
    }
  }
  for (const comp of COMPONENTS) {
    if (picked.length >= limit) break;
    if (comp.featured && !seen.has(comp.id)) {
      picked.push(comp);
      seen.add(comp.id);
    }
  }
  return picked.slice(0, limit);
}

export function getCategoryCounts() {
  const counts = {};
  for (const cat of CATEGORIES) {
    counts[cat.id] = 0;
  }
  for (const comp of COMPONENTS) {
    counts[comp.category] = (counts[comp.category] || 0) + 1;
  }
  return counts;
}
