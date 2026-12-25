/**
 * Static-hosting-safe hash router for NOVA UI.
 * Supports deep linking, refresh persistence, and subdomain root deployment.
 */
export function parseRoute(rawHash) {
  const cleaned = String(rawHash || '')
    .replace(/^#/, '')
    .replace(/^\/+/, '')
    .trim();

  if (!cleaned) {
    return { name: 'dashboard', params: {}, path: '/' };
  }

  const [pathPart, queryPart] = cleaned.split('?');
  const segments = pathPart.split('/').filter(Boolean).map(decodeURIComponent);
  const query = Object.fromEntries(new URLSearchParams(queryPart || ''));

  const [head, second] = segments;

  if (head === 'explore') {
    return { name: 'explore', params: {}, query, path: '/explore' };
  }
  if (head === 'category' && second) {
    return { name: 'category', params: { slug: second }, query, path: `/category/${second}` };
  }
  if (head === 'component' && second) {
    return { name: 'component', params: { id: second }, query, path: `/component/${second}` };
  }
  if (head === 'playground') {
    return { name: 'playground', params: { id: second || null }, query, path: second ? `/playground/${second}` : '/playground' };
  }
  if (head === 'favorites') {
    return { name: 'favorites', params: {}, query, path: '/favorites' };
  }
  if (head === 'recent') {
    return { name: 'recent', params: {}, query, path: '/recent' };
  }
  if (head === 'collections') {
    return { name: 'collections', params: { id: second || null }, query, path: '/collections' };
  }
  if (head === 'settings') {
    return { name: 'settings', params: {}, query, path: '/settings' };
  }
  if (head === 'about') {
    return { name: 'about', params: {}, query, path: '/about' };
  }

  return { name: 'not-found', params: { raw: cleaned }, query, path: `/${cleaned}` };
}

export function navigate(path) {
  const normalized = path.startsWith('#') ? path : `#${path.startsWith('/') ? path : `/${path}`}`;
  if (window.location.hash === normalized) {
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  } else {
    window.location.hash = normalized;
  }
}

export function createRouter(onRoute) {
  const handle = () => {
    const route = parseRoute(window.location.hash);
    onRoute(route);
  };

  window.addEventListener('hashchange', handle);

  return {
    start: handle,
    destroy() {
      window.removeEventListener('hashchange', handle);
    },
  };
}
