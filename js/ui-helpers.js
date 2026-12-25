import { icon } from './icons.js';
import { escapeHtml } from './code-viewer.js';
import { getCategoryById, getAllComponents } from './catalog.js';
import { favoritesStore } from './favorites.js';
import { collectionsStore } from './collections.js';
import { searchComponents } from './search.js';
import { navigate } from './router.js';

/**
 * Shared accessible UI helpers: toasts, modals, component cards, and command search.
 */
export function showToast(message, variant = 'default') {
  const root = document.getElementById('toast-root');
  if (!root) return;
  const el = document.createElement('div');
  el.className = `toast-item ${variant === 'success' ? 'is-success' : variant === 'error' ? 'is-error' : ''}`;
  el.setAttribute('role', 'status');
  el.innerHTML = `<span>${escapeHtml(message)}</span><button type="button" class="icon-btn" aria-label="Dismiss notification">${icon('x', 15)}</button>`;
  const close = () => el.remove();
  el.querySelector('button').addEventListener('click', close);
  root.appendChild(el);
  setTimeout(close, 3400);
}

export function closeModal() {
  const root = document.getElementById('modal-root');
  if (root) root.innerHTML = '';
}

export function openModal({ title, bodyHtml, footerHtml = '', onMount }) {
  const root = document.getElementById('modal-root');
  if (!root) return;
  root.innerHTML = `
    <div class="modal-overlay" role="dialog" aria-modal="true" aria-labelledby="novaModalTitle">
      <div class="modal-panel">
        <div class="modal-header">
          <h2 id="novaModalTitle" class="section-title">${escapeHtml(title)}</h2>
          <button type="button" class="icon-btn" data-modal-close aria-label="Close dialog">${icon('x', 18)}</button>
        </div>
        <div class="modal-body">${bodyHtml}</div>
        ${footerHtml ? `<div class="modal-footer">${footerHtml}</div>` : ''}
      </div>
    </div>
  `;

  const overlay = root.querySelector('.modal-overlay');
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay || e.target.closest('[data-modal-close]')) {
      closeModal();
    }
  });
  if (onMount) onMount(root);
}

export function openAddToCollectionModal(component, onUpdated) {
  const renderModal = () => {
    const collections = collectionsStore.getAll();
    const listHtml = collections.length
      ? collections
          .map((col) => {
            const has = col.componentIds.includes(component.id);
            return `
              <div class="setting-row">
                <div class="setting-copy">
                  <span class="setting-label">${escapeHtml(col.name)}</span>
                  <span class="setting-help tabular">${col.componentIds.length} component${col.componentIds.length === 1 ? '' : 's'}</span>
                </div>
                <button type="button" class="btn btn-sm ${has ? 'btn-secondary' : 'btn-primary'}" data-toggle-col="${escapeHtml(col.id)}">
                  ${has ? 'Remove' : 'Add'}
                </button>
              </div>
            `;
          })
          .join('')
      : `<p class="body-copy">You do not have any collections yet. Create one below to organize components.</p>`;

    openModal({
      title: `Save "${component.name}" to Collection`,
      bodyHtml: `
        <div>${listHtml}</div>
        <form id="quickCreateColForm" style="display:flex;gap:8px;margin-top:8px;">
          <input type="text" id="quickColName" class="field-input" placeholder="New collection name..." aria-label="New collection name" maxlength="60" />
          <button type="submit" class="btn btn-primary">Create</button>
        </form>
        <div id="quickColErr" style="font-size:0.78rem;color:var(--accent-danger);min-height:16px;"></div>
      `,
      footerHtml: `<button type="button" class="btn btn-secondary" data-modal-close>Done</button>`,
      onMount(root) {
        root.querySelectorAll('[data-toggle-col]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const colId = btn.dataset.toggleCol;
            const col = collectionsStore.getAll().find((c) => c.id === colId);
            if (!col) return;
            if (col.componentIds.includes(component.id)) {
              collectionsStore.removeComponent(colId, component.id);
              showToast(`Removed from ${col.name}`);
            } else {
              collectionsStore.addComponent(colId, component.id);
              showToast(`Added to ${col.name}`, 'success');
            }
            if (onUpdated) onUpdated();
            renderModal();
          });
        });

        const form = root.querySelector('#quickCreateColForm');
        form.addEventListener('submit', (e) => {
          e.preventDefault();
          const input = root.querySelector('#quickColName');
          const err = root.querySelector('#quickColErr');
          const res = collectionsStore.createCollection(input.value);
          if (res.error) {
            err.textContent = res.error;
            return;
          }
          collectionsStore.addComponent(res.collection.id, component.id);
          showToast(`Created "${res.collection.name}" and added component`, 'success');
          if (onUpdated) onUpdated();
          renderModal();
        });
      },
    });
  };

  renderModal();
}

