import { icon } from './icons.js';
import {
  CATEGORIES,
  getAllComponents,
  getComponentById,
  getCategoryById,
  getComponentsByCategory,
  getFeaturedComponents,
  getCategoryCounts,
} from './catalog.js';
import { filterAndSortComponents, extractFacetOptions } from './filters.js';
import { favoritesStore } from './favorites.js';
import { collectionsStore } from './collections.js';
import { storage } from './storage.js';
import { escapeHtml } from './code-viewer.js';
import {
  renderComponentCard,
  bindCardGridInteractions,
  showToast,
  openModal,
  closeModal,
} from './ui-helpers.js';

/**
 * Renders Dashboard, Explore, Category, Favorites, Recently Viewed, Collections, Settings, and About views.
 */

export function renderDashboardView(container, observePreviews, onStateChange) {
  const all = getAllComponents();
  const featured = getFeaturedComponents(6);
  const counts = getCategoryCounts();
  const favs = favoritesStore.getFavorites();
  const cols = collectionsStore.getAll();
  const recentIds = favoritesStore.getRecent();
  const recentComps = recentIds.map(getComponentById).filter(Boolean).slice(0, 3);

  container.innerHTML = `
    <section class="hero-banner">
      <div class="hero-copy">
        <div class="hero-tagline">The Frontend Experience Library</div>
        <h1 class="display-title">Reusable vanilla components built for real products.</h1>
        <p class="lead-copy">
          Browse ${all.length} interactive HTML5, CSS3, SVG, Canvas, and CSS 3D components with live customization,
          syntax-highlighted source code, and an isolated sandbox playground.
        </p>
        <div class="hero-actions">
          <a class="btn btn-primary" href="#/explore">${icon('compass', 16)} Explore All Components</a>
          <a class="btn btn-secondary" href="#/playground">${icon('terminal', 16)} Open Playground</a>
        </div>
      </div>
      <div class="metrics-strip" aria-label="Catalog summary">
        <div class="metric-cell">
          <span class="metric-value">${all.length}</span>
          <span class="metric-label">Implemented Components</span>
        </div>
        <div class="metric-cell">
          <span class="metric-value">${CATEGORIES.length}</span>
          <span class="metric-label">Curated Categories</span>
        </div>
        <div class="metric-cell">
          <span class="metric-value">${favs.length}</span>
          <span class="metric-label">Saved Favorites</span>
        </div>
        <div class="metric-cell">
          <span class="metric-value">${cols.length}</span>
          <span class="metric-label">Personal Collections</span>
        </div>
      </div>
    </section>

    <section class="section-block">
      <div class="section-header">
        <h2 class="section-title">Featured Components</h2>
        <a class="section-link" href="#/explore">View full library &rarr;</a>
      </div>
      <div class="component-grid" id="dashFeaturedGrid">
        ${featured.map(renderComponentCard).join('')}
      </div>
    </section>

    <section class="section-block">
      <div class="section-header">
        <h2 class="section-title">Browse by Category</h2>
        <a class="section-link" href="#/category/3d">Jump to 3D Playground &rarr;</a>
      </div>
      <div class="category-grid">
        ${CATEGORIES.map(
          (cat) => `
          <a class="category-tile" href="#/category/${escapeHtml(cat.id)}">
            <div class="category-tile-top">
              <div class="category-tile-icon">${icon(cat.icon, 18)}</div>
              <span class="category-tile-count">${counts[cat.id] || 0}</span>
            </div>
            <h3 class="card-title">${escapeHtml(cat.name)}</h3>
            <p class="category-tile-desc">${escapeHtml(cat.description)}</p>
          </a>
        `
        ).join('')}
      </div>
    </section>

    ${
      recentComps.length
        ? `
      <section class="section-block">
        <div class="section-header">
          <h2 class="section-title">Recently Viewed</h2>
          <a class="section-link" href="#/recent">See history &rarr;</a>
        </div>
        <div class="component-grid" id="dashRecentGrid">
          ${recentComps.map(renderComponentCard).join('')}
        </div>
      </section>
    `
        : ''
    }
  `;

  bindCardGridInteractions(container, getComponentById, onStateChange);
  observePreviews(container);
}

