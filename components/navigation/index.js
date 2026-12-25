/**
 * NOVA UI — Category: Navigation & Menus (8 components)
 */
export const NAVIGATION_COMPONENTS = [
  {
    id: 'animated-tab-bar',
    name: 'Animated Tab Bar',
    description: 'Accessible tablist with smoothly gliding active indicator and keyboard arrow support.',
    category: 'navigation',
    tags: ['tabs', 'navigation', 'indicator', 'a11y'],
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    complexity: 'Intermediate',
    responsive: true,
    accessibility: 'Implements role="tablist", role="tab", aria-selected, and Left/Right arrow keys',
    dependencies: 'None',
    featured: true,
    usage: 'Click tabs or use Left/Right arrow keys to slide the indicator.',
    html: `<div class="nv-tabs-wrap">
  <div class="nv-tablist" role="tablist" id="nvTabs">
    <span class="nv-tab-pill" id="tabPill" aria-hidden="true"></span>
    <button type="button" role="tab" aria-selected="true" class="nv-tab">Overview</button>
    <button type="button" role="tab" aria-selected="false" class="nv-tab">Tokens</button>
    <button type="button" role="tab" aria-selected="false" class="nv-tab">Export</button>
  </div>
  <p class="nv-tab-panel" id="tabPanel">Active panel: Overview</p>
</div>`,
    css: `.nv-tabs-wrap { display: flex; flex-direction: column; align-items: center; gap: 12px; }
.nv-tablist {
  position: relative;
  display: inline-flex;
  padding: 4px;
  border-radius: var(--nova-radius, 12px);
  background: var(--nova-surface, #171A2E);
  border: 1px solid rgba(185,166,255,0.18);
}
.nv-tab-pill {
  position: absolute;
  top: 4px; bottom: 4px; left: 4px;
  border-radius: calc(var(--nova-radius, 12px) - 4px);
  background: var(--nova-primary, #7765F5);
  transition: transform calc(240ms / var(--nova-speed, 1)) cubic-bezier(0.22, 1, 0.36, 1), width 240ms ease;
}
.nv-tab {
  position: relative; z-index: 1;
  padding: 8px 16px; border: 0; background: transparent;
  color: #b9b7d6; font-size: 0.85rem; font-weight: 600; cursor: pointer;
}
.nv-tab[aria-selected="true"] { color: #fff; }
.nv-tab-panel { margin: 0; font-size: 0.82rem; color: #35D6C5; }`,
    js: `const tabs = [...document.querySelectorAll('#nvTabs .nv-tab')];
const pill = document.getElementById('tabPill');
const panel = document.getElementById('tabPanel');
function activate(idx) {
  tabs.forEach((t, i) => t.setAttribute('aria-selected', String(i === idx)));
  const active = tabs[idx];
  pill.style.width = active.offsetWidth + 'px';
  pill.style.transform = \`translateX(\${active.offsetLeft - 4}px)\`;
  panel.textContent = 'Active panel: ' + active.textContent;
}
tabs.forEach((t, i) => {
  t.addEventListener('click', () => activate(i));
  t.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { const n = (i + 1) % tabs.length; tabs[n].focus(); activate(n); }
    if (e.key === 'ArrowLeft') { const p = (i - 1 + tabs.length) % tabs.length; tabs[p].focus(); activate(p); }
  });
});
requestAnimationFrame(() => activate(0));`
  },
  {
    id: 'floating-navigation',
    name: 'Floating Navigation',
    description: 'Elevated floating dock navigation bar with smooth active highlight and keyboard support.',
    category: 'navigation',
    tags: ['navigation', 'floating', 'dock', 'bar'],
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    complexity: 'Beginner',
    responsive: true,
    accessibility: 'Uses semantic <nav> and aria-current="page"',
    dependencies: 'None',
    usage: 'Click any item to switch the active floating dock route.',
    html: `<nav class="nv-float-nav" aria-label="Primary dock">
  <button type="button" class="nv-fn-item" aria-current="page">Home</button>
  <button type="button" class="nv-fn-item">Catalog</button>
  <button type="button" class="nv-fn-item">Playground</button>
  <button type="button" class="nv-fn-item">Saved</button>
</nav>`,
    css: `.nv-float-nav {
  display: inline-flex;
  gap: 4px;
  padding: 6px;
  border-radius: 999px;
  background: rgba(23, 26, 46, 0.9);
  border: 1px solid rgba(185,166,255,0.24);
  box-shadow: 0 14px 32px rgba(0, 0, 0, 0.42);
}
.nv-fn-item {
  padding: 8px 16px;
  border: 0;
  border-radius: 999px;
  background: transparent;
  color: #b9b7d6;
  font-size: 0.84rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 160ms ease;
}
.nv-fn-item:hover { color: #F2F0FF; }
.nv-fn-item[aria-current="page"] { background: var(--nova-secondary, #35D6C5); color: #111322; }`,
    js: `const items = [...document.querySelectorAll('.nv-fn-item')];
items.forEach((btn) => btn.addEventListener('click', () => {
  items.forEach((i) => i.removeAttribute('aria-current'));
  btn.setAttribute('aria-current', 'page');
}));`
  },
  {
    id: 'glass-navigation-bar',
    name: 'Glass Navigation Bar',
    description: 'Translucent header navigation bar following the clean three-zone wordmark, links, and CTA layout.',
    category: 'navigation',
    tags: ['navbar', 'glassmorphism', 'header'],
    technologies: ['HTML5', 'CSS3'],
    complexity: 'Beginner',
    responsive: true,
    accessibility: 'Single-line non-wrapping controls with visible focus rings',
    dependencies: 'None',
    usage: 'Drop at the top of a dark viewport with position: sticky.',
    html: `<header class="nv-glass-nav">
  <span class="nv-gn-brand">NOVA</span>
  <nav class="nv-gn-links" aria-label="Demo navigation">
    <a href="#docs" onclick="return false">Docs</a>
    <a href="#ui" onclick="return false">Components</a>
    <a href="#lab" onclick="return false">Lab</a>
  </nav>
  <button type="button" class="nv-gn-cta">Launch</button>
</header>`,
    css: `.nv-glass-nav {
  width: min(460px, 100%);
  padding: 10px 16px;
  border-radius: var(--nova-radius, 12px);
  background: rgba(23,26,46,0.72);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(185,166,255,0.2);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}
.nv-gn-brand { font-weight: 800; letter-spacing: -0.02em; }
.nv-gn-links { display: flex; gap: 16px; font-size: 0.84rem; color: #b9b7d6; }
.nv-gn-links a { color: inherit; text-decoration: none; white-space: nowrap; }
.nv-gn-links a:hover { color: #35D6C5; }
.nv-gn-cta { padding: 7px 14px; border: 0; border-radius: 8px; background: var(--nova-primary, #7765F5); color: #fff; font-size: 0.8rem; font-weight: 600; cursor: pointer; }`,
    js: ''
  },
  {
    id: 'hamburger-menu-animation',
    name: 'Hamburger Menu Animation',
    description: 'Precision three-bar menu icon that morphs smoothly into a balanced close X with aria-expanded.',
    category: 'navigation',
    tags: ['hamburger', 'menu', 'icon', 'animation'],
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    complexity: 'Beginner',
    responsive: true,
    accessibility: 'Updates aria-expanded and reveals/hides an accessible menu list',
    dependencies: 'None',
    usage: 'Click the menu toggle to animate the bars and open the drawer panel.',
    html: `<div class="nv-ham-wrap">
  <button type="button" class="nv-ham" id="hamBtn" aria-expanded="false" aria-label="Toggle menu">
    <span></span><span></span><span></span>
  </button>
  <nav class="nv-ham-panel" id="hamPanel" hidden>
    <a href="#a" onclick="return false">Dashboard</a>
    <a href="#b" onclick="return false">Playground</a>
    <a href="#c" onclick="return false">Settings</a>
  </nav>
</div>`,
    css: `.nv-ham-wrap { display: flex; flex-direction: column; align-items: center; gap: 10px; }
.nv-ham {
  width: 46px; height: 46px;
  border-radius: var(--nova-radius, 10px);
  border: 1px solid rgba(185,166,255,0.24);
  background: var(--nova-surface, #171A2E);
  display: flex; flex-direction: column; justify-content: center; align-items: center; gap: 5px;
  cursor: pointer;
}
.nv-ham span { width: 20px; height: 2px; border-radius: 2px; background: #F2F0FF; transition: transform 220ms ease, opacity 180ms ease; }
.nv-ham[aria-expanded="true"] span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
.nv-ham[aria-expanded="true"] span:nth-child(2) { opacity: 0; }
.nv-ham[aria-expanded="true"] span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }
.nv-ham-panel { display: flex; gap: 14px; padding: 8px 14px; border-radius: 10px; background: #171A2E; border: 1px solid rgba(53,214,197,0.3); font-size: 0.82rem; }
.nv-ham-panel[hidden] { display: none; }
.nv-ham-panel a { color: #35D6C5; text-decoration: none; }`,
    js: `const b = document.getElementById('hamBtn');
const p = document.getElementById('hamPanel');
b.addEventListener('click', () => {
  const open = b.getAttribute('aria-expanded') !== 'true';
  b.setAttribute('aria-expanded', String(open));
  p.hidden = !open;
});`
  },
  {
    id: 'circular-menu',
    name: 'Circular Menu',
    description: 'Radial satellite action menu that fans buttons along an orbital arc around the center trigger.',
    category: 'navigation',
    tags: ['menu', 'circular', 'radial', 'animation'],
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    complexity: 'Intermediate',
    responsive: true,
    accessibility: 'Keyboard accessible radial buttons with labels',
    dependencies: 'None',
    usage: 'Click the central + trigger to expand or collapse radial actions.',
    html: `<div class="nv-radial" id="radialMenu">
  <button type="button" class="nv-rad-item" style="--a:-90deg" aria-label="Code">JS</button>
  <button type="button" class="nv-rad-item" style="--a:-18deg" aria-label="Style">CSS</button>
  <button type="button" class="nv-rad-item" style="--a:54deg" aria-label="3D">3D</button>
  <button type="button" class="nv-rad-item" style="--a:126deg" aria-label="SVG">SVG</button>
  <button type="button" class="nv-rad-item" style="--a:198deg" aria-label="UI">UI</button>
  <button type="button" class="nv-rad-center" id="radToggle" aria-expanded="false" aria-label="Toggle radial menu">+</button>
</div>`,
    css: `.nv-radial { position: relative; width: 170px; height: 170px; display: grid; place-items: center; }
.nv-rad-center {
  position: relative; z-index: 2; width: 48px; height: 48px; border-radius: 50%; border: 0;
  background: var(--nova-primary, #7765F5); color: #fff; font-size: 1.4rem; cursor: pointer;
  transition: transform 220ms ease;
}
.nv-radial.open .nv-rad-center { transform: rotate(45deg); background: var(--nova-secondary, #35D6C5); color: #111322; }
.nv-rad-item {
  position: absolute; width: 38px; height: 38px; border-radius: 50%;
  border: 1px solid rgba(185,166,255,0.3); background: #171A2E; color: #F2F0FF;
  font-size: 0.7rem; font-weight: 700; cursor: pointer; opacity: 0; pointer-events: none;
  transform: translate(0, 0) scale(0.5);
  transition: transform calc(300ms / var(--nova-speed, 1)) cubic-bezier(0.22, 1, 0.36, 1), opacity 200ms ease;
}
.nv-radial.open .nv-rad-item {
  opacity: 1; pointer-events: auto;
  transform: rotate(var(--a)) translate(62px) rotate(calc(-1 * var(--a))) scale(1);
}`,
    js: `const menu = document.getElementById('radialMenu');
const btn = document.getElementById('radToggle');
btn.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  btn.setAttribute('aria-expanded', String(open));
});`
  },
  {
    id: 'mega-menu',
    name: 'Mega Menu',
    description: 'Structured multi-column category dropdown panel with keyboard Escape dismissal.',
    category: 'navigation',
    tags: ['mega-menu', 'dropdown', 'navigation'],
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    complexity: 'Intermediate',
    responsive: true,
    accessibility: 'Supports click, Enter, and Escape keyboard control',
    dependencies: 'None',
    usage: 'Click Library Index to reveal the structured two-column mega panel.',
    html: `<div class="nv-mega">
  <button type="button" id="megaTrigger" class="nv-mega-btn" aria-expanded="true">Library Index ▾</button>
  <div class="nv-mega-panel" id="megaPanel">
    <div><strong>Core UI</strong><a href="#1" onclick="return false">Buttons</a><a href="#2" onclick="return false">Forms</a><a href="#3" onclick="return false">Cards</a></div>
    <div><strong>Creative</strong><a href="#4" onclick="return false">3D Playground</a><a href="#5" onclick="return false">Canvas FX</a><a href="#6" onclick="return false">Shaders</a></div>
  </div>
</div>`,
    css: `.nv-mega { width: min(360px, 100%); display: flex; flex-direction: column; align-items: flex-start; gap: 8px; }
.nv-mega-btn { padding: 8px 14px; border-radius: 9px; border: 1px solid rgba(185,166,255,0.24); background: var(--nova-surface, #171A2E); color: #F2F0FF; font-size: 0.85rem; font-weight: 600; cursor: pointer; }
.nv-mega-panel { width: 100%; display: grid; grid-template-columns: 1fr 1fr; gap: 14px; padding: 14px; border-radius: var(--nova-radius, 12px); background: #171A2E; border: 1px solid rgba(185,166,255,0.2); }
.nv-mega-panel[hidden] { display: none; }
.nv-mega-panel div { display: flex; flex-direction: column; gap: 6px; }
.nv-mega-panel strong { font-size: 0.74rem; color: #35D6C5; }
.nv-mega-panel a { font-size: 0.84rem; color: #c7c5e3; text-decoration: none; }
.nv-mega-panel a:hover { color: #F2F0FF; }`,
    js: `const t = document.getElementById('megaTrigger');
const p = document.getElementById('megaPanel');
t.addEventListener('click', () => {
  const open = p.hidden;
  p.hidden = !open;
  t.setAttribute('aria-expanded', String(open));
});
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { p.hidden = true; t.setAttribute('aria-expanded', 'false'); } });`
  },
  {
    id: 'bottom-navigation',
    name: 'Bottom Navigation',
    description: 'Thumb-friendly mobile bottom tab bar with crisp active rail and 44px touch targets.',
    category: 'navigation',
    tags: ['mobile', 'bottom-nav', 'tabs', 'touch'],
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    complexity: 'Beginner',
    responsive: true,
    accessibility: '44px minimum hit area and aria-current active semantics',
    dependencies: 'None',
    usage: 'Tap any bottom navigation slot to switch active state.',
    html: `<nav class="nv-bnav" aria-label="Mobile sections">
  <button type="button" class="nv-bn-btn" aria-current="page">Home</button>
  <button type="button" class="nv-bn-btn">Explore</button>
  <button type="button" class="nv-bn-btn">Saved</button>
  <button type="button" class="nv-bn-btn">Lab</button>
</nav>`,
    css: `.nv-bnav {
  width: min(360px, 100%);
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  padding: 6px;
  border-radius: var(--nova-radius, 14px);
  background: var(--nova-surface, #171A2E);
  border: 1px solid rgba(185,166,255,0.2);
}
.nv-bn-btn {
  position: relative;
  min-height: 44px;
  border: 0;
  border-radius: 10px;
  background: transparent;
  color: #9a98b8;
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
}
.nv-bn-btn[aria-current="page"] { color: var(--nova-secondary, #35D6C5); background: rgba(53,214,197,0.1); }`,
    js: `const btns = [...document.querySelectorAll('.nv-bn-btn')];
btns.forEach((b) => b.addEventListener('click', () => {
  btns.forEach((x) => x.removeAttribute('aria-current'));
  b.setAttribute('aria-current', 'page');
}));`
  },
  {
    id: 'animated-breadcrumbs',
    name: 'Animated Breadcrumbs',
    description: 'Interactive path breadcrumb trail with animated underline hover and dynamic depth drill-down.',
    category: 'navigation',
    tags: ['breadcrumbs', 'navigation', 'path'],
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    complexity: 'Beginner',
    responsive: true,
    accessibility: 'Uses semantic <nav aria-label="Breadcrumb"> and ordered list',
    dependencies: 'None',
    usage: 'Click any parent segment to navigate up the trail, or Reset Trail to restore.',
    html: `<div class="nv-bc-wrap">
  <nav aria-label="Breadcrumb"><ol class="nv-bc" id="nvBc"></ol></nav>
  <button type="button" id="bcReset" class="nv-bc-reset">Reset Trail</button>
</div>`,
    css: `.nv-bc-wrap { display: flex; flex-direction: column; align-items: center; gap: 10px; }
.nv-bc { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin: 0; padding: 0; list-style: none; font-size: 0.86rem; }
.nv-bc li { display: inline-flex; align-items: center; gap: 8px; }
.nv-bc li + li::before { content: '/'; color: rgba(185,166,255,0.35); }
.nv-bc button { border: 0; background: transparent; color: #b9b7d6; cursor: pointer; padding: 2px 0; border-bottom: 1.5px solid transparent; transition: all 160ms ease; }
.nv-bc button:hover { color: #35D6C5; border-bottom-color: #35D6C5; }
.nv-bc .cur { color: #F2F0FF; font-weight: 600; }
.nv-bc-reset { padding: 5px 10px; border-radius: 7px; border: 1px solid rgba(185,166,255,0.22); background: transparent; color: #b9b7d6; font-size: 0.74rem; cursor: pointer; }`,
    js: `const full = ['NOVA UI', 'Navigation', 'Patterns', 'Animated Breadcrumbs'];
let trail = [...full];
const ol = document.getElementById('nvBc');
function draw() {
  ol.innerHTML = trail.map((t, i) => i === trail.length - 1
    ? '<li><span class="cur" aria-current="page">' + t + '</span></li>'
    : '<li><button type="button" data-i="' + i + '">' + t + '</button></li>'
  ).join('');
}
ol.addEventListener('click', (e) => {
  if (e.target.dataset.i !== undefined) { trail = trail.slice(0, Number(e.target.dataset.i) + 1); draw(); }
});
document.getElementById('bcReset').addEventListener('click', () => { trail = [...full]; draw(); });
draw();`
  }
];
