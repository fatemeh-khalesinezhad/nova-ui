import { icon } from './icons.js';
import { getCategoryById } from './catalog.js';
import { favoritesStore } from './favorites.js';
import { storage } from './storage.js';
import {
  DEFAULT_CUSTOMIZATION,
  buildPreviewDocument,
  composeCustomizedCss,
} from './preview-manager.js';
import {
  escapeHtml,
  renderHighlightedCodeTable,
  copyToClipboard,
  triggerFileDownload,
  buildStandaloneBundle,
} from './code-viewer.js';
import { showToast, openAddToCollectionModal } from './ui-helpers.js';

/**
 * Component Detail View:
 * Live sandboxed preview (viewport + bg + reset + fullscreen),
 * live customization controls generating updated code,
 * syntax-highlighted HTML/CSS/JS Code Viewer with Copy & Download,
 * and complete component metadata.
 */
export function renderComponentDetailView(container, component, onGlobalStateChange) {
  favoritesStore.recordView(component.id);
  if (onGlobalStateChange) onGlobalStateChange('recent');

  const settings = storage.getSettings();
  const category = getCategoryById(component.category);

  const state = {
    viewport: 'desktop',
    bgMode: settings.defaultPreviewBg || 'midnight',
    fullscreen: false,
    codeTab: 'html',
    custom: { ...DEFAULT_CUSTOMIZATION },
    customized: false,
  };

  const isFav = favoritesStore.isFavorite(component.id);

  container.innerHTML = `
    <div class="page-header">
      <div class="page-header-copy">
        <div class="meta-line">
          <span>${escapeHtml(category ? category.name : component.category)}</span>
          <span class="meta-sep">·</span>
          <span>${escapeHtml(component.complexity)}</span>
          <span class="meta-sep">·</span>
          <span>${escapeHtml((component.technologies || []).join(' / '))}</span>
        </div>
        <h1 class="page-title">${escapeHtml(component.name)}</h1>
        <p class="lead-copy">${escapeHtml(component.description)}</p>
      </div>
      <div class="page-header-actions">
        <button type="button" id="detailFavBtn" class="btn btn-secondary" aria-pressed="${isFav}">
          ${icon(isFav ? 'heart-filled' : 'heart', 16)}
          <span>${isFav ? 'Favorited' : 'Favorite'}</span>
        </button>
        <button type="button" id="detailColBtn" class="btn btn-secondary">
          ${icon('folder', 16)}
          <span>Add to Collection</span>
        </button>
        <a class="btn btn-primary" href="#/playground/${escapeHtml(component.id)}">
          ${icon('terminal', 16)}
          <span>Open in Playground</span>
        </a>
      </div>
    </div>

    <div class="detail-layout">
      <div class="detail-main">
        <!-- Live Preview Workbench -->
        <section class="preview-panel" id="detailPreviewPanel" aria-label="Live component preview">
          <div class="preview-toolbar">
            <div class="preview-toolbar-group">
              <div class="segmented" role="group" aria-label="Responsive viewport width">
                <button type="button" class="segmented-btn is-active" data-vp="desktop">${icon('monitor', 14)} Desktop</button>
                <button type="button" class="segmented-btn" data-vp="tablet">${icon('tablet', 14)} Tablet</button>
                <button type="button" class="segmented-btn" data-vp="mobile">${icon('smartphone', 14)} Mobile</button>
              </div>
              <div class="segmented" role="group" aria-label="Preview background">
                <button type="button" class="segmented-btn ${state.bgMode === 'midnight' ? 'is-active' : ''}" data-bg="midnight">Midnight</button>
                <button type="button" class="segmented-btn ${state.bgMode === 'navy' ? 'is-active' : ''}" data-bg="navy">Navy</button>
                <button type="button" class="segmented-btn ${state.bgMode === 'grid' ? 'is-active' : ''}" data-bg="grid">Grid</button>
                <button type="button" class="segmented-btn ${state.bgMode === 'light' ? 'is-active' : ''}" data-bg="light">Light</button>
              </div>
            </div>
            <div class="preview-toolbar-group">
              <button type="button" id="detailResetPreview" class="btn btn-ghost btn-sm" title="Reset live preview">
                ${icon('refresh', 14)} Reset
              </button>
              <button type="button" id="detailFullscreenBtn" class="btn btn-ghost btn-sm" aria-pressed="false">
                ${icon('maximize', 14)} Fullscreen
              </button>
            </div>
          </div>
          <div class="preview-canvas-wrap" id="detailCanvasWrap" data-bg="${escapeHtml(state.bgMode)}">
            <div class="preview-frame-shell" id="detailFrameShell" data-viewport="desktop">
              <iframe
                id="detailIframe"
                class="preview-iframe"
                sandbox="allow-scripts"
                title="${escapeHtml(component.name)} interactive preview"
              ></iframe>
            </div>
          </div>
        </section>

        <!-- Code Viewer -->
        <section class="code-panel" aria-label="Component source code">
          <div class="code-toolbar">
            <div class="segmented" role="tablist" aria-label="Source language">
              <button type="button" role="tab" aria-selected="true" class="segmented-btn is-active" data-code-tab="html">HTML</button>
              <button type="button" role="tab" aria-selected="false" class="segmented-btn" data-code-tab="css">CSS</button>
              <button type="button" role="tab" aria-selected="false" class="segmented-btn" data-code-tab="js">JavaScript</button>
            </div>
            <div class="preview-toolbar-group">
              <button type="button" id="copyCurrentBtn" class="btn btn-secondary btn-sm">${icon('copy', 14)} Copy HTML</button>
              <button type="button" id="copyAllBtn" class="btn btn-secondary btn-sm">${icon('code', 14)} Copy All</button>
              <button type="button" id="downloadSrcBtn" class="btn btn-primary btn-sm">${icon('download', 14)} Download HTML</button>
            </div>
          </div>
          <div id="codeViewport" class="code-viewport ${settings.codeWrap ? 'is-wrapped' : ''}"></div>
        </section>
      </div>

      <!-- Right Column: Metadata & Live Customization -->
      <aside class="detail-aside">
        <section class="panel-surface" aria-label="Component specifications">
          <h2 class="section-title">Component Info</h2>
          <div class="info-list">
            <div class="info-row"><span class="info-key">Category</span><span class="info-val">${escapeHtml(category ? category.name : component.category)}</span></div>
            <div class="info-row"><span class="info-key">Complexity</span><span class="info-val">${escapeHtml(component.complexity)}</span></div>
            <div class="info-row"><span class="info-key">Responsive</span><span class="info-val">${component.responsive ? 'Yes' : 'Adaptive'}</span></div>
            <div class="info-row"><span class="info-key">Dependencies</span><span class="info-val">${escapeHtml(component.dependencies)}</span></div>
            <div class="info-row"><span class="info-key">Technologies</span><span class="info-val">${escapeHtml((component.technologies || []).join(', '))}</span></div>
            <div class="info-row"><span class="info-key">Tags</span><span class="info-val">${escapeHtml((component.tags || []).join(' · '))}</span></div>
          </div>
          <div style="border-top:1px solid var(--border-subtle);padding-top:12px;">
            <div class="info-key" style="margin-bottom:4px;">Accessibility</div>
            <p class="body-copy" style="font-size:0.82rem;">${escapeHtml(component.accessibility)}</p>
          </div>
          <div style="border-top:1px solid var(--border-subtle);padding-top:12px;">
            <div class="info-key" style="margin-bottom:4px;">Usage Instructions</div>
            <p class="body-copy" style="font-size:0.82rem;">${escapeHtml(component.usage)}</p>
          </div>
        </section>

        <section class="panel-surface" aria-label="Live component customization">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
            <h2 class="section-title">Customize</h2>
            <button type="button" id="resetCustomBtn" class="btn btn-ghost btn-sm">Reset Default</button>
          </div>
          <div class="customizer-controls">
            <div class="customizer-field">
              <div class="customizer-label-row"><label for="cPrimary">Primary Color</label><span class="mono" id="cPrimaryVal">${state.custom.primaryColor}</span></div>
              <div class="color-input-pair">
                <input id="cPrimary" type="color" class="color-picker" value="${state.custom.primaryColor}" />
                <input id="cPrimaryHex" type="text" class="field-input mono" value="${state.custom.primaryColor}" aria-label="Primary hex color" />
              </div>
            </div>
            <div class="customizer-field">
              <div class="customizer-label-row"><label for="cSecondary">Secondary Color</label><span class="mono" id="cSecondaryVal">${state.custom.secondaryColor}</span></div>
              <div class="color-input-pair">
                <input id="cSecondary" type="color" class="color-picker" value="${state.custom.secondaryColor}" />
                <input id="cSecondaryHex" type="text" class="field-input mono" value="${state.custom.secondaryColor}" aria-label="Secondary hex color" />
              </div>
            </div>
            <div class="customizer-field">
              <div class="customizer-label-row"><label for="cSurface">Surface Background</label><span class="mono" id="cSurfaceVal">${state.custom.surfaceBg}</span></div>
              <div class="color-input-pair">
                <input id="cSurface" type="color" class="color-picker" value="${state.custom.surfaceBg}" />
                <input id="cSurfaceHex" type="text" class="field-input mono" value="${state.custom.surfaceBg}" aria-label="Surface hex color" />
              </div>
            </div>
            <div class="customizer-field">
              <div class="customizer-label-row"><label for="cRadius">Border Radius</label><span class="mono" id="cRadiusVal">${state.custom.borderRadius}px</span></div>
              <input id="cRadius" type="range" class="range-slider" min="0" max="32" value="${state.custom.borderRadius}" />
            </div>
            <div class="customizer-field">
              <div class="customizer-label-row"><label for="cShadow">Shadow Intensity</label><span class="mono" id="cShadowVal">${state.custom.shadowIntensity}%</span></div>
              <input id="cShadow" type="range" class="range-slider" min="0" max="100" value="${state.custom.shadowIntensity}" />
            </div>
            <div class="customizer-field">
              <div class="customizer-label-row"><label for="cSpeed">Animation Speed</label><span class="mono" id="cSpeedVal">${state.custom.animSpeed}x</span></div>
              <input id="cSpeed" type="range" class="range-slider" min="0.25" max="2.5" step="0.25" value="${state.custom.animSpeed}" />
            </div>
            <div class="customizer-field">
              <div class="customizer-label-row"><label for="cFont">Font Size</label><span class="mono" id="cFontVal">${state.custom.fontSize}px</span></div>
              <input id="cFont" type="range" class="range-slider" min="12" max="22" value="${state.custom.fontSize}" />
            </div>
            <div class="customizer-field">
              <div class="customizer-label-row"><label for="cDir">Animation Direction</label></div>
              <select id="cDir" class="field-select">
                <option value="normal">Normal</option>
                <option value="reverse">Reverse</option>
                <option value="alternate">Alternate</option>
              </select>
            </div>
          </div>
        </section>
      </aside>
    </div>
  `;

  const iframe = container.querySelector('#detailIframe');
  const frameShell = container.querySelector('#detailFrameShell');
  const canvasWrap = container.querySelector('#detailCanvasWrap');
  const previewPanel = container.querySelector('#detailPreviewPanel');
  const codeViewport = container.querySelector('#codeViewport');
  const copyCurrentBtn = container.querySelector('#copyCurrentBtn');

  function getActiveCss() {
    return state.customized ? composeCustomizedCss(component.css, state.custom) : component.css;
  }

  function refreshPreview() {
    const currentSettings = storage.getSettings();
    iframe.srcdoc = buildPreviewDocument({
      html: component.html,
      css: component.css,
      js: component.js,
      bgMode: state.bgMode,
      custom: state.custom,
      reducedMotion: currentSettings.reducedMotion,
    });
  }

  function refreshCode() {
    const map = {
      html: { code: component.html, label: 'Copy HTML' },
      css: { code: getActiveCss(), label: 'Copy CSS' },
      js: { code: component.js || '// No JavaScript required for this component', label: 'Copy JS' },
    };
    const active = map[state.codeTab];
    codeViewport.innerHTML = renderHighlightedCodeTable(active.code, state.codeTab);
    copyCurrentBtn.innerHTML = `${icon('copy', 14)} ${active.label}`;
  }

  // Viewport buttons
  container.querySelectorAll('[data-vp]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.viewport = btn.dataset.vp;
      frameShell.dataset.viewport = state.viewport;
      container.querySelectorAll('[data-vp]').forEach((b) => b.classList.toggle('is-active', b === btn));
    });
  });

  // Preview background buttons
  container.querySelectorAll('[data-bg]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.bgMode = btn.dataset.bg;
      canvasWrap.dataset.bg = state.bgMode;
      container.querySelectorAll('[data-bg]').forEach((b) => b.classList.toggle('is-active', b === btn));
      refreshPreview();
    });
  });

  // Reset Preview & Fullscreen
  container.querySelector('#detailResetPreview').addEventListener('click', () => {
    refreshPreview();
    showToast('Preview reset');
  });

  const fsBtn = container.querySelector('#detailFullscreenBtn');
  fsBtn.addEventListener('click', () => {
    state.fullscreen = !state.fullscreen;
    previewPanel.classList.toggle('is-fullscreen', state.fullscreen);
    fsBtn.setAttribute('aria-pressed', String(state.fullscreen));
    fsBtn.innerHTML = state.fullscreen
      ? `${icon('minimize', 14)} Exit Fullscreen`
      : `${icon('maximize', 14)} Fullscreen`;
  });

  // Code Tabs
  container.querySelectorAll('[data-code-tab]').forEach((tab) => {
    tab.addEventListener('click', () => {
      state.codeTab = tab.dataset.codeTab;
      container.querySelectorAll('[data-code-tab]').forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      refreshCode();
    });
  });

  // Copy & Download
  copyCurrentBtn.addEventListener('click', async () => {
    const text =
      state.codeTab === 'html' ? component.html : state.codeTab === 'css' ? getActiveCss() : component.js || '';
    const ok = await copyToClipboard(text);
    showToast(ok ? `Copied ${state.codeTab.toUpperCase()} to clipboard` : 'Unable to copy automatically', ok ? 'success' : 'error');
  });

  container.querySelector('#copyAllBtn').addEventListener('click', async () => {
    const bundle = buildStandaloneBundle({
      component,
      css: component.css,
      custom: state.custom,
      bgMode: state.bgMode,
    });
    const ok = await copyToClipboard(bundle);
    showToast(ok ? 'Copied complete standalone HTML/CSS/JS bundle' : 'Unable to copy automatically', ok ? 'success' : 'error');
  });

  container.querySelector('#downloadSrcBtn').addEventListener('click', () => {
    const bundle = buildStandaloneBundle({
      component,
      css: component.css,
      custom: state.custom,
      bgMode: state.bgMode,
    });
    triggerFileDownload(`${component.id}.html`, bundle, 'text/html;charset=utf-8');
    showToast(`Downloaded ${component.id}.html`, 'success');
  });

  // Favorite & Collections
  const favBtn = container.querySelector('#detailFavBtn');
  favBtn.addEventListener('click', () => {
    const { favorited } = favoritesStore.toggleFavorite(component.id);
    favBtn.setAttribute('aria-pressed', String(favorited));
    favBtn.innerHTML = `${icon(favorited ? 'heart-filled' : 'heart', 16)}<span>${favorited ? 'Favorited' : 'Favorite'}</span>`;
    showToast(favorited ? `Saved "${component.name}" to Favorites` : 'Removed from Favorites', favorited ? 'success' : 'default');
    if (onGlobalStateChange) onGlobalStateChange('favorites');
  });

  container.querySelector('#detailColBtn').addEventListener('click', () => {
    openAddToCollectionModal(component, () => {
      if (onGlobalStateChange) onGlobalStateChange('collections');
    });
  });

  // Customizer Controls
  function bindColor(pickerId, hexId, valId, key) {
    const picker = container.querySelector(`#${pickerId}`);
    const hex = container.querySelector(`#${hexId}`);
    const val = container.querySelector(`#${valId}`);
    const apply = (color) => {
      state.custom[key] = color;
      state.customized = true;
      val.textContent = color;
      refreshPreview();
      if (state.codeTab === 'css') refreshCode();
    };
    picker.addEventListener('input', () => {
      hex.value = picker.value;
      apply(picker.value);
    });
    hex.addEventListener('change', () => {
      if (/^#[0-9a-fA-F]{6}$/.test(hex.value.trim())) {
        picker.value = hex.value.trim();
        apply(hex.value.trim());
      }
    });
  }

  bindColor('cPrimary', 'cPrimaryHex', 'cPrimaryVal', 'primaryColor');
  bindColor('cSecondary', 'cSecondaryHex', 'cSecondaryVal', 'secondaryColor');
  bindColor('cSurface', 'cSurfaceHex', 'cSurfaceVal', 'surfaceBg');

  function bindRange(id, valId, key, suffix) {
    const el = container.querySelector(`#${id}`);
    const out = container.querySelector(`#${valId}`);
    el.addEventListener('input', () => {
      state.custom[key] = Number(el.value);
      state.customized = true;
      out.textContent = `${el.value}${suffix}`;
      refreshPreview();
      if (state.codeTab === 'css') refreshCode();
    });
  }

  bindRange('cRadius', 'cRadiusVal', 'borderRadius', 'px');
  bindRange('cShadow', 'cShadowVal', 'shadowIntensity', '%');
  bindRange('cSpeed', 'cSpeedVal', 'animSpeed', 'x');
  bindRange('cFont', 'cFontVal', 'fontSize', 'px');

  const dirSel = container.querySelector('#cDir');
  dirSel.addEventListener('change', () => {
    state.custom.animDirection = dirSel.value;
    state.customized = true;
    refreshPreview();
    if (state.codeTab === 'css') refreshCode();
  });

  container.querySelector('#resetCustomBtn').addEventListener('click', () => {
    state.custom = { ...DEFAULT_CUSTOMIZATION };
    state.customized = false;
    container.querySelector('#cPrimary').value = DEFAULT_CUSTOMIZATION.primaryColor;
    container.querySelector('#cPrimaryHex').value = DEFAULT_CUSTOMIZATION.primaryColor;
    container.querySelector('#cPrimaryVal').textContent = DEFAULT_CUSTOMIZATION.primaryColor;
    container.querySelector('#cSecondary').value = DEFAULT_CUSTOMIZATION.secondaryColor;
    container.querySelector('#cSecondaryHex').value = DEFAULT_CUSTOMIZATION.secondaryColor;
    container.querySelector('#cSecondaryVal').textContent = DEFAULT_CUSTOMIZATION.secondaryColor;
    container.querySelector('#cSurface').value = DEFAULT_CUSTOMIZATION.surfaceBg;
    container.querySelector('#cSurfaceHex').value = DEFAULT_CUSTOMIZATION.surfaceBg;
    container.querySelector('#cSurfaceVal').textContent = DEFAULT_CUSTOMIZATION.surfaceBg;
    container.querySelector('#cRadius').value = String(DEFAULT_CUSTOMIZATION.borderRadius);
    container.querySelector('#cRadiusVal').textContent = `${DEFAULT_CUSTOMIZATION.borderRadius}px`;
    container.querySelector('#cShadow').value = String(DEFAULT_CUSTOMIZATION.shadowIntensity);
    container.querySelector('#cShadowVal').textContent = `${DEFAULT_CUSTOMIZATION.shadowIntensity}%`;
    container.querySelector('#cSpeed').value = String(DEFAULT_CUSTOMIZATION.animSpeed);
    container.querySelector('#cSpeedVal').textContent = `${DEFAULT_CUSTOMIZATION.animSpeed}x`;
    container.querySelector('#cFont').value = String(DEFAULT_CUSTOMIZATION.fontSize);
    container.querySelector('#cFontVal').textContent = `${DEFAULT_CUSTOMIZATION.fontSize}px`;
    dirSel.value = DEFAULT_CUSTOMIZATION.animDirection;
    refreshPreview();
    refreshCode();
    showToast('Customization reset to defaults');
  });

  refreshPreview();
  refreshCode();
}
