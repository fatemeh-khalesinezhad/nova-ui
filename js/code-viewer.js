import { buildPreviewDocument } from './preview-manager.js';

/**
 * Safe syntax highlighter with line numbers, copy helpers, and standalone file downloader.
 */
export function escapeHtml(text) {
  return String(text || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function highlightLine(line, lang) {
  const escaped = escapeHtml(line);

  if (lang === 'html') {
    if (escaped.trim().startsWith('&lt;!--')) {
      return `<span class="tok-comment">${escaped}</span>`;
    }
    return escaped
      .replace(/(&lt;\/?)([a-zA-Z0-9-]+)/g, '$1<span class="tok-tag">$2</span>')
      .replace(/([a-zA-Z-:]+)=(&quot;[^&]*&quot;)/g, '<span class="tok-attr">$1</span>=<span class="tok-string">$2</span>');
  }

  if (lang === 'css') {
    if (escaped.trim().startsWith('/*') || escaped.trim().startsWith('*')) {
      return `<span class="tok-comment">${escaped}</span>`;
    }
    return escaped
      .replace(/(--[a-zA-Z0-9-]+|[a-z-]+)(?=\s*:)/g, '<span class="tok-prop">$1</span>')
      .replace(/(#[0-9a-fA-F]{3,8}\b|\b\d+(?:\.\d+)?(?:px|rem|em|%|deg|vh|vw|ms|s)?\b)/g, '<span class="tok-number">$1</span>')
      .replace(/(@[a-z-]+)/g, '<span class="tok-keyword">$1</span>');
  }

  if (lang === 'js') {
    if (escaped.trim().startsWith('//')) {
      return `<span class="tok-comment">${escaped}</span>`;
    }
    return escaped
      .replace(/(&#39;[^&#]*&#39;|'[^']*'|&quot;[^&]*&quot;|`[^`]*`)/g, '<span class="tok-string">$1</span>')
      .replace(
        /\b(const|let|var|function|return|if|else|for|while|new|class|true|false|null|undefined|async|await|try|catch|document|window|Math)\b/g,
        '<span class="tok-keyword">$1</span>'
      )
      .replace(/\b(\d+(?:\.\d+)?)\b/g, '<span class="tok-number">$1</span>');
  }

  return escaped;
}

export function renderHighlightedCodeTable(code, lang) {
  const raw = String(code || '').replace(/\r\n/g, '\n');
  const lines = raw ? raw.split('\n') : ['// No JavaScript required for this component'];

  const rows = lines
    .map(
      (line, idx) =>
        `<tr><td class="code-line-num">${idx + 1}</td><td class="code-line-text">${highlightLine(line, lang) || ' '}</td></tr>`
    )
    .join('');

  return `<table class="code-table" role="presentation"><tbody>${rows}</tbody></table>`;
}

export async function copyToClipboard(text) {
  const value = String(text || '');
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(value);
      return true;
    }
  } catch {
    // Fallback below
  }
  try {
    const area = document.createElement('textarea');
    area.value = value;
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(area);
    return ok;
  } catch {
    return false;
  }
}

export function triggerFileDownload(filename, content, mimeType = 'text/plain;charset=utf-8') {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function buildStandaloneBundle({ component, css, custom, bgMode = 'midnight' }) {
  return buildPreviewDocument({
    html: component.html,
    css: css ?? component.css,
    js: component.js,
    custom,
    bgMode,
    standalone: true,
  });
}
