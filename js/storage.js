/**
 * Safe LocalStorage persistence layer with corruption recovery and testable storage adapter.
 */
const STORAGE_PREFIX = 'nova_ui_v1:';

export const DEFAULT_SETTINGS = Object.freeze({
  reducedMotion: false,
  defaultPreviewBg: 'midnight',
  codeWrap: false,
  sidebarCollapsed: false,
  autoRunPlayground: false,
});

function getDefaultBackend() {
  try {
    if (typeof globalThis !== 'undefined' && globalThis.localStorage) {
      return globalThis.localStorage;
    }
  } catch {
    // Blocked storage in private/sandboxed browser contexts.
  }
  return null;
}

export function createStorage(backend = getDefaultBackend()) {
  const memoryFallback = new Map();

  function readRaw(key) {
    const fullKey = STORAGE_PREFIX + key;
    if (backend) {
      try {
        return backend.getItem(fullKey);
      } catch {
        return memoryFallback.get(fullKey) ?? null;
      }
    }
    return memoryFallback.get(fullKey) ?? null;
  }

  function writeRaw(key, value) {
    const fullKey = STORAGE_PREFIX + key;
    memoryFallback.set(fullKey, value);
    if (backend) {
      try {
        backend.setItem(fullKey, value);
      } catch {
        // Quota exceeded or disabled storage; memory fallback preserves session state.
      }
    }
  }

  function removeRaw(key) {
    const fullKey = STORAGE_PREFIX + key;
    memoryFallback.delete(fullKey);
    if (backend) {
      try {
        backend.removeItem(fullKey);
      } catch {
        // Ignore storage deletion failure.
      }
    }
  }

  function getJSON(key, fallback, validator) {
    const raw = readRaw(key);
    if (raw === null || raw === undefined) {
      return structuredClone(fallback);
    }
    try {
      const parsed = JSON.parse(raw);
      if (validator && !validator(parsed)) {
        writeRaw(key, JSON.stringify(fallback));
        return structuredClone(fallback);
      }
      return parsed;
    } catch {
      // Recover safely from corrupted JSON
      writeRaw(key, JSON.stringify(fallback));
      return structuredClone(fallback);
    }
  }

  function setJSON(key, value) {
    try {
      writeRaw(key, JSON.stringify(value));
      return true;
    } catch {
      return false;
    }
  }

  function getSettings() {
    const raw = getJSON('settings', DEFAULT_SETTINGS, (v) => v && typeof v === 'object' && !Array.isArray(v));
    const allowedBgs = new Set(['midnight', 'navy', 'grid', 'light']);
    return {
      reducedMotion: Boolean(raw.reducedMotion),
      defaultPreviewBg: allowedBgs.has(raw.defaultPreviewBg) ? raw.defaultPreviewBg : DEFAULT_SETTINGS.defaultPreviewBg,
      codeWrap: Boolean(raw.codeWrap),
      sidebarCollapsed: Boolean(raw.sidebarCollapsed),
      autoRunPlayground: Boolean(raw.autoRunPlayground),
    };
  }

  function saveSettings(partial) {
    const next = { ...getSettings(), ...partial };
    setJSON('settings', next);
    return next;
  }

  function clearAll() {
    ['favorites', 'recent', 'collections', 'settings'].forEach(removeRaw);
  }

  return {
    getJSON,
    setJSON,
    removeRaw,
    getSettings,
    saveSettings,
    clearAll,
  };
}

export const storage = createStorage();
