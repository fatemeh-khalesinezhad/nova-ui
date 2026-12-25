import { storage as defaultStorage } from './storage.js';

function isValidCollection(entry) {
  return (
    entry &&
    typeof entry === 'object' &&
    typeof entry.id === 'string' &&
    typeof entry.name === 'string' &&
    Array.isArray(entry.componentIds)
  );
}

export function createCollectionsStore(store = defaultStorage) {
  function getAll() {
    const list = store.getJSON('collections', [], (v) => Array.isArray(v));
    return list
      .filter(isValidCollection)
      .map((c) => ({
        id: c.id,
        name: c.name.trim() || 'Untitled Collection',
        createdAt: typeof c.createdAt === 'string' ? c.createdAt : new Date().toISOString(),
        componentIds: [...new Set(c.componentIds.filter((id) => typeof id === 'string'))],
      }));
  }

  function save(list) {
    store.setJSON('collections', list);
    return list;
  }

  function createCollection(name) {
    const trimmed = String(name || '').trim();
    if (!trimmed) {
      return { error: 'Collection name is required.' };
    }
    if (trimmed.length > 60) {
      return { error: 'Collection name must be 60 characters or fewer.' };
    }
    const list = getAll();
    if (list.some((c) => c.name.toLowerCase() === trimmed.toLowerCase())) {
      return { error: 'A collection with that name already exists.' };
    }
    const item = {
      id: `col_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
      name: trimmed,
      createdAt: new Date().toISOString(),
      componentIds: [],
    };
    save([item, ...list]);
    return { collection: item };
  }

  function renameCollection(id, newName) {
    const trimmed = String(newName || '').trim();
    if (!trimmed) {
      return { error: 'Collection name cannot be empty.' };
    }
    if (trimmed.length > 60) {
      return { error: 'Collection name must be 60 characters or fewer.' };
    }
    const list = getAll();
    if (list.some((c) => c.id !== id && c.name.toLowerCase() === trimmed.toLowerCase())) {
      return { error: 'Another collection already uses that name.' };
    }
    let updated = null;
    const next = list.map((c) => {
      if (c.id === id) {
        updated = { ...c, name: trimmed };
        return updated;
      }
      return c;
    });
    if (!updated) return { error: 'Collection not found.' };
    save(next);
    return { collection: updated };
  }

  function deleteCollection(id) {
    const next = getAll().filter((c) => c.id !== id);
    save(next);
    return next;
  }

  function addComponent(collectionId, componentId) {
    const next = getAll().map((c) => {
      if (c.id !== collectionId) return c;
      if (c.componentIds.includes(componentId)) return c;
      return { ...c, componentIds: [...c.componentIds, componentId] };
    });
    save(next);
    return next.find((c) => c.id === collectionId) || null;
  }

  function removeComponent(collectionId, componentId) {
    const next = getAll().map((c) => {
      if (c.id !== collectionId) return c;
      return { ...c, componentIds: c.componentIds.filter((id) => id !== componentId) };
    });
    save(next);
    return next.find((c) => c.id === collectionId) || null;
  }

  function getCollectionsForComponent(componentId) {
    return getAll().filter((c) => c.componentIds.includes(componentId));
  }

  return {
    getAll,
    createCollection,
    renameCollection,
    deleteCollection,
    addComponent,
    removeComponent,
    getCollectionsForComponent,
  };
}

export const collectionsStore = createCollectionsStore();