export function renderCatalogBrowserView(container, { fixedCategory = null, title, description }, observePreviews, onStateChange) {
  const all = fixedCategory ? getComponentsByCategory(fixedCategory) : getAllComponents();
  const facets = extractFacetOptions(all);

  const filterState = {
    query: '',
    category: fixedCategory || 'all',
    technology: 'all',
    tag: 'all',
    complexity: 'all',
    sort: 'featured',
  };

  container.innerHTML = `
    <div class="page-header">
      <div class="page-header-copy">
        <h1 class="page-title">${escapeHtml(title)}</h1>
        <p class="lead-copy">${escapeHtml(description)}</p>
      </div>
      <div class="page-header-actions">
        <a class="btn btn-secondary" href="#/playground">${icon('terminal', 15)} Open Playground</a>
      </div>
    </div>

    <div class="filter-bar" role="search" aria-label="Filter components">
      <div class="search-input-wrap">
        ${icon('search', 16)}
        <input id="catSearch" type="search" class="field-input" placeholder="Search by name, tag, technology, or description..." aria-label="Search components" />
      </div>
      ${
        fixedCategory
          ? ''
          : `
        <div class="filter-select-wrap">
          <label class="sr-only" for="fCat">Category</label>
          <select id="fCat" class="field-select">
            <option value="all">All Categories</option>
            ${CATEGORIES.map((c) => `<option value="${escapeHtml(c.id)}">${escapeHtml(c.name)}</option>`).join('')}
          </select>
        </div>
      `
      }
      <div class="filter-select-wrap">
        <label class="sr-only" for="fTech">Technology</label>
        <select id="fTech" class="field-select">
          <option value="all">All Tech</option>
          ${facets.technologies.map((t) => `<option value="${escapeHtml(t)}">${escapeHtml(t)}</option>`).join('')}
        </select>
      </div>
      <div class="filter-select-wrap">
        <label class="sr-only" for="fComp">Complexity</label>
        <select id="fComp" class="field-select">
          <option value="all">All Levels</option>
          ${facets.complexities.map((c) => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join('')}
        </select>
      </div>
      <div class="filter-select-wrap">
        <label class="sr-only" for="fTag">Tag</label>
        <select id="fTag" class="field-select">
          <option value="all">All Tags</option>
          ${facets.tags.map((t) => `<option value="${escapeHtml(t)}">#${escapeHtml(t)}</option>`).join('')}
        </select>
      </div>
      <div class="filter-select-wrap">
        <label class="sr-only" for="fSort">Sort by</label>
        <select id="fSort" class="field-select">
          <option value="featured">Sort: Featured</option>
          <option value="newest">Sort: Newest</option>
          <option value="alpha">Sort: Alphabetical</option>
          <option value="favorites">Sort: Favorites First</option>
        </select>
      </div>
    </div>

    <div class="active-filter-summary">
      <span id="resultsCount" class="tabular"></span>
      <button type="button" id="clearFiltersBtn" class="btn btn-ghost btn-sm" hidden>Reset Filters</button>
    </div>

    <div id="catalogGridWrap"></div>
  `;

  const searchInput = container.querySelector('#catSearch');
  const catSel = container.querySelector('#fCat');
  const techSel = container.querySelector('#fTech');
  const compSel = container.querySelector('#fComp');
  const tagSel = container.querySelector('#fTag');
  const sortSel = container.querySelector('#fSort');
  const countEl = container.querySelector('#resultsCount');
  const clearBtn = container.querySelector('#clearFiltersBtn');
  const gridWrap = container.querySelector('#catalogGridWrap');

  function renderResults() {
    const filtered = filterAndSortComponents(all, {
      ...filterState,
      category: fixedCategory ? 'all' : filterState.category,
      favorites: favoritesStore.getFavorites(),
    });

    const hasFilters =
      Boolean(filterState.query) ||
      (!fixedCategory && filterState.category !== 'all') ||
      filterState.technology !== 'all' ||
      filterState.tag !== 'all' ||
      filterState.complexity !== 'all';

    clearBtn.hidden = !hasFilters;
    countEl.textContent = `Showing ${filtered.length} of ${all.length} component${all.length === 1 ? '' : 's'}`;

    if (!filtered.length) {
      gridWrap.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon">${icon('search', 22)}</div>
          <h2 class="section-title">No matching components</h2>
          <p>Try broadening your search terms or clearing active technology and complexity filters.</p>
          <button type="button" id="emptyResetBtn" class="btn btn-primary">Reset All Filters</button>
        </div>
      `;
      gridWrap.querySelector('#emptyResetBtn').addEventListener('click', resetAll);
      return;
    }

    gridWrap.innerHTML = `<div class="component-grid">${filtered.map(renderComponentCard).join('')}</div>`;
    observePreviews(gridWrap);
  }

  function resetAll() {
    filterState.query = '';
    filterState.category = fixedCategory || 'all';
    filterState.technology = 'all';
    filterState.tag = 'all';
    filterState.complexity = 'all';
    searchInput.value = '';
    if (catSel) catSel.value = 'all';
    techSel.value = 'all';
    compSel.value = 'all';
    tagSel.value = 'all';
    renderResults();
  }

  searchInput.addEventListener('input', () => {
    filterState.query = searchInput.value;
    renderResults();
  });
  if (catSel) {
    catSel.addEventListener('change', () => {
      filterState.category = catSel.value;
      renderResults();
    });
  }
  techSel.addEventListener('change', () => {
    filterState.technology = techSel.value;
    renderResults();
  });
  compSel.addEventListener('change', () => {
    filterState.complexity = compSel.value;
    renderResults();
  });
  tagSel.addEventListener('change', () => {
    filterState.tag = tagSel.value;
    renderResults();
  });
  sortSel.addEventListener('change', () => {
    filterState.sort = sortSel.value;
    renderResults();
  });
  clearBtn.addEventListener('click', resetAll);

  bindCardGridInteractions(gridWrap, getComponentById, (reason) => {
    if (onStateChange) onStateChange(reason);
    if (filterState.sort === 'favorites') renderResults();
  });

  renderResults();
}

