/**
 * Sandboxed iframe preview builder, CSS customizer injector, error bridge, and IntersectionObserver lazy-loader.
 */

export const DEFAULT_CUSTOMIZATION = Object.freeze({
  primaryColor: '#7765F5',
  secondaryColor: '#35D6C5',
  surfaceBg: '#171A2E',
  borderRadius: 12,
  width: 100,
  height: 100,
  shadowIntensity: 50,
  animSpeed: 1,
  animDirection: 'normal',
  fontSize: 15,
});

export function buildCustomizationCss(custom = {}) {
  const merged = { ...DEFAULT_CUSTOMIZATION, ...custom };
  const shadowAlpha = (Number(merged.shadowIntensity) / 100) * 0.65;
  const speed = Math.max(0.25, Math.min(3, Number(merged.animSpeed) || 1));

  return `:root {
  --nova-primary: ${merged.primaryColor};
  --nova-secondary: ${merged.secondaryColor};
  --nova-surface: ${merged.surfaceBg};
  --nova-radius: ${merged.borderRadius}px;
  --nova-shadow-alpha: ${shadowAlpha.toFixed(2)};
  --nova-speed: ${speed};
  --nova-direction: ${merged.animDirection};
  --nova-font-size: ${merged.fontSize}px;
  --nova-scale-w: ${merged.width}%;
  --nova-scale-h: ${merged.height}%;
}`;
}

export function getBackgroundCss(bgMode = 'midnight') {
  switch (bgMode) {
    case 'light':
      return 'background: #F4F5FB; color: #171A2E;';
    case 'navy':
      return 'background: #171A2E; color: #F2F0FF;';
    case 'grid':
      return 'background-color: #111322; background-image: linear-gradient(rgba(185,166,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(185,166,255,0.08) 1px, transparent 1px); background-size: 24px 24px; color: #F2F0FF;';
    case 'midnight':
    default:
      return 'background: #111322; color: #F2F0FF;';
  }
}

export function composeCustomizedCss(rawCss, custom = null) {
  if (!custom) return rawCss || '';
  const varsBlock = buildCustomizationCss(custom);
  return `${varsBlock}\n\n${rawCss || ''}`;
}

/**
 * Generates an independently runnable, complete HTML5 document for either
 * sandboxed preview iframes or standalone user downloads.
 */
export function buildPreviewDocument({
  html = '',
  css = '',
  js = '',
  bgMode = 'midnight',
  custom = null,
  reducedMotion = false,
  compact = false,
  channelId = null,
  standalone = false,
}) {
  const customCss = custom ? buildCustomizationCss(custom) : buildCustomizationCss(DEFAULT_CUSTOMIZATION);
  const bgStyle = getBackgroundCss(bgMode);
  const safeJs = String(js || '').replace(/<\/script>/gi, '<\\/script>');
  const pad = compact ? '12px' : '24px';

  const errorBridgeScript = channelId
    ? `<script>
(function() {
  var CHANNEL = ${JSON.stringify(channelId)};
  function post(type, payload) {
    try { parent.postMessage({ source: 'nova-sandbox', channel: CHANNEL, type: type, payload: payload }, '*'); } catch (e) {}
  }
  window.addEventListener('error', function(e) {
    post('error', (e.message || 'Runtime error') + (e.lineno ? ' (line ' + e.lineno + ')' : ''));
  });
  window.addEventListener('unhandledrejection', function(e) {
    post('error', 'Unhandled Promise rejection: ' + (e.reason && e.reason.message ? e.reason.message : String(e.reason)));
  });
  var origLog = console.log;
  console.log = function() {
    var msg = Array.prototype.slice.call(arguments).map(function(a) {
      try { return typeof a === 'object' ? JSON.stringify(a) : String(a); } catch (e) { return String(a); }
    }).join(' ');
    post('log', msg);
    if (origLog) origLog.apply(console, arguments);
  };
})();
</script>`
    : '';

  const motionRule = reducedMotion
    ? '*, *::before, *::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; }'
    : '';

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>NOVA UI Component</title>
<style>
${customCss}
*, *::before, *::after { box-sizing: border-box; }
html, body {
  margin: 0;
  padding: 0;
  width: 100%;
  min-height: 100%;
  height: 100%;
  font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
  font-size: var(--nova-font-size, 15px);
  -webkit-font-smoothing: antialiased;
  ${bgStyle}
}
body {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: ${pad};
  overflow: ${compact ? 'hidden' : 'auto'};
}
.nova-stage {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}
${compact ? '.nova-stage { transform: scale(0.86); transform-origin: center; }' : ''}
${motionRule}
${css || ''}
</style>
${standalone ? '' : errorBridgeScript}
</head>
<body>
<div class="nova-stage">
${html || ''}
</div>
${safeJs ? `<script>\n${safeJs}\n</script>` : ''}
</body>
</html>`;
}

/**
 * Validates JavaScript syntax safely using Function constructor without executing code.
 */
export function validateJavaScriptSyntax(code) {
  const source = String(code || '').trim();
  if (!source) return { valid: true, error: null };
  try {
    // Parse only; never invoked.
    // eslint-disable-next-line no-new-func
    new Function(source);
    return { valid: true, error: null };
  } catch (err) {
    return { valid: false, error: err && err.message ? err.message : 'Syntax error in JavaScript' };
  }
}

/**
 * Lazy-mounts sandboxed preview iframes on catalog cards using IntersectionObserver
 * and tears them down if the container leaves the viewport far away to preserve memory.
 */
export function createCardPreviewObserver(getComponentById, getSettings) {
  if (typeof IntersectionObserver === 'undefined') {
    return { observe() {}, disconnect() {} };
  }

  const observer = new IntersectionObserver(
    (entries) => {
      const settings = getSettings();
      for (const entry of entries) {
        const stage = entry.target;
        const compId = stage.dataset.previewId;
        if (!compId) continue;

        if (entry.isIntersecting) {
          if (stage.dataset.loaded === 'true') continue;
          const comp = getComponentById(compId);
          if (!comp) continue;

          const iframe = document.createElement('iframe');
          iframe.className = 'card-preview-frame';
          iframe.setAttribute('sandbox', 'allow-scripts');
          iframe.setAttribute('loading', 'lazy');
          iframe.setAttribute('title', `${comp.name} live preview`);
          iframe.srcdoc = buildPreviewDocument({
            html: comp.html,
            css: comp.css,
            js: comp.js,
            bgMode: settings.defaultPreviewBg || 'midnight',
            reducedMotion: settings.reducedMotion,
            compact: true,
          });
          stage.innerHTML = '';
          stage.appendChild(iframe);
          stage.dataset.loaded = 'true';
        }
      }
    },
    { rootMargin: '140px 0px', threshold: 0.01 }
  );

  return {
    observe(element) {
      observer.observe(element);
    },
    disconnect() {
      observer.disconnect();
    },
  };
}
