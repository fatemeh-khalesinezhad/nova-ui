import { icon } from './icons.js';
import {
  CATEGORIES,
  getAllComponents,
  getComponentById,
  getCategoryById,
  getCategoryCounts,
} from './catalog.js';
import { createRouter, navigate } from './router.js';
import { storage } from './storage.js';
import { favoritesStore } from './favorites.js';
import { collectionsStore } from './collections.js';
import { createCardPreviewObserver } from './preview-manager.js';
import { escapeHtml } from './code-viewer.js';
import { openGlobalSearchModal, closeModal } from './ui-helpers.js';
import {
  renderDashboardView,
  renderCatalogBrowserView,
  renderFavoritesView,
  renderRecentView,
  renderCollectionsView,
  renderSettingsView,
  renderAboutView,
} from './workspace-views.js';
import { renderComponentDetailView } from './detail-view.js';
import { renderPlaygroundView } from './playground.js';

/**
 * NOVA UI Application Shell Controller
 */
const appRoot = document.getElementById('app');
const categoryCounts = getCategoryCounts();
let activeRoute = { name: 'dashboard', params: {} };
let cleanupCurrentView = null;
let previewObserver = null;
let mobileMenuOpen = false;

function applyDocumentPreferences(settings) {
  document.documentElement.dataset.reducedMotion = String(Boolean(settings.reducedMotion));
  appRoot.classList.toggle('is-collapsed', Boolean(settings.sidebarCollapsed));
}