export function renderFavoritesView(container, observePreviews, onStateChange) {
  const render = () => {
    const ids = favoritesStore.getFavorites();
    const comps = ids.map(getComponentById).filter(Boolean);

    container.innerHTML = `
      <div class="page-header">
        <div class="page-header-copy">
          <h1 class="page-title">Favorites</h1>
          <p class="lead-copy">Components you bookmarked for fast reuse across client projects and prototypes.</p>
        </div>
        <div class="page-header-actions">
          <a class="btn btn-secondary" href="#/explore">Browse Library</a>
        </div>
      </div>
      ${
        comps.length
          ? `<div class="component-grid" id="favGrid">${comps.map(renderComponentCard).join('')}</div>`
          : `
            <div class="empty-state">
              <div class="empty-state-icon">${icon('heart', 22)}</div>
              <h2 class="section-title">No favorites saved yet</h2>
              <p>Click the heart icon on any component card or detail page to keep your go-to patterns right here.</p>
              <a class="btn btn-primary" href="#/explore">Explore Components</a>
            </div>
          `
      }
    `;

    if (comps.length) {
      bindCardGridInteractions(container.querySelector('#favGrid'), getComponentById, (reason) => {
        if (onStateChange) onStateChange(reason);
        if (reason === 'favorites') render();
      });
      observePreviews(container);
    }
  };

  render();
}

export function renderRecentView(container, observePreviews, onStateChange) {
  const render = () => {
    const comps = favoritesStore.getRecent().map(getComponentById).filter(Boolean);

    container.innerHTML = `
      <div class="page-header">
        <div class="page-header-copy">
          <h1 class="page-title">Recently Viewed</h1>
          <p class="lead-copy">Your recent component inspection history stored locally in this browser.</p>
        </div>
        <div class="page-header-actions">
          ${comps.length ? `<button type="button" id="clearRecentBtn" class="btn btn-secondary">${icon('trash', 15)} Clear History</button>` : ''}
        </div>
      </div>
      ${
        comps.length
          ? `<div class="component-grid" id="recentGrid">${comps.map(renderComponentCard).join('')}</div>`
          : `
            <div class="empty-state">
              <div class="empty-state-icon">${icon('clock', 22)}</div>
              <h2 class="section-title">No recently viewed components</h2>
              <p>Open any component detail page to inspect its live preview and source code, and it will appear here automatically.</p>
              <a class="btn btn-primary" href="#/explore">Explore Components</a>
            </div>
          `
      }
    `;

    const clearBtn = container.querySelector('#clearRecentBtn');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        favoritesStore.clearRecent();
        showToast('Cleared recently viewed history');
        if (onStateChange) onStateChange('recent');
        render();
      });
    }

    if (comps.length) {
      bindCardGridInteractions(container.querySelector('#recentGrid'), getComponentById, onStateChange);
      observePreviews(container);
    }
  };

  render();
}

