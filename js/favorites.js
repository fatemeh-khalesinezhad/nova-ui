import { storage as defaultStorage } from './storage.js';

const MAX_RECENT = 24;

export function createFavoritesStore(store = defaultStorage) {
  function getFavorites() {
    const items = store.getJSON('favorites', [], (v) => Array.isArray(v));
    return items.filter((id) => typeof id === 'string' && id.trim().length > 0);
  }

  function isFavorite(id) {
    return getFavorites().includes(id);
  }

  function toggleFavorite(id) {
    const current = getFavorites();
    const exists = current.includes(id);
    const next = exists ? current.filter((item) => item !== id) : [id, ...current];
    store.setJSON('favorites', next);
    return { favorited: !exists, favorites: next };
  }

  function removeFavorite(id) {
    const next = getFavorites().filter((item) => item !== id);
    store.setJSON('favorites', next);
    return next;
  }

  function getRecent() {
    const items = store.getJSON('recent', [], (v) => Array.isArray(v));
    return items.filter((id) => typeof id === 'string' && id.trim().length > 0);
  }

  function recordView(id) {
    if (!id || typeof id !== 'string') return getRecent();
    const current = getRecent().filter((item) => item !== id);
    const next = [id, ...current].slice(0, MAX_RECENT);
    store.setJSON('recent', next);
    return next;
  }

  function clearRecent() {
    store.setJSON('recent', []);
    return [];
  }

  return {
    getFavorites,
    isFavorite,
    toggleFavorite,
    removeFavorite,
    getRecent,
    recordView,
    clearRecent,
  };
}

export const favoritesStore = createFavoritesStore();
