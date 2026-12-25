import { icon } from './icons.js';
import { getAllComponents, getComponentById } from './catalog.js';
import { storage } from './storage.js';
import { buildPreviewDocument, validateJavaScriptSyntax } from './preview-manager.js';
import { escapeHtml, copyToClipboard, triggerFileDownload } from './code-viewer.js';
import { showToast } from './ui-helpers.js';

/**
 * Sandboxed Interactive Playground:
 * Live HTML / CSS / JS editors, isolated iframe execution,
 * pre-run JS syntax check, runtime error bridge, responsive controls, and export.
 */
export function renderPlaygroundView(container, initialComponentId = null) {
  const all = getAllComponents();
  const initialComp = getComponentById(initialComponentId) || all[0];
  const settings = storage.getSettings();
  const channelId = `pg_${Date.now().toString(36)}`;

  const state = {
    selectedId: initialComp.id,
    activeTab: 'html',
    html: initialComp.html,
    css: initialComp.css,
    js: initialComp.js || '',
    viewport: 'desktop',
    bgMode: settings.defaultPreviewBg || 'midnight',
    fullscreen: false,
    error: null,
    logs: [],
  };

  const optionsHtml = all
    .map(
      (c) =>
        `<option value="${escapeHtml(c.id)}" ${c.id === state.selectedId ? 'selected' : ''}>${escapeHtml(c.name)}</option>`
    )
    .join('');

  container.innerHTML = `
    <div class="page-header">
      <div class="page-header-copy">
        <h1 class="page-title">Interactive Playground</h1>
        <p class="lead-copy">Edit HTML, CSS, and JavaScript inside an isolated sandboxed iframe without affecting NOVA UI.</p>
      </div>
      <div class="page-header-actions">
        <label class="sr-only" for="pgCompSelect">Load component template</label>
        <select id="pgCompSelect" class="field-select" style="width:240px;">${optionsHtml}</select>
        <button type="button" id="pgRunBtn" class="btn btn-primary">${icon('play', 15)} Run</button>
        <button type="button" id="pgResetBtn" class="btn btn-secondary">${icon('refresh', 15)} Reset</button>
        <button type="button" id="pgCopyBtn" class="btn btn-secondary">${icon('copy', 15)} Copy</button>
        <button type="button" id="pgDownloadBtn" class="btn btn-ghost">${icon('download', 15)} Export</button>
      </div>
    </div>

    <div class="playground-shell">
      <!-- Code Editors -->
      <section class="playground-editors" aria-label="Code editors">
        <div class="code-toolbar">
          <div class="segmented" role="tablist" aria-label="Editor file tabs">
            <button type="button" role="tab" aria-selected="true" class="segmented-btn is-active" data-ed-tab="html">index.html</button>
            <button type="button" role="tab" aria-selected="false" class="segmented-btn" data-ed-tab="css">style.css</button>
            <button type="button" role="tab" aria-selected="false" class="segmented-btn" data-ed-tab="js">script.js</button>
          </div>
          <span class="meta-line mono">Ctrl+Enter to Run</span>
        </div>
        <textarea
          id="pgEditor"
          class="editor-textarea"
          spellcheck="false"
          aria-label="Active source editor"
        ></textarea>
        <div id="pgErrorBanner" class="playground-error-banner" hidden role="alert">
          <span id="pgErrorText"></span>
          <button type="button" id="pgClearErr" class="btn btn-ghost btn-sm">Dismiss</button>
        </div>
        <div id="pgConsole" class="playground-console" aria-live="polite">
          <span>Sandbox console ready. Output and runtime errors appear here.</span>
        </div>
      </section>

      <!-- Isolated Preview -->
      <section class="preview-panel" id="pgPreviewPanel" aria-label="Sandboxed live output">
        <div class="preview-toolbar">
          <div class="preview-toolbar-group">
            <div class="segmented" role="group" aria-label="Playground viewport size">
              <button type="button" class="segmented-btn is-active" data-pg-vp="desktop">${icon('monitor', 14)} Desktop</button>
              <button type="button" class="segmented-btn" data-pg-vp="tablet">${icon('tablet', 14)} Tablet</button>
              <button type="button" class="segmented-btn" data-pg-vp="mobile">${icon('smartphone', 14)} Mobile</button>
            </div>
            <div class="segmented" role="group" aria-label="Playground background">
              <button type="button" class="segmented-btn ${state.bgMode === 'midnight' ? 'is-active' : ''}" data-pg-bg="midnight">Midnight</button>
              <button type="button" class="segmented-btn ${state.bgMode === 'grid' ? 'is-active' : ''}" data-pg-bg="grid">Grid</button>
              <button type="button" class="segmented-btn ${state.bgMode === 'light' ? 'is-active' : ''}" data-pg-bg="light">Light</button>
            </div>
          </div>
          <button type="button" id="pgFsBtn" class="btn btn-ghost btn-sm" aria-pressed="false">
            ${icon('maximize', 14)} Fullscreen
          </button>
        </div>
        <div class="preview-canvas-wrap" id="pgCanvasWrap" data-bg="${escapeHtml(state.bgMode)}" style="min-height:510px;">
          <div class="preview-frame-shell" id="pgFrameShell" data-viewport="desktop" style="height:490px;">
            <iframe
              id="pgIframe"
              class="preview-iframe"
              sandbox="allow-scripts"
              title="Sandboxed playground preview"
            ></iframe>
          </div>
        </div>
      </section>
    </div>
  `;

  const editor = container.querySelector('#pgEditor');
  const iframe = container.querySelector('#pgIframe');
  const errorBanner = container.querySelector('#pgErrorBanner');
  const errorText = container.querySelector('#pgErrorText');
  const consoleBox = container.querySelector('#pgConsole');
  const frameShell = container.querySelector('#pgFrameShell');
  const canvasWrap = container.querySelector('#pgCanvasWrap');
  const previewPanel = container.querySelector('#pgPreviewPanel');
  const select = container.querySelector('#pgCompSelect');

  function syncEditorFromState() {
    editor.value = state[state.activeTab] || '';
  }

  function showError(msg) {
    state.error = msg;
    if (msg) {
      errorText.textContent = `Sandbox Error: ${msg}`;
      errorBanner.hidden = false;
      appendConsole(msg, 'error');
    } else {
      errorBanner.hidden = true;
      errorText.textContent = '';
    }
  }

  function appendConsole(text, kind = 'log') {
    const line = document.createElement('div');
    line.className = kind === 'error' ? 'console-entry-error' : 'console-entry-log';
    line.textContent = `${kind === 'error' ? '[Error]' : '[Log]'} ${text}`;
    consoleBox.appendChild(line);
    consoleBox.scrollTop = consoleBox.scrollHeight;
  }

  function runPreview() {
    state[state.activeTab] = editor.value;
    showError(null);
    consoleBox.innerHTML = '<span>Running in isolated sandbox...</span>';

    const check = validateJavaScriptSyntax(state.js);
    if (!check.valid) {
      showError(check.error);
      return;
    }

    const currentSettings = storage.getSettings();
    iframe.srcdoc = buildPreviewDocument({
      html: state.html,
      css: state.css,
      js: state.js,
      bgMode: state.bgMode,
      reducedMotion: currentSettings.reducedMotion,
      channelId,
    });
  }

  // Listen for sandbox runtime errors & console logs cleanly
  const onMessage = (event) => {
    const data = event.data;
    if (!data || data.source !== 'nova-sandbox' || data.channel !== channelId) return;
    if (data.type === 'error') {
      showError(data.payload);
    } else if (data.type === 'log') {
      appendConsole(data.payload, 'log');
    }
  };
  window.addEventListener('message', onMessage);

  // Editor Tab switching
  container.querySelectorAll('[data-ed-tab]').forEach((tab) => {
    tab.addEventListener('click', () => {
      state[state.activeTab] = editor.value;
      state.activeTab = tab.dataset.edTab;
      container.querySelectorAll('[data-ed-tab]').forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      syncEditorFromState();
      editor.focus();
    });
  });

  // Live typing & Ctrl+Enter shortcut
  let autoTimer = null;
  editor.addEventListener('input', () => {
    state[state.activeTab] = editor.value;
    if (storage.getSettings().autoRunPlayground) {
      clearTimeout(autoTimer);
      autoTimer = setTimeout(runPreview, 420);
    }
  });

  editor.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      runPreview();
    }
  });

  // Template selector
  select.addEventListener('change', () => {
    const comp = getComponentById(select.value);
    if (!comp) return;
    state.selectedId = comp.id;
    state.html = comp.html;
    state.css = comp.css;
    state.js = comp.js || '';
    syncEditorFromState();
    runPreview();
    showToast(`Loaded "${comp.name}" into Playground`);
  });

  // Toolbar controls
  container.querySelector('#pgRunBtn').addEventListener('click', runPreview);
  container.querySelector('#pgClearErr').addEventListener('click', () => showError(null));

  container.querySelector('#pgResetBtn').addEventListener('click', () => {
    const comp = getComponentById(state.selectedId) || initialComp;
    state.html = comp.html;
    state.css = comp.css;
    state.js = comp.js || '';
    syncEditorFromState();
    runPreview();
    showToast('Playground reset to component source');
  });

  container.querySelector('#pgCopyBtn').addEventListener('click', async () => {
    state[state.activeTab] = editor.value;
    const bundle = buildPreviewDocument({
      html: state.html,
      css: state.css,
      js: state.js,
      bgMode: state.bgMode,
      standalone: true,
    });
    const ok = await copyToClipboard(bundle);
    showToast(ok ? 'Copied sandbox HTML bundle' : 'Unable to copy automatically', ok ? 'success' : 'error');
  });

  container.querySelector('#pgDownloadBtn').addEventListener('click', () => {
    state[state.activeTab] = editor.value;
    const bundle = buildPreviewDocument({
      html: state.html,
      css: state.css,
      js: state.js,
      bgMode: state.bgMode,
      standalone: true,
    });
    triggerFileDownload(`${state.selectedId}-playground.html`, bundle, 'text/html;charset=utf-8');
    showToast('Exported standalone HTML file', 'success');
  });

  // Viewport & background controls
  container.querySelectorAll('[data-pg-vp]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.viewport = btn.dataset.pgVp;
      frameShell.dataset.viewport = state.viewport;
      container.querySelectorAll('[data-pg-vp]').forEach((b) => b.classList.toggle('is-active', b === btn));
    });
  });

  container.querySelectorAll('[data-pg-bg]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.bgMode = btn.dataset.pgBg;
      canvasWrap.dataset.bg = state.bgMode;
      container.querySelectorAll('[data-pg-bg]').forEach((b) => b.classList.toggle('is-active', b === btn));
      runPreview();
    });
  });

  const fsBtn = container.querySelector('#pgFsBtn');
  fsBtn.addEventListener('click', () => {
    state.fullscreen = !state.fullscreen;
    previewPanel.classList.toggle('is-fullscreen', state.fullscreen);
    fsBtn.setAttribute('aria-pressed', String(state.fullscreen));
    fsBtn.innerHTML = state.fullscreen
      ? `${icon('minimize', 14)} Exit Fullscreen`
      : `${icon('maximize', 14)} Fullscreen`;
  });

  syncEditorFromState();
  runPreview();

  return () => {
    window.removeEventListener('message', onMessage);
    clearTimeout(autoTimer);
  };
}