export function renderCollectionsView(container, observePreviews, onStateChange) {
  let selectedColId = null;

  const render = () => {
    const list = collectionsStore.getAll();
    if (!list.some((c) => c.id === selectedColId)) {
      selectedColId = list[0]?.id || null;
    }
    const active = list.find((c) => c.id === selectedColId) || null;
    const activeComps = active ? active.componentIds.map(getComponentById).filter(Boolean) : [];

    container.innerHTML = `
      <div class="page-header">
        <div class="page-header-copy">
          <h1 class="page-title">My Collections</h1>
          <p class="lead-copy">Group components into reusable project kits stored safely in LocalStorage.</p>
        </div>
        <div class="page-header-actions">
          <button type="button" id="newColBtn" class="btn btn-primary">${icon('plus', 15)} New Collection</button>
        </div>
      </div>

      ${
        !list.length
          ? `
            <div class="empty-state">
              <div class="empty-state-icon">${icon('folder', 22)}</div>
              <h2 class="section-title">Create your first collection</h2>
              <p>Organize buttons, forms, 3D scenes, and backgrounds into dedicated kits for client websites or experiments.</p>
              <button type="button" id="emptyNewColBtn" class="btn btn-primary">${icon('plus', 15)} Create Collection</button>
            </div>
          `
          : `
            <div class="collections-layout">
              <aside class="collections-sidebar" aria-label="Your collections">
                <div class="meta-line" style="padding:0 6px;">${list.length} collection${list.length === 1 ? '' : 's'}</div>
                ${list
                  .map(
                    (c) => `
                  <button type="button" class="collection-row ${c.id === active.id ? 'is-active' : ''}" data-select-col="${escapeHtml(c.id)}">
                    <span class="truncate" style="font-weight:600;font-size:0.9rem;">${escapeHtml(c.name)}</span>
                    <span class="mono" style="font-size:0.75rem;color:var(--text-muted);">${c.componentIds.length}</span>
                  </button>
                `
                  )
                  .join('')}
              </aside>

              <section aria-label="Selected collection contents">
                <div class="collection-detail-header">
                  <div>
                    <h2 class="section-title">${escapeHtml(active.name)}</h2>
                    <div class="meta-line tabular">${activeComps.length} component${activeComps.length === 1 ? '' : 's'}</div>
                  </div>
                  <div class="page-header-actions">
                    <button type="button" id="renameColBtn" class="btn btn-secondary btn-sm">${icon('edit', 14)} Rename</button>
                    <button type="button" id="deleteColBtn" class="btn btn-danger btn-sm">${icon('trash', 14)} Delete</button>
                  </div>
                </div>
                ${
                  activeComps.length
                    ? `<div class="component-grid" id="colCompGrid">
                        ${activeComps
                          .map(
                            (comp) => `
                          <div>
                            ${renderComponentCard(comp)}
                            <div style="margin-top:6px;display:flex;justify-content:flex-end;">
                              <button type="button" class="btn btn-ghost btn-sm" data-remove-from-col="${escapeHtml(comp.id)}">
                                Remove from "${escapeHtml(active.name)}"
                              </button>
                            </div>
                          </div>
                        `
                          )
                          .join('')}
                      </div>`
                    : `
                      <div class="empty-state">
                        <div class="empty-state-icon">${icon('bookmark', 22)}</div>
                        <h3 class="section-title">This collection is empty</h3>
                        <p>Browse the component catalog and click the folder icon on any component to add it to "${escapeHtml(active.name)}".</p>
                        <a class="btn btn-primary" href="#/explore">Browse Components</a>
                      </div>
                    `
                }
              </section>
            </div>
          `
      }
    `;

    const promptCreate = () => {
      openModal({
        title: 'Create Collection',
        bodyHtml: `
          <form id="createColForm" style="display:flex;flex-direction:column;gap:12px;">
            <label for="colNameInp" class="setting-label">Collection Name</label>
            <input id="colNameInp" type="text" class="field-input" placeholder="e.g. Portfolio Kit, SaaS Auth, 3D Hero..." maxlength="60" required />
            <div id="colNameErr" style="font-size:0.78rem;color:var(--accent-danger);min-height:16px;"></div>
            <div style="display:flex;justify-content:flex-end;gap:8px;">
              <button type="button" class="btn btn-secondary" data-modal-close>Cancel</button>
              <button type="submit" class="btn btn-primary">Create Collection</button>
            </div>
          </form>
        `,
        onMount(root) {
          const inp = root.querySelector('#colNameInp');
          const err = root.querySelector('#colNameErr');
          inp.focus();
          root.querySelector('#createColForm').addEventListener('submit', (e) => {
            e.preventDefault();
            const res = collectionsStore.createCollection(inp.value);
            if (res.error) {
              err.textContent = res.error;
              return;
            }
            selectedColId = res.collection.id;
            closeModal();
            showToast(`Created collection "${res.collection.name}"`, 'success');
            if (onStateChange) onStateChange('collections');
            render();
          });
        },
      });
    };

    const newBtn = container.querySelector('#newColBtn');
    const emptyNewBtn = container.querySelector('#emptyNewColBtn');
    if (newBtn) newBtn.addEventListener('click', promptCreate);
    if (emptyNewBtn) emptyNewBtn.addEventListener('click', promptCreate);

    container.querySelectorAll('[data-select-col]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedColId = btn.dataset.selectCol;
        render();
      });
    });

    const renameBtn = container.querySelector('#renameColBtn');
    if (renameBtn && active) {
      renameBtn.addEventListener('click', () => {
        openModal({
          title: 'Rename Collection',
          bodyHtml: `
            <form id="renameColForm" style="display:flex;flex-direction:column;gap:12px;">
              <label for="renInp" class="setting-label">New Name</label>
              <input id="renInp" type="text" class="field-input" value="${escapeHtml(active.name)}" maxlength="60" required />
              <div id="renErr" style="font-size:0.78rem;color:var(--accent-danger);min-height:16px;"></div>
              <div style="display:flex;justify-content:flex-end;gap:8px;">
                <button type="button" class="btn btn-secondary" data-modal-close>Cancel</button>
                <button type="submit" class="btn btn-primary">Save Name</button>
              </div>
            </form>
          `,
          onMount(root) {
            const inp = root.querySelector('#renInp');
            const err = root.querySelector('#renErr');
            inp.focus();
            inp.select();
            root.querySelector('#renameColForm').addEventListener('submit', (e) => {
              e.preventDefault();
              const res = collectionsStore.renameCollection(active.id, inp.value);
              if (res.error) {
                err.textContent = res.error;
                return;
              }
              closeModal();
              showToast(`Renamed to "${res.collection.name}"`, 'success');
              if (onStateChange) onStateChange('collections');
              render();
            });
          },
        });
      });
    }

    const delBtn = container.querySelector('#deleteColBtn');
    if (delBtn && active) {
      delBtn.addEventListener('click', () => {
        collectionsStore.deleteCollection(active.id);
        showToast(`Deleted collection "${active.name}"`);
        if (onStateChange) onStateChange('collections');
        render();
      });
    }

    container.querySelectorAll('[data-remove-from-col]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!active) return;
        collectionsStore.removeComponent(active.id, btn.dataset.removeFromCol);
        showToast(`Removed component from "${active.name}"`);
        if (onStateChange) onStateChange('collections');
        render();
      });
    });

    const grid = container.querySelector('#colCompGrid');
    if (grid) {
      bindCardGridInteractions(grid, getComponentById, onStateChange);
      observePreviews(grid);
    }
  };

  render();
}