function buildSidebarHtml() {
  const favCount = favoritesStore.getFavorites().length;
  const colCount = collectionsStore.getAll().length;
  const recentCount = favoritesStore.getRecent().length;
  const totalCount = getAllComponents().length;

  const navLink = (href, key, label, ic, count = null) => {
    const isActive =
      (key === 'dashboard' && activeRoute.name === 'dashboard') ||
      (key === 'explore' && activeRoute.name === 'explore') ||
      (key === 'playground' && activeRoute.name === 'playground') ||
      (key === 'favorites' && activeRoute.name === 'favorites') ||
      (key === 'recent' && activeRoute.name === 'recent') ||
      (key === 'collections' && activeRoute.name === 'collections') ||
      (key === 'settings' && activeRoute.name === 'settings') ||
      (key === 'about' && activeRoute.name === 'about') ||
      (activeRoute.name === 'category' && key === `cat:${activeRoute.params.slug}`);

    return `
      <a
        href="${href}"
        class="nav-item ${isActive ? 'is-active' : ''}"
        ${isActive ? 'aria-current="page"' : ''}
        title="${escapeHtml(label)}"
      >
        ${icon(ic, 17)}
        <span class="nav-label">${escapeHtml(label)}</span>
        ${count !== null ? `<span class="nav-count">${count}</span>` : ''}
      </a>
    `;
  };

  return `
    <aside class="sidebar" id="novaSidebar" aria-label="Primary navigation">
      <div class="sidebar-head">
        <a href="#/" class="brand-link" aria-label="NOVA UI Home">
          <span class="brand-mark" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 64 64" fill="none">
              <path d="M16 48V16L36 48V16" stroke="#F2F0FF" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>
              <circle cx="48" cy="20" r="5" fill="#35D6C5"/>
              <path d="M48 31V48" stroke="#7765F5" stroke-width="5.5" stroke-linecap="round"/>
            </svg>
          </span>
          <span class="brand-wordmark">NOVA UI</span>
        </a>
        <button type="button" id="sidebarCollapseBtn" class="icon-btn sidebar-collapse-btn" aria-label="Toggle sidebar width" title="Collapse or expand sidebar">
          ${icon('panel-left', 17)}
        </button>
      </div>

      <nav class="sidebar-nav">
        <div class="nav-group">
          <div class="nav-section-label">Workspace</div>
          ${navLink('#/', 'dashboard', 'Dashboard', 'home')}
          ${navLink('#/explore', 'explore', 'Explore Components', 'compass', totalCount)}
          ${navLink('#/playground', 'playground', 'Playground', 'terminal')}
        </div>

        <div class="nav-group">
          <div class="nav-section-label">Categories</div>
          ${CATEGORIES.map((cat) =>
            navLink(`#/category/${cat.id}`, `cat:${cat.id}`, cat.navLabel, cat.icon, categoryCounts[cat.id] || 0)
          ).join('')}
        </div>

        <div class="nav-group">
          <div class="nav-section-label">Personal</div>
          ${navLink('#/favorites', 'favorites', 'Favorites', 'heart', favCount)}
          ${navLink('#/recent', 'recent', 'Recently Viewed', 'clock', recentCount)}
          ${navLink('#/collections', 'collections', 'My Collections', 'folder', colCount)}
        </div>

        <div class="nav-group">
          <div class="nav-section-label">System</div>
          ${navLink('#/settings', 'settings', 'Settings', 'settings')}
          ${navLink('#/about', 'about', 'About NOVA UI', 'info')}
        </div>
      </nav>

      <div class="sidebar-foot">
        <span class="sidebar-foot-text">Static Vanilla Library</span>
        <span class="mono" style="font-size:0.72rem;color:var(--accent-cyan);">${totalCount}</span>
      </div>
    </aside>
  `;
}

function buildBreadcrumbHtml(route) {
  const parts = [`<a class="breadcrumb-link" href="#/">NOVA UI</a>`];
  const sep = `<span class="meta-sep" aria-hidden="true">/</span>`;

  if (route.name === 'dashboard') {
    parts.push(sep, `<span class="breadcrumb-current">Dashboard</span>`);
  } else if (route.name === 'explore') {
    parts.push(sep, `<span class="breadcrumb-current">Explore Components</span>`);
  } else if (route.name === 'category') {
    const cat = getCategoryById(route.params.slug);
    parts.push(sep, `<a class="breadcrumb-link" href="#/explore">Explore</a>`, sep, `<span class="breadcrumb-current">${escapeHtml(cat ? cat.name : route.params.slug)}</span>`);
  } else if (route.name === 'component') {
    const comp = getComponentById(route.params.id);
    const cat = comp ? getCategoryById(comp.category) : null;
    if (cat) {
      parts.push(sep, `<a class="breadcrumb-link" href="#/category/${escapeHtml(cat.id)}">${escapeHtml(cat.name)}</a>`);
    }
    parts.push(sep, `<span class="breadcrumb-current">${escapeHtml(comp ? comp.name : 'Component')}</span>`);
  } else if (route.name === 'playground') {
    parts.push(sep, `<span class="breadcrumb-current">Interactive Playground</span>`);
  } else if (route.name === 'favorites') {
    parts.push(sep, `<span class="breadcrumb-current">Favorites</span>`);
  } else if (route.name === 'recent') {
    parts.push(sep, `<span class="breadcrumb-current">Recently Viewed</span>`);
  } else if (route.name === 'collections') {
    parts.push(sep, `<span class="breadcrumb-current">My Collections</span>`);
  } else if (route.name === 'settings') {
    parts.push(sep, `<span class="breadcrumb-current">Settings</span>`);
  } else if (route.name === 'about') {
    parts.push(sep, `<span class="breadcrumb-current">About NOVA UI</span>`);
  } else {
    parts.push(sep, `<span class="breadcrumb-current">Not Found</span>`);
  }

  return parts.join('');
}

function setMobileDrawer(open) {
  mobileMenuOpen = open;
  appRoot.classList.toggle('is-mobile-open', open);
  const backdrop = document.getElementById('drawerBackdrop');
  if (backdrop) backdrop.classList.toggle('is-open', open);
  const btn = document.getElementById('mobileMenuBtn');
  if (btn) btn.setAttribute('aria-expanded', String(open));
}

function observePreviews(scope) {
  if (previewObserver) previewObserver.disconnect();
  previewObserver = createCardPreviewObserver(getComponentById, () => storage.getSettings());
  scope.querySelectorAll('[data-preview-id]').forEach((el) => previewObserver.observe(el));
}

function refreshSidebarCounts() {
  const sidebarEl = document.getElementById('novaSidebar');
  if (!sidebarEl) return;
  const wrapper = document.createElement('div');
  wrapper.innerHTML = buildSidebarHtml().trim();
  sidebarEl.replaceWith(wrapper.firstElementChild);
  bindSidebarToggle();
}

function bindSidebarToggle() {
  const collapseBtn = document.getElementById('sidebarCollapseBtn');
  if (collapseBtn) {
    collapseBtn.addEventListener('click', () => {
      const current = storage.getSettings();
      const updated = storage.saveSettings({ sidebarCollapsed: !current.sidebarCollapsed });
      applyDocumentPreferences(updated);
    });
  }
  const nav = document.querySelector('#novaSidebar .sidebar-nav');
  if (nav) {
    nav.addEventListener('click', (e) => {
      if (e.target.closest('a.nav-item') && mobileMenuOpen) {
        setMobileDrawer(false);
      }
    });
  }
}

function mountShell() {
  appRoot.innerHTML = `
    <div id="drawerBackdrop" class="drawer-backdrop"></div>
    ${buildSidebarHtml()}
    <div class="workspace-column">
      <header class="topbar">
        <div class="topbar-left">
          <button type="button" id="mobileMenuBtn" class="mobile-menu-btn" aria-label="Open navigation menu" aria-expanded="false">
            ${icon('menu', 18)}
          </button>
          <nav id="novaBreadcrumb" class="breadcrumb" aria-label="Breadcrumb"></nav>
        </div>
        <div class="topbar-actions">
          <button type="button" id="topbarSearchBtn" class="topbar-search-btn" aria-label="Search components">
            ${icon('search', 15)}
            <span class="topbar-search-label">Search library...</span>
            <span class="kbd-hint">Ctrl K</span>
          </button>
          <a href="#/playground" class="btn btn-primary btn-sm">
            ${icon('terminal', 14)}
            <span>Playground</span>
          </a>
        </div>
      </header>
      <main id="main-content" class="main-viewport" tabindex="-1"></main>
      <footer class="site-footer">
        <span>NOVA UI · The Frontend Experience Library</span>
        <div class="footer-links">
          <a href="#/explore">Catalog</a>
          <a href="#/playground">Playground</a>
          <a href="#/collections">Collections</a>
          <a href="#/about">About</a>
        </div>
      </footer>
    </div>
  `;

  bindSidebarToggle();

  document.getElementById('mobileMenuBtn').addEventListener('click', () => setMobileDrawer(!mobileMenuOpen));
  document.getElementById('drawerBackdrop').addEventListener('click', () => setMobileDrawer(false));
  document.getElementById('topbarSearchBtn').addEventListener('click', openGlobalSearchModal);

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      openGlobalSearchModal();
    } else if (e.key === 'Escape') {
      closeModal();
      if (mobileMenuOpen) setMobileDrawer(false);
    }
  });
}

function renderRoute(route) {
  if (typeof cleanupCurrentView === 'function') {
    cleanupCurrentView();
    cleanupCurrentView = null;
  }
  if (previewObserver) {
    previewObserver.disconnect();
    previewObserver = null;
  }

  activeRoute = route;
  setMobileDrawer(false);
  refreshSidebarCounts();

  const breadcrumbEl = document.getElementById('novaBreadcrumb');
  if (breadcrumbEl) breadcrumbEl.innerHTML = buildBreadcrumbHtml(route);

  const main = document.getElementById('main-content');
  window.scrollTo({ top: 0, behavior: 'auto' });

  const onStateChange = () => refreshSidebarCounts();

  switch (route.name) {
    case 'dashboard':
      document.title = 'NOVA UI — The Frontend Experience Library';
      renderDashboardView(main, observePreviews, onStateChange);
      break;

    case 'explore':
      document.title = 'Explore Components | NOVA UI';
      renderCatalogBrowserView(
        main,
        {
          title: 'Explore Components',
          description: 'Search, filter, and sort all reusable vanilla HTML, CSS, and JavaScript components.',
        },
        observePreviews,
        onStateChange
      );
      break;

    case 'category': {
      const cat = getCategoryById(route.params.slug);
      if (!cat) {
        renderNotFound(main);
        return;
      }
      document.title = `${cat.name} | NOVA UI`;
      renderCatalogBrowserView(
        main,
        { fixedCategory: cat.id, title: cat.name, description: cat.description },
        observePreviews,
        onStateChange
      );
      break;
    }

    case 'component': {
      const comp = getComponentById(route.params.id);
      if (!comp) {
        renderNotFound(main);
        return;
      }
      document.title = `${comp.name} | NOVA UI`;
      renderComponentDetailView(main, comp, onStateChange);
      break;
    }

    case 'playground':
      document.title = 'Interactive Playground | NOVA UI';
      cleanupCurrentView = renderPlaygroundView(main, route.params.id);
      break;

    case 'favorites':
      document.title = 'Favorites | NOVA UI';
      renderFavoritesView(main, observePreviews, onStateChange);
      break;

    case 'recent':
      document.title = 'Recently Viewed | NOVA UI';
      renderRecentView(main, observePreviews, onStateChange);
      break;

    case 'collections':
      document.title = 'My Collections | NOVA UI';
      renderCollectionsView(main, observePreviews, onStateChange);
      break;

    case 'settings':
      document.title = 'Settings | NOVA UI';
      renderSettingsView(main, (updated, cleared) => {
        applyDocumentPreferences(updated);
        if (cleared) refreshSidebarCounts();
      });
      break;

    case 'about':
      document.title = 'About NOVA UI | NOVA UI';
      renderAboutView(main);
      break;

    default:
      renderNotFound(main);
      break;
  }
}

function renderNotFound(container) {
  document.title = 'Not Found | NOVA UI';
  container.innerHTML = `
    <div class="empty-state">
      <div class="empty-state-icon">${icon('compass', 22)}</div>
      <h1 class="page-title">Route not found</h1>
      <p>The page or component identifier you requested could not be found in the NOVA UI catalog.</p>
      <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;">
        <a class="btn btn-primary" href="#/">Back to Dashboard</a>
        <a class="btn btn-secondary" href="#/explore">Explore Components</a>
      </div>
    </div>
  `;
}

// Boot Application
applyDocumentPreferences(storage.getSettings());
mountShell();
const router = createRouter(renderRoute);
router.start();

// Expose clean navigation hook if needed
window.__novaNavigate = navigate;
