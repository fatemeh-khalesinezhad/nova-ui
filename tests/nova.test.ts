import test from 'node:test';
import assert from 'node:assert/strict';

import { CATEGORIES, COMPONENTS, getCategoryCounts, getComponentById } from '../js/catalog.js';
import { searchComponents } from '../js/search.js';
import { filterAndSortComponents, extractFacetOptions } from '../js/filters.js';
import { createStorage } from '../js/storage.js';
import { createFavoritesStore } from '../js/favorites.js';
import { createCollectionsStore } from '../js/collections.js';
import { parseRoute } from '../js/router.js';
import {
  buildPreviewDocument,
  composeCustomizedCss,
  validateJavaScriptSyntax,
} from '../js/preview-manager.js';

function createMemoryBackend(): Storage {
  const map = new Map<string, string>();
  return {
    get length() {
      return map.size;
    },
    clear() {
      map.clear();
    },
    key(index: number) {
      return [...map.keys()][index] ?? null;
    },
    getItem(k: string) {
      return map.has(k) ? map.get(k)! : null;
    },
    setItem(k: string, v: string) {
      map.set(k, String(v));
    },
    removeItem(k: string) {
      map.delete(k);
    },
  };
}

test('catalog registers 100+ unique, valid, non-empty components across all 10 categories', () => {
  assert.ok(COMPONENTS.length >= 100, `Expected at least 100 components, got ${COMPONENTS.length}`);
  assert.equal(CATEGORIES.length, 10);

  const ids = new Set<string>();
  const counts = getCategoryCounts() as Record<string, number>;

  for (const cat of CATEGORIES) {
    assert.ok(counts[cat.id] > 0, `Category "${cat.id}" must not be empty`);
  }

  for (const comp of COMPONENTS) {
    assert.ok(comp.id && !ids.has(comp.id), `Duplicate or missing id: ${comp.id}`);
    ids.add(comp.id);
    assert.ok(comp.name.trim().length > 0, `Missing name on ${comp.id}`);
    assert.ok(comp.description.trim().length > 0, `Missing description on ${comp.id}`);
    assert.ok(comp.html.trim().length > 0, `Missing HTML on ${comp.id}`);
    assert.ok(comp.css.trim().length > 0, `Missing CSS on ${comp.id}`);
    assert.ok(Array.isArray(comp.tags) && comp.tags.length > 0, `Missing tags on ${comp.id}`);
    assert.ok(Array.isArray(comp.technologies) && comp.technologies.length > 0, `Missing technologies on ${comp.id}`);

    const jsCheck = validateJavaScriptSyntax(comp.js || '');
    assert.equal(jsCheck.valid, true, `Invalid JS syntax in component "${comp.id}": ${jsCheck.error}`);
  }
});

test('search and multi-facet filters match across name, technology, complexity, and sort modes', () => {
  const cubeHits = searchComponents(COMPONENTS, 'cube') as Array<{ id: string }>;
  assert.ok(cubeHits.some((c) => c.id === 'interactive-3d-cube'));

  const canvas3d = filterAndSortComponents(COMPONENTS, {
    category: '3d',
    technology: 'Canvas',
  }) as Array<{ id: string; category: string }>;
  assert.ok(canvas3d.some((c) => c.id === 'rotating-3d-sphere'));
  assert.ok(canvas3d.every((c) => c.category === '3d'));

  const alpha = filterAndSortComponents(COMPONENTS, { sort: 'alpha' }) as Array<{ name: string }>;
  assert.ok(alpha[0].name.localeCompare(alpha[1].name) <= 0);

  const favSorted = filterAndSortComponents(COMPONENTS, {
    sort: 'favorites',
    favorites: ['webgl-shader-plasma'],
  }) as Array<{ id: string }>;
  assert.equal(favSorted[0].id, 'webgl-shader-plasma');

  const facets = extractFacetOptions(COMPONENTS);
  assert.ok(facets.technologies.includes('Canvas'));
  assert.ok(facets.tags.length > 10);
});

test('storage recovers safely from corrupted JSON and persists favorites, history, and collections', () => {
  const backend = createMemoryBackend();
  backend.setItem('nova_ui_v1:favorites', '{corrupted-json');
  backend.setItem('nova_ui_v1:collections', 'not-an-array');

  const store = createStorage(backend);
  const favs = createFavoritesStore(store);
  const cols = createCollectionsStore(store);

  assert.deepEqual(favs.getFavorites(), []);
  assert.deepEqual(cols.getAll(), []);

  favs.toggleFavorite('gradient-button');
  assert.equal(favs.isFavorite('gradient-button'), true);
  favs.recordView('interactive-3d-cube');
  assert.deepEqual(favs.getRecent(), ['interactive-3d-cube']);

  const created = cols.createCollection('Client Launch') as { collection?: { id: string; name: string }; error?: string };
  assert.ok(created.collection);
  const dup = cols.createCollection('client launch') as { error?: string };
  assert.ok(dup.error);

  cols.addComponent(created.collection.id, 'interactive-3d-cube');
  assert.equal(cols.getCollectionsForComponent('interactive-3d-cube').length, 1);

  const renamed = cols.renameCollection(created.collection.id, 'Client Kit') as { collection?: { name: string } };
  assert.equal(renamed.collection?.name, 'Client Kit');

  cols.removeComponent(created.collection.id, 'interactive-3d-cube');
  assert.equal(cols.getCollectionsForComponent('interactive-3d-cube').length, 0);

  cols.deleteCollection(created.collection.id);
  assert.equal(cols.getAll().length, 0);
});

test('router parses all NOVA UI hash routes and fallback not-found cleanly', () => {
  assert.equal(parseRoute('').name, 'dashboard');
  assert.equal(parseRoute('#/explore').name, 'explore');
  assert.deepEqual(parseRoute('#/category/3d').params, { slug: '3d' });
  assert.deepEqual(parseRoute('#/component/interactive-3d-cube').params, { id: 'interactive-3d-cube' });
  assert.deepEqual(parseRoute('#/playground/3d-dice').params, { id: '3d-dice' });
  assert.equal(parseRoute('#/favorites').name, 'favorites');
  assert.equal(parseRoute('#/recent').name, 'recent');
  assert.equal(parseRoute('#/collections').name, 'collections');
  assert.equal(parseRoute('#/settings').name, 'settings');
  assert.equal(parseRoute('#/about').name, 'about');
  assert.equal(parseRoute('#/does-not-exist').name, 'not-found');
});

test('preview manager injects custom tokens, catches syntax errors, and produces standalone HTML', () => {
  const comp = getComponentById('gradient-button')!;
  const customCss = (composeCustomizedCss as unknown as (css: string, custom: Record<string, unknown>) => string)(
    comp.css,
    { primaryColor: '#FF5500', borderRadius: 20 }
  );
  assert.ok(customCss.includes('--nova-primary: #FF5500'));
  assert.ok(customCss.includes('--nova-radius: 20px'));

  const doc = buildPreviewDocument({
    html: comp.html,
    css: comp.css,
    js: comp.js,
    standalone: true,
  });
  assert.ok(doc.startsWith('<!doctype html>'));
  assert.ok(doc.includes('Deploy Build'));

  const badJs = validateJavaScriptSyntax('const x = ;');
  assert.equal(badJs.valid, false);
  assert.ok(badJs.error && badJs.error.length > 0);
});