export function renderSettingsView(container, onSettingsUpdated) {
  const settings = storage.getSettings();

  container.innerHTML = `
    <div class="page-header">
      <div class="page-header-copy">
        <h1 class="page-title">Settings</h1>
        <p class="lead-copy">Preferences are stored locally in your browser via LocalStorage with zero external tracking.</p>
      </div>
    </div>

    <div class="settings-grid">
      <section class="panel-surface">
        <h2 class="section-title">Preview & Motion</h2>
        <div class="setting-row">
          <div class="setting-copy">
            <span class="setting-label">Reduced Motion Mode</span>
            <span class="setting-help">Pause continuous CSS animations across shell and component previews.</span>
          </div>
          <button type="button" role="switch" id="setReduced" class="toggle-control" aria-checked="${settings.reducedMotion}" aria-label="Toggle reduced motion"></button>
        </div>
        <div class="setting-row">
          <div class="setting-copy">
            <label for="setBg" class="setting-label">Default Preview Background</label>
            <span class="setting-help">Initial backdrop used inside component cards and detail frames.</span>
          </div>
          <select id="setBg" class="field-select" style="width:140px;">
            <option value="midnight" ${settings.defaultPreviewBg === 'midnight' ? 'selected' : ''}>Midnight</option>
            <option value="navy" ${settings.defaultPreviewBg === 'navy' ? 'selected' : ''}>Deep Navy</option>
            <option value="grid" ${settings.defaultPreviewBg === 'grid' ? 'selected' : ''}>Blueprint Grid</option>
            <option value="light" ${settings.defaultPreviewBg === 'light' ? 'selected' : ''}>Light</option>
          </select>
        </div>
      </section>

      <section class="panel-surface">
        <h2 class="section-title">Code & Playground</h2>
        <div class="setting-row">
          <div class="setting-copy">
            <span class="setting-label">Wrap Long Code Lines</span>
            <span class="setting-help">Soft-wrap long lines inside the component source viewer.</span>
          </div>
          <button type="button" role="switch" id="setWrap" class="toggle-control" aria-checked="${settings.codeWrap}" aria-label="Toggle code line wrap"></button>
        </div>
        <div class="setting-row">
          <div class="setting-copy">
            <span class="setting-label">Auto-Run Playground</span>
            <span class="setting-help">Re-execute sandboxed playground automatically after typing stops.</span>
          </div>
          <button type="button" role="switch" id="setAutoRun" class="toggle-control" aria-checked="${settings.autoRunPlayground}" aria-label="Toggle playground auto run"></button>
        </div>
      </section>

      <section class="panel-surface">
        <h2 class="section-title">Local Data Management</h2>
        <div class="setting-row">
          <div class="setting-copy">
            <span class="setting-label">Clear Saved Workspace Data</span>
            <span class="setting-help">Removes Favorites, Collections, Recently Viewed history, and custom preferences.</span>
          </div>
          <button type="button" id="resetStorageBtn" class="btn btn-danger btn-sm">Clear Data</button>
        </div>
      </section>
    </div>
  `;

  function wireSwitch(id, key) {
    const el = container.querySelector(`#${id}`);
    el.addEventListener('click', () => {
      const next = el.getAttribute('aria-checked') !== 'true';
      el.setAttribute('aria-checked', String(next));
      const updated = storage.saveSettings({ [key]: next });
      if (onSettingsUpdated) onSettingsUpdated(updated);
      showToast('Preference saved', 'success');
    });
  }

  wireSwitch('setReduced', 'reducedMotion');
  wireSwitch('setWrap', 'codeWrap');
  wireSwitch('setAutoRun', 'autoRunPlayground');

  container.querySelector('#setBg').addEventListener('change', (e) => {
    const updated = storage.saveSettings({ defaultPreviewBg: e.target.value });
    if (onSettingsUpdated) onSettingsUpdated(updated);
    showToast('Default preview background updated', 'success');
  });

  container.querySelector('#resetStorageBtn').addEventListener('click', () => {
    storage.clearAll();
    if (onSettingsUpdated) onSettingsUpdated(storage.getSettings(), true);
    showToast('Local workspace data cleared');
    renderSettingsView(container, onSettingsUpdated);
  });
}

export function renderAboutView(container) {
  const skills = ['HTML', 'CSS', 'JavaScript', 'Python', 'PHP', 'Web Development'];

  container.innerHTML = `
    <article class="about-profile">
      <header class="about-profile-header">
        <h1 class="page-title">Fatemeh Sadat Khalesi Nejad</h1>
        <p class="about-role">Frontend Developer · Student · Independent Builder</p>
      </header>

      <div class="about-bio">
        <p>
          I am a Network and Software student with a strong interest in frontend engineering, interactive experiences,
          and computer science.
        </p>
        <p>
          I enjoy turning ideas into functional digital products through programming, experimentation, and thoughtful
          design.
        </p>
        <p>
          NOVA UI is my personal frontend laboratory, built to organize reusable components, explore creative
          interactions, and make my development workflow more efficient.
        </p>
      </div>

      <ul class="about-skills" aria-label="Skills">
        ${skills.map((skill) => `<li class="about-skill-item">${skill}</li>`).join('')}
      </ul>

      <footer class="about-website">
        Personal website:
        <a href="https://fatemeh-khalesinejad.ir/" target="_blank" rel="noopener noreferrer">fatemeh-khalesinejad.ir</a>
      </footer>
    </article>
  `;
}