export function openGlobalSearchModal() {
  const all = getAllComponents();

  openModal({
    title: 'Quick Search',
    bodyHtml: `
      <div class="search-input-wrap" style="width:100%;">
        ${icon('search', 16)}
        <input id="globalSearchInput" type="search" class="field-input" placeholder="Search 100+ components by name, tag, or tech..." aria-label="Search components" autocomplete="off" />
      </div>
      <div id="globalSearchResults" class="cmd-results" role="listbox" aria-label="Matching components"></div>
    `,
    onMount(root) {
      const input = root.querySelector('#globalSearchInput');
      const resultsEl = root.querySelector('#globalSearchResults');

      const render = (q) => {
        const matches = searchComponents(all, q).slice(0, 12);
        if (!matches.length) {
          resultsEl.innerHTML = `<p class="body-copy" style="padding:16px 4px;text-align:center;">No components match "${escapeHtml(q)}".</p>`;
          return;
        }
        resultsEl.innerHTML = matches
          .map((c) => {
            const cat = getCategoryById(c.category);
            return `
              <button type="button" class="cmd-item" data-go-comp="${escapeHtml(c.id)}">
                <div style="min-width:0;">
                  <div style="font-weight:600;color:var(--text-primary);font-size:0.9rem;">${escapeHtml(c.name)}</div>
                  <div class="meta-line">
                    <span>${escapeHtml(cat ? cat.name : c.category)}</span>
                    <span class="meta-sep">·</span>
                    <span>${escapeHtml(c.complexity)}</span>
                  </div>
                </div>
                <span class="mono" style="font-size:0.74rem;color:var(--accent-cyan);">Inspect</span>
              </button>
            `;
          })
          .join('');
      };

      render('');
      input.focus();
      input.addEventListener('input', () => render(input.value));
      resultsEl.addEventListener('click', (e) => {
        const item = e.target.closest('[data-go-comp]');
        if (!item) return;
        closeModal();
        navigate(`/component/${item.dataset.goComp}`);
      });
    },
  });
}

/**
 * Renders a clean, anti-slop component card (zero pill sandwiches; unboxed typographic metadata).
 */
export function renderComponentCard(comp) {
  const isFav = favoritesStore.isFavorite(comp.id);
  const cat = getCategoryById(comp.category);
  const techs = (comp.technologies || []).slice(0, 3).join(' / ');

  return `
    <article class="component-card" data-component-id="${escapeHtml(comp.id)}">
      <div class="card-preview-stage" data-preview-id="${escapeHtml(comp.id)}">
        <div class="card-preview-placeholder">
          <span>Loading live preview...</span>
        </div>
      </div>
      <div class="card-body">
        <div class="card-header-row">
          <a class="card-title-link" href="#/component/${escapeHtml(comp.id)}">${escapeHtml(comp.name)}</a>
        </div>
        <div class="meta-line">
          <span>${escapeHtml(cat ? cat.name : comp.category)}</span>
          <span class="meta-sep" aria-hidden="true">·</span>
          <span>${escapeHtml(comp.complexity)}</span>
          <span class="meta-sep" aria-hidden="true">·</span>
          <span>${escapeHtml(techs)}</span>
        </div>
        <p class="card-desc">${escapeHtml(comp.description)}</p>
        <div class="card-actions-bar">
          <div class="card-quick-links">
            <a class="btn btn-secondary btn-sm" href="#/component/${escapeHtml(comp.id)}">Inspect</a>
            <a class="btn btn-ghost btn-sm" href="#/playground/${escapeHtml(comp.id)}">Playground</a>
          </div>
          <div class="card-icon-actions">
            <button
              type="button"
              class="icon-btn ${isFav ? 'is-active' : ''}"
              data-fav-toggle="${escapeHtml(comp.id)}"
              aria-label="${isFav ? `Remove ${escapeHtml(comp.name)} from favorites` : `Add ${escapeHtml(comp.name)} to favorites`}"
              aria-pressed="${isFav}"
            >
              ${icon(isFav ? 'heart-filled' : 'heart', 16)}
            </button>
            <button
              type="button"
              class="icon-btn"
              data-col-add="${escapeHtml(comp.id)}"
              aria-label="Add ${escapeHtml(comp.name)} to collection"
            >
              ${icon('folder', 16)}
            </button>
          </div>
        </div>
      </div>
    </article>
  `;
}

export function bindCardGridInteractions(container, getComponentById, onStateChange) {
  container.addEventListener('click', (e) => {
    const favBtn = e.target.closest('[data-fav-toggle]');
    if (favBtn) {
      const id = favBtn.dataset.favToggle;
      const comp = getComponentById(id);
      const { favorited } = favoritesStore.toggleFavorite(id);
      favBtn.classList.toggle('is-active', favorited);
      favBtn.setAttribute('aria-pressed', String(favorited));
      favBtn.innerHTML = icon(favorited ? 'heart-filled' : 'heart', 16);
      if (comp) {
        favBtn.setAttribute(
          'aria-label',
          favorited ? `Remove ${comp.name} from favorites` : `Add ${comp.name} to favorites`
        );
        showToast(favorited ? `Saved "${comp.name}" to Favorites` : `Removed "${comp.name}" from Favorites`, favorited ? 'success' : 'default');
      }
      if (onStateChange) onStateChange('favorites');
      return;
    }

    const colBtn = e.target.closest('[data-col-add]');
    if (colBtn) {
      const comp = getComponentById(colBtn.dataset.colAdd);
      if (comp) {
        openAddToCollectionModal(comp, () => {
          if (onStateChange) onStateChange('collections');
        });
      }
    }
  });
}
