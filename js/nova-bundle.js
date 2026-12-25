(() => {
  // js/icons.js
  var PATHS = {
    home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5"/>',
    compass: '<circle cx="12" cy="12" r="9"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/>',
    "layout-grid": '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/>',
    "mouse-pointer": '<path d="m4 4 7.07 17 2.51-7.39L21 11.07z"/><path d="m13.5 13.5 5 5"/>',
    "text-cursor": '<path d="M4 7V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v1"/><path d="M9 12h6"/><rect x="4" y="8" width="16" height="8" rx="2"/><path d="M4 17v1a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-1"/>',
    sparkles: '<path d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9z"/>',
    box: '<path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>',
    wand: '<path d="m15 4-1 1 5 5 1-1a2.12 2.12 0 0 0 0-3l-2-2a2.12 2.12 0 0 0-3 0Z"/><path d="m14 5-9.5 9.5a2.12 2.12 0 0 0 3 3L17 8"/><path d="M5 4v2"/><path d="M4 5h2"/>',
    loader: '<path d="M12 2v4"/><path d="M12 18v4"/><path d="m4.93 4.93 2.83 2.83"/><path d="m16.24 16.24 2.83 2.83"/><path d="M2 12h4"/><path d="M18 12h4"/><path d="m4.93 19.07 2.83-2.83"/><path d="m16.24 7.76 2.83-2.83"/>',
    layers: '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 12 12 17 22 12"/><polyline points="2 17 12 22 22 17"/>',
    flask: '<path d="M10 2v7.31L4.72 18.5A2 2 0 0 0 6.45 21.5h11.1a2 2 0 0 0 1.73-3L14 9.31V2"/><path d="M8.5 2h7"/><path d="M7 16h10"/>',
    heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
    "heart-filled": '<path fill="currentColor" d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
    clock: '<circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/>',
    folder: '<path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
    code: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
    terminal: '<polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
    menu: '<line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/>',
    "panel-left": '<rect x="3" y="3" width="18" height="18" rx="2"/><line x1="9" y1="3" x2="9" y2="21"/>',
    copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
    refresh: '<path d="M3 12a9 9 0 0 1 15.5-6.36L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15.5 6.36L3 16"/><path d="M8 16H3v5"/>',
    maximize: '<polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/>',
    minimize: '<polyline points="4 14 10 14 10 20"/><polyline points="20 10 14 10 14 4"/><line x1="14" y1="10" x2="21" y2="3"/><line x1="3" y1="21" x2="10" y2="14"/>',
    play: '<polygon points="6 4 20 12 6 20 6 4"/>',
    plus: '<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',
    trash: '<polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
    edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4Z"/>',
    x: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
    monitor: '<rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>',
    tablet: '<rect x="4" y="2" width="16" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/>',
    smartphone: '<rect x="5" y="2" width="14" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/>',
    bookmark: '<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2Z"/>',
    "arrow-left": '<line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>',
    "arrow-right": '<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>',
    check: '<polyline points="20 6 9 17 4 12"/>'
  };
  function icon(name, size = 18) {
    const inner = PATHS[name] || PATHS.box;
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
  }

  // data/categories.json
  var categories_default = [
    {
      id: "buttons",
      name: "Buttons & Controls",
      navLabel: "Buttons & Controls",
      description: "Tactile buttons, magnetic physics, loading states, switches, checkboxes, and radio controls.",
      icon: "mouse-pointer"
    },
    {
      id: "forms",
      name: "Forms & Inputs",
      navLabel: "Forms & Inputs",
      description: "Accessible login flows, floating labels, OTP inputs, password meters, multi-step wizards, and client validation.",
      icon: "text-cursor"
    },
    {
      id: "cards",
      name: "Cards & Layouts",
      navLabel: "Cards & Layouts",
      description: "Glassmorphism surfaces, 3D tilt cards, holographic foils, expanding flex strips, spotlights, and stacked decks.",
      icon: "layout-grid"
    },
    {
      id: "navigation",
      name: "Navigation",
      navLabel: "Navigation",
      description: "Keyboard-friendly tab bars, glass headers, floating docks, circular radial menus, mega menus, and breadcrumbs.",
      icon: "compass"
    },
    {
      id: "animations",
      name: "Animations & Motion",
      navLabel: "Animations & Motion",
      description: "SVG masks, kinetic typography, liquid blobs, particle fireworks, parallax depth, and scroll reveals.",
      icon: "sparkles"
    },
    {
      id: "3d",
      name: "3D Playground",
      navLabel: "3D Playground",
      description: "Interactive CSS 3D cubes, dice, pyramids, spheres, carousels, galleries, and drag-rotatable volumes.",
      icon: "box"
    },
    {
      id: "interactions",
      name: "Interactive Effects",
      navLabel: "Interactive Effects",
      description: "Custom cursors, magnetic links, cursor trails, spotlight lenses, draggables, image distortion, and comparison sliders.",
      icon: "wand"
    },
    {
      id: "loaders",
      name: "Loaders",
      navLabel: "Loaders",
      description: "Spinners, dual rings, morphing indicators, skeletons, circular progress meters, toasts, and tooltips.",
      icon: "loader"
    },
    {
      id: "backgrounds",
      name: "Backgrounds",
      navLabel: "Backgrounds",
      description: "Animated grids, interactive Canvas particles, starfields, auroras, procedural noise, meshes, and wave fields.",
      icon: "layers"
    },
    {
      id: "experiments",
      name: "Mini Experiments",
      navLabel: "Mini Experiments",
      description: "Creative coding sandboxes including interactive flow fields, audio-reactive visualizers, spring physics, and pixel matrices.",
      icon: "flask"
    }
  ];

  // components/buttons/index.js
  var BUTTON_COMPONENTS = [
    {
      id: "gradient-button",
      name: "Gradient Button",
      description: "Smooth directional gradient CTA with hover sheen, active press depth, and disabled state.",
      category: "buttons",
      tags: ["button", "gradient", "cta", "hover"],
      technologies: ["HTML5", "CSS3"],
      complexity: "Beginner",
      responsive: true,
      accessibility: "WCAG AA contrast, keyboard focus ring, disabled attribute",
      dependencies: "None",
      featured: true,
      usage: "Use for primary actions. Customize --nova-primary and --nova-secondary to shift the gradient angle and hues.",
      html: `<div class="btn-row">
  <button type="button" class="nv-grad-btn">Deploy Build</button>
  <button type="button" class="nv-grad-btn" disabled>Disabled</button>
</div>`,
      css: `.btn-row { display: flex; gap: 12px; flex-wrap: wrap; align-items: center; }
.nv-grad-btn {
  position: relative;
  padding: 12px 26px;
  border: 0;
  border-radius: var(--nova-radius, 12px);
  font-size: var(--nova-font-size, 15px);
  font-weight: 600;
  color: #fff;
  cursor: pointer;
  background: linear-gradient(135deg, var(--nova-primary, #7765F5), var(--nova-secondary, #35D6C5));
  background-size: 180% 180%;
  box-shadow: 0 10px 26px rgba(119, 101, 245, var(--nova-shadow-alpha, 0.35));
  transition: transform calc(180ms / var(--nova-speed, 1)) ease, background-position calc(320ms / var(--nova-speed, 1)) ease, box-shadow 180ms ease;
}
.nv-grad-btn:hover:not(:disabled) {
  background-position: 100% 50%;
  transform: translateY(-2px);
  box-shadow: 0 14px 32px rgba(53, 214, 197, 0.32);
}
.nv-grad-btn:active:not(:disabled) { transform: translateY(0) scale(0.98); }
.nv-grad-btn:focus-visible { outline: 2px solid var(--nova-secondary, #35D6C5); outline-offset: 3px; }
.nv-grad-btn:disabled { opacity: 0.45; cursor: not-allowed; box-shadow: none; }`,
      js: ""
    },
    {
      id: "neon-glow-button",
      name: "Neon Glow Button",
      description: "Crisp luminous outline button with controlled radial halo on hover and toggleable active state.",
      category: "buttons",
      tags: ["button", "neon", "glow", "interactive"],
      technologies: ["HTML5", "CSS3", "JavaScript"],
      complexity: "Beginner",
      responsive: true,
      accessibility: "aria-pressed toggle state with visible focus outline",
      dependencies: "None",
      featured: true,
      usage: "Click to toggle active engagement. Adjust --nova-secondary to change the glow color.",
      html: `<button type="button" class="nv-neon-btn" id="neonBtn" aria-pressed="false">Activate Core</button>`,
      css: `.nv-neon-btn {
  padding: 12px 28px;
  border-radius: var(--nova-radius, 12px);
  border: 1.5px solid var(--nova-secondary, #35D6C5);
  background: rgba(53, 214, 197, 0.08);
  color: #F2F0FF;
  font-size: var(--nova-font-size, 15px);
  font-weight: 600;
  letter-spacing: 0.02em;
  cursor: pointer;
  box-shadow: 0 0 16px rgba(53, 214, 197, 0.2), inset 0 0 12px rgba(53, 214, 197, 0.1);
  transition: all calc(200ms / var(--nova-speed, 1)) ease;
}
.nv-neon-btn:hover,
.nv-neon-btn[aria-pressed="true"] {
  background: var(--nova-secondary, #35D6C5);
  color: #111322;
  box-shadow: 0 0 28px rgba(53, 214, 197, 0.55), 0 0 8px rgba(53, 214, 197, 0.8);
  transform: translateY(-1px);
}
.nv-neon-btn:focus-visible { outline: 2px solid #F2F0FF; outline-offset: 4px; }`,
      js: `const btn = document.getElementById('neonBtn');
btn.addEventListener('click', () => {
  const next = btn.getAttribute('aria-pressed') !== 'true';
  btn.setAttribute('aria-pressed', String(next));
  btn.textContent = next ? 'Core Active' : 'Activate Core';
});`
    },
    {
      id: "glass-button",
      name: "Glass Button",
      description: "Frosted translucent glass button over layered ambient depth with fine specular rim lighting.",
      category: "buttons",
      tags: ["button", "glassmorphism", "backdrop-filter"],
      technologies: ["HTML5", "CSS3"],
      complexity: "Beginner",
      responsive: true,
      accessibility: "High-contrast label text and focus ring",
      dependencies: "None",
      usage: "Place over dark or gradient surfaces for translucent frosted glass contrast.",
      html: `<div class="nv-glass-stage">
  <button type="button" class="nv-glass-btn">Explore Workspace</button>
</div>`,
      css: `.nv-glass-stage {
  padding: 26px 36px;
  border-radius: 16px;
  background: radial-gradient(circle at 20% 25%, rgba(119,101,245,0.45), transparent 55%),
              radial-gradient(circle at 80% 75%, rgba(53,214,197,0.35), transparent 55%),
              #14172b;
}
.nv-glass-btn {
  padding: 12px 26px;
  border-radius: var(--nova-radius, 12px);
  border: 1px solid rgba(242, 240, 255, 0.24);
  background: rgba(242, 240, 255, 0.1);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  color: #F2F0FF;
  font-size: var(--nova-font-size, 15px);
  font-weight: 600;
  cursor: pointer;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.25), 0 8px 24px rgba(0, 0, 0, var(--nova-shadow-alpha, 0.3));
  transition: transform 180ms ease, background 180ms ease, border-color 180ms ease;
}
.nv-glass-btn:hover {
  background: rgba(242, 240, 255, 0.18);
  border-color: rgba(242, 240, 255, 0.42);
  transform: translateY(-2px);
}
.nv-glass-btn:active { transform: translateY(0); }`,
      js: ""
    },
    {
      id: "magnetic-button",
      name: "Magnetic Button",
      description: "Pointer-tracking button that smoothly pulls toward the cursor and snaps back with spring easing.",
      category: "buttons",
      tags: ["button", "magnetic", "pointer", "micro-interaction"],
      technologies: ["HTML5", "CSS3", "JavaScript"],
      complexity: "Intermediate",
      responsive: true,
      accessibility: "Gracefully degrades to standard focus/click on keyboard and touch",
      dependencies: "None",
      featured: true,
      usage: "Move the cursor over the button area to feel the magnetic pull.",
      html: `<div class="nv-mag-wrap">
  <button type="button" class="nv-mag-btn" id="magBtn">
    <span class="nv-mag-label">Magnetic Pull</span>
  </button>
</div>`,
      css: `.nv-mag-wrap { padding: 28px; display: inline-flex; }
.nv-mag-btn {
  padding: 14px 30px;
  border: 0;
  border-radius: var(--nova-radius, 12px);
  background: var(--nova-primary, #7765F5);
  color: #fff;
  font-size: var(--nova-font-size, 15px);
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 12px 28px rgba(119, 101, 245, 0.35);
  transition: transform calc(220ms / var(--nova-speed, 1)) cubic-bezier(0.22, 1, 0.36, 1), background 180ms ease;
}
.nv-mag-btn:hover { background: #8978ff; }
.nv-mag-label { display: inline-block; pointer-events: none; transition: transform 180ms ease; }`,
      js: `const btn = document.getElementById('magBtn');
const label = btn.querySelector('.nv-mag-label');
btn.addEventListener('pointermove', (e) => {
  const rect = btn.getBoundingClientRect();
  const dx = e.clientX - (rect.left + rect.width / 2);
  const dy = e.clientY - (rect.top + rect.height / 2);
  btn.style.transform = \`translate(\${dx * 0.28}px, \${dy * 0.28}px)\`;
  label.style.transform = \`translate(\${dx * 0.12}px, \${dy * 0.12}px)\`;
});
btn.addEventListener('pointerleave', () => {
  btn.style.transform = 'translate(0, 0)';
  label.style.transform = 'translate(0, 0)';
});`
    },
    {
      id: "animated-border-button",
      name: "Animated Border Button",
      description: "Conic-gradient rotating border beam framing a crisp dark interior surface.",
      category: "buttons",
      tags: ["button", "border", "conic-gradient", "animation"],
      technologies: ["HTML5", "CSS3"],
      complexity: "Intermediate",
      responsive: true,
      accessibility: "High contrast interior label with keyboard focus support",
      dependencies: "None",
      usage: "Adjust --nova-speed to control border orbit speed.",
      html: `<button type="button" class="nv-orbit-btn"><span>Inspect Source</span></button>`,
      css: `@property --nv-angle { syntax: '<angle>'; initial-value: 0deg; inherits: false; }
.nv-orbit-btn {
  position: relative;
  padding: 2px;
  border: 0;
  border-radius: var(--nova-radius, 12px);
  background: conic-gradient(from var(--nv-angle), var(--nova-primary, #7765F5), var(--nova-secondary, #35D6C5), transparent 45%, var(--nova-primary, #7765F5));
  cursor: pointer;
  animation: nvSpinBorder calc(3s / var(--nova-speed, 1)) linear infinite var(--nova-direction, normal);
}
.nv-orbit-btn span {
  display: block;
  padding: 11px 24px;
  border-radius: calc(var(--nova-radius, 12px) - 2px);
  background: var(--nova-surface, #171A2E);
  color: #F2F0FF;
  font-size: var(--nova-font-size, 15px);
  font-weight: 600;
  transition: background 180ms ease;
}
.nv-orbit-btn:hover span { background: #1e2340; }
@keyframes nvSpinBorder { to { --nv-angle: 360deg; } }`,
      js: ""
    },
    {
      id: "liquid-button",
      name: "Liquid Button",
      description: "Rising liquid wave fill that floods the button smoothly on hover and focus.",
      category: "buttons",
      tags: ["button", "liquid", "wave", "hover"],
      technologies: ["HTML5", "CSS3"],
      complexity: "Intermediate",
      responsive: true,
      accessibility: "Readable contrast before and after fill transition",
      dependencies: "None",
      usage: "Hover or focus the button to trigger the rising liquid wave.",
      html: `<button type="button" class="nv-liquid-btn">
  <span class="nv-liquid-text">Launch Wave</span>
  <span class="nv-liquid-wave" aria-hidden="true"></span>
</button>`,
      css: `.nv-liquid-btn {
  position: relative;
  overflow: hidden;
  padding: 13px 28px;
  border-radius: var(--nova-radius, 12px);
  border: 1.5px solid var(--nova-primary, #7765F5);
  background: var(--nova-surface, #171A2E);
  color: #F2F0FF;
  font-size: var(--nova-font-size, 15px);
  font-weight: 600;
  cursor: pointer;
}
.nv-liquid-text { position: relative; z-index: 2; }
.nv-liquid-wave {
  position: absolute;
  left: -25%;
  top: 105%;
  width: 150%;
  height: 220%;
  border-radius: 42%;
  background: linear-gradient(180deg, var(--nova-secondary, #35D6C5), var(--nova-primary, #7765F5));
  transition: top calc(480ms / var(--nova-speed, 1)) cubic-bezier(0.22, 1, 0.36, 1);
  animation: nvLiquidSpin calc(5s / var(--nova-speed, 1)) linear infinite;
}
.nv-liquid-btn:hover .nv-liquid-wave,
.nv-liquid-btn:focus-visible .nv-liquid-wave { top: -35%; }
@keyframes nvLiquidSpin { to { transform: rotate(360deg); } }`,
      js: ""
    },
    {
      id: "ripple-button",
      name: "Ripple Button",
      description: "Pointer-origin radial ink ripple feedback triggered precisely at click coordinates.",
      category: "buttons",
      tags: ["button", "ripple", "material", "click"],
      technologies: ["HTML5", "CSS3", "JavaScript"],
      complexity: "Beginner",
      responsive: true,
      accessibility: "Supports both mouse click and keyboard Enter/Space activation",
      dependencies: "None",
      usage: "Click anywhere on the button to spawn a radial ripple from your pointer.",
      html: `<button type="button" class="nv-ripple-btn" id="rippleBtn">Trigger Ripple</button>`,
      css: `.nv-ripple-btn {
  position: relative;
  overflow: hidden;
  padding: 13px 28px;
  border: 0;
  border-radius: var(--nova-radius, 12px);
  background: var(--nova-primary, #7765F5);
  color: #fff;
  font-size: var(--nova-font-size, 15px);
  font-weight: 600;
  cursor: pointer;
}
.nv-ripple-dot {
  position: absolute;
  border-radius: 50%;
  transform: scale(0);
  background: rgba(242, 240, 255, 0.42);
  pointer-events: none;
  animation: nvRippleExpand calc(620ms / var(--nova-speed, 1)) ease-out forwards;
}
@keyframes nvRippleExpand {
  to { transform: scale(3.6); opacity: 0; }
}`,
      js: `const btn = document.getElementById('rippleBtn');
btn.addEventListener('click', (e) => {
  const rect = btn.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height);
  const dot = document.createElement('span');
  dot.className = 'nv-ripple-dot';
  dot.style.width = dot.style.height = size + 'px';
  const x = e.clientX ? e.clientX - rect.left - size / 2 : rect.width / 2 - size / 2;
  const y = e.clientY ? e.clientY - rect.top - size / 2 : rect.height / 2 - size / 2;
  dot.style.left = x + 'px';
  dot.style.top = y + 'px';
  btn.appendChild(dot);
  dot.addEventListener('animationend', () => dot.remove());
});`
    },
    {
      id: "sparkle-button",
      name: "Sparkle Button",
      description: "Action button that emits burst particle sparks on click with clean DOM cleanup.",
      category: "buttons",
      tags: ["button", "sparkle", "particles", "burst"],
      technologies: ["HTML5", "CSS3", "JavaScript"],
      complexity: "Intermediate",
      responsive: true,
      accessibility: "Decorative particles use aria-hidden and self-remove after animation",
      dependencies: "None",
      usage: "Click the button to burst geometric sparks outward.",
      html: `<button type="button" class="nv-spark-btn" id="sparkBtn">Publish Release</button>`,
      css: `.nv-spark-btn {
  position: relative;
  padding: 13px 28px;
  border: 1px solid rgba(185, 166, 255, 0.35);
  border-radius: var(--nova-radius, 12px);
  background: linear-gradient(135deg, var(--nova-primary, #7765F5), #5b4be0);
  color: #fff;
  font-size: var(--nova-font-size, 15px);
  font-weight: 600;
  cursor: pointer;
}
.nv-spark {
  position: fixed;
  width: 7px;
  height: 7px;
  border-radius: 2px;
  pointer-events: none;
  z-index: 99;
}`,
      js: `const btn = document.getElementById('sparkBtn');
const colors = ['#35D6C5', '#B9A6FF', '#F2A66B', '#F2F0FF'];
btn.addEventListener('click', () => {
  const rect = btn.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  for (let i = 0; i < 14; i++) {
    const s = document.createElement('span');
    s.className = 'nv-spark';
    s.setAttribute('aria-hidden', 'true');
    s.style.background = colors[i % colors.length];
    s.style.left = cx + 'px';
    s.style.top = cy + 'px';
    document.body.appendChild(s);
    const angle = (Math.PI * 2 * i) / 14 + (Math.random() - 0.5) * 0.3;
    const dist = 36 + Math.random() * 44;
    s.animate(
      [
        { transform: 'translate(-50%, -50%) scale(1) rotate(0deg)', opacity: 1 },
        { transform: \`translate(\${Math.cos(angle) * dist}px, \${Math.sin(angle) * dist}px) scale(0) rotate(180deg)\`, opacity: 0 }
      ],
      { duration: 540, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' }
    ).onfinish = () => s.remove();
  }
});`
    },
    {
      id: "shimmer-button",
      name: "Shimmer Button",
      description: "High-polish button with a periodic diagonal light sweep across its surface.",
      category: "buttons",
      tags: ["button", "shimmer", "sheen", "cta"],
      technologies: ["HTML5", "CSS3"],
      complexity: "Beginner",
      responsive: true,
      accessibility: "Pure CSS pseudo-element sheen; full keyboard focus visibility",
      dependencies: "None",
      usage: "Use sparingly for a single hero CTA on a screen.",
      html: `<button type="button" class="nv-shimmer-btn">Start Building</button>`,
      css: `.nv-shimmer-btn {
  position: relative;
  overflow: hidden;
  padding: 13px 28px;
  border-radius: var(--nova-radius, 12px);
  border: 1px solid rgba(185, 166, 255, 0.35);
  background: var(--nova-surface, #171A2E);
  color: #F2F0FF;
  font-size: var(--nova-font-size, 15px);
  font-weight: 600;
  cursor: pointer;
}
.nv-shimmer-btn::after {
  content: '';
  position: absolute;
  inset: -40% auto -40% -70%;
  width: 46%;
  transform: skewX(-24deg);
  background: linear-gradient(90deg, transparent, rgba(185, 166, 255, 0.32), transparent);
  animation: nvShimmer calc(2.6s / var(--nova-speed, 1)) ease-in-out infinite;
}
.nv-shimmer-btn:hover { border-color: var(--nova-secondary, #35D6C5); }
@keyframes nvShimmer { 0% { left: -70%; } 60%, 100% { left: 130%; } }`,
      js: ""
    },
    {
      id: "3d-press-button",
      name: "3D Press Button",
      description: "Tactile hardware-style push button with physical Z-depth shadow lip and click depression.",
      category: "buttons",
      tags: ["button", "3d", "tactile", "press"],
      technologies: ["HTML5", "CSS3"],
      complexity: "Beginner",
      responsive: true,
      accessibility: "Immediate press feedback on mouse and keyboard Space/Enter",
      dependencies: "None",
      usage: "Press and hold to feel the mechanical travel depth.",
      html: `<button type="button" class="nv-press-btn">Push Key</button>`,
      css: `.nv-press-btn {
  padding: 12px 28px;
  border: 0;
  border-radius: var(--nova-radius, 12px);
  background: var(--nova-primary, #7765F5);
  color: #fff;
  font-size: var(--nova-font-size, 15px);
  font-weight: 700;
  cursor: pointer;
  box-shadow: 0 6px 0 #4d3cc2, 0 12px 24px rgba(0, 0, 0, var(--nova-shadow-alpha, 0.35));
  transition: transform 90ms ease, box-shadow 90ms ease;
}
.nv-press-btn:hover { transform: translateY(-1px); box-shadow: 0 7px 0 #4d3cc2, 0 14px 26px rgba(0,0,0,0.4); }
.nv-press-btn:active { transform: translateY(5px); box-shadow: 0 1px 0 #4d3cc2, 0 3px 8px rgba(0,0,0,0.3); }`,
      js: ""
    },
    {
      id: "morphing-button",
      name: "Morphing Button",
      description: "Interactive action button that smoothly morphs into a confirmed checkmark badge and resets.",
      category: "buttons",
      tags: ["button", "morph", "state", "feedback"],
      technologies: ["HTML5", "CSS3", "JavaScript"],
      complexity: "Intermediate",
      responsive: true,
      accessibility: "Live status text update announces completion to assistive tech",
      dependencies: "None",
      usage: "Click to morph from Save Changes into a confirmed checkmark.",
      html: `<button type="button" class="nv-morph-btn" id="morphBtn" aria-live="polite">Save Changes</button>`,
      css: `.nv-morph-btn {
  min-width: 156px;
  height: 46px;
  padding: 0 24px;
  border: 0;
  border-radius: var(--nova-radius, 12px);
  background: var(--nova-primary, #7765F5);
  color: #fff;
  font-size: var(--nova-font-size, 15px);
  font-weight: 600;
  cursor: pointer;
  transition: all calc(300ms / var(--nova-speed, 1)) cubic-bezier(0.22, 1, 0.36, 1);
}
.nv-morph-btn.is-done {
  min-width: 46px;
  width: 46px;
  padding: 0;
  border-radius: 999px;
  background: var(--nova-secondary, #35D6C5);
  color: #111322;
  font-size: 1.15rem;
}`,
      js: `const btn = document.getElementById('morphBtn');
let timer = null;
btn.addEventListener('click', () => {
  if (btn.classList.contains('is-done')) return;
  btn.classList.add('is-done');
  btn.textContent = '\u2713';
  btn.setAttribute('aria-label', 'Saved');
  clearTimeout(timer);
  timer = setTimeout(() => {
    btn.classList.remove('is-done');
    btn.textContent = 'Save Changes';
    btn.removeAttribute('aria-label');
  }, 1800);
});`
    },
    {
      id: "loading-button",
      name: "Loading Button",
      description: "Async-ready button managing idle, loading spinner, and completed confirmation states.",
      category: "buttons",
      tags: ["button", "loading", "spinner", "async"],
      technologies: ["HTML5", "CSS3", "JavaScript"],
      complexity: "Beginner",
      responsive: true,
      accessibility: "Sets aria-busy and disabled during pending work",
      dependencies: "None",
      usage: "Click to simulate an asynchronous save with automatic completion.",
      html: `<button type="button" class="nv-load-btn" id="loadBtn" aria-busy="false">
  <span class="nv-spinner" aria-hidden="true"></span>
  <span class="nv-load-label">Compile Bundle</span>
</button>`,
      css: `.nv-load-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  min-width: 174px;
  padding: 12px 24px;
  border: 0;
  border-radius: var(--nova-radius, 12px);
  background: var(--nova-primary, #7765F5);
  color: #fff;
  font-size: var(--nova-font-size, 15px);
  font-weight: 600;
  cursor: pointer;
  transition: background 180ms ease;
}
.nv-load-btn.is-done { background: var(--nova-secondary, #35D6C5); color: #111322; }
.nv-load-btn:disabled { opacity: 0.85; cursor: wait; }
.nv-spinner {
  display: none;
  width: 16px;
  height: 16px;
  border: 2.5px solid rgba(255,255,255,0.3);
  border-top-color: #fff;
  border-radius: 50%;
  animation: nvSpin 0.7s linear infinite;
}
.nv-load-btn[aria-busy="true"] .nv-spinner { display: inline-block; }
@keyframes nvSpin { to { transform: rotate(360deg); } }`,
      js: `const btn = document.getElementById('loadBtn');
const label = btn.querySelector('.nv-load-label');
btn.addEventListener('click', () => {
  btn.disabled = true;
  btn.setAttribute('aria-busy', 'true');
  label.textContent = 'Compiling...';
  setTimeout(() => {
    btn.setAttribute('aria-busy', 'false');
    btn.classList.add('is-done');
    label.textContent = 'Build Ready';
    setTimeout(() => {
      btn.classList.remove('is-done');
      btn.disabled = false;
      label.textContent = 'Compile Bundle';
    }, 1500);
  }, 1200);
});`
    },
    {
      id: "toggle-switch",
      name: "Toggle Switch",
      description: 'Accessible role="switch" control with smooth sliding thumb and live state label.',
      category: "buttons",
      tags: ["switch", "toggle", "control", "a11y"],
      technologies: ["HTML5", "CSS3", "JavaScript"],
      complexity: "Beginner",
      responsive: true,
      accessibility: 'Uses role="switch", aria-checked, and visible On/Off text state',
      dependencies: "None",
      usage: "Click or press Space/Enter to toggle.",
      html: `<div class="nv-switch-row">
  <button type="button" role="switch" aria-checked="true" id="nvSwitch" class="nv-switch">
    <span class="nv-switch-thumb"></span>
  </button>
  <span id="nvSwitchState" class="nv-switch-text">Auto-format: Enabled</span>
</div>`,
      css: `.nv-switch-row { display: inline-flex; align-items: center; gap: 12px; }
.nv-switch {
  position: relative;
  width: 52px;
  height: 28px;
  padding: 0;
  border-radius: 999px;
  border: 1px solid rgba(185,166,255,0.28);
  background: #1B1F36;
  cursor: pointer;
  transition: background 180ms ease, border-color 180ms ease;
}
.nv-switch[aria-checked="true"] { background: var(--nova-primary, #7765F5); border-color: transparent; }
.nv-switch-thumb {
  position: absolute;
  top: 3px;
  left: 3px;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: #F2F0FF;
  transition: transform calc(180ms / var(--nova-speed, 1)) cubic-bezier(0.22, 1, 0.36, 1);
}
.nv-switch[aria-checked="true"] .nv-switch-thumb { transform: translateX(24px); }
.nv-switch-text { font-size: 0.9rem; font-weight: 500; }`,
      js: `const sw = document.getElementById('nvSwitch');
const txt = document.getElementById('nvSwitchState');
sw.addEventListener('click', () => {
  const on = sw.getAttribute('aria-checked') !== 'true';
  sw.setAttribute('aria-checked', String(on));
  txt.textContent = on ? 'Auto-format: Enabled' : 'Auto-format: Disabled';
});`
    },
    {
      id: "animated-checkbox",
      name: "Animated Checkbox",
      description: "Native accessible checkbox styled with an SVG stroke-draw checkmark animation.",
      category: "buttons",
      tags: ["checkbox", "svg", "form", "control"],
      technologies: ["HTML5", "CSS3", "SVG"],
      complexity: "Beginner",
      responsive: true,
      accessibility: 'Uses native <input type="checkbox"> with keyboard and screen reader support',
      dependencies: "None",
      usage: "Toggle options cleanly with crisp SVG stroke transitions.",
      html: `<div class="nv-checks">
  <label class="nv-check">
    <input type="checkbox" checked />
    <span class="nv-box"><svg viewBox="0 0 16 16"><path d="M3 8.5 6.5 12 13 4.5"/></svg></span>
    <span>Include source maps</span>
  </label>
  <label class="nv-check">
    <input type="checkbox" />
    <span class="nv-box"><svg viewBox="0 0 16 16"><path d="M3 8.5 6.5 12 13 4.5"/></svg></span>
    <span>Minify CSS output</span>
  </label>
</div>`,
      css: `.nv-checks { display: flex; flex-direction: column; gap: 12px; }
.nv-check { display: inline-flex; align-items: center; gap: 10px; cursor: pointer; font-weight: 500; user-select: none; }
.nv-check input { position: absolute; opacity: 0; width: 0; height: 0; }
.nv-box {
  width: 22px;
  height: 22px;
  border-radius: 6px;
  border: 1.5px solid rgba(185,166,255,0.4);
  background: var(--nova-surface, #171A2E);
  display: grid;
  place-items: center;
  transition: background 180ms ease, border-color 180ms ease;
}
.nv-box svg { width: 14px; height: 14px; fill: none; stroke: #111322; stroke-width: 2.5; stroke-linecap: round; stroke-linejoin: round; }
.nv-box path { stroke-dasharray: 22; stroke-dashoffset: 22; transition: stroke-dashoffset calc(220ms / var(--nova-speed, 1)) ease; }
.nv-check input:checked + .nv-box { background: var(--nova-secondary, #35D6C5); border-color: var(--nova-secondary, #35D6C5); }
.nv-check input:checked + .nv-box path { stroke-dashoffset: 0; }
.nv-check input:focus-visible + .nv-box { outline: 2px solid var(--nova-primary, #7765F5); outline-offset: 2px; }`,
      js: ""
    },
    {
      id: "radio-button-group",
      name: "Radio Button Group",
      description: "Accessible segmented radio card group with keyboard arrow navigation and live selection indicator.",
      category: "buttons",
      tags: ["radio", "group", "selection", "control"],
      technologies: ["HTML5", "CSS3", "JavaScript"],
      complexity: "Beginner",
      responsive: true,
      accessibility: "Uses native fieldset, legend, and radio inputs",
      dependencies: "None",
      usage: "Select a target rendering tier using click or arrow keys.",
      html: `<fieldset class="nv-radio-group">
  <legend>Export Format</legend>
  <label class="nv-radio-card"><input type="radio" name="fmt" value="HTML Bundle" checked /><span>HTML Bundle</span></label>
  <label class="nv-radio-card"><input type="radio" name="fmt" value="ES Module" /><span>ES Module</span></label>
  <label class="nv-radio-card"><input type="radio" name="fmt" value="CSS Tokens" /><span>CSS Tokens</span></label>
</fieldset>
<p class="nv-radio-out" id="radioOut">Selected: HTML Bundle</p>`,
      css: `.nv-radio-group { border: 0; padding: 0; margin: 0; display: flex; flex-wrap: wrap; gap: 10px; }
.nv-radio-group legend { font-size: 0.78rem; color: #9c9ab8; margin-bottom: 10px; }
.nv-radio-card {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  border-radius: var(--nova-radius, 10px);
  border: 1px solid rgba(185,166,255,0.2);
  background: var(--nova-surface, #171A2E);
  cursor: pointer;
  font-size: 0.88rem;
  font-weight: 500;
  transition: border-color 160ms ease, background 160ms ease;
}
.nv-radio-card:has(input:checked) {
  border-color: var(--nova-secondary, #35D6C5);
  background: rgba(53,214,197,0.12);
  color: #35D6C5;
}
.nv-radio-card input { accent-color: var(--nova-secondary, #35D6C5); }
.nv-radio-out { margin: 12px 0 0; font-size: 0.8rem; color: #b9b7d6; }`,
      js: `const out = document.getElementById('radioOut');
document.querySelectorAll('input[name="fmt"]').forEach((input) => {
  input.addEventListener('change', () => { out.textContent = 'Selected: ' + input.value; });
});`
    }
  ];

  // components/forms/index.js
  var FORM_COMPONENTS = [
    {
      id: "glassmorphism-login-form",
      name: "Glassmorphism Login Form",
      description: "Translucent client-side login form with live email/password validation and clear feedback states.",
      category: "forms",
      tags: ["form", "login", "glassmorphism", "validation"],
      technologies: ["HTML5", "CSS3", "JavaScript"],
      complexity: "Intermediate",
      responsive: true,
      accessibility: "Explicit labels, aria-invalid states, and aria-live validation summary",
      dependencies: "None",
      featured: true,
      usage: "Client-side validation demonstration only (no server authentication). Try submitting empty or valid inputs.",
      html: `<form class="nv-glass-form" id="glassLogin" novalidate>
  <h3>Workspace Sign In</h3>
  <label>Email
    <input type="email" id="glEmail" placeholder="dev@studio.local" required />
  </label>
  <label>Password
    <input type="password" id="glPass" placeholder="At least 6 characters" required minlength="6" />
  </label>
  <p class="nv-form-msg" id="glMsg" aria-live="polite"></p>
  <button type="submit">Validate Credentials</button>
</form>`,
      css: `.nv-glass-form {
  width: min(320px, 100%);
  padding: 22px;
  border-radius: var(--nova-radius, 14px);
  background: rgba(23, 26, 46, 0.78);
  backdrop-filter: blur(14px);
  border: 1px solid rgba(185, 166, 255, 0.22);
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.nv-glass-form h3 { margin: 0 0 4px; font-size: 1.05rem; }
.nv-glass-form label { display: flex; flex-direction: column; gap: 5px; font-size: 0.78rem; color: #b9b7d6; }
.nv-glass-form input {
  padding: 9px 12px;
  border-radius: 8px;
  border: 1px solid rgba(185,166,255,0.22);
  background: rgba(17,19,34,0.75);
  color: #F2F0FF;
  font-size: 0.88rem;
}
.nv-glass-form input:focus { outline: none; border-color: var(--nova-secondary, #35D6C5); }
.nv-glass-form button {
  padding: 10px;
  border: 0;
  border-radius: 9px;
  background: var(--nova-primary, #7765F5);
  color: #fff;
  font-weight: 600;
  cursor: pointer;
}
.nv-form-msg { margin: 0; min-height: 18px; font-size: 0.78rem; }
.nv-form-msg.err { color: #F26B7A; }
.nv-form-msg.ok { color: #35D6C5; }`,
      js: `const form = document.getElementById('glassLogin');
const email = document.getElementById('glEmail');
const pass = document.getElementById('glPass');
const msg = document.getElementById('glMsg');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!email.value.includes('@')) {
    msg.className = 'nv-form-msg err';
    msg.textContent = 'Enter a valid email address.';
    return;
  }
  if (pass.value.length < 6) {
    msg.className = 'nv-form-msg err';
    msg.textContent = 'Password must be at least 6 characters.';
    return;
  }
  msg.className = 'nv-form-msg ok';
  msg.textContent = 'Client-side validation passed (demo only).';
});`
    },
    {
      id: "floating-label-input",
      name: "Floating Label Input",
      description: "Accessible floating label input powered purely by CSS :placeholder-shown and :focus.",
      category: "forms",
      tags: ["input", "floating-label", "form", "css"],
      technologies: ["HTML5", "CSS3"],
      complexity: "Beginner",
      responsive: true,
      accessibility: "Proper label-to-input association with high focus contrast",
      dependencies: "None",
      usage: "Focus or type inside the input to animate the label cleanly into the top border.",
      html: `<div class="nv-float-field">
  <input id="floatName" type="text" placeholder=" " required />
  <label for="floatName">Project Namespace</label>
</div>`,
      css: `.nv-float-field { position: relative; width: min(300px, 100%); }
.nv-float-field input {
  width: 100%;
  padding: 14px 14px 10px;
  border-radius: var(--nova-radius, 10px);
  border: 1.5px solid rgba(185,166,255,0.25);
  background: var(--nova-surface, #171A2E);
  color: #F2F0FF;
  font-size: 0.92rem;
}
.nv-float-field label {
  position: absolute;
  left: 12px;
  top: 50%;
  transform: translateY(-50%);
  padding: 0 4px;
  color: #8886AA;
  pointer-events: none;
  background: var(--nova-surface, #171A2E);
  transition: all calc(180ms / var(--nova-speed, 1)) ease;
}
.nv-float-field input:focus { outline: none; border-color: var(--nova-secondary, #35D6C5); }
.nv-float-field input:focus + label,
.nv-float-field input:not(:placeholder-shown) + label {
  top: 0;
  font-size: 0.74rem;
  color: var(--nova-secondary, #35D6C5);
}`,
      js: ""
    },
    {
      id: "animated-border-login-form",
      name: "Animated Border Login Form",
      description: "Login card wrapped in a smooth sweeping conic border highlight with validation.",
      category: "forms",
      tags: ["form", "login", "border", "animation"],
      technologies: ["HTML5", "CSS3", "JavaScript"],
      complexity: "Intermediate",
      responsive: true,
      accessibility: "Keyboard navigable fields with clear error/success states",
      dependencies: "None",
      usage: "Enter a username and passphrase to verify client-side state.",
      html: `<div class="nv-ab-frame">
  <form class="nv-ab-inner" id="abForm" novalidate>
    <h3>Developer Access</h3>
    <input type="text" id="abUser" placeholder="Handle (e.g. nova_dev)" required />
    <input type="password" id="abKey" placeholder="Passphrase (min 4 chars)" required />
    <button type="submit">Verify Form</button>
    <span id="abOut" class="nv-ab-out" aria-live="polite"></span>
  </form>
</div>`,
      css: `@property --ab-rot { syntax: '<angle>'; initial-value: 0deg; inherits: false; }
.nv-ab-frame {
  width: min(310px, 100%);
  padding: 2px;
  border-radius: var(--nova-radius, 14px);
  background: conic-gradient(from var(--ab-rot), var(--nova-primary, #7765F5), var(--nova-secondary, #35D6C5), transparent 55%, var(--nova-primary, #7765F5));
  animation: abSpin calc(4.5s / var(--nova-speed, 1)) linear infinite;
}
.nv-ab-inner {
  padding: 20px;
  border-radius: calc(var(--nova-radius, 14px) - 2px);
  background: var(--nova-surface, #171A2E);
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.nv-ab-inner h3 { margin: 0 0 2px; font-size: 1rem; }
.nv-ab-inner input {
  padding: 9px 12px;
  border-radius: 8px;
  border: 1px solid rgba(185,166,255,0.2);
  background: #111322;
  color: #F2F0FF;
}
.nv-ab-inner button {
  padding: 10px;
  border: 0;
  border-radius: 8px;
  background: var(--nova-primary, #7765F5);
  color: #fff;
  font-weight: 600;
  cursor: pointer;
}
.nv-ab-out { font-size: 0.78rem; min-height: 16px; color: #35D6C5; }
@keyframes abSpin { to { --ab-rot: 360deg; } }`,
      js: `const f = document.getElementById('abForm');
const u = document.getElementById('abUser');
const k = document.getElementById('abKey');
const o = document.getElementById('abOut');
f.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!u.value.trim() || k.value.length < 4) {
    o.style.color = '#F26B7A';
    o.textContent = 'Handle required and passphrase must be 4+ chars.';
    return;
  }
  o.style.color = '#35D6C5';
  o.textContent = 'Ready for ' + u.value.trim() + ' (client validation only).';
});`
    },
    {
      id: "minimal-login-form",
      name: "Minimal Login Form",
      description: "Clean underline-style login form focused on typography and zero visual noise.",
      category: "forms",
      tags: ["form", "login", "minimal"],
      technologies: ["HTML5", "CSS3", "JavaScript"],
      complexity: "Beginner",
      responsive: true,
      accessibility: "Explicit accessible labels and instant validation feedback",
      dependencies: "None",
      usage: "Fill both fields and click Continue to test validation.",
      html: `<form class="nv-min-form" id="minLogin" novalidate>
  <label for="mlEmail">Email Address</label>
  <input id="mlEmail" type="email" placeholder="you@domain.ir" required />
  <label for="mlPass">Password</label>
  <input id="mlPass" type="password" placeholder="\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022" required />
  <button type="submit">Continue</button>
  <p id="mlState" class="nv-min-msg" aria-live="polite"></p>
</form>`,
      css: `.nv-min-form { width: min(300px, 100%); display: flex; flex-direction: column; gap: 8px; }
.nv-min-form label { font-size: 0.75rem; color: #9b99ba; margin-top: 6px; }
.nv-min-form input {
  padding: 8px 2px;
  border: 0;
  border-bottom: 1.5px solid rgba(185,166,255,0.28);
  background: transparent;
  color: #F2F0FF;
  font-size: 0.92rem;
}
.nv-min-form input:focus { outline: none; border-bottom-color: var(--nova-secondary, #35D6C5); }
.nv-min-form button {
  margin-top: 12px;
  padding: 10px;
  border: 0;
  border-radius: var(--nova-radius, 10px);
  background: #F2F0FF;
  color: #111322;
  font-weight: 700;
  cursor: pointer;
}
.nv-min-msg { margin: 4px 0 0; font-size: 0.78rem; min-height: 16px; }`,
      js: `const f = document.getElementById('minLogin');
const msg = document.getElementById('mlState');
f.addEventListener('submit', (e) => {
  e.preventDefault();
  const em = document.getElementById('mlEmail').value.trim();
  const pw = document.getElementById('mlPass').value;
  if (!em.includes('@') || pw.length < 5) {
    msg.style.color = '#F26B7A';
    msg.textContent = 'Provide a valid email and 5+ char password.';
  } else {
    msg.style.color = '#35D6C5';
    msg.textContent = 'Validated locally for ' + em + '.';
  }
});`
    },
    {
      id: "modern-signup-form",
      name: "Modern Signup Form",
      description: "Two-column registration card with live confirm-password matching and consent check.",
      category: "forms",
      tags: ["form", "signup", "registration", "validation"],
      technologies: ["HTML5", "CSS3", "JavaScript"],
      complexity: "Intermediate",
      responsive: true,
      accessibility: "Live validation messages and semantic form structure",
      dependencies: "None",
      usage: "Validates name, email format, matching passwords, and terms consent client-side.",
      html: `<form class="nv-signup" id="signupForm" novalidate>
  <div class="nv-two">
    <input type="text" id="suName" placeholder="Full name" required />
    <input type="email" id="suEmail" placeholder="Email" required />
  </div>
  <div class="nv-two">
    <input type="password" id="suPass" placeholder="Password (6+)" required />
    <input type="password" id="suConfirm" placeholder="Confirm" required />
  </div>
  <label class="nv-agree"><input type="checkbox" id="suTerms" /> Accept local demo terms</label>
  <button type="submit">Create Profile</button>
  <div id="suStatus" class="nv-su-status" aria-live="polite"></div>
</form>`,
      css: `.nv-signup {
  width: min(360px, 100%);
  padding: 18px;
  border-radius: var(--nova-radius, 14px);
  background: var(--nova-surface, #171A2E);
  border: 1px solid rgba(185,166,255,0.18);
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.nv-two { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.nv-signup input[type="text"],
.nv-signup input[type="email"],
.nv-signup input[type="password"] {
  width: 100%;
  padding: 9px 10px;
  border-radius: 8px;
  border: 1px solid rgba(185,166,255,0.2);
  background: #111322;
  color: #F2F0FF;
  font-size: 0.84rem;
}
.nv-agree { display: flex; align-items: center; gap: 8px; font-size: 0.78rem; color: #b9b7d6; }
.nv-signup button {
  padding: 10px;
  border: 0;
  border-radius: 8px;
  background: var(--nova-primary, #7765F5);
  color: #fff;
  font-weight: 600;
  cursor: pointer;
}
.nv-su-status { font-size: 0.78rem; min-height: 16px; }`,
      js: `const f = document.getElementById('signupForm');
const st = document.getElementById('suStatus');
f.addEventListener('submit', (e) => {
  e.preventDefault();
  const n = document.getElementById('suName').value.trim();
  const em = document.getElementById('suEmail').value.trim();
  const p1 = document.getElementById('suPass').value;
  const p2 = document.getElementById('suConfirm').value;
  const ok = document.getElementById('suTerms').checked;
  if (!n || !em.includes('@')) { st.style.color = '#F26B7A'; st.textContent = 'Enter your name and a valid email.'; return; }
  if (p1.length < 6 || p1 !== p2) { st.style.color = '#F26B7A'; st.textContent = 'Passwords must match and be 6+ chars.'; return; }
  if (!ok) { st.style.color = '#F2A66B'; st.textContent = 'Please accept the demo terms.'; return; }
  st.style.color = '#35D6C5'; st.textContent = 'Profile validated for ' + n + '!';
});`
    },
    {
      id: "password-visibility-input",
      name: "Password Visibility Input",
      description: "Password field with accessible show/hide toggle button and dynamic aria-label.",
      category: "forms",
      tags: ["input", "password", "toggle", "a11y"],
      technologies: ["HTML5", "CSS3", "JavaScript"],
      complexity: "Beginner",
      responsive: true,
      accessibility: "Updates aria-pressed and aria-label when toggling visibility",
      dependencies: "None",
      usage: "Click Show/Hide to switch between masked and plain text.",
      html: `<div class="nv-pw-wrap">
  <input id="pwField" type="password" value="nova-secret-2026" aria-label="Password" />
  <button type="button" id="pwToggle" aria-pressed="false">Show</button>
</div>`,
      css: `.nv-pw-wrap {
  display: flex;
  width: min(310px, 100%);
  border-radius: var(--nova-radius, 10px);
  border: 1px solid rgba(185,166,255,0.25);
  background: var(--nova-surface, #171A2E);
  overflow: hidden;
}
.nv-pw-wrap:focus-within { border-color: var(--nova-secondary, #35D6C5); }
.nv-pw-wrap input {
  flex: 1;
  min-width: 0;
  padding: 11px 12px;
  border: 0;
  background: transparent;
  color: #F2F0FF;
}
.nv-pw-wrap input:focus { outline: none; }
.nv-pw-wrap button {
  padding: 0 14px;
  border: 0;
  border-left: 1px solid rgba(185,166,255,0.16);
  background: transparent;
  color: var(--nova-secondary, #35D6C5);
  font-size: 0.82rem;
  font-weight: 600;
  cursor: pointer;
}`,
      js: `const input = document.getElementById('pwField');
const btn = document.getElementById('pwToggle');
btn.addEventListener('click', () => {
  const show = input.type === 'password';
  input.type = show ? 'text' : 'password';
  btn.textContent = show ? 'Hide' : 'Show';
  btn.setAttribute('aria-pressed', String(show));
});`
    },
    {
      id: "password-strength-indicator",
      name: "Password Strength Indicator",
      description: "Real-time password entropy meter scoring length, casing, digits, and symbols with text labels.",
      category: "forms",
      tags: ["password", "strength", "meter", "validation"],
      technologies: ["HTML5", "CSS3", "JavaScript"],
      complexity: "Beginner",
      responsive: true,
      accessibility: "Pairs color bars with explicit Weak/Fair/Good/Strong text feedback",
      dependencies: "None",
      usage: "Type a password to see the four-segment strength meter update live.",
      html: `<div class="nv-meter-box">
  <input id="strInput" type="text" placeholder="Type a password..." aria-label="Password to test" />
  <div class="nv-bars" id="strBars"><span></span><span></span><span></span><span></span></div>
  <div class="nv-str-label" id="strLabel">Strength: Empty</div>
</div>`,
      css: `.nv-meter-box { width: min(310px, 100%); display: flex; flex-direction: column; gap: 8px; }
.nv-meter-box input {
  padding: 10px 12px;
  border-radius: var(--nova-radius, 10px);
  border: 1px solid rgba(185,166,255,0.25);
  background: var(--nova-surface, #171A2E);
  color: #F2F0FF;
}
.nv-bars { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; }
.nv-bars span { height: 6px; border-radius: 4px; background: rgba(185,166,255,0.16); transition: background 180ms ease; }
.nv-str-label { font-size: 0.78rem; color: #b9b7d6; }`,
      js: `const input = document.getElementById('strInput');
const bars = [...document.querySelectorAll('#strBars span')];
const label = document.getElementById('strLabel');
const levels = [
  { text: 'Empty', color: 'rgba(185,166,255,0.16)' },
  { text: 'Weak', color: '#F26B7A' },
  { text: 'Fair', color: '#F2A66B' },
  { text: 'Good', color: '#7765F5' },
  { text: 'Strong', color: '#35D6C5' }
];
input.addEventListener('input', () => {
  const v = input.value;
  let score = 0;
  if (v.length >= 6) score++;
  if (/[A-Z]/.test(v) && /[a-z]/.test(v)) score++;
  if (/d/.test(v)) score++;
  if (/[^A-Za-z0-9]/.test(v) && v.length >= 10) score++;
  bars.forEach((b, i) => { b.style.background = i < score ? levels[score].color : levels[0].color; });
  label.textContent = 'Strength: ' + levels[score].text;
});`
    },
    {
      id: "otp-verification-input",
      name: "OTP Verification Input",
      description: "6-digit verification code input supporting auto-advance, backspace stepping, and clipboard paste.",
      category: "forms",
      tags: ["otp", "verification", "input", "keyboard"],
      technologies: ["HTML5", "CSS3", "JavaScript"],
      complexity: "Intermediate",
      responsive: true,
      accessibility: "Individual digit labels and numeric inputmode",
      dependencies: "None",
      featured: true,
      usage: "Type digits or paste a 6-digit code like 482910.",
      html: `<div class="nv-otp-wrap">
  <div class="nv-otp" id="otpRow">
    <input maxlength="1" inputmode="numeric" aria-label="Digit 1" />
    <input maxlength="1" inputmode="numeric" aria-label="Digit 2" />
    <input maxlength="1" inputmode="numeric" aria-label="Digit 3" />
    <input maxlength="1" inputmode="numeric" aria-label="Digit 4" />
    <input maxlength="1" inputmode="numeric" aria-label="Digit 5" />
    <input maxlength="1" inputmode="numeric" aria-label="Digit 6" />
  </div>
  <div class="nv-otp-out" id="otpOut">Enter 6-digit code</div>
</div>`,
      css: `.nv-otp-wrap { display: flex; flex-direction: column; align-items: center; gap: 10px; }
.nv-otp { display: flex; gap: 8px; }
.nv-otp input {
  width: 42px;
  height: 48px;
  text-align: center;
  font-size: 1.15rem;
  font-weight: 700;
  border-radius: var(--nova-radius, 10px);
  border: 1.5px solid rgba(185,166,255,0.25);
  background: var(--nova-surface, #171A2E);
  color: #F2F0FF;
}
.nv-otp input:focus { outline: none; border-color: var(--nova-secondary, #35D6C5); }
.nv-otp-out { font-size: 0.8rem; color: #35D6C5; }`,
      js: `const inputs = [...document.querySelectorAll('#otpRow input')];
const out = document.getElementById('otpOut');
function update() {
  const code = inputs.map((i) => i.value).join('');
  out.textContent = code.length === 6 ? 'Code entered: ' + code : 'Enter 6-digit code (' + code.length + '/6)';
}
inputs.forEach((inp, idx) => {
  inp.addEventListener('input', (e) => {
    inp.value = inp.value.replace(/D/g, '').slice(0, 1);
    if (inp.value && idx < inputs.length - 1) inputs[idx + 1].focus();
    update();
  });
  inp.addEventListener('keydown', (e) => {
    if (e.key === 'Backspace' && !inp.value && idx > 0) inputs[idx - 1].focus();
  });
  inp.addEventListener('paste', (e) => {
    e.preventDefault();
    const digits = (e.clipboardData.getData('text') || '').replace(/D/g, '').slice(0, 6);
    digits.split('').forEach((d, i) => { if (inputs[i]) inputs[i].value = d; });
    update();
  });
});`
    },
    {
      id: "search-input-suggestions",
      name: "Search Input with Suggestions",
      description: "Autocomplete search box with live filtering and click/Enter suggestion selection.",
      category: "forms",
      tags: ["search", "autocomplete", "suggestions", "input"],
      technologies: ["HTML5", "CSS3", "JavaScript"],
      complexity: "Intermediate",
      responsive: true,
      accessibility: 'Uses role="listbox" suggestions with keyboard navigation',
      dependencies: "None",
      usage: 'Type keywords like "3D", "glass", or "canvas" to filter suggestions.',
      html: `<div class="nv-ac">
  <input id="acInput" type="search" placeholder="Search patterns..." autocomplete="off" />
  <ul id="acList" class="nv-ac-list" role="listbox"></ul>
</div>`,
      css: `.nv-ac { position: relative; width: min(300px, 100%); }
.nv-ac input {
  width: 100%;
  padding: 10px 14px;
  border-radius: var(--nova-radius, 10px);
  border: 1px solid rgba(185,166,255,0.25);
  background: var(--nova-surface, #171A2E);
  color: #F2F0FF;
}
.nv-ac input:focus { outline: none; border-color: var(--nova-secondary, #35D6C5); }
.nv-ac-list {
  list-style: none;
  margin: 6px 0 0;
  padding: 4px;
  border-radius: 10px;
  background: #171A2E;
  border: 1px solid rgba(185,166,255,0.2);
  display: none;
}
.nv-ac-list.open { display: block; }
.nv-ac-list li { padding: 8px 10px; border-radius: 6px; font-size: 0.84rem; cursor: pointer; }
.nv-ac-list li:hover { background: rgba(119,101,245,0.22); }`,
      js: `const items = ['Glassmorphism Card', '3D Tilt Card', 'Canvas Starfield', 'Magnetic Button', 'Dual Ring Loader', 'Aurora Background'];
const inp = document.getElementById('acInput');
const list = document.getElementById('acList');
function render(q) {
  const hits = items.filter((i) => i.toLowerCase().includes(q.toLowerCase()));
  list.innerHTML = hits.map((h) => '<li role="option">' + h + '</li>').join('');
  list.classList.toggle('open', hits.length > 0 && q.length > 0);
}
inp.addEventListener('input', () => render(inp.value.trim()));
list.addEventListener('click', (e) => {
  if (e.target.tagName === 'LI') { inp.value = e.target.textContent; list.classList.remove('open'); }
});`
    },
    {
      id: "animated-textarea",
      name: "Animated Textarea",
      description: "Auto-resizing multi-line textarea with live character counter and animated progress rail.",
      category: "forms",
      tags: ["textarea", "counter", "auto-resize", "form"],
      technologies: ["HTML5", "CSS3", "JavaScript"],
      complexity: "Beginner",
      responsive: true,
      accessibility: 'Live character count updates with aria-live="polite"',
      dependencies: "None",
      usage: "Type notes to watch the field expand smoothly and track remaining characters.",
      html: `<div class="nv-ta-box">
  <textarea id="nvTa" rows="2" maxlength="160" placeholder="Write release notes..."></textarea>
  <div class="nv-ta-rail"><span id="nvTaBar"></span></div>
  <div class="nv-ta-meta"><span id="nvTaCount" aria-live="polite">0 / 160</span></div>
</div>`,
      css: `.nv-ta-box { width: min(330px, 100%); display: flex; flex-direction: column; gap: 6px; }
.nv-ta-box textarea {
  width: 100%;
  min-height: 64px;
  padding: 10px 12px;
  border-radius: var(--nova-radius, 10px);
  border: 1px solid rgba(185,166,255,0.25);
  background: var(--nova-surface, #171A2E);
  color: #F2F0FF;
  resize: none;
  line-height: 1.5;
}
.nv-ta-box textarea:focus { outline: none; border-color: var(--nova-secondary, #35D6C5); }
.nv-ta-rail { height: 3px; background: rgba(185,166,255,0.14); border-radius: 3px; overflow: hidden; }
.nv-ta-rail span { display: block; height: 100%; width: 0%; background: var(--nova-secondary, #35D6C5); transition: width 150ms ease; }
.nv-ta-meta { text-align: right; font-size: 0.74rem; color: #9c9ab8; font-variant-numeric: tabular-nums; }`,
      js: `const ta = document.getElementById('nvTa');
const bar = document.getElementById('nvTaBar');
const cnt = document.getElementById('nvTaCount');
ta.addEventListener('input', () => {
  ta.style.height = 'auto';
  ta.style.height = Math.min(ta.scrollHeight, 140) + 'px';
  const len = ta.value.length;
  cnt.textContent = len + ' / 160';
  bar.style.width = (len / 160) * 100 + '%';
  bar.style.background = len > 140 ? '#F2A66B' : '#35D6C5';
});`
    },
    {
      id: "multi-step-form",
      name: "Multi-Step Form",
      description: "Three-step interactive wizard with per-step validation, progress indicator, and review summary.",
      category: "forms",
      tags: ["form", "wizard", "multi-step", "validation"],
      technologies: ["HTML5", "CSS3", "JavaScript"],
      complexity: "Intermediate",
      responsive: true,
      accessibility: "Clear step progress indicator and focused validation errors",
      dependencies: "None",
      usage: "Advance through Project, Stack, and Review steps.",
      html: `<form class="nv-ms" id="msForm" novalidate>
  <div class="nv-ms-steps"><span class="on">1. Project</span><span>2. Stack</span><span>3. Done</span></div>
  <div class="nv-ms-pane" data-step="0">
    <input id="msName" placeholder="App title (required)" />
  </div>
  <div class="nv-ms-pane" data-step="1" hidden>
    <select id="msStack"><option value="Vanilla ES6">Vanilla ES6</option><option value="Canvas 2D">Canvas 2D</option><option value="CSS 3D">CSS 3D</option></select>
  </div>
  <div class="nv-ms-pane" data-step="2" hidden>
    <p id="msSummary" class="nv-ms-sum"></p>
  </div>
  <div class="nv-ms-err" id="msErr"></div>
  <div class="nv-ms-nav">
    <button type="button" id="msPrev" disabled>Back</button>
    <button type="button" id="msNext">Next</button>
  </div>
</form>`,
      css: `.nv-ms { width: min(330px, 100%); padding: 16px; border-radius: var(--nova-radius, 12px); background: var(--nova-surface, #171A2E); border: 1px solid rgba(185,166,255,0.18); display: flex; flex-direction: column; gap: 12px; }
.nv-ms-steps { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; font-size: 0.74rem; color: #8886AA; text-align: center; }
.nv-ms-steps span { padding: 5px; border-radius: 6px; background: #111322; }
.nv-ms-steps span.on { background: rgba(53,214,197,0.14); color: #35D6C5; font-weight: 600; }
.nv-ms input, .nv-ms select { width: 100%; padding: 9px 10px; border-radius: 8px; border: 1px solid rgba(185,166,255,0.22); background: #111322; color: #F2F0FF; }
.nv-ms-nav { display: flex; justify-content: space-between; gap: 8px; }
.nv-ms-nav button { padding: 8px 16px; border-radius: 8px; border: 0; background: var(--nova-primary, #7765F5); color: #fff; font-weight: 600; cursor: pointer; }
.nv-ms-nav button:disabled { opacity: 0.4; cursor: not-allowed; }
.nv-ms-err { font-size: 0.76rem; color: #F26B7A; min-height: 14px; }
.nv-ms-sum { margin: 0; font-size: 0.85rem; color: #35D6C5; }`,
      js: `let step = 0;
const panes = [...document.querySelectorAll('.nv-ms-pane')];
const dots = [...document.querySelectorAll('.nv-ms-steps span')];
const prev = document.getElementById('msPrev');
const next = document.getElementById('msNext');
const err = document.getElementById('msErr');
function sync() {
  panes.forEach((p, i) => { p.hidden = i !== step; });
  dots.forEach((d, i) => d.classList.toggle('on', i <= step));
  prev.disabled = step === 0;
  next.textContent = step === 2 ? 'Reset' : 'Next';
  if (step === 2) {
    document.getElementById('msSummary').textContent =
      'Configured "' + document.getElementById('msName').value.trim() + '" with ' + document.getElementById('msStack').value + '.';
  }
}
next.addEventListener('click', () => {
  err.textContent = '';
  if (step === 0 && !document.getElementById('msName').value.trim()) {
    err.textContent = 'Enter an app title first.';
    return;
  }
  step = step === 2 ? 0 : step + 1;
  sync();
});
prev.addEventListener('click', () => { err.textContent = ''; step = Math.max(0, step - 1); sync(); });`
    },
    {
      id: "custom-select-dropdown",
      name: "Custom Select Dropdown",
      description: "Keyboard-accessible custom listbox dropdown with Escape close and active checkmark.",
      category: "forms",
      tags: ["select", "dropdown", "listbox", "a11y"],
      technologies: ["HTML5", "CSS3", "JavaScript"],
      complexity: "Intermediate",
      responsive: true,
      accessibility: "Uses aria-expanded, aria-haspopup, and Escape key handling",
      dependencies: "None",
      usage: "Click the trigger to pick a visual theme preset.",
      html: `<div class="nv-dd" id="nvDd">
  <button type="button" class="nv-dd-btn" id="ddBtn" aria-haspopup="listbox" aria-expanded="false">
    <span id="ddVal">Electric Violet</span><span>\u25BE</span>
  </button>
  <ul class="nv-dd-menu" id="ddMenu" role="listbox" hidden>
    <li role="option" tabindex="0">Electric Violet</li>
    <li role="option" tabindex="0">Electric Cyan</li>
    <li role="option" tabindex="0">Warm Amber</li>
    <li role="option" tabindex="0">Soft Lavender</li>
  </ul>
</div>`,
      css: `.nv-dd { position: relative; width: min(260px, 100%); }
.nv-dd-btn {
  width: 100%;
  padding: 10px 14px;
  border-radius: var(--nova-radius, 10px);
  border: 1px solid rgba(185,166,255,0.26);
  background: var(--nova-surface, #171A2E);
  color: #F2F0FF;
  display: flex;
  justify-content: space-between;
  align-items: center;
  cursor: pointer;
}
.nv-dd-menu {
  position: absolute;
  left: 0;
  right: 0;
  top: calc(100% + 6px);
  margin: 0;
  padding: 4px;
  list-style: none;
  border-radius: 10px;
  background: #171A2E;
  border: 1px solid rgba(185,166,255,0.24);
  z-index: 10;
}
.nv-dd-menu li { padding: 8px 10px; border-radius: 6px; font-size: 0.86rem; cursor: pointer; }
.nv-dd-menu li:hover, .nv-dd-menu li:focus { outline: none; background: rgba(119,101,245,0.24); }`,
      js: `const btn = document.getElementById('ddBtn');
const menu = document.getElementById('ddMenu');
const val = document.getElementById('ddVal');
function setOpen(open) {
  menu.hidden = !open;
  btn.setAttribute('aria-expanded', String(open));
}
btn.addEventListener('click', () => setOpen(menu.hidden));
menu.addEventListener('click', (e) => {
  if (e.target.tagName === 'LI') { val.textContent = e.target.textContent; setOpen(false); btn.focus(); }
});
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });`
    },
    {
      id: "form-validation-system",
      name: "Form Validation System",
      description: "Reusable client-side validator demonstrating real-time inline errors and valid states.",
      category: "forms",
      tags: ["validation", "form", "errors", "a11y"],
      technologies: ["HTML5", "CSS3", "JavaScript"],
      complexity: "Intermediate",
      responsive: true,
      accessibility: "Pairs red/cyan borders with explicit per-field error descriptions",
      dependencies: "None",
      usage: "Test empty submission or enter valid domain + port values.",
      html: `<form class="nv-val-form" id="valForm" novalidate>
  <div class="nv-vf-row">
    <input id="vfDomain" placeholder="Subdomain (e.g. x.site.ir)" />
    <small id="vfDomainErr"></small>
  </div>
  <div class="nv-vf-row">
    <input id="vfPort" type="number" placeholder="Port (1024-65535)" />
    <small id="vfPortErr"></small>
  </div>
  <button type="submit">Validate Config</button>
  <div id="vfOk" class="nv-vf-ok" aria-live="polite"></div>
</form>`,
      css: `.nv-val-form { width: min(320px, 100%); display: flex; flex-direction: column; gap: 10px; }
.nv-vf-row { display: flex; flex-direction: column; gap: 4px; }
.nv-vf-row input {
  padding: 9px 12px;
  border-radius: 8px;
  border: 1.5px solid rgba(185,166,255,0.22);
  background: var(--nova-surface, #171A2E);
  color: #F2F0FF;
}
.nv-vf-row input.bad { border-color: #F26B7A; }
.nv-vf-row input.good { border-color: #35D6C5; }
.nv-vf-row small { font-size: 0.74rem; color: #F26B7A; min-height: 14px; }
.nv-val-form button { padding: 10px; border: 0; border-radius: 8px; background: var(--nova-primary, #7765F5); color: #fff; font-weight: 600; cursor: pointer; }
.nv-vf-ok { font-size: 0.78rem; color: #35D6C5; min-height: 16px; }`,
      js: `const f = document.getElementById('valForm');
const dom = document.getElementById('vfDomain');
const port = document.getElementById('vfPort');
const domErr = document.getElementById('vfDomainErr');
const portErr = document.getElementById('vfPortErr');
const ok = document.getElementById('vfOk');
f.addEventListener('submit', (e) => {
  e.preventDefault();
  let valid = true;
  const dOk = /^[a-z0-9.-]+.[a-z]{2,}$/i.test(dom.value.trim());
  dom.className = dOk ? 'good' : 'bad';
  domErr.textContent = dOk ? '' : 'Enter a valid domain such as x.example.ir';
  if (!dOk) valid = false;
  const p = Number(port.value);
  const pOk = Number.isInteger(p) && p >= 1024 && p <= 65535;
  port.className = pOk ? 'good' : 'bad';
  portErr.textContent = pOk ? '' : 'Port must be between 1024 and 65535';
  if (!pOk) valid = false;
  ok.textContent = valid ? 'All configuration fields are valid.' : '';
});`
    }
  ];

  // components/cards/index.js
  var CARD_COMPONENTS = [
    {
      id: "glassmorphism-card",
      name: "Glassmorphism Card",
      description: "Layered frosted surface card with controlled ambient light and hairline top specular highlight.",
      category: "cards",
      tags: ["card", "glassmorphism", "surface", "layout"],
      technologies: ["HTML5", "CSS3"],
      complexity: "Beginner",
      responsive: true,
      accessibility: "High contrast typography over dark frosted surface",
      dependencies: "None",
      featured: true,
      usage: "Drop into dark hero or feature grids where subtle depth is needed.",
      html: `<div class="nv-gc-bg">
  <article class="nv-gc">
    <span class="nv-gc-kicker">Architecture</span>
    <h3>Modular Static Core</h3>
    <p>Zero external frameworks. Isolated previews built with native CSS custom properties.</p>
  </article>
</div>`,
      css: `.nv-gc-bg {
  padding: 20px;
  border-radius: 16px;
  background: radial-gradient(circle at 15% 20%, rgba(119,101,245,0.38), transparent 55%),
              radial-gradient(circle at 85% 85%, rgba(53,214,197,0.28), transparent 55%), #111322;
}
.nv-gc {
  width: min(290px, 100%);
  padding: 20px;
  border-radius: var(--nova-radius, 14px);
  background: rgba(23, 26, 46, 0.65);
  backdrop-filter: blur(16px);
  border: 1px solid rgba(242, 240, 255, 0.16);
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.18), 0 14px 32px rgba(0,0,0,var(--nova-shadow-alpha, 0.35));
}
.nv-gc-kicker { font-size: 0.74rem; color: var(--nova-secondary, #35D6C5); font-weight: 600; }
.nv-gc h3 { margin: 6px 0 8px; font-size: 1.05rem; }
.nv-gc p { margin: 0; font-size: 0.85rem; color: #b9b7d6; line-height: 1.5; }`,
      js: ""
    },
    {
      id: "3d-tilt-card",
      name: "3D Tilt Card",
      description: "Pointer-responsive perspective tilt card with moving specular highlight sheen.",
      category: "cards",
      tags: ["card", "3d", "tilt", "perspective"],
      technologies: ["HTML5", "CSS3", "JavaScript"],
      complexity: "Intermediate",
      responsive: true,
      accessibility: "Resets smoothly to flat orientation on pointer leave",
      dependencies: "None",
      featured: true,
      usage: "Hover and move pointer across the card to tilt in 3D space.",
      html: `<div class="nv-tilt-stage">
  <article class="nv-tilt-card" id="tiltCard">
    <div class="nv-tilt-glare" id="tiltGlare"></div>
    <h3>Perspective Tilt</h3>
    <p>Real-time rotateX / rotateY transform with specular light follow.</p>
  </article>
</div>`,
      css: `.nv-tilt-stage { perspective: 900px; }
.nv-tilt-card {
  position: relative;
  overflow: hidden;
  width: 260px;
  padding: 24px;
  border-radius: var(--nova-radius, 14px);
  background: linear-gradient(145deg, #1d213c, #13162a);
  border: 1px solid rgba(185,166,255,0.22);
  transform-style: preserve-3d;
  transition: transform 140ms ease-out;
}
.nv-tilt-glare { position: absolute; inset: 0; pointer-events: none; background: radial-gradient(circle at 50% 50%, rgba(185,166,255,0.2), transparent 60%); opacity: 0; transition: opacity 160ms ease; }
.nv-tilt-card h3 { margin: 0 0 8px; font-size: 1.05rem; transform: translateZ(20px); }
.nv-tilt-card p { margin: 0; font-size: 0.84rem; color: #b9b7d6; line-height: 1.5; transform: translateZ(14px); }`,
      js: `const card = document.getElementById('tiltCard');
const glare = document.getElementById('tiltGlare');
card.addEventListener('pointermove', (e) => {
  const r = card.getBoundingClientRect();
  const px = (e.clientX - r.left) / r.width;
  const py = (e.clientY - r.top) / r.height;
  const rx = (0.5 - py) * 20;
  const ry = (px - 0.5) * 20;
  card.style.transform = \`rotateX(\${rx}deg) rotateY(\${ry}deg)\`;
  glare.style.opacity = '1';
  glare.style.background = \`radial-gradient(circle at \${px * 100}% \${py * 100}%, rgba(53,214,197,0.26), transparent 60%)\`;
});
card.addEventListener('pointerleave', () => {
  card.style.transform = 'rotateX(0) rotateY(0)';
  glare.style.opacity = '0';
});`
    },
    {
      id: "expanding-flex-cards",
      name: "Expanding Flex Cards",
      description: "Accordion-style horizontal flex gallery that expands the selected panel smoothly.",
      category: "cards",
      tags: ["cards", "flexbox", "accordion", "gallery"],
      technologies: ["HTML5", "CSS3", "JavaScript"],
      complexity: "Beginner",
      responsive: true,
      accessibility: "Interactive buttons with aria-expanded states",
      dependencies: "None",
      usage: "Click any panel to expand its focus width.",
      html: `<div class="nv-flex-cards" id="flexCards">
  <button type="button" class="nv-fc is-open" aria-expanded="true"><span>01 \xB7 Motion</span></button>
  <button type="button" class="nv-fc" aria-expanded="false"><span>02 \xB7 Depth</span></button>
  <button type="button" class="nv-fc" aria-expanded="false"><span>03 \xB7 Shader</span></button>
  <button type="button" class="nv-fc" aria-expanded="false"><span>04 \xB7 Grid</span></button>
</div>`,
      css: `.nv-flex-cards { display: flex; gap: 8px; width: min(440px, 100%); height: 150px; }
.nv-fc {
  flex: 1;
  border-radius: var(--nova-radius, 12px);
  border: 1px solid rgba(185,166,255,0.2);
  background: linear-gradient(160deg, #212647, #15182d);
  color: #F2F0FF;
  padding: 14px;
  display: flex;
  align-items: flex-end;
  cursor: pointer;
  overflow: hidden;
  transition: flex calc(320ms / var(--nova-speed, 1)) cubic-bezier(0.22, 1, 0.36, 1), border-color 180ms ease;
}
.nv-fc.is-open { flex: 3.2; border-color: var(--nova-secondary, #35D6C5); background: linear-gradient(145deg, rgba(119,101,245,0.35), rgba(53,214,197,0.18)); }
.nv-fc span { font-size: 0.82rem; font-weight: 600; white-space: nowrap; }`,
      js: `const cards = [...document.querySelectorAll('#flexCards .nv-fc')];
cards.forEach((c) => c.addEventListener('click', () => {
  cards.forEach((other) => {
    const open = other === c;
    other.classList.toggle('is-open', open);
    other.setAttribute('aria-expanded', String(open));
  });
}));`
    },
    {
      id: "holographic-card",
      name: "Holographic Card",
      description: "Iridescent foil shimmer card whose chromatic reflection shifts with pointer angle.",
      category: "cards",
      tags: ["card", "holographic", "foil", "interactive"],
      technologies: ["HTML5", "CSS3", "JavaScript"],
      complexity: "Intermediate",
      responsive: true,
      accessibility: "Maintains readable foreground contrast on dark card backing",
      dependencies: "None",
      usage: "Sweep your cursor across the card to shift the holographic foil.",
      html: `<article class="nv-holo" id="holoCard">
  <span class="nv-holo-code">NOVA \xB7 04</span>
  <h3>Foil Surface</h3>
  <p>Iridescent sheen modulated by pointer coordinates.</p>
</article>`,
      css: `.nv-holo {
  position: relative;
  overflow: hidden;
  width: 250px;
  padding: 22px;
  border-radius: var(--nova-radius, 14px);
  background: #171A2E;
  border: 1px solid rgba(185,166,255,0.28);
  --hx: 50%;
  --hy: 50%;
}
.nv-holo::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(115deg, transparent 20%, rgba(119,101,245,0.28) 42%, rgba(53,214,197,0.32) 52%, rgba(242,166,107,0.24) 64%, transparent 82%);
  background-size: 220% 220%;
  background-position: var(--hx) var(--hy);
  mix-blend-mode: screen;
  pointer-events: none;
  transition: background-position 90ms linear;
}
.nv-holo-code { font-family: monospace; font-size: 0.74rem; color: #35D6C5; }
.nv-holo h3 { margin: 8px 0 6px; font-size: 1.05rem; }
.nv-holo p { margin: 0; font-size: 0.83rem; color: #b9b7d6; }`,
      js: `const h = document.getElementById('holoCard');
h.addEventListener('pointermove', (e) => {
  const r = h.getBoundingClientRect();
  h.style.setProperty('--hx', (((e.clientX - r.left) / r.width) * 100).toFixed(1) + '%');
  h.style.setProperty('--hy', (((e.clientY - r.top) / r.height) * 100).toFixed(1) + '%');
});`
    },
    {
      id: "image-hover-card",
      name: "Image Hover Card",
      description: "Editorial media card with smooth scale zoom and scrim-protected caption reveal on hover.",
      category: "cards",
      tags: ["card", "media", "hover", "scrim"],
      technologies: ["HTML5", "CSS3", "SVG"],
      complexity: "Beginner",
      responsive: true,
      accessibility: "Measured dark scrim maintains text legibility",
      dependencies: "None",
      usage: "Hover or focus the card to zoom the artwork and reveal details.",
      html: `<article class="nv-img-card" tabindex="0">
  <div class="nv-art" aria-hidden="true">
    <svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice">
      <defs><linearGradient id="g1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#7765F5"/><stop offset="100%" stop-color="#35D6C5"/></linearGradient></defs>
      <rect width="320" height="200" fill="#151932"/>
      <circle cx="240" cy="60" r="78" fill="url(#g1)" opacity="0.5"/>
      <path d="M0 150 Q90 95 170 135 T320 115 L320 200 L0 200 Z" fill="#1f2547"/>
    </svg>
  </div>
  <div class="nv-img-caption">
    <h3>Orbital Horizon</h3>
    <p>Procedural SVG landscape with measured gradient scrim.</p>
  </div>
</article>`,
      css: `.nv-img-card {
  position: relative;
  width: 270px;
  height: 176px;
  border-radius: var(--nova-radius, 14px);
  overflow: hidden;
  border: 1px solid rgba(185,166,255,0.2);
  cursor: pointer;
}
.nv-art { width: 100%; height: 100%; transition: transform calc(340ms / var(--nova-speed, 1)) ease; }
.nv-art svg { width: 100%; height: 100%; }
.nv-img-caption {
  position: absolute;
  inset: auto 0 0 0;
  padding: 16px;
  background: linear-gradient(to top, rgba(17,19,34,0.94), rgba(17,19,34,0.55), transparent);
}
.nv-img-caption h3 { margin: 0 0 4px; font-size: 1rem; }
.nv-img-caption p { margin: 0; font-size: 0.78rem; color: #c7c5e3; opacity: 0.78; transform: translateY(4px); transition: all 220ms ease; }
.nv-img-card:hover .nv-art, .nv-img-card:focus-visible .nv-art { transform: scale(1.08); }
.nv-img-card:hover p, .nv-img-card:focus-visible p { opacity: 1; transform: translateY(0); }`,
      js: ""
    },
    {
      id: "profile-card",
      name: "Profile Card",
      description: "Compact developer profile card with geometric monogram avatar and interactive follow toggle.",
      category: "cards",
      tags: ["card", "profile", "avatar", "social"],
      technologies: ["HTML5", "CSS3", "JavaScript"],
      complexity: "Beginner",
      responsive: true,
      accessibility: "Uses aria-pressed for follow toggle state",
      dependencies: "None",
      usage: "Click Follow to toggle connection state.",
      html: `<article class="nv-prof">
  <div class="nv-avatar" aria-hidden="true">FK</div>
  <div class="nv-prof-meta">
    <h3>Fatemeh Khalesinejad</h3>
    <p>Creative Frontend Engineer</p>
  </div>
  <button type="button" id="profFollow" class="nv-prof-btn" aria-pressed="false">Follow</button>
</article>`,
      css: `.nv-prof {
  width: min(320px, 100%);
  padding: 16px;
  border-radius: var(--nova-radius, 14px);
  background: var(--nova-surface, #171A2E);
  border: 1px solid rgba(185,166,255,0.18);
  display: flex;
  align-items: center;
  gap: 12px;
}
.nv-avatar {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background: linear-gradient(135deg, var(--nova-primary, #7765F5), var(--nova-secondary, #35D6C5));
  color: #111322;
  font-weight: 800;
  display: grid;
  place-items: center;
  flex-shrink: 0;
}
.nv-prof-meta { flex: 1; min-width: 0; }
.nv-prof-meta h3 { margin: 0; font-size: 0.92rem; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.nv-prof-meta p { margin: 2px 0 0; font-size: 0.76rem; color: #9a98b8; }
.nv-prof-btn {
  padding: 7px 14px;
  border-radius: 8px;
  border: 1px solid rgba(185,166,255,0.28);
  background: transparent;
  color: #F2F0FF;
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
}
.nv-prof-btn[aria-pressed="true"] { background: var(--nova-secondary, #35D6C5); color: #111322; border-color: transparent; }`,
      js: `const b = document.getElementById('profFollow');
b.addEventListener('click', () => {
  const on = b.getAttribute('aria-pressed') !== 'true';
  b.setAttribute('aria-pressed', String(on));
  b.textContent = on ? 'Following' : 'Follow';
});`
    },
    {
      id: "pricing-card",
      name: "Pricing Card",
      description: "Tiered pricing card with Monthly/Annual billing switch and concrete specification limits.",
      category: "cards",
      tags: ["card", "pricing", "billing", "toggle"],
      technologies: ["HTML5", "CSS3", "JavaScript"],
      complexity: "Beginner",
      responsive: true,
      accessibility: "Tabular numerals prevent price jitter during cadence toggle",
      dependencies: "None",
      usage: "Toggle Monthly vs Annual to update displayed billing price.",
      html: `<article class="nv-price">
  <div class="nv-price-top">
    <div><h3>Studio License</h3><small>For independent product teams</small></div>
    <button type="button" id="billBtn" class="nv-bill-btn">Annual</button>
  </div>
  <div class="nv-price-val"><strong id="priceNum">$24</strong><span>/ month</span></div>
  <ul class="nv-price-list">
    <li>Unlimited commercial projects</li>
    <li>All 100+ vanilla source modules</li>
    <li>Static subdomain deployment kit</li>
  </ul>
</article>`,
      css: `.nv-price {
  width: min(300px, 100%);
  padding: 18px;
  border-radius: var(--nova-radius, 14px);
  background: var(--nova-surface, #171A2E);
  border: 1px solid rgba(119,101,245,0.4);
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.nv-price-top { display: flex; justify-content: space-between; align-items: start; gap: 8px; }
.nv-price-top h3 { margin: 0; font-size: 1rem; }
.nv-price-top small { color: #9a98b8; font-size: 0.74rem; }
.nv-bill-btn { padding: 5px 10px; border-radius: 7px; border: 1px solid rgba(53,214,197,0.35); background: rgba(53,214,197,0.12); color: #35D6C5; font-size: 0.74rem; font-weight: 600; cursor: pointer; }
.nv-price-val { display: flex; align-items: baseline; gap: 6px; font-variant-numeric: tabular-nums; }
.nv-price-val strong { font-size: 1.75rem; }
.nv-price-val span { font-size: 0.8rem; color: #9a98b8; }
.nv-price-list { margin: 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 6px; font-size: 0.8rem; color: #c7c5e3; }`,
      js: `let annual = true;
const btn = document.getElementById('billBtn');
const num = document.getElementById('priceNum');
btn.addEventListener('click', () => {
  annual = !annual;
  btn.textContent = annual ? 'Annual' : 'Monthly';
  num.textContent = annual ? '$24' : '$32';
});`
    },
    {
      id: "interactive-product-card",
      name: "Interactive Product Card",
      description: "Hardware showcase card with live finish swatch selector and interactive bag counter.",
      category: "cards",
      tags: ["card", "product", "swatches", "commerce"],
      technologies: ["HTML5", "CSS3", "JavaScript"],
      complexity: "Intermediate",
      responsive: true,
      accessibility: "Swatch buttons have explicit aria-labels",
      dependencies: "None",
      usage: "Pick a colorway swatch to repaint the showcase preview.",
      html: `<article class="nv-prod">
  <div class="nv-prod-vis" id="prodVis"><div class="nv-prod-disc"></div></div>
  <div class="nv-prod-body">
    <div class="nv-prod-row"><h3>NOVA Audio Pod</h3><strong>$189</strong></div>
    <div class="nv-swatches">
      <button type="button" data-col="#7765F5" aria-label="Electric Violet" style="background:#7765F5"></button>
      <button type="button" data-col="#35D6C5" aria-label="Electric Cyan" style="background:#35D6C5"></button>
      <button type="button" data-col="#F2A66B" aria-label="Warm Amber" style="background:#F2A66B"></button>
    </div>
    <button type="button" class="nv-prod-add" id="prodAdd">Add to Bag (0)</button>
  </div>
</article>`,
      css: `.nv-prod { width: 250px; border-radius: var(--nova-radius, 14px); overflow: hidden; background: var(--nova-surface, #171A2E); border: 1px solid rgba(185,166,255,0.18); }
.nv-prod-vis { height: 92px; display: grid; place-items: center; background: #111322; }
.nv-prod-disc { width: 52px; height: 52px; border-radius: 50%; background: var(--prod-col, #7765F5); box-shadow: 0 0 24px var(--prod-col, #7765F5); transition: all 220ms ease; }
.nv-prod-body { padding: 14px; display: flex; flex-direction: column; gap: 10px; }
.nv-prod-row { display: flex; justify-content: space-between; align-items: baseline; }
.nv-prod-row h3 { margin: 0; font-size: 0.92rem; }
.nv-swatches { display: flex; gap: 8px; }
.nv-swatches button { width: 20px; height: 20px; border-radius: 50%; border: 2px solid rgba(255,255,255,0.6); cursor: pointer; }
.nv-prod-add { padding: 8px; border: 0; border-radius: 8px; background: var(--nova-primary, #7765F5); color: #fff; font-weight: 600; font-size: 0.82rem; cursor: pointer; }`,
      js: `let count = 0;
const vis = document.getElementById('prodVis');
document.querySelectorAll('.nv-swatches button').forEach((b) => {
  b.addEventListener('click', () => vis.style.setProperty('--prod-col', b.dataset.col));
});
const add = document.getElementById('prodAdd');
add.addEventListener('click', () => { count++; add.textContent = 'Add to Bag (' + count + ')'; });`
    },
    {
      id: "flip-card",
      name: "Flip Card",
      description: "Double-sided card that flips 180 degrees smoothly on click or keyboard activation.",
      category: "cards",
      tags: ["card", "flip", "3d", "interactive"],
      technologies: ["HTML5", "CSS3", "JavaScript"],
      complexity: "Beginner",
      responsive: true,
      accessibility: "Button trigger allows touch and keyboard users to flip reliably",
      dependencies: "None",
      usage: "Click the card to flip between front summary and back specification.",
      html: `<button type="button" class="nv-flip-btn" id="flipBtn" aria-pressed="false">
  <span class="nv-flip-inner">
    <span class="nv-face nv-front"><strong>Front Spec</strong><small>Click to inspect details</small></span>
    <span class="nv-face nv-back"><strong>Zero Dependencies</strong><small>Pure CSS 3D backface-visibility</small></span>
  </span>
</button>`,
      css: `.nv-flip-btn { perspective: 900px; width: 250px; height: 145px; padding: 0; border: 0; background: transparent; cursor: pointer; }
.nv-flip-inner { position: relative; display: block; width: 100%; height: 100%; transform-style: preserve-3d; transition: transform calc(520ms / var(--nova-speed, 1)) cubic-bezier(0.22, 1, 0.36, 1); }
.nv-flip-btn[aria-pressed="true"] .nv-flip-inner { transform: rotateY(180deg); }
.nv-face {
  position: absolute; inset: 0; backface-visibility: hidden;
  border-radius: var(--nova-radius, 14px); padding: 20px;
  display: flex; flex-direction: column; justify-content: center; gap: 6px;
  border: 1px solid rgba(185,166,255,0.22); text-align: left;
}
.nv-front { background: var(--nova-surface, #171A2E); color: #F2F0FF; }
.nv-back { background: linear-gradient(135deg, var(--nova-primary, #7765F5), #4938bf); color: #fff; transform: rotateY(180deg); }
.nv-face small { opacity: 0.8; font-size: 0.78rem; }`,
      js: `const b = document.getElementById('flipBtn');
b.addEventListener('click', () => b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true')));`
    },
    {
      id: "spotlight-card",
      name: "Spotlight Card",
      description: "Dark surface card illuminated by a radial spotlight cone tracking the pointer.",
      category: "cards",
      tags: ["card", "spotlight", "pointer", "radial"],
      technologies: ["HTML5", "CSS3", "JavaScript"],
      complexity: "Intermediate",
      responsive: true,
      accessibility: "Subtle lighting overlay never reduces text legibility",
      dependencies: "None",
      usage: "Move your cursor across the card to sweep the spotlight.",
      html: `<article class="nv-spot" id="spotCard">
  <h3>Spotlight Surface</h3>
  <p>Dynamic CSS radial-gradient follows pointer X/Y coordinates smoothly.</p>
</article>`,
      css: `.nv-spot {
  position: relative;
  width: 280px;
  padding: 22px;
  border-radius: var(--nova-radius, 14px);
  background: var(--nova-surface, #171A2E);
  border: 1px solid rgba(185,166,255,0.18);
  overflow: hidden;
}
.nv-spot::before {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(180px circle at var(--sx, -100px) var(--sy, -100px), rgba(53,214,197,0.22), transparent 70%);
  pointer-events: none;
}
.nv-spot h3 { margin: 0 0 8px; font-size: 1rem; position: relative; }
.nv-spot p { margin: 0; font-size: 0.84rem; color: #b9b7d6; position: relative; line-height: 1.5; }`,
      js: `const s = document.getElementById('spotCard');
s.addEventListener('pointermove', (e) => {
  const r = s.getBoundingClientRect();
  s.style.setProperty('--sx', (e.clientX - r.left) + 'px');
  s.style.setProperty('--sy', (e.clientY - r.top) + 'px');
});
s.addEventListener('pointerleave', () => {
  s.style.setProperty('--sx', '-120px');
  s.style.setProperty('--sy', '-120px');
});`
    },
    {
      id: "gradient-border-card",
      name: "Gradient Border Card",
      description: "Precision 1.5px dual-tone gradient outline card using background-clip padding-box technique.",
      category: "cards",
      tags: ["card", "gradient", "border", "css"],
      technologies: ["HTML5", "CSS3"],
      complexity: "Beginner",
      responsive: true,
      accessibility: "Pure CSS, zero layout shift",
      dependencies: "None",
      usage: "Customize --nova-primary and --nova-secondary to adjust the gradient rim.",
      html: `<article class="nv-gb-card">
  <h3>Precision Outline</h3>
  <p>Layered background-clip keeps rounded corners crisp without extra wrapper elements.</p>
</article>`,
      css: `.nv-gb-card {
  width: 280px;
  padding: 22px;
  border-radius: var(--nova-radius, 14px);
  border: 1.5px solid transparent;
  background:
    linear-gradient(var(--nova-surface, #171A2E), var(--nova-surface, #171A2E)) padding-box,
    linear-gradient(135deg, var(--nova-primary, #7765F5), var(--nova-secondary, #35D6C5)) border-box;
}
.nv-gb-card h3 { margin: 0 0 8px; font-size: 1rem; }
.nv-gb-card p { margin: 0; font-size: 0.84rem; color: #b9b7d6; line-height: 1.5; }`,
      js: ""
    },
    {
      id: "stacked-cards",
      name: "Stacked Cards",
      description: "Interactive layered card deck that cycles the top card to the back on click.",
      category: "cards",
      tags: ["cards", "stack", "deck", "interactive"],
      technologies: ["HTML5", "CSS3", "JavaScript"],
      complexity: "Intermediate",
      responsive: true,
      accessibility: "Includes explicit Next Card button for keyboard users",
      dependencies: "None",
      usage: "Click Next Card or the top card to cycle through the deck.",
      html: `<div class="nv-stack-wrap">
  <div class="nv-stack" id="nvStack">
    <div class="nv-sc"><strong>01 \xB7 Design Tokens</strong><span>Centralized CSS variables</span></div>
    <div class="nv-sc"><strong>02 \xB7 Sandboxed Preview</strong><span>Isolated iframe runtime</span></div>
    <div class="nv-sc"><strong>03 \xB7 Static Export</strong><span>Zero-framework bundle</span></div>
  </div>
  <button type="button" id="stackNext" class="nv-stack-btn">Cycle Deck</button>
</div>`,
      css: `.nv-stack-wrap { display: flex; flex-direction: column; align-items: center; gap: 14px; }
.nv-stack { position: relative; width: 250px; height: 112px; }
.nv-sc {
  position: absolute; inset: 0; padding: 18px;
  border-radius: var(--nova-radius, 12px);
  background: var(--nova-surface, #171A2E);
  border: 1px solid rgba(185,166,255,0.24);
  display: flex; flex-direction: column; justify-content: center; gap: 4px;
  transition: transform 280ms cubic-bezier(0.22, 1, 0.36, 1), opacity 220ms ease;
}
.nv-sc span { font-size: 0.8rem; color: #9a98b8; }
.nv-sc:nth-child(1) { z-index: 3; transform: translateY(0) scale(1); border-color: var(--nova-secondary, #35D6C5); }
.nv-sc:nth-child(2) { z-index: 2; transform: translateY(10px) scale(0.95); opacity: 0.82; }
.nv-sc:nth-child(3) { z-index: 1; transform: translateY(20px) scale(0.9); opacity: 0.58; }
.nv-stack-btn { padding: 7px 14px; border-radius: 8px; border: 1px solid rgba(185,166,255,0.26); background: transparent; color: #F2F0FF; font-size: 0.8rem; font-weight: 600; cursor: pointer; }`,
      js: `const stack = document.getElementById('nvStack');
function cycle() { stack.appendChild(stack.firstElementChild); }
document.getElementById('stackNext').addEventListener('click', cycle);
stack.addEventListener('click', cycle);`
    }
  ];

  // components/navigation/index.js
  var NAVIGATION_COMPONENTS = [
    {
      id: "animated-tab-bar",
      name: "Animated Tab Bar",
      description: "Accessible tablist with smoothly gliding active indicator and keyboard arrow support.",
      category: "navigation",
      tags: ["tabs", "navigation", "indicator", "a11y"],
      technologies: ["HTML5", "CSS3", "JavaScript"],
      complexity: "Intermediate",
      responsive: true,
      accessibility: 'Implements role="tablist", role="tab", aria-selected, and Left/Right arrow keys',
      dependencies: "None",
      featured: true,
      usage: "Click tabs or use Left/Right arrow keys to slide the indicator.",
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
      id: "floating-navigation",
      name: "Floating Navigation",
      description: "Elevated floating dock navigation bar with smooth active highlight and keyboard support.",
      category: "navigation",
      tags: ["navigation", "floating", "dock", "bar"],
      technologies: ["HTML5", "CSS3", "JavaScript"],
      complexity: "Beginner",
      responsive: true,
      accessibility: 'Uses semantic <nav> and aria-current="page"',
      dependencies: "None",
      usage: "Click any item to switch the active floating dock route.",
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
      id: "glass-navigation-bar",
      name: "Glass Navigation Bar",
      description: "Translucent header navigation bar following the clean three-zone wordmark, links, and CTA layout.",
      category: "navigation",
      tags: ["navbar", "glassmorphism", "header"],
      technologies: ["HTML5", "CSS3"],
      complexity: "Beginner",
      responsive: true,
      accessibility: "Single-line non-wrapping controls with visible focus rings",
      dependencies: "None",
      usage: "Drop at the top of a dark viewport with position: sticky.",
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
      js: ""
    },
    {
      id: "hamburger-menu-animation",
      name: "Hamburger Menu Animation",
      description: "Precision three-bar menu icon that morphs smoothly into a balanced close X with aria-expanded.",
      category: "navigation",
      tags: ["hamburger", "menu", "icon", "animation"],
      technologies: ["HTML5", "CSS3", "JavaScript"],
      complexity: "Beginner",
      responsive: true,
      accessibility: "Updates aria-expanded and reveals/hides an accessible menu list",
      dependencies: "None",
      usage: "Click the menu toggle to animate the bars and open the drawer panel.",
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
      id: "circular-menu",
      name: "Circular Menu",
      description: "Radial satellite action menu that fans buttons along an orbital arc around the center trigger.",
      category: "navigation",
      tags: ["menu", "circular", "radial", "animation"],
      technologies: ["HTML5", "CSS3", "JavaScript"],
      complexity: "Intermediate",
      responsive: true,
      accessibility: "Keyboard accessible radial buttons with labels",
      dependencies: "None",
      usage: "Click the central + trigger to expand or collapse radial actions.",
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
      id: "mega-menu",
      name: "Mega Menu",
      description: "Structured multi-column category dropdown panel with keyboard Escape dismissal.",
      category: "navigation",
      tags: ["mega-menu", "dropdown", "navigation"],
      technologies: ["HTML5", "CSS3", "JavaScript"],
      complexity: "Intermediate",
      responsive: true,
      accessibility: "Supports click, Enter, and Escape keyboard control",
      dependencies: "None",
      usage: "Click Library Index to reveal the structured two-column mega panel.",
      html: `<div class="nv-mega">
  <button type="button" id="megaTrigger" class="nv-mega-btn" aria-expanded="true">Library Index \u25BE</button>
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
      id: "bottom-navigation",
      name: "Bottom Navigation",
      description: "Thumb-friendly mobile bottom tab bar with crisp active rail and 44px touch targets.",
      category: "navigation",
      tags: ["mobile", "bottom-nav", "tabs", "touch"],
      technologies: ["HTML5", "CSS3", "JavaScript"],
      complexity: "Beginner",
      responsive: true,
      accessibility: "44px minimum hit area and aria-current active semantics",
      dependencies: "None",
      usage: "Tap any bottom navigation slot to switch active state.",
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
      id: "animated-breadcrumbs",
      name: "Animated Breadcrumbs",
      description: "Interactive path breadcrumb trail with animated underline hover and dynamic depth drill-down.",
      category: "navigation",
      tags: ["breadcrumbs", "navigation", "path"],
      technologies: ["HTML5", "CSS3", "JavaScript"],
      complexity: "Beginner",
      responsive: true,
      accessibility: 'Uses semantic <nav aria-label="Breadcrumb"> and ordered list',
      dependencies: "None",
      usage: "Click any parent segment to navigate up the trail, or Reset Trail to restore.",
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

  // components/animations/index.js
  var ANIMATION_COMPONENTS = [
    {
      id: "glowing-flower-animation",
      name: "Glowing Flower Animation",
      description: "Pure CSS radial petal bloom with smooth breathing luminosity and staggered phase motion.",
      category: "animations",
      tags: ["animation", "flower", "css", "bloom"],
      technologies: ["HTML5", "CSS3"],
      complexity: "Intermediate",
      responsive: true,
      accessibility: "Purely visual motion paused under prefers-reduced-motion",
      dependencies: "None",
      featured: true,
      usage: "Adjust --nova-primary and --nova-speed to customize bloom cadence and palette.",
      html: `<div class="nv-flower" aria-label="Animated glowing flower">
  <span style="--i:0"></span><span style="--i:1"></span><span style="--i:2"></span>
  <span style="--i:3"></span><span style="--i:4"></span><span style="--i:5"></span>
  <i class="nv-core"></i>
</div>`,
      css: `.nv-flower { position: relative; width: 130px; height: 130px; display: grid; place-items: center; }
.nv-flower span {
  position: absolute;
  width: 34px; height: 64px;
  border-radius: 50% 50% 50% 50% / 65% 65% 35% 35%;
  background: linear-gradient(180deg, var(--nova-secondary, #35D6C5), var(--nova-primary, #7765F5));
  opacity: 0.78;
  transform-origin: center 52px;
  transform: rotate(calc(var(--i) * 60deg)) translateY(-22px);
  filter: drop-shadow(0 0 10px rgba(119,101,245,0.45));
  animation: nvBloom calc(3.2s / var(--nova-speed, 1)) ease-in-out infinite alternate;
  animation-delay: calc(var(--i) * 0.14s);
}
.nv-core { width: 22px; height: 22px; border-radius: 50%; background: #F2A66B; z-index: 2; box-shadow: 0 0 18px #F2A66B; }
@keyframes nvBloom {
  from { transform: rotate(calc(var(--i) * 60deg)) translateY(-16px) scale(0.9); }
  to { transform: rotate(calc(var(--i) * 60deg)) translateY(-26px) scale(1.06); }
}`,
      js: ""
    },
    {
      id: "interactive-heart-animation",
      name: "Interactive Heart Animation",
      description: "Tactile SVG heart toggle with burst ring pulse and live like counter.",
      category: "animations",
      tags: ["heart", "svg", "like", "micro-interaction"],
      technologies: ["HTML5", "CSS3", "SVG", "JavaScript"],
      complexity: "Beginner",
      responsive: true,
      accessibility: "Uses aria-pressed toggle and numeric count text",
      dependencies: "None",
      usage: "Click the heart button to trigger the spring bounce and burst ring.",
      html: `<button type="button" class="nv-heart-btn" id="heartBtn" aria-pressed="false">
  <svg viewBox="0 0 24 24"><path d="M12 21s-7.5-4.8-9.5-9.2C1.2 8.7 3.2 5 6.8 5c2 0 3.6 1 5.2 2.8C13.6 6 15.2 5 17.2 5c3.6 0 5.6 3.7 4.3 6.8C19.5 16.2 12 21 12 21Z"/></svg>
  <span id="heartNum">42</span>
</button>`,
      css: `.nv-heart-btn {
  display: inline-flex; align-items: center; gap: 8px;
  padding: 10px 18px; border-radius: 999px;
  border: 1px solid rgba(185,166,255,0.24);
  background: var(--nova-surface, #171A2E); color: #F2F0FF;
  font-weight: 600; cursor: pointer; font-variant-numeric: tabular-nums;
}
.nv-heart-btn svg { width: 22px; height: 22px; fill: transparent; stroke: #b9b7d6; stroke-width: 2; transition: transform 220ms cubic-bezier(0.17, 0.89, 0.32, 1.49), fill 180ms ease; }
.nv-heart-btn[aria-pressed="true"] { border-color: rgba(242, 107, 122, 0.55); }
.nv-heart-btn[aria-pressed="true"] svg { fill: #F26B7A; stroke: #F26B7A; transform: scale(1.22); }`,
      js: `let count = 42;
const btn = document.getElementById('heartBtn');
const num = document.getElementById('heartNum');
btn.addEventListener('click', () => {
  const on = btn.getAttribute('aria-pressed') !== 'true';
  btn.setAttribute('aria-pressed', String(on));
  count += on ? 1 : -1;
  num.textContent = String(count);
});`
    },
    {
      id: "star-particle-animation",
      name: "Star Particle Animation",
      description: "HTML5 Canvas star emitter that drifts gently and spawns orbiting stars on click.",
      category: "animations",
      tags: ["canvas", "particles", "stars", "animation"],
      technologies: ["HTML5", "Canvas", "JavaScript"],
      complexity: "Intermediate",
      responsive: true,
      accessibility: "Canvas carries an accessible label and uses requestAnimationFrame cleanup",
      dependencies: "None",
      usage: "Click inside the canvas to burst fresh star particles.",
      html: `<canvas id="starCv" width="340" height="170" aria-label="Interactive star particle canvas"></canvas>`,
      css: `#starCv { width: min(340px, 100%); height: 170px; border-radius: var(--nova-radius, 12px); background: #0d1020; border: 1px solid rgba(185,166,255,0.18); cursor: crosshair; }`,
      js: `const cv = document.getElementById('starCv');
const ctx = cv.getContext('2d');
const stars = Array.from({ length: 36 }, () => ({
  x: Math.random() * cv.width, y: Math.random() * cv.height,
  vx: (Math.random() - 0.5) * 0.6, vy: (Math.random() - 0.5) * 0.6,
  r: 1 + Math.random() * 2, c: Math.random() > 0.5 ? '#35D6C5' : '#B9A6FF'
}));
cv.addEventListener('click', (e) => {
  const rect = cv.getBoundingClientRect();
  const x = (e.clientX - rect.left) * (cv.width / rect.width);
  const y = (e.clientY - rect.top) * (cv.height / rect.height);
  for (let i = 0; i < 8; i++) {
    const a = Math.random() * Math.PI * 2;
    stars.push({ x, y, vx: Math.cos(a) * 1.8, vy: Math.sin(a) * 1.8, r: 2, c: '#F2A66B' });
  }
  if (stars.length > 90) stars.splice(0, stars.length - 90);
});
function loop() {
  ctx.fillStyle = 'rgba(13,16,32,0.28)';
  ctx.fillRect(0, 0, cv.width, cv.height);
  for (const s of stars) {
    s.x = (s.x + s.vx + cv.width) % cv.width;
    s.y = (s.y + s.vy + cv.height) % cv.height;
    ctx.fillStyle = s.c;
    ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.fill();
  }
  requestAnimationFrame(loop);
}
loop();`
    },
    {
      id: "animated-text-reveal",
      name: "Animated Text Reveal",
      description: "Masked baseline word reveal with replay trigger and staggered cubic-bezier timing.",
      category: "animations",
      tags: ["text", "reveal", "typography", "motion"],
      technologies: ["HTML5", "CSS3", "JavaScript"],
      complexity: "Beginner",
      responsive: true,
      accessibility: "Text remains selectable and immediately readable in the DOM",
      dependencies: "None",
      usage: "Click Replay Reveal to re-trigger the staggered baseline entrance.",
      html: `<div class="nv-tr-wrap">
  <h2 class="nv-tr" id="trHead"><span>Crafted</span> <span>for</span> <span>Speed.</span></h2>
  <button type="button" id="trReplay" class="nv-tr-btn">Replay Reveal</button>
</div>`,
      css: `.nv-tr-wrap { display: flex; flex-direction: column; align-items: center; gap: 14px; }
.nv-tr { margin: 0; font-size: 1.8rem; font-weight: 700; display: flex; gap: 10px; overflow: hidden; }
.nv-tr span { display: inline-block; transform: translateY(115%); animation: nvSlideUp calc(560ms / var(--nova-speed, 1)) cubic-bezier(0.16, 1, 0.3, 1) forwards; }
.nv-tr span:nth-child(2) { animation-delay: 110ms; color: var(--nova-lavender, #B9A6FF); }
.nv-tr span:nth-child(3) { animation-delay: 220ms; color: var(--nova-secondary, #35D6C5); }
@keyframes nvSlideUp { to { transform: translateY(0); } }
.nv-tr-btn { padding: 7px 14px; border-radius: 8px; border: 1px solid rgba(185,166,255,0.25); background: transparent; color: #F2F0FF; font-size: 0.8rem; cursor: pointer; }`,
      js: `const h = document.getElementById('trHead');
document.getElementById('trReplay').addEventListener('click', () => {
  h.querySelectorAll('span').forEach((s) => { s.style.animation = 'none'; void s.offsetWidth; s.style.animation = ''; });
});`
    },
    {
      id: "svg-text-mask-animation",
      name: "SVG Text Mask Animation",
      description: "Vector typography clipped over a smoothly drifting fluid gradient wave.",
      category: "animations",
      tags: ["svg", "mask", "text", "gradient"],
      technologies: ["HTML5", "CSS3", "SVG"],
      complexity: "Intermediate",
      responsive: true,
      accessibility: "SVG includes explicit title and readable text node",
      dependencies: "None",
      usage: "Scale cleanly to any hero display resolution with vector sharpness.",
      html: `<svg class="nv-svg-mask" viewBox="0 0 360 90" role="img" aria-label="NOVA UI">
  <defs>
    <linearGradient id="mvGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#7765F5"/>
      <stop offset="50%" stop-color="#35D6C5"/>
      <stop offset="100%" stop-color="#F2A66B"/>
    </linearGradient>
    <mask id="txtMask">
      <text x="50%" y="66" text-anchor="middle" font-size="60" font-weight="800" fill="#fff" font-family="system-ui, sans-serif">NOVA UI</text>
    </mask>
  </defs>
  <rect class="nv-mask-fill" x="-180" y="0" width="720" height="90" fill="url(#mvGrad)" mask="url(#txtMask)"/>
</svg>`,
      css: `.nv-svg-mask { width: min(340px, 100%); height: auto; }
.nv-mask-fill { animation: nvMaskShift calc(3.6s / var(--nova-speed, 1)) ease-in-out infinite alternate; }
@keyframes nvMaskShift { from { transform: translateX(0); } to { transform: translateX(140px); } }`,
      js: ""
    },
    {
      id: "kinetic-typography",
      name: "Kinetic Typography",
      description: "Per-character variable wave headline reacting to hover and continuous sinusoidal motion.",
      category: "animations",
      tags: ["typography", "kinetic", "wave", "text"],
      technologies: ["HTML5", "CSS3", "JavaScript"],
      complexity: "Intermediate",
      responsive: true,
      accessibility: "Preserves full text label via aria-label",
      dependencies: "None",
      usage: "Characters ripple continuously with adjustable --nova-speed.",
      html: `<div class="nv-kinetic" id="kineticWord" aria-label="KINETIC MOTION"></div>`,
      css: `.nv-kinetic { display: flex; flex-wrap: wrap; justify-content: center; gap: 2px; font-size: 1.55rem; font-weight: 800; letter-spacing: 0.04em; }
.nv-kinetic span {
  display: inline-block;
  animation: nvWaveText calc(1.8s / var(--nova-speed, 1)) ease-in-out infinite;
  animation-delay: calc(var(--i) * 70ms);
}
@keyframes nvWaveText {
  0%, 100% { transform: translateY(0); color: #F2F0FF; }
  50% { transform: translateY(-9px); color: var(--nova-secondary, #35D6C5); }
}`,
      js: `const el = document.getElementById('kineticWord');
'KINETIC MOTION'.split('').forEach((ch, i) => {
  const s = document.createElement('span');
  s.textContent = ch === ' ' ? '\xA0' : ch;
  s.style.setProperty('--i', String(i));
  el.appendChild(s);
});`
    },
    {
      id: "liquid-blob-animation",
      name: "Liquid Blob Animation",
      description: "Organic morphing border-radius blob smoothly cycling through fluid contour keyframes.",
      category: "animations",
      tags: ["blob", "organic", "liquid", "css"],
      technologies: ["HTML5", "CSS3"],
      complexity: "Beginner",
      responsive: true,
      accessibility: "Decorative ambient graphic with reduced-motion pause",
      dependencies: "None",
      usage: "Use behind hero imagery or feature accents.",
      html: `<div class="nv-blob" aria-hidden="true"></div>`,
      css: `.nv-blob {
  width: 128px;
  height: 128px;
  background: linear-gradient(135deg, var(--nova-primary, #7765F5), var(--nova-secondary, #35D6C5));
  border-radius: 58% 42% 65% 35% / 44% 58% 42% 56%;
  box-shadow: 0 18px 40px rgba(119,101,245,0.35);
  animation: nvBlobMorph calc(6s / var(--nova-speed, 1)) ease-in-out infinite alternate;
}
@keyframes nvBlobMorph {
  0% { border-radius: 58% 42% 65% 35% / 44% 58% 42% 56%; transform: rotate(0deg); }
  50% { border-radius: 38% 62% 44% 56% / 62% 38% 60% 40%; transform: rotate(90deg) scale(1.06); }
  100% { border-radius: 66% 34% 48% 52% / 36% 64% 45% 55%; transform: rotate(180deg); }
}`,
      js: ""
    },
    {
      id: "morphing-shapes",
      name: "Morphing Shapes",
      description: "Interactive geometric polygon morpher transitioning between circle, diamond, hexagon, and star.",
      category: "animations",
      tags: ["clip-path", "morph", "shapes", "interactive"],
      technologies: ["HTML5", "CSS3", "JavaScript"],
      complexity: "Beginner",
      responsive: true,
      accessibility: "Button cycles shapes with announced shape name",
      dependencies: "None",
      usage: "Click Next Shape to morph the clip-path geometry.",
      html: `<div class="nv-ms-wrap">
  <div class="nv-shape" id="nvShape"></div>
  <button type="button" id="shapeBtn" class="nv-sh-btn">Shape: Hexagon</button>
</div>`,
      css: `.nv-ms-wrap { display: flex; flex-direction: column; align-items: center; gap: 14px; }
.nv-shape {
  width: 96px; height: 96px;
  background: linear-gradient(135deg, var(--nova-secondary, #35D6C5), var(--nova-primary, #7765F5));
  clip-path: polygon(25% 6%, 75% 6%, 100% 50%, 75% 94%, 25% 94%, 0% 50%);
  transition: clip-path calc(420ms / var(--nova-speed, 1)) cubic-bezier(0.22, 1, 0.36, 1), transform 420ms ease;
}
.nv-sh-btn { padding: 7px 14px; border-radius: 8px; border: 1px solid rgba(185,166,255,0.24); background: #171A2E; color: #F2F0FF; font-size: 0.8rem; cursor: pointer; }`,
      js: `const shapes = [
  { name: 'Hexagon', path: 'polygon(25% 6%, 75% 6%, 100% 50%, 75% 94%, 25% 94%, 0% 50%)' },
  { name: 'Diamond', path: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%, 0% 50%, 50% 0%)' },
  { name: 'Octagon', path: 'polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%)' },
  { name: 'Chevron', path: 'polygon(0% 18%, 70% 18%, 100% 50%, 70% 82%, 0% 82%, 25% 50%)' }
];
let idx = 0;
const box = document.getElementById('nvShape');
const btn = document.getElementById('shapeBtn');
btn.addEventListener('click', () => {
  idx = (idx + 1) % shapes.length;
  box.style.clipPath = shapes[idx].path;
  btn.textContent = 'Shape: ' + shapes[idx].name;
});`
    },
    {
      id: "animated-gradient-background",
      name: "Animated Gradient Background",
      description: "Slowly drifting multi-stop dark brand gradient card with subtle atmospheric luminance.",
      category: "animations",
      tags: ["gradient", "background", "motion", "css"],
      technologies: ["HTML5", "CSS3"],
      complexity: "Beginner",
      responsive: true,
      accessibility: "Maintains high contrast for foreground labels",
      dependencies: "None",
      usage: "Apply to hero banners or showcase panels.",
      html: `<div class="nv-ag-box"><span>Drifting Brand Gradient</span></div>`,
      css: `.nv-ag-box {
  width: min(320px, 100%);
  height: 140px;
  border-radius: var(--nova-radius, 14px);
  display: grid;
  place-items: center;
  font-weight: 700;
  color: #F2F0FF;
  background: linear-gradient(125deg, #171A2E, var(--nova-primary, #7765F5), #1a2d42, var(--nova-secondary, #35D6C5));
  background-size: 300% 300%;
  animation: nvGradFlow calc(7s / var(--nova-speed, 1)) ease infinite;
}
@keyframes nvGradFlow { 0% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } 100% { background-position: 0% 50%; } }`,
      js: ""
    },
    {
      id: "cursor-following-glow",
      name: "Cursor Following Glow",
      description: "Smooth interpolated ambient glow field that glides behind the pointer inside a bounded arena.",
      category: "animations",
      tags: ["cursor", "glow", "pointer", "lerp"],
      technologies: ["HTML5", "CSS3", "JavaScript"],
      complexity: "Intermediate",
      responsive: true,
      accessibility: "Pointer overlay uses pointer-events: none",
      dependencies: "None",
      usage: "Move your cursor inside the arena to guide the soft glowing orb.",
      html: `<div class="nv-glow-box" id="glowBox">
  <div class="nv-glow-orb" id="glowOrb"></div>
  <span>Move pointer here</span>
</div>`,
      css: `.nv-glow-box {
  position: relative; width: min(330px, 100%); height: 150px;
  border-radius: var(--nova-radius, 14px); background: #14172a;
  border: 1px solid rgba(185,166,255,0.2); overflow: hidden;
  display: grid; place-items: center; font-size: 0.86rem; color: #b9b7d6;
}
.nv-glow-orb {
  position: absolute; width: 140px; height: 140px; border-radius: 50%;
  background: radial-gradient(circle, rgba(119,101,245,0.55), transparent 68%);
  pointer-events: none; transform: translate(-50%, -50%); left: 50%; top: 50%;
}`,
      js: `const box = document.getElementById('glowBox');
const orb = document.getElementById('glowOrb');
let tx = 165, ty = 75, cx = 165, cy = 75;
box.addEventListener('pointermove', (e) => {
  const r = box.getBoundingClientRect();
  tx = e.clientX - r.left; ty = e.clientY - r.top;
});
function tick() {
  cx += (tx - cx) * 0.14; cy += (ty - cy) * 0.14;
  orb.style.left = cx + 'px'; orb.style.top = cy + 'px';
  requestAnimationFrame(tick);
}
tick();`
    },
    {
      id: "parallax-image-effect",
      name: "Parallax Image Effect",
      description: "Multi-layer depth composition where background, midground, and foreground shift at distinct speeds.",
      category: "animations",
      tags: ["parallax", "depth", "layers", "pointer"],
      technologies: ["HTML5", "CSS3", "JavaScript"],
      complexity: "Intermediate",
      responsive: true,
      accessibility: "Gracefully rests centered without pointer input",
      dependencies: "None",
      usage: "Move pointer across the frame to experience layered parallax.",
      html: `<div class="nv-para" id="paraBox">
  <div class="nv-p-layer l1"></div>
  <div class="nv-p-layer l2"></div>
  <div class="nv-p-layer l3">Layered Parallax</div>
</div>`,
      css: `.nv-para {
  position: relative; width: min(320px, 100%); height: 156px;
  border-radius: var(--nova-radius, 14px); overflow: hidden;
  background: #121528; border: 1px solid rgba(185,166,255,0.2);
  display: grid; place-items: center;
}
.nv-p-layer { position: absolute; transition: transform 120ms ease-out; }
.l1 { width: 150px; height: 150px; border-radius: 50%; background: radial-gradient(circle, rgba(119,101,245,0.45), transparent 70%); top: -20px; left: 10px; }
.l2 { width: 120px; height: 120px; border-radius: 24px; border: 1.5px solid rgba(53,214,197,0.45); transform: rotate(22deg); right: 34px; }
.l3 { position: relative; font-weight: 700; font-size: 1.05rem; color: #F2F0FF; }`,
      js: `const box = document.getElementById('paraBox');
const l1 = box.querySelector('.l1'), l2 = box.querySelector('.l2'), l3 = box.querySelector('.l3');
box.addEventListener('pointermove', (e) => {
  const r = box.getBoundingClientRect();
  const nx = (e.clientX - r.left) / r.width - 0.5;
  const ny = (e.clientY - r.top) / r.height - 0.5;
  l1.style.transform = \`translate(\${nx * -18}px, \${ny * -14}px)\`;
  l2.style.transform = \`translate(\${nx * 24}px, \${ny * 18}px) rotate(22deg)\`;
  l3.style.transform = \`translate(\${nx * 10}px, \${ny * 8}px)\`;
});`
    },
    {
      id: "scroll-reveal-animation",
      name: "Scroll Reveal Animation",
      description: "IntersectionObserver scroll reveal list inside a compact scrollable viewport.",
      category: "animations",
      tags: ["scroll", "reveal", "intersection-observer"],
      technologies: ["HTML5", "CSS3", "JavaScript"],
      complexity: "Intermediate",
      responsive: true,
      accessibility: "Content remains accessible in DOM even before scroll trigger",
      dependencies: "None",
      usage: "Scroll inside the box to watch items reveal smoothly via IntersectionObserver.",
      html: `<div class="nv-sr-box" id="srBox">
  <div class="nv-sr-item">01 \xB7 Semantic Markup</div>
  <div class="nv-sr-item">02 \xB7 CSS Custom Tokens</div>
  <div class="nv-sr-item">03 \xB7 Isolated Iframe</div>
  <div class="nv-sr-item">04 \xB7 Keyboard First</div>
  <div class="nv-sr-item">05 \xB7 Static Ready</div>
</div>`,
      css: `.nv-sr-box {
  width: min(300px, 100%); height: 150px; overflow-y: auto;
  padding: 12px; border-radius: var(--nova-radius, 12px);
  background: #14172b; border: 1px solid rgba(185,166,255,0.2);
  display: flex; flex-direction: column; gap: 10px;
}
.nv-sr-item {
  padding: 14px; border-radius: 9px; background: var(--nova-surface, #171A2E);
  border: 1px solid rgba(185,166,255,0.16); font-size: 0.85rem; font-weight: 600;
  opacity: 0.25; transform: translateY(14px);
  transition: opacity 320ms ease, transform 320ms cubic-bezier(0.16, 1, 0.3, 1);
}
.nv-sr-item.seen { opacity: 1; transform: translateY(0); border-color: rgba(53,214,197,0.38); }`,
      js: `const root = document.getElementById('srBox');
const io = new IntersectionObserver((entries) => {
  entries.forEach((en) => { if (en.isIntersecting) en.target.classList.add('seen'); });
}, { root, threshold: 0.2 });
root.querySelectorAll('.nv-sr-item').forEach((el) => io.observe(el));`
    },
    {
      id: "elastic-hover-animation",
      name: "Elastic Hover Animation",
      description: "Spring-overshoot hover tiles with crisp elastic settle timing.",
      category: "animations",
      tags: ["hover", "elastic", "spring", "micro-interaction"],
      technologies: ["HTML5", "CSS3"],
      complexity: "Beginner",
      responsive: true,
      accessibility: "Triggered on both :hover and :focus-visible",
      dependencies: "None",
      usage: "Hover or tab across the tiles to feel the elastic spring.",
      html: `<div class="nv-el-row">
  <button type="button" class="nv-el-tile">Grid</button>
  <button type="button" class="nv-el-tile">Motion</button>
  <button type="button" class="nv-el-tile">3D</button>
</div>`,
      css: `.nv-el-row { display: flex; gap: 10px; }
.nv-el-tile {
  padding: 14px 20px; border-radius: var(--nova-radius, 12px);
  border: 1px solid rgba(185,166,255,0.22); background: var(--nova-surface, #171A2E);
  color: #F2F0FF; font-weight: 600; cursor: pointer;
  transition: transform calc(360ms / var(--nova-speed, 1)) cubic-bezier(0.34, 1.56, 0.64, 1), border-color 180ms ease;
}
.nv-el-tile:hover, .nv-el-tile:focus-visible { transform: translateY(-6px) scale(1.06); border-color: var(--nova-secondary, #35D6C5); }`,
      js: ""
    },
    {
      id: "animated-border-effect",
      name: "Animated Border Effect",
      description: "SVG dash-offset laser trace traveling continuously around a rounded container perimeter.",
      category: "animations",
      tags: ["border", "svg", "stroke", "animation"],
      technologies: ["HTML5", "CSS3", "SVG"],
      complexity: "Intermediate",
      responsive: true,
      accessibility: "Decorative SVG overlay marked aria-hidden",
      dependencies: "None",
      usage: "Ideal for highlighting active studio panels.",
      html: `<div class="nv-trace-box">
  <svg viewBox="0 0 260 110" aria-hidden="true">
    <rect x="2" y="2" width="256" height="106" rx="14"/>
  </svg>
  <span>SVG Perimeter Trace</span>
</div>`,
      css: `.nv-trace-box {
  position: relative; width: 260px; height: 110px;
  border-radius: 14px; background: var(--nova-surface, #171A2E);
  display: grid; place-items: center; font-weight: 600;
}
.nv-trace-box svg { position: absolute; inset: 0; width: 100%; height: 100%; }
.nv-trace-box rect {
  fill: none; stroke: var(--nova-secondary, #35D6C5); stroke-width: 2.5;
  stroke-dasharray: 120 600;
  animation: nvDash calc(3.2s / var(--nova-speed, 1)) linear infinite;
}
@keyframes nvDash { to { stroke-dashoffset: -720; } }`,
      js: ""
    },
    {
      id: "firework-animation",
      name: "Firework Animation",
      description: "Interactive Canvas firework emitter with gravity, drag trails, and click-to-launch bursts.",
      category: "animations",
      tags: ["canvas", "fireworks", "particles", "interactive"],
      technologies: ["HTML5", "Canvas", "JavaScript"],
      complexity: "Advanced",
      responsive: true,
      accessibility: "Includes accessible button to launch burst without pointer",
      dependencies: "None",
      featured: true,
      usage: "Click anywhere on the sky canvas to launch a colorful particle burst.",
      html: `<div class="nv-fw-wrap">
  <canvas id="fwCv" width="340" height="150" aria-label="Interactive fireworks canvas"></canvas>
</div>`,
      css: `.nv-fw-wrap { width: min(340px, 100%); }
#fwCv { width: 100%; height: 150px; border-radius: var(--nova-radius, 12px); background: #0b0d1a; border: 1px solid rgba(185,166,255,0.2); cursor: pointer; }`,
      js: `const cv = document.getElementById('fwCv');
const ctx = cv.getContext('2d');
const sparks = [];
const palette = ['#7765F5', '#35D6C5', '#F2A66B', '#B9A6FF'];
function burst(x, y) {
  const col = palette[Math.floor(Math.random() * palette.length)];
  for (let i = 0; i < 28; i++) {
    const a = (Math.PI * 2 * i) / 28 + Math.random() * 0.15;
    const sp = 1.2 + Math.random() * 2.6;
    sparks.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 1, col });
  }
}
cv.addEventListener('click', (e) => {
  const r = cv.getBoundingClientRect();
  burst((e.clientX - r.left) * (cv.width / r.width), (e.clientY - r.top) * (cv.height / r.height));
});
burst(170, 72);
let tickCount = 0;
function loop() {
  tickCount++;
  if (tickCount % 95 === 0) burst(60 + Math.random() * 220, 40 + Math.random() * 65);
  ctx.fillStyle = 'rgba(11,13,26,0.24)';
  ctx.fillRect(0, 0, cv.width, cv.height);
  for (let i = sparks.length - 1; i >= 0; i--) {
    const p = sparks[i];
    p.x += p.vx; p.y += p.vy; p.vy += 0.04; p.vx *= 0.985; p.life -= 0.02;
    if (p.life <= 0) { sparks.splice(i, 1); continue; }
    ctx.globalAlpha = p.life;
    ctx.fillStyle = p.col;
    ctx.beginPath(); ctx.arc(p.x, p.y, 2.2, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;
  requestAnimationFrame(loop);
}
loop();`
    }
  ];

  // components/3d/index.js
  var THREE_D_COMPONENTS = [
    {
      id: "interactive-3d-cube",
      name: "Interactive 3D Cube",
      description: "Drag-rotatable 6-face CSS 3D cube with touch/mouse orbit and auto-spin pause.",
      category: "3d",
      tags: ["3d", "cube", "drag", "css-3d"],
      technologies: ["HTML5", "CSS3", "CSS 3D", "JavaScript"],
      complexity: "Intermediate",
      responsive: true,
      accessibility: "Includes keyboard arrow rotation support when focused",
      dependencies: "None",
      featured: true,
      usage: "Drag with mouse or touch to rotate the cube on X and Y axes.",
      html: `<div class="nv-cube-scene" id="cubeScene" tabindex="0" aria-label="Interactive 3D cube, drag or use arrow keys to rotate">
  <div class="nv-cube" id="nvCube">
    <div class="f front">FRONT</div><div class="f back">BACK</div>
    <div class="f right">RIGHT</div><div class="f left">LEFT</div>
    <div class="f top">TOP</div><div class="f bottom">BOTTOM</div>
  </div>
</div>`,
      css: `.nv-cube-scene { width: 150px; height: 150px; perspective: 600px; cursor: grab; user-select: none; touch-action: none; display: grid; place-items: center; }
.nv-cube-scene:active { cursor: grabbing; }
.nv-cube { width: 92px; height: 92px; position: relative; transform-style: preserve-3d; transform: rotateX(-22deg) rotateY(32deg); }
.nv-cube .f {
  position: absolute; inset: 0; display: grid; place-items: center;
  font-size: 0.72rem; font-weight: 700; letter-spacing: 0.06em;
  border: 1.5px solid rgba(53,214,197,0.65);
  background: rgba(119,101,245,0.24);
  backdrop-filter: blur(4px);
  color: #F2F0FF;
}
.front { transform: translateZ(46px); }
.back { transform: rotateY(180deg) translateZ(46px); }
.right { transform: rotateY(90deg) translateZ(46px); }
.left { transform: rotateY(-90deg) translateZ(46px); }
.top { transform: rotateX(90deg) translateZ(46px); }
.bottom { transform: rotateX(-90deg) translateZ(46px); }`,
      js: `const scene = document.getElementById('cubeScene');
const cube = document.getElementById('nvCube');
let rx = -22, ry = 32, dragging = false, lx = 0, ly = 0;
function apply() { cube.style.transform = \`rotateX(\${rx}deg) rotateY(\${ry}deg)\`; }
scene.addEventListener('pointerdown', (e) => { dragging = true; lx = e.clientX; ly = e.clientY; scene.setPointerCapture(e.pointerId); });
scene.addEventListener('pointermove', (e) => {
  if (!dragging) return;
  ry += (e.clientX - lx) * 0.65; rx -= (e.clientY - ly) * 0.65;
  lx = e.clientX; ly = e.clientY; apply();
});
scene.addEventListener('pointerup', () => { dragging = false; });
scene.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') ry += 15;
  if (e.key === 'ArrowLeft') ry -= 15;
  if (e.key === 'ArrowUp') rx += 15;
  if (e.key === 'ArrowDown') rx -= 15;
  apply();
});
function spin() { if (!dragging) { ry += 0.35; apply(); } requestAnimationFrame(spin); }
spin();`
    },
    {
      id: "3d-dice",
      name: "3D Dice",
      description: "Interactive 6-sided CSS 3D die that tumbles smoothly to a random face with announced roll result.",
      category: "3d",
      tags: ["3d", "dice", "random", "css-3d"],
      technologies: ["HTML5", "CSS3", "CSS 3D", "JavaScript"],
      complexity: "Intermediate",
      responsive: true,
      accessibility: "Live region announces rolled die value",
      dependencies: "None",
      featured: true,
      usage: "Click Roll Die to tumble the 3D cube onto a random number 1\u20136.",
      html: `<div class="nv-dice-wrap">
  <div class="nv-dice-stage"><div class="nv-die" id="nvDie">
    <div class="df d1">1</div><div class="df d2">2</div><div class="df d3">3</div>
    <div class="df d4">4</div><div class="df d5">5</div><div class="df d6">6</div>
  </div></div>
  <button type="button" id="rollBtn" class="nv-roll-btn">Roll Die</button>
  <span id="rollOut" class="nv-roll-out" aria-live="polite">Face: 1</span>
</div>`,
      css: `.nv-dice-wrap { display: flex; flex-direction: column; align-items: center; gap: 12px; }
.nv-dice-stage { width: 90px; height: 90px; perspective: 500px; display: grid; place-items: center; }
.nv-die { width: 64px; height: 64px; position: relative; transform-style: preserve-3d; transition: transform 700ms cubic-bezier(0.22, 1, 0.36, 1); }
.df {
  position: absolute; inset: 0; border-radius: 10px; display: grid; place-items: center;
  font-size: 1.4rem; font-weight: 800; color: #F2F0FF;
  background: var(--nova-surface, #171A2E); border: 2px solid var(--nova-primary, #7765F5);
}
.d1 { transform: translateZ(32px); }
.d2 { transform: rotateY(90deg) translateZ(32px); }
.d3 { transform: rotateY(180deg) translateZ(32px); }
.d4 { transform: rotateY(-90deg) translateZ(32px); }
.d5 { transform: rotateX(90deg) translateZ(32px); }
.d6 { transform: rotateX(-90deg) translateZ(32px); }
.nv-roll-btn { padding: 7px 16px; border: 0; border-radius: 8px; background: var(--nova-primary, #7765F5); color: #fff; font-weight: 600; font-size: 0.82rem; cursor: pointer; }
.nv-roll-out { font-size: 0.78rem; color: #35D6C5; }`,
      js: `const angles = { 1: [0,0], 2: [0,-90], 3: [0,180], 4: [0,90], 5: [-90,0], 6: [90,0] };
let spin = 0;
const die = document.getElementById('nvDie');
const out = document.getElementById('rollOut');
document.getElementById('rollBtn').addEventListener('click', () => {
  const n = 1 + Math.floor(Math.random() * 6);
  spin += 360;
  const [x, y] = angles[n];
  die.style.transform = \`rotateX(\${x + spin}deg) rotateY(\${y + spin}deg)\`;
  out.textContent = 'Face: ' + n;
});`
    },
    {
      id: "3d-flip-card",
      name: "3D Flip Card",
      description: "Deep-perspective 3D card with elevated floating Z-layer content on both front and back faces.",
      category: "3d",
      tags: ["3d", "card", "flip", "depth"],
      technologies: ["HTML5", "CSS3", "CSS 3D", "JavaScript"],
      complexity: "Intermediate",
      responsive: true,
      accessibility: "Clickable button container with clear aria-pressed state",
      dependencies: "None",
      usage: "Click to rotate 180 degrees with true Z-pop depth.",
      html: `<button type="button" class="nv-3df" id="card3df" aria-pressed="false">
  <span class="nv-3df-body">
    <span class="nv-3df-side nv-3df-front"><strong>3D Depth Layer</strong><em>translateZ(26px)</em></span>
    <span class="nv-3df-side nv-3df-back"><strong>Reverse Face</strong><em>Click to flip back</em></span>
  </span>
</button>`,
      css: `.nv-3df { perspective: 1000px; width: 240px; height: 140px; padding: 0; border: 0; background: none; cursor: pointer; }
.nv-3df-body { position: relative; display: block; width: 100%; height: 100%; transform-style: preserve-3d; transition: transform 640ms cubic-bezier(0.22, 1, 0.36, 1); }
.nv-3df[aria-pressed="true"] .nv-3df-body { transform: rotateY(180deg); }
.nv-3df-side {
  position: absolute; inset: 0; backface-visibility: hidden; transform-style: preserve-3d;
  border-radius: var(--nova-radius, 14px); padding: 20px;
  display: flex; flex-direction: column; justify-content: center; gap: 6px;
  border: 1px solid rgba(185,166,255,0.28); color: #F2F0FF; text-align: left;
}
.nv-3df-front { background: linear-gradient(145deg, #1d223f, #14172a); }
.nv-3df-back { background: linear-gradient(145deg, #213748, #171A2E); transform: rotateY(180deg); }
.nv-3df-side strong { transform: translateZ(26px); }
.nv-3df-side em { font-style: normal; font-size: 0.78rem; color: #35D6C5; transform: translateZ(18px); }`,
      js: `const el = document.getElementById('card3df');
el.addEventListener('click', () => el.setAttribute('aria-pressed', String(el.getAttribute('aria-pressed') !== 'true')));`
    },
    {
      id: "3d-product-showcase",
      name: "3D Product Showcase",
      description: "Interactive 3D hardware chassis turntable with angle slider and lighting reflection.",
      category: "3d",
      tags: ["3d", "product", "turntable", "showcase"],
      technologies: ["HTML5", "CSS3", "CSS 3D", "JavaScript"],
      complexity: "Advanced",
      responsive: true,
      accessibility: "Accessible range slider controls turntable angle cleanly",
      dependencies: "None",
      usage: "Drag the angle slider to inspect the 3D synth unit from 360 degrees.",
      html: `<div class="nv-ps-wrap">
  <div class="nv-ps-stage">
    <div class="nv-chassis" id="psUnit">
      <div class="ch-f ch-front"><span>NOVA\xB701</span></div>
      <div class="ch-f ch-back">IO</div>
      <div class="ch-f ch-left"></div>
      <div class="ch-f ch-right"></div>
      <div class="ch-f ch-top"></div>
    </div>
  </div>
  <input id="psAngle" type="range" min="-180" max="180" value="28" aria-label="Turntable rotation angle" />
</div>`,
      css: `.nv-ps-wrap { display: flex; flex-direction: column; align-items: center; gap: 16px; width: 240px; }
.nv-ps-stage { width: 160px; height: 96px; perspective: 650px; display: grid; place-items: center; }
.nv-chassis { width: 120px; height: 54px; position: relative; transform-style: preserve-3d; transform: rotateX(-16deg) rotateY(28deg); }
.ch-f { position: absolute; border: 1px solid rgba(185,166,255,0.35); background: #1c213c; display: grid; place-items: center; font-size: 0.72rem; font-weight: 700; color: #35D6C5; }
.ch-front, .ch-back { width: 120px; height: 54px; }
.ch-front { transform: translateZ(34px); background: linear-gradient(135deg, #23294a, #171a2e); }
.ch-back { transform: rotateY(180deg) translateZ(34px); }
.ch-left, .ch-right { width: 68px; height: 54px; left: 26px; }
.ch-left { transform: rotateY(-90deg) translateZ(60px); }
.ch-right { transform: rotateY(90deg) translateZ(60px); }
.ch-top { width: 120px; height: 68px; top: -7px; transform: rotateX(90deg) translateZ(27px); background: linear-gradient(135deg, rgba(119,101,245,0.4), rgba(53,214,197,0.22)); }
#psAngle { width: 100%; accent-color: var(--nova-secondary, #35D6C5); }`,
      js: `const unit = document.getElementById('psUnit');
document.getElementById('psAngle').addEventListener('input', (e) => {
  unit.style.transform = \`rotateX(-16deg) rotateY(\${e.target.value}deg)\`;
});`
    },
    {
      id: "rotating-3d-sphere",
      name: "Rotating 3D Sphere",
      description: "Canvas 3D Fibonacci point-cloud sphere projected with real perspective math and depth shading.",
      category: "3d",
      tags: ["3d", "sphere", "canvas", "projection"],
      technologies: ["HTML5", "Canvas", "JavaScript"],
      complexity: "Advanced",
      responsive: true,
      accessibility: "Canvas labeled for assistive technologies",
      dependencies: "None",
      featured: true,
      usage: "Move pointer across the sphere to change its rotation velocity.",
      html: `<canvas id="sphereCv" width="240" height="170" aria-label="Rotating 3D Fibonacci point sphere"></canvas>`,
      css: `#sphereCv { width: 240px; height: 170px; border-radius: var(--nova-radius, 12px); background: #0e1020; border: 1px solid rgba(185,166,255,0.18); }`,
      js: `const cv = document.getElementById('sphereCv');
const ctx = cv.getContext('2d');
const pts = [];
const N = 120;
const phi = Math.PI * (3 - Math.sqrt(5));
for (let i = 0; i < N; i++) {
  const y = 1 - (i / (N - 1)) * 2;
  const r = Math.sqrt(1 - y * y);
  const t = phi * i;
  pts.push({ x: Math.cos(t) * r, y, z: Math.sin(t) * r });
}
let ay = 0, ax = 0.25, speed = 0.015;
cv.addEventListener('pointermove', (e) => {
  const rect = cv.getBoundingClientRect();
  speed = ((e.clientX - rect.left) / rect.width - 0.5) * 0.07;
});
function draw() {
  ay += speed;
  ctx.clearRect(0, 0, cv.width, cv.height);
  const cy = Math.cos(ay), sy = Math.sin(ay), cx = Math.cos(ax), sx = Math.sin(ax);
  const projected = pts.map((p) => {
    const x1 = p.x * cy - p.z * sy;
    const z1 = p.z * cy + p.x * sy;
    const y2 = p.y * cx - z1 * sx;
    const z2 = z1 * cx + p.y * sx;
    const scale = 210 / (3.1 - z2);
    return { x: cv.width / 2 + x1 * scale, y: cv.height / 2 + y2 * scale, z: z2 };
  }).sort((a, b) => a.z - b.z);
  for (const p of projected) {
    const alpha = Math.max(0.18, (p.z + 1.2) / 2.2);
    ctx.fillStyle = p.z > 0 ? \`rgba(53,214,197,\${alpha})\` : \`rgba(119,101,245,\${alpha})\`;
    ctx.beginPath(); ctx.arc(p.x, p.y, 1.4 + alpha * 1.8, 0, Math.PI * 2); ctx.fill();
  }
  requestAnimationFrame(draw);
}
draw();`
    },
    {
      id: "3d-image-carousel",
      name: "3D Image Carousel",
      description: "Cylindrical CSS 3D ring carousel with Prev/Next controls rotating 6 panels around the Y axis.",
      category: "3d",
      tags: ["3d", "carousel", "ring", "css-3d"],
      technologies: ["HTML5", "CSS3", "CSS 3D", "JavaScript"],
      complexity: "Intermediate",
      responsive: true,
      accessibility: "Previous and Next buttons support keyboard rotation",
      dependencies: "None",
      usage: "Use Prev and Next buttons to spin the 3D panel ring.",
      html: `<div class="nv-car-wrap">
  <div class="nv-car-scene"><div class="nv-car-ring" id="carRing">
    <div class="cp" style="--i:0">01</div><div class="cp" style="--i:1">02</div>
    <div class="cp" style="--i:2">03</div><div class="cp" style="--i:3">04</div>
    <div class="cp" style="--i:4">05</div><div class="cp" style="--i:5">06</div>
  </div></div>
  <div class="nv-car-ctrls">
    <button type="button" id="carPrev">Prev</button>
    <button type="button" id="carNext">Next</button>
  </div>
</div>`,
      css: `.nv-car-wrap { display: flex; flex-direction: column; align-items: center; gap: 14px; }
.nv-car-scene { width: 240px; height: 110px; perspective: 680px; display: grid; place-items: center; }
.nv-car-ring { width: 84px; height: 64px; position: relative; transform-style: preserve-3d; transition: transform 520ms cubic-bezier(0.22, 1, 0.36, 1); }
.cp {
  position: absolute; inset: 0; border-radius: 10px; display: grid; place-items: center;
  font-weight: 700; color: #F2F0FF;
  background: linear-gradient(135deg, rgba(119,101,245,0.72), rgba(23,26,46,0.92));
  border: 1px solid rgba(53,214,197,0.5);
  transform: rotateY(calc(var(--i) * 60deg)) translateZ(92px);
}
.nv-car-ctrls { display: flex; gap: 8px; }
.nv-car-ctrls button { padding: 6px 14px; border-radius: 8px; border: 1px solid rgba(185,166,255,0.25); background: #171A2E; color: #F2F0FF; font-size: 0.78rem; cursor: pointer; }`,
      js: `let angle = 0;
const ring = document.getElementById('carRing');
document.getElementById('carPrev').addEventListener('click', () => { angle += 60; ring.style.transform = \`rotateY(\${angle}deg)\`; });
document.getElementById('carNext').addEventListener('click', () => { angle -= 60; ring.style.transform = \`rotateY(\${angle}deg)\`; });`
    },
    {
      id: "3d-floating-shapes",
      name: "3D Floating Shapes",
      description: "Spatial cluster of hovering 3D glass prism planes bobbing smoothly in layered Z-space.",
      category: "3d",
      tags: ["3d", "floating", "shapes", "css-3d"],
      technologies: ["HTML5", "CSS3", "CSS 3D"],
      complexity: "Intermediate",
      responsive: true,
      accessibility: "Purely ambient 3D geometry paused when reduced-motion is enabled",
      dependencies: "None",
      usage: "Use as an ambient 3D hero accent.",
      html: `<div class="nv-fs-stage" aria-hidden="true">
  <div class="nv-fs-p p1"></div>
  <div class="nv-fs-p p2"></div>
  <div class="nv-fs-p p3"></div>
</div>`,
      css: `.nv-fs-stage { width: 220px; height: 140px; perspective: 600px; position: relative; }
.nv-fs-p {
  position: absolute; border-radius: 14px;
  border: 1px solid rgba(185,166,255,0.35);
  background: linear-gradient(135deg, rgba(119,101,245,0.38), rgba(53,214,197,0.2));
  animation: nvFloat3d calc(4s / var(--nova-speed, 1)) ease-in-out infinite alternate;
}
.p1 { width: 72px; height: 72px; left: 26px; top: 32px; transform: rotateX(34deg) rotateY(-24deg); }
.p2 { width: 58px; height: 58px; right: 34px; top: 20px; animation-delay: 0.7s; transform: rotateX(-28deg) rotateY(30deg); }
.p3 { width: 46px; height: 46px; left: 96px; bottom: 18px; animation-delay: 1.4s; border-color: rgba(242,166,107,0.5); }
@keyframes nvFloat3d {
  from { transform: translateY(0) rotateX(28deg) rotateY(-24deg); }
  to { transform: translateY(-14px) rotateX(40deg) rotateY(18deg); }
}`,
      js: ""
    },
    {
      id: "interactive-3d-gallery",
      name: "Interactive 3D Gallery",
      description: "Coverflow-style 3D angled gallery where clicking any slide brings it cleanly to center stage.",
      category: "3d",
      tags: ["3d", "gallery", "coverflow", "interactive"],
      technologies: ["HTML5", "CSS3", "CSS 3D", "JavaScript"],
      complexity: "Intermediate",
      responsive: true,
      accessibility: "Each slide is a focusable button",
      dependencies: "None",
      usage: "Click any angled gallery card to focus it at the center.",
      html: `<div class="nv-g3d" id="g3d">
  <button type="button" class="g-item">Aura</button>
  <button type="button" class="g-item">Prism</button>
  <button type="button" class="g-item">Pulse</button>
  <button type="button" class="g-item">Orbit</button>
</div>`,
      css: `.nv-g3d { display: flex; align-items: center; justify-content: center; gap: 6px; perspective: 700px; height: 130px; }
.g-item {
  width: 72px; height: 96px; border-radius: 10px;
  border: 1px solid rgba(185,166,255,0.28);
  background: var(--nova-surface, #171A2E); color: #F2F0FF;
  font-size: 0.78rem; font-weight: 700; cursor: pointer;
  transition: transform 320ms cubic-bezier(0.22, 1, 0.36, 1), border-color 180ms ease;
}`,
      js: `const items = [...document.querySelectorAll('#g3d .g-item')];
let active = 1;
function layout() {
  items.forEach((el, i) => {
    const d = i - active;
    const rot = Math.max(-45, Math.min(45, d * -28));
    const z = d === 0 ? 34 : -24;
    el.style.transform = \`translateZ(\${z}px) rotateY(\${rot}deg)\`;
    el.style.borderColor = d === 0 ? '#35D6C5' : 'rgba(185,166,255,0.22)';
  });
}
items.forEach((el, i) => el.addEventListener('click', () => { active = i; layout(); }));
layout();`
    },
    {
      id: "3d-card-hover-effect",
      name: "3D Card Hover Effect",
      description: "Isometric resting card that elevates and reveals a projected offset wireframe shadow on hover.",
      category: "3d",
      tags: ["3d", "card", "isometric", "hover"],
      technologies: ["HTML5", "CSS3", "CSS 3D"],
      complexity: "Beginner",
      responsive: true,
      accessibility: "Activates on both pointer hover and keyboard focus",
      dependencies: "None",
      usage: "Hover over the isometric card to lift it off its base plane.",
      html: `<div class="nv-iso-wrap" tabindex="0">
  <div class="nv-iso-shadow"></div>
  <div class="nv-iso-card"><strong>Isometric Lift</strong><span>CSS 3D Plane</span></div>
</div>`,
      css: `.nv-iso-wrap { position: relative; width: 170px; height: 110px; perspective: 700px; cursor: pointer; }
.nv-iso-shadow, .nv-iso-card {
  position: absolute; inset: 0; border-radius: var(--nova-radius, 12px);
  transform: rotateX(42deg) rotateZ(-18deg);
  transition: transform 280ms cubic-bezier(0.22, 1, 0.36, 1);
}
.nv-iso-shadow { border: 1.5px dashed rgba(53,214,197,0.45); background: rgba(53,214,197,0.06); }
.nv-iso-card {
  background: linear-gradient(135deg, var(--nova-primary, #7765F5), #392c9e);
  color: #fff; padding: 16px; display: flex; flex-direction: column; justify-content: center; gap: 4px;
}
.nv-iso-card span { font-size: 0.74rem; opacity: 0.8; }
.nv-iso-wrap:hover .nv-iso-card, .nv-iso-wrap:focus-visible .nv-iso-card {
  transform: rotateX(42deg) rotateZ(-18deg) translateZ(26px);
}`,
      js: ""
    },
    {
      id: "3d-perspective-text",
      name: "3D Perspective Text",
      description: "Layered extruded 3D typographic wordmark tilting dynamically toward cursor position.",
      category: "3d",
      tags: ["3d", "typography", "extrude", "perspective"],
      technologies: ["HTML5", "CSS3", "CSS 3D", "JavaScript"],
      complexity: "Intermediate",
      responsive: true,
      accessibility: "Standard semantic heading text",
      dependencies: "None",
      usage: "Move cursor across the stage to shift the 3D extruded heading angle.",
      html: `<div class="nv-3dt-stage" id="txtStage"><h2 class="nv-3dt" id="txt3d">NOVA 3D</h2></div>`,
      css: `.nv-3dt-stage { perspective: 600px; padding: 24px; }
.nv-3dt {
  margin: 0; font-size: 2.35rem; font-weight: 900; letter-spacing: 0.04em; color: #F2F0FF;
  text-shadow: 0 1px 0 #5b4be0, 0 2px 0 #5142cc, 0 3px 0 #4739b8, 0 4px 0 #3d30a4, 0 5px 0 #332790, 0 12px 24px rgba(0,0,0,0.5);
  transition: transform 120ms ease-out;
}`,
      js: `const stage = document.getElementById('txtStage');
const el = document.getElementById('txt3d');
stage.addEventListener('pointermove', (e) => {
  const r = stage.getBoundingClientRect();
  const rx = ((e.clientY - r.top) / r.height - 0.5) * -28;
  const ry = ((e.clientX - r.left) / r.width - 0.5) * 32;
  el.style.transform = \`rotateX(\${rx}deg) rotateY(\${ry}deg)\`;
});
stage.addEventListener('pointerleave', () => { el.style.transform = 'none'; });`
    },
    {
      id: "css-3d-pyramid",
      name: "CSS 3D Pyramid",
      description: "Continuously rotating 4-faced triangular CSS 3D pyramid built with clip-path planes.",
      category: "3d",
      tags: ["3d", "pyramid", "geometry", "css-3d"],
      technologies: ["HTML5", "CSS3", "CSS 3D"],
      complexity: "Advanced",
      responsive: true,
      accessibility: "Pure CSS geometry paused under reduced-motion preferences",
      dependencies: "None",
      usage: "Adjust --nova-speed to control pyramid rotation speed.",
      html: `<div class="nv-pyr-scene" aria-label="Rotating 3D pyramid">
  <div class="nv-pyr">
    <div class="pf p1"></div><div class="pf p2"></div>
    <div class="pf p3"></div><div class="pf p4"></div>
  </div>
</div>`,
      css: `.nv-pyr-scene { width: 140px; height: 140px; perspective: 600px; display: grid; place-items: center; }
.nv-pyr { width: 96px; height: 96px; position: relative; transform-style: preserve-3d; animation: nvPyrSpin calc(8s / var(--nova-speed, 1)) linear infinite; }
.pf {
  position: absolute; inset: 0; clip-path: polygon(50% 6%, 0% 100%, 100% 100%);
  transform-origin: 50% 100%;
  background: linear-gradient(180deg, rgba(53,214,197,0.78), rgba(119,101,245,0.45));
}
.p1 { transform: translateZ(48px) rotateX(30deg); }
.p2 { transform: rotateY(90deg) translateZ(48px) rotateX(30deg); }
.p3 { transform: rotateY(180deg) translateZ(48px) rotateX(30deg); }
.p4 { transform: rotateY(-90deg) translateZ(48px) rotateX(30deg); }
@keyframes nvPyrSpin { from { transform: rotateX(-14deg) rotateY(0deg); } to { transform: rotateX(-14deg) rotateY(360deg); } }`,
      js: ""
    },
    {
      id: "interactive-3d-box",
      name: "Interactive 3D Box",
      description: "Hinged 3D storage box whose top lid opens smoothly on toggle to reveal an illuminated interior.",
      category: "3d",
      tags: ["3d", "box", "lid", "interactive"],
      technologies: ["HTML5", "CSS3", "CSS 3D", "JavaScript"],
      complexity: "Intermediate",
      responsive: true,
      accessibility: "Accessible button toggles lid open/closed state",
      dependencies: "None",
      usage: "Click Open Lid to hinge the 3D box lid open.",
      html: `<div class="nv-box-wrap">
  <div class="nv-box-scene">
    <div class="nv-box" id="box3d">
      <div class="bf bf-front"></div><div class="bf bf-back"></div>
      <div class="bf bf-left"></div><div class="bf bf-right"></div>
      <div class="bf bf-lid"></div>
    </div>
  </div>
  <button type="button" id="lidBtn" class="nv-lid-btn">Open Lid</button>
</div>`,
      css: `.nv-box-wrap { display: flex; flex-direction: column; align-items: center; gap: 14px; }
.nv-box-scene { width: 130px; height: 100px; perspective: 600px; display: grid; place-items: center; }
.nv-box { width: 76px; height: 56px; position: relative; transform-style: preserve-3d; transform: rotateX(-24deg) rotateY(36deg); }
.bf { position: absolute; border: 1px solid rgba(185,166,255,0.45); background: rgba(23,26,46,0.88); }
.bf-front, .bf-back { width: 76px; height: 56px; }
.bf-front { transform: translateZ(38px); }
.bf-back { transform: rotateY(180deg) translateZ(38px); }
.bf-left, .bf-right { width: 76px; height: 56px; }
.bf-left { transform: rotateY(-90deg) translateZ(38px); }
.bf-right { transform: rotateY(90deg) translateZ(38px); }
.bf-lid { width: 76px; height: 76px; top: -38px; transform-origin: center top; transform: rotateX(90deg); background: linear-gradient(135deg, var(--nova-primary, #7765F5), var(--nova-secondary, #35D6C5)); transition: transform 420ms cubic-bezier(0.22, 1, 0.36, 1); }
.nv-box.open .bf-lid { transform: rotateX(195deg); }
.nv-lid-btn { padding: 6px 14px; border-radius: 8px; border: 1px solid rgba(185,166,255,0.25); background: #171A2E; color: #F2F0FF; font-size: 0.78rem; cursor: pointer; }`,
      js: `const box = document.getElementById('box3d');
const btn = document.getElementById('lidBtn');
btn.addEventListener('click', () => {
  const open = box.classList.toggle('open');
  btn.textContent = open ? 'Close Lid' : 'Open Lid';
});`
    }
  ];

  // components/interactions/index.js
  var INTERACTION_COMPONENTS = [
    {
      id: "custom-cursor",
      name: "Custom Cursor",
      description: "Precision dual-ring custom pointer that morphs scale smoothly over interactive targets.",
      category: "interactions",
      tags: ["cursor", "pointer", "hover", "interactive"],
      technologies: ["HTML5", "CSS3", "JavaScript"],
      complexity: "Intermediate",
      responsive: true,
      accessibility: "Scoped inside preview container without hijacking native OS cursor globally",
      dependencies: "None",
      usage: "Move pointer across the box and hover the action button.",
      html: `<div class="nv-cc-area" id="ccArea">
  <div class="nv-cc-ring" id="ccRing"></div>
  <div class="nv-cc-dot" id="ccDot"></div>
  <button type="button" class="nv-cc-target">Hover Target</button>
</div>`,
      css: `.nv-cc-area {
  position: relative; width: min(330px, 100%); height: 155px;
  border-radius: var(--nova-radius, 12px); background: #14172b;
  border: 1px solid rgba(185,166,255,0.2); overflow: hidden;
  display: grid; place-items: center; cursor: none;
}
.nv-cc-target { padding: 9px 18px; border-radius: 9px; border: 1px solid rgba(53,214,197,0.45); background: rgba(53,214,197,0.12); color: #F2F0FF; font-weight: 600; cursor: none; }
.nv-cc-ring, .nv-cc-dot { position: absolute; left: 50%; top: 50%; border-radius: 50%; pointer-events: none; transform: translate(-50%, -50%); }
.nv-cc-ring { width: 32px; height: 32px; border: 1.5px solid var(--nova-secondary, #35D6C5); transition: width 160ms ease, height 160ms ease; }
.nv-cc-dot { width: 6px; height: 6px; background: #F2F0FF; }
.nv-cc-area.hovering .nv-cc-ring { width: 48px; height: 48px; border-color: var(--nova-primary, #7765F5); }`,
      js: `const area = document.getElementById('ccArea');
const ring = document.getElementById('ccRing');
const dot = document.getElementById('ccDot');
const btn = area.querySelector('.nv-cc-target');
let tx = 165, ty = 78, rx = 165, ry = 78;
area.addEventListener('pointermove', (e) => {
  const r = area.getBoundingClientRect();
  tx = e.clientX - r.left; ty = e.clientY - r.top;
  dot.style.left = tx + 'px'; dot.style.top = ty + 'px';
});
btn.addEventListener('pointerenter', () => area.classList.add('hovering'));
btn.addEventListener('pointerleave', () => area.classList.remove('hovering'));
function loop() {
  rx += (tx - rx) * 0.2; ry += (ty - ry) * 0.2;
  ring.style.left = rx + 'px'; ring.style.top = ry + 'px';
  requestAnimationFrame(loop);
}
loop();`
    },
    {
      id: "magnetic-cursor",
      name: "Magnetic Cursor",
      description: "Smart pointer ring that snaps and locks tightly onto the bounds of hovered controls.",
      category: "interactions",
      tags: ["cursor", "magnetic", "snap", "interactive"],
      technologies: ["HTML5", "CSS3", "JavaScript"],
      complexity: "Intermediate",
      responsive: true,
      accessibility: "All targets remain regular focusable buttons",
      dependencies: "None",
      usage: "Sweep pointer over the three buttons to watch the magnetic frame lock onto each one.",
      html: `<div class="nv-mc-area" id="mcArea">
  <div class="nv-mc-frame" id="mcFrame"></div>
  <button type="button" class="nv-mc-btn">Alpha</button>
  <button type="button" class="nv-mc-btn">Beta</button>
  <button type="button" class="nv-mc-btn">Gamma</button>
</div>`,
      css: `.nv-mc-area {
  position: relative; width: min(340px, 100%); height: 140px;
  border-radius: var(--nova-radius, 12px); background: #14172b;
  border: 1px solid rgba(185,166,255,0.2);
  display: flex; align-items: center; justify-content: center; gap: 12px; overflow: hidden;
}
.nv-mc-frame {
  position: absolute; width: 22px; height: 22px; border-radius: 999px;
  border: 1.5px solid var(--nova-secondary, #35D6C5); pointer-events: none;
  transform: translate(-50%, -50%); transition: width 160ms ease, height 160ms ease, border-radius 160ms ease;
}
.nv-mc-btn { position: relative; z-index: 1; padding: 8px 14px; border-radius: 8px; border: 1px solid rgba(185,166,255,0.2); background: #171A2E; color: #F2F0FF; font-size: 0.82rem; cursor: pointer; }`,
      js: `const area = document.getElementById('mcArea');
const frame = document.getElementById('mcFrame');
let locked = null;
area.addEventListener('pointermove', (e) => {
  if (locked) return;
  const r = area.getBoundingClientRect();
  frame.style.left = (e.clientX - r.left) + 'px';
  frame.style.top = (e.clientY - r.top) + 'px';
  frame.style.width = '22px'; frame.style.height = '22px'; frame.style.borderRadius = '999px';
});
area.querySelectorAll('.nv-mc-btn').forEach((b) => {
  b.addEventListener('pointerenter', () => {
    locked = b;
    const ar = area.getBoundingClientRect();
    const br = b.getBoundingClientRect();
    frame.style.left = (br.left - ar.left + br.width / 2) + 'px';
    frame.style.top = (br.top - ar.top + br.height / 2) + 'px';
    frame.style.width = (br.width + 8) + 'px';
    frame.style.height = (br.height + 8) + 'px';
    frame.style.borderRadius = '10px';
  });
  b.addEventListener('pointerleave', () => { locked = null; });
});`
    },
    {
      id: "reptile-interactive-cursor",
      name: "Reptile-Inspired Interactive Cursor",
      description: "Inverse-kinematic segmented spine rendered on Canvas that slithers smoothly after the pointer.",
      category: "interactions",
      tags: ["cursor", "kinematics", "canvas", "creature"],
      technologies: ["HTML5", "Canvas", "JavaScript"],
      complexity: "Advanced",
      responsive: true,
      accessibility: "Canvas labeled cleanly; idles on a figure-8 path without pointer input",
      dependencies: "None",
      featured: true,
      usage: "Guide your pointer around the arena to steer the articulated inverse-kinematic spine.",
      html: `<canvas id="repCv" width="350" height="165" aria-label="Reptile-inspired inverse kinematic cursor canvas"></canvas>`,
      css: `#repCv { width: min(350px, 100%); height: 165px; border-radius: var(--nova-radius, 12px); background: #0d1020; border: 1px solid rgba(185,166,255,0.2); }`,
      js: `const cv = document.getElementById('repCv');
const ctx = cv.getContext('2d');
const segs = Array.from({ length: 18 }, (_, i) => ({ x: 175 - i * 8, y: 82 }));
let tx = 175, ty = 82, active = false, t = 0;
cv.addEventListener('pointermove', (e) => {
  active = true;
  const r = cv.getBoundingClientRect();
  tx = (e.clientX - r.left) * (cv.width / r.width);
  ty = (e.clientY - r.top) * (cv.height / r.height);
});
cv.addEventListener('pointerleave', () => { active = false; });
function draw() {
  t += 0.035;
  if (!active) { tx = 175 + Math.cos(t) * 105; ty = 82 + Math.sin(t * 2) * 44; }
  segs[0].x += (tx - segs[0].x) * 0.22;
  segs[0].y += (ty - segs[0].y) * 0.22;
  for (let i = 1; i < segs.length; i++) {
    const dx = segs[i - 1].x - segs[i].x;
    const dy = segs[i - 1].y - segs[i].y;
    const ang = Math.atan2(dy, dx);
    segs[i].x = segs[i - 1].x - Math.cos(ang) * 9;
    segs[i].y = segs[i - 1].y - Math.sin(ang) * 9;
  }
  ctx.clearRect(0, 0, cv.width, cv.height);
  for (let i = segs.length - 1; i >= 0; i--) {
    const s = segs[i];
    const rad = Math.max(2.2, 8.5 - i * 0.35);
    ctx.fillStyle = i === 0 ? '#35D6C5' : \`rgba(119,101,245,\${1 - i / 22})\`;
    ctx.beginPath(); ctx.arc(s.x, s.y, rad, 0, Math.PI * 2); ctx.fill();
  }
  requestAnimationFrame(draw);
}
draw();`
    },
    {
      id: "cursor-trail",
      name: "Cursor Trail",
      description: "Luminous fading ribbon trail rendered smoothly on Canvas following pointer velocity.",
      category: "interactions",
      tags: ["cursor", "trail", "canvas", "ribbon"],
      technologies: ["HTML5", "Canvas", "JavaScript"],
      complexity: "Intermediate",
      responsive: true,
      accessibility: "Bounded inside an interactive canvas container",
      dependencies: "None",
      usage: "Sweep pointer across the canvas to paint a fading cyan-violet ribbon.",
      html: `<canvas id="trailCv" width="350" height="155" aria-label="Interactive cursor ribbon trail"></canvas>`,
      css: `#trailCv { width: min(350px, 100%); height: 155px; border-radius: var(--nova-radius, 12px); background: #0e1021; border: 1px solid rgba(185,166,255,0.2); }`,
      js: `const cv = document.getElementById('trailCv');
const ctx = cv.getContext('2d');
const pts = [];
cv.addEventListener('pointermove', (e) => {
  const r = cv.getBoundingClientRect();
  pts.push({ x: (e.clientX - r.left) * (cv.width / r.width), y: (e.clientY - r.top) * (cv.height / r.height), life: 1 });
  if (pts.length > 42) pts.shift();
});
function loop() {
  ctx.clearRect(0, 0, cv.width, cv.height);
  for (let i = pts.length - 1; i >= 0; i--) {
    pts[i].life -= 0.035;
    if (pts[i].life <= 0) pts.splice(i, 1);
  }
  for (let i = 1; i < pts.length; i++) {
    ctx.strokeStyle = \`rgba(53,214,197,\${pts[i].life})\`;
    ctx.lineWidth = pts[i].life * 7;
    ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(pts[i - 1].x, pts[i - 1].y); ctx.lineTo(pts[i].x, pts[i].y); ctx.stroke();
  }
  requestAnimationFrame(loop);
}
loop();`
    },
    {
      id: "interactive-spotlight",
      name: "Interactive Spotlight",
      description: "Dark-room radial mask lens that illuminates hidden typographic specs under the cursor.",
      category: "interactions",
      tags: ["spotlight", "mask", "reveal", "pointer"],
      technologies: ["HTML5", "CSS3", "JavaScript"],
      complexity: "Intermediate",
      responsive: true,
      accessibility: "Text remains accessible to screen readers inside DOM",
      dependencies: "None",
      usage: "Scan across the dark plate to reveal hidden specifications.",
      html: `<div class="nv-lens" id="lensBox">
  <div class="nv-lens-text">
    <strong>ZERO FRAMEWORKS</strong>
    <span>HTML5 \xB7 CSS3 \xB7 ES6+ \xB7 CANVAS \xB7 SVG</span>
  </div>
  <div class="nv-lens-mask" id="lensMask"></div>
</div>`,
      css: `.nv-lens {
  position: relative; width: min(340px, 100%); height: 140px;
  border-radius: var(--nova-radius, 12px); background: #14172b;
  border: 1px solid rgba(185,166,255,0.2); overflow: hidden;
  display: grid; place-items: center;
}
.nv-lens-text { text-align: center; display: flex; flex-direction: column; gap: 6px; }
.nv-lens-text strong { font-size: 1.15rem; color: #35D6C5; letter-spacing: 0.05em; }
.nv-lens-text span { font-size: 0.78rem; color: #F2F0FF; }
.nv-lens-mask {
  position: absolute; inset: 0; pointer-events: none;
  background: radial-gradient(72px circle at var(--lx, 50%) var(--ly, 50%), transparent 0%, rgba(11,13,26,0.94) 100%);
}`,
      js: `const box = document.getElementById('lensBox');
const mask = document.getElementById('lensMask');
box.addEventListener('pointermove', (e) => {
  const r = box.getBoundingClientRect();
  mask.style.setProperty('--lx', (e.clientX - r.left) + 'px');
  mask.style.setProperty('--ly', (e.clientY - r.top) + 'px');
});`
    },
    {
      id: "draggable-elements",
      name: "Draggable Elements",
      description: "Bounded pointer-event draggable cards with smooth elevation feedback and touch support.",
      category: "interactions",
      tags: ["drag", "pointer-events", "interactive", "workspace"],
      technologies: ["HTML5", "CSS3", "JavaScript"],
      complexity: "Intermediate",
      responsive: true,
      accessibility: "Bounded within stage container; supports touch-action: none",
      dependencies: "None",
      usage: "Drag either chip freely inside the bounded stage.",
      html: `<div class="nv-drag-stage" id="dragStage">
  <div class="nv-drag-chip" style="left:24px;top:36px">Token A</div>
  <div class="nv-drag-chip c2" style="left:140px;top:64px">Token B</div>
</div>`,
      css: `.nv-drag-stage {
  position: relative; width: min(340px, 100%); height: 155px;
  border-radius: var(--nova-radius, 12px); background: #14172b;
  border: 1px dashed rgba(185,166,255,0.28); overflow: hidden;
}
.nv-drag-chip {
  position: absolute; padding: 10px 16px; border-radius: 10px;
  background: var(--nova-primary, #7765F5); color: #fff; font-weight: 600; font-size: 0.84rem;
  cursor: grab; user-select: none; touch-action: none;
}
.nv-drag-chip.c2 { background: var(--nova-secondary, #35D6C5); color: #111322; }
.nv-drag-chip:active { cursor: grabbing; z-index: 4; }`,
      js: `const stage = document.getElementById('dragStage');
stage.querySelectorAll('.nv-drag-chip').forEach((chip) => {
  let dx = 0, dy = 0, down = false;
  chip.addEventListener('pointerdown', (e) => {
    down = true; chip.setPointerCapture(e.pointerId);
    const cr = chip.getBoundingClientRect();
    dx = e.clientX - cr.left; dy = e.clientY - cr.top;
  });
  chip.addEventListener('pointermove', (e) => {
    if (!down) return;
    const sr = stage.getBoundingClientRect();
    const x = Math.max(4, Math.min(sr.width - chip.offsetWidth - 4, e.clientX - sr.left - dx));
    const y = Math.max(4, Math.min(sr.height - chip.offsetHeight - 4, e.clientY - sr.top - dy));
    chip.style.left = x + 'px'; chip.style.top = y + 'px';
  });
  chip.addEventListener('pointerup', () => { down = false; });
});`
    },
    {
      id: "image-distortion-hover",
      name: "Image Distortion Hover",
      description: "SVG feTurbulence displacement-map ripple distortion triggered dynamically on pointer hover.",
      category: "interactions",
      tags: ["svg", "filter", "distortion", "hover"],
      technologies: ["HTML5", "CSS3", "SVG", "JavaScript"],
      complexity: "Advanced",
      responsive: true,
      accessibility: "Smoothly returns to zero distortion on pointer leave",
      dependencies: "None",
      usage: "Hover the artwork frame to engage the SVG turbulence ripple filter.",
      html: `<svg class="nv-dist" id="distSvg" viewBox="0 0 300 150" role="img" aria-label="Interactive ripple distortion visual">
  <defs>
    <filter id="nvRippleFilter">
      <feTurbulence id="turb" type="fractalNoise" baseFrequency="0.02 0.04" numOctaves="2" result="noise"/>
      <feDisplacementMap id="disp" in="SourceGraphic" in2="noise" scale="0"/>
    </filter>
    <linearGradient id="dg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#7765F5"/><stop offset="100%" stop-color="#35D6C5"/></linearGradient>
  </defs>
  <g filter="url(#nvRippleFilter)">
    <rect width="300" height="150" rx="12" fill="#171A2E"/>
    <circle cx="95" cy="75" r="46" fill="url(#dg)" opacity="0.85"/>
    <rect x="155" y="42" width="105" height="66" rx="12" fill="#F2A66B" opacity="0.75"/>
  </g>
</svg>`,
      css: `.nv-dist { width: min(300px, 100%); height: auto; border-radius: var(--nova-radius, 12px); cursor: pointer; }`,
      js: `const svg = document.getElementById('distSvg');
const disp = document.getElementById('disp');
const turb = document.getElementById('turb');
let target = 0, cur = 0, phase = 0;
svg.addEventListener('pointerenter', () => { target = 24; });
svg.addEventListener('pointerleave', () => { target = 0; });
function tick() {
  cur += (target - cur) * 0.12;
  if (cur > 0.2) {
    phase += 0.015;
    turb.setAttribute('baseFrequency', \`0.02 \${(0.03 + Math.sin(phase) * 0.015).toFixed(4)}\`);
  }
  disp.setAttribute('scale', cur.toFixed(1));
  requestAnimationFrame(tick);
}
tick();`
    },
    {
      id: "magnetic-navigation",
      name: "Magnetic Navigation",
      description: "Row of navigation links where each item subtly translates toward the pointer on hover.",
      category: "interactions",
      tags: ["navigation", "magnetic", "links", "pointer"],
      technologies: ["HTML5", "CSS3", "JavaScript"],
      complexity: "Beginner",
      responsive: true,
      accessibility: "Standard keyboard-navigable buttons inside <nav>",
      dependencies: "None",
      usage: "Glide over the links to feel each navigation item subtly pull toward your cursor.",
      html: `<nav class="nv-mnav" aria-label="Magnetic links">
  <button type="button" class="nv-ml">Work</button>
  <button type="button" class="nv-ml">Components</button>
  <button type="button" class="nv-ml">3D Lab</button>
  <button type="button" class="nv-ml">Contact</button>
</nav>`,
      css: `.nv-mnav { display: flex; flex-wrap: wrap; gap: 10px; }
.nv-ml {
  padding: 10px 16px; border-radius: var(--nova-radius, 10px);
  border: 1px solid rgba(185,166,255,0.2); background: var(--nova-surface, #171A2E);
  color: #F2F0FF; font-weight: 600; font-size: 0.85rem; cursor: pointer;
  transition: transform 160ms cubic-bezier(0.22, 1, 0.36, 1), border-color 160ms ease;
}
.nv-ml:hover { border-color: var(--nova-secondary, #35D6C5); color: var(--nova-secondary, #35D6C5); }`,
      js: `document.querySelectorAll('.nv-ml').forEach((item) => {
  item.addEventListener('pointermove', (e) => {
    const r = item.getBoundingClientRect();
    const x = (e.clientX - (r.left + r.width / 2)) * 0.3;
    const y = (e.clientY - (r.top + r.height / 2)) * 0.35;
    item.style.transform = \`translate(\${x}px, \${y}px)\`;
  });
  item.addEventListener('pointerleave', () => { item.style.transform = 'translate(0,0)'; });
});`
    },
    {
      id: "before-after-slider",
      name: "Interactive Before/After Slider",
      description: "Accessible comparison slider comparing wireframe vs rendered surface with range control.",
      category: "interactions",
      tags: ["slider", "comparison", "before-after", "interactive"],
      technologies: ["HTML5", "CSS3", "JavaScript"],
      complexity: "Intermediate",
      responsive: true,
      accessibility: 'Powered by native <input type="range"> for full keyboard and touch accessibility',
      dependencies: "None",
      featured: true,
      usage: "Drag the handle or use arrow keys to compare Before and After surfaces.",
      html: `<div class="nv-ba" id="baBox">
  <div class="nv-ba-after"><span>RENDERED</span></div>
  <div class="nv-ba-before" id="baClip"><span>WIREFRAME</span></div>
  <div class="nv-ba-line" id="baLine"></div>
  <input id="baRange" type="range" min="5" max="95" value="50" aria-label="Before and after split percentage" />
</div>`,
      css: `.nv-ba {
  position: relative; width: min(340px, 100%); height: 150px;
  border-radius: var(--nova-radius, 12px); overflow: hidden;
  border: 1px solid rgba(185,166,255,0.25); user-select: none;
}
.nv-ba-after, .nv-ba-before { position: absolute; inset: 0; display: grid; place-items: center; font-weight: 800; letter-spacing: 0.08em; }
.nv-ba-after { background: linear-gradient(135deg, var(--nova-primary, #7765F5), var(--nova-secondary, #35D6C5)); color: #111322; }
.nv-ba-before {
  background: repeating-linear-gradient(45deg, #14172b 0 10px, #1c203a 10px 20px);
  color: #B9A6FF; clip-path: inset(0 50% 0 0);
}
.nv-ba-line { position: absolute; top: 0; bottom: 0; left: 50%; width: 2px; background: #fff; pointer-events: none; }
.nv-ba input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: ew-resize; }`,
      js: `const range = document.getElementById('baRange');
const clip = document.getElementById('baClip');
const line = document.getElementById('baLine');
range.addEventListener('input', () => {
  const v = range.value;
  clip.style.clipPath = \`inset(0 \${100 - v}% 0 0)\`;
  line.style.left = v + '%';
});`
    }
  ];

  // components/loaders/index.js
  var LOADER_COMPONENTS = [
    {
      id: "css3-loader-spinner",
      name: "CSS3 Loader Spinner",
      description: 'Smooth gradient-conic ring spinner with accessible role="status" announcement.',
      category: "loaders",
      tags: ["loader", "spinner", "css", "status"],
      technologies: ["HTML5", "CSS3"],
      complexity: "Beginner",
      responsive: true,
      accessibility: 'Includes role="status" and visually-hidden Loading text',
      dependencies: "None",
      usage: "Drop into async cards or buttons while content resolves.",
      html: `<div class="nv-spin-wrap" role="status" aria-label="Loading">
  <div class="nv-spin-ring"></div>
</div>`,
      css: `.nv-spin-ring {
  width: 48px; height: 48px; border-radius: 50%;
  background: conic-gradient(from 0deg, transparent 15%, var(--nova-primary, #7765F5) 65%, var(--nova-secondary, #35D6C5));
  -webkit-mask: radial-gradient(farthest-side, transparent calc(100% - 5px), #000 0);
  mask: radial-gradient(farthest-side, transparent calc(100% - 5px), #000 0);
  animation: nvRot calc(0.9s / var(--nova-speed, 1)) linear infinite;
}
@keyframes nvRot { to { transform: rotate(360deg); } }`,
      js: ""
    },
    {
      id: "dual-ring-loader",
      name: "Dual Ring Loader",
      description: "Counter-rotating concentric rings in Electric Violet and Electric Cyan.",
      category: "loaders",
      tags: ["loader", "dual-ring", "spinner", "animation"],
      technologies: ["HTML5", "CSS3"],
      complexity: "Beginner",
      responsive: true,
      accessibility: "Semantic status region",
      dependencies: "None",
      usage: "Ideal for full-panel loading views.",
      html: `<div class="nv-dual" role="status" aria-label="Processing"><span></span><i></i></div>`,
      css: `.nv-dual { position: relative; width: 54px; height: 54px; display: grid; place-items: center; }
.nv-dual span, .nv-dual i { position: absolute; border-radius: 50%; border: 3px solid transparent; }
.nv-dual span { inset: 0; border-top-color: var(--nova-primary, #7765F5); border-bottom-color: var(--nova-primary, #7765F5); animation: nvD1 calc(1.1s / var(--nova-speed, 1)) linear infinite; }
.nv-dual i { inset: 10px; border-left-color: var(--nova-secondary, #35D6C5); border-right-color: var(--nova-secondary, #35D6C5); animation: nvD2 calc(0.85s / var(--nova-speed, 1)) linear infinite; }
@keyframes nvD1 { to { transform: rotate(360deg); } }
@keyframes nvD2 { to { transform: rotate(-360deg); } }`,
      js: ""
    },
    {
      id: "morphing-loader",
      name: "Morphing Loader",
      description: "Geometric square-to-circle rotating morph loader with soft shadow pulse.",
      category: "loaders",
      tags: ["loader", "morph", "geometry", "css"],
      technologies: ["HTML5", "CSS3"],
      complexity: "Beginner",
      responsive: true,
      accessibility: 'Uses role="status" with accessible label',
      dependencies: "None",
      usage: "Customize --nova-speed to speed up or slow down the morph rhythm.",
      html: `<div class="nv-mload" role="status" aria-label="Loading module"></div>`,
      css: `.nv-mload {
  width: 44px; height: 44px;
  background: linear-gradient(135deg, var(--nova-primary, #7765F5), var(--nova-secondary, #35D6C5));
  animation: nvMorphLoad calc(1.8s / var(--nova-speed, 1)) ease-in-out infinite;
}
@keyframes nvMorphLoad {
  0%, 100% { border-radius: 10px; transform: rotate(0deg) scale(1); }
  50% { border-radius: 50%; transform: rotate(180deg) scale(0.75); }
}`,
      js: ""
    },
    {
      id: "skeleton-loading",
      name: "Skeleton Loading",
      description: "Layout-matched card skeleton shimmer placeholder preventing cumulative layout shift.",
      category: "loaders",
      tags: ["skeleton", "placeholder", "shimmer", "loading"],
      technologies: ["HTML5", "CSS3"],
      complexity: "Beginner",
      responsive: true,
      accessibility: 'Uses aria-busy="true" on the loading container',
      dependencies: "None",
      usage: "Match geometry to your destination card before async data arrives.",
      html: `<div class="nv-skel-card" aria-busy="true" aria-label="Loading preview">
  <div class="sk sk-media"></div>
  <div class="sk sk-title"></div>
  <div class="sk sk-line"></div>
  <div class="sk sk-line short"></div>
</div>`,
      css: `.nv-skel-card {
  width: min(280px, 100%); padding: 14px; border-radius: var(--nova-radius, 12px);
  background: var(--nova-surface, #171A2E); border: 1px solid rgba(185,166,255,0.14);
  display: flex; flex-direction: column; gap: 10px;
}
.sk {
  border-radius: 6px;
  background: linear-gradient(90deg, #1f2440 25%, #2b3157 50%, #1f2440 75%);
  background-size: 200% 100%;
  animation: nvSkel calc(1.4s / var(--nova-speed, 1)) ease-in-out infinite;
}
.sk-media { height: 74px; }
.sk-title { height: 14px; width: 62%; }
.sk-line { height: 10px; width: 100%; }
.sk-line.short { width: 78%; }
@keyframes nvSkel { from { background-position: 200% 0; } to { background-position: -200% 0; } }`,
      js: ""
    },
    {
      id: "progress-bar-animation",
      name: "Progress Bar Animation",
      description: "Interactive determinate progress bar with tabular percentage readout and simulate button.",
      category: "loaders",
      tags: ["progress", "bar", "feedback", "a11y"],
      technologies: ["HTML5", "CSS3", "JavaScript"],
      complexity: "Beginner",
      responsive: true,
      accessibility: 'Implements role="progressbar" with aria-valuenow/min/max',
      dependencies: "None",
      usage: "Click Advance to animate progress smoothly to 100%.",
      html: `<div class="nv-pb-wrap">
  <div class="nv-pb-top"><span>Bundle Export</span><strong id="pbVal">64%</strong></div>
  <div class="nv-pb-track" role="progressbar" id="pbTrack" aria-valuemin="0" aria-valuemax="100" aria-valuenow="64">
    <div class="nv-pb-fill" id="pbFill" style="width:64%"></div>
  </div>
  <button type="button" id="pbBtn" class="nv-pb-btn">Simulate Run</button>
</div>`,
      css: `.nv-pb-wrap { width: min(300px, 100%); display: flex; flex-direction: column; gap: 8px; }
.nv-pb-top { display: flex; justify-content: space-between; font-size: 0.82rem; font-variant-numeric: tabular-nums; }
.nv-pb-track { height: 10px; border-radius: 999px; background: #14172b; border: 1px solid rgba(185,166,255,0.2); overflow: hidden; }
.nv-pb-fill { height: 100%; border-radius: 999px; background: linear-gradient(90deg, var(--nova-primary, #7765F5), var(--nova-secondary, #35D6C5)); transition: width 260ms ease; }
.nv-pb-btn { align-self: flex-start; padding: 6px 12px; border-radius: 7px; border: 1px solid rgba(185,166,255,0.24); background: #171A2E; color: #F2F0FF; font-size: 0.78rem; cursor: pointer; }`,
      js: `const fill = document.getElementById('pbFill');
const track = document.getElementById('pbTrack');
const val = document.getElementById('pbVal');
let timer = null;
document.getElementById('pbBtn').addEventListener('click', () => {
  clearInterval(timer);
  let p = 0;
  timer = setInterval(() => {
    p = Math.min(100, p + 8);
    fill.style.width = p + '%';
    track.setAttribute('aria-valuenow', String(p));
    val.textContent = p + '%';
    if (p >= 100) clearInterval(timer);
  }, 90);
});`
    },
    {
      id: "circular-progress-indicator",
      name: "Circular Progress Indicator",
      description: "SVG radial stroke progress gauge driven by a live interactive percentage slider.",
      category: "loaders",
      tags: ["progress", "circular", "svg", "gauge"],
      technologies: ["HTML5", "CSS3", "SVG", "JavaScript"],
      complexity: "Intermediate",
      responsive: true,
      accessibility: "Range control labeled clearly with tabular numeric readout",
      dependencies: "None",
      usage: "Drag the slider to animate the radial stroke offset.",
      html: `<div class="nv-cp-wrap">
  <div class="nv-cp">
    <svg viewBox="0 0 100 100">
      <circle class="bg" cx="50" cy="50" r="40"/>
      <circle class="fg" id="cpRing" cx="50" cy="50" r="40"/>
    </svg>
    <span id="cpNum">72%</span>
  </div>
  <input id="cpSlide" type="range" min="0" max="100" value="72" aria-label="Progress percentage" />
</div>`,
      css: `.nv-cp-wrap { display: flex; flex-direction: column; align-items: center; gap: 10px; width: 170px; }
.nv-cp { position: relative; width: 92px; height: 92px; display: grid; place-items: center; }
.nv-cp svg { width: 92px; height: 92px; transform: rotate(-90deg); }
.nv-cp circle { fill: none; stroke-width: 8; }
.nv-cp .bg { stroke: rgba(185,166,255,0.16); }
.nv-cp .fg { stroke: var(--nova-secondary, #35D6C5); stroke-linecap: round; stroke-dasharray: 251.3; stroke-dashoffset: 70.4; transition: stroke-dashoffset 160ms ease; }
.nv-cp span { position: absolute; font-weight: 700; font-size: 0.95rem; font-variant-numeric: tabular-nums; }
#cpSlide { width: 100%; accent-color: var(--nova-primary, #7765F5); }`,
      js: `const ring = document.getElementById('cpRing');
const num = document.getElementById('cpNum');
const circ = 2 * Math.PI * 40;
document.getElementById('cpSlide').addEventListener('input', (e) => {
  const v = Number(e.target.value);
  ring.style.strokeDashoffset = String(circ * (1 - v / 100));
  num.textContent = v + '%';
});`
    },
    {
      id: "toast-notification",
      name: "Toast Notification",
      description: "Non-blocking dismissible notification stack with auto-expire timer and aria-live announcements.",
      category: "loaders",
      tags: ["toast", "notification", "feedback", "a11y"],
      technologies: ["HTML5", "CSS3", "JavaScript"],
      complexity: "Beginner",
      responsive: true,
      accessibility: 'Uses role="status" and aria-live="polite"',
      dependencies: "None",
      usage: "Click Trigger Toast to spawn a self-dismissing notification.",
      html: `<div class="nv-t-demo">
  <button type="button" id="tBtn" class="nv-t-btn">Trigger Toast</button>
  <div class="nv-t-stack" id="tStack" aria-live="polite"></div>
</div>`,
      css: `.nv-t-demo { display: flex; flex-direction: column; align-items: center; gap: 12px; width: min(320px, 100%); }
.nv-t-btn { padding: 9px 18px; border: 0; border-radius: var(--nova-radius, 10px); background: var(--nova-primary, #7765F5); color: #fff; font-weight: 600; cursor: pointer; }
.nv-t-stack { display: flex; flex-direction: column; gap: 6px; width: 100%; min-height: 44px; }
.nv-t-item {
  padding: 10px 14px; border-radius: 10px; background: #1c213c;
  border: 1px solid rgba(53,214,197,0.45); color: #F2F0FF; font-size: 0.82rem;
  display: flex; justify-content: space-between; align-items: center;
}
.nv-t-item button { border: 0; background: none; color: #9a98b8; cursor: pointer; font-weight: 700; }`,
      js: `const stack = document.getElementById('tStack');
let n = 0;
document.getElementById('tBtn').addEventListener('click', () => {
  n++;
  const el = document.createElement('div');
  el.className = 'nv-t-item';
  el.setAttribute('role', 'status');
  el.innerHTML = '<span>Snippet #' + n + ' copied to clipboard</span><button type="button" aria-label="Dismiss">\xD7</button>';
  el.querySelector('button').addEventListener('click', () => el.remove());
  stack.prepend(el);
  setTimeout(() => el.remove(), 3200);
});`
    },
    {
      id: "interactive-tooltip",
      name: "Interactive Tooltip",
      description: "Accessible hover and keyboard-focus tooltip positioned cleanly with pointer arrow.",
      category: "loaders",
      tags: ["tooltip", "popover", "a11y", "css"],
      technologies: ["HTML5", "CSS3"],
      complexity: "Beginner",
      responsive: true,
      accessibility: "Uses aria-describedby and shows on both :hover and :focus-visible",
      dependencies: "None",
      usage: "Hover or focus the trigger button to inspect the tooltip.",
      html: `<div class="nv-tt-wrap">
  <button type="button" class="nv-tt-btn" aria-describedby="nvTip">Hover or Focus Me</button>
  <span role="tooltip" id="nvTip" class="nv-tt-bubble">Pure CSS tooltip \xB7 Zero JS</span>
</div>`,
      css: `.nv-tt-wrap { position: relative; display: inline-flex; justify-content: center; padding-top: 26px; }
.nv-tt-btn { padding: 10px 18px; border-radius: var(--nova-radius, 10px); border: 1px solid rgba(185,166,255,0.28); background: var(--nova-surface, #171A2E); color: #F2F0FF; font-weight: 600; cursor: pointer; }
.nv-tt-bubble {
  position: absolute; bottom: calc(100% - 18px); white-space: nowrap;
  padding: 6px 11px; border-radius: 7px; background: #23294a;
  border: 1px solid rgba(53,214,197,0.45); color: #F2F0FF; font-size: 0.76rem;
  opacity: 0; transform: translateY(6px); pointer-events: none;
  transition: opacity 160ms ease, transform 160ms ease;
}
.nv-tt-wrap:hover .nv-tt-bubble,
.nv-tt-btn:focus-visible + .nv-tt-bubble { opacity: 1; transform: translateY(0); }`,
      js: ""
    }
  ];

  // components/backgrounds/index.js
  var BACKGROUND_COMPONENTS = [
    {
      id: "animated-grid-background",
      name: "Animated Grid Background",
      description: "Perspective blueprint grid scrolling gently into the horizon with radial edge vignette.",
      category: "backgrounds",
      tags: ["background", "grid", "perspective", "css"],
      technologies: ["HTML5", "CSS3"],
      complexity: "Beginner",
      responsive: true,
      accessibility: "Decorative backdrop preserving foreground legibility",
      dependencies: "None",
      featured: true,
      usage: "Layer behind hero typography for architectural technical depth.",
      html: `<div class="nv-grid-bg"><div class="nv-grid-plane"></div><span>Perspective Grid</span></div>`,
      css: `.nv-grid-bg {
  position: relative; width: min(350px, 100%); height: 155px;
  border-radius: var(--nova-radius, 12px); overflow: hidden;
  background: #0e1020; border: 1px solid rgba(185,166,255,0.2);
  display: grid; place-items: center; perspective: 280px;
}
.nv-grid-plane {
  position: absolute; inset: -40% -30% -20%;
  background-image:
    linear-gradient(rgba(119,101,245,0.28) 1px, transparent 1px),
    linear-gradient(90deg, rgba(53,214,197,0.22) 1px, transparent 1px);
  background-size: 28px 28px;
  transform: rotateX(58deg);
  animation: nvGridMove calc(2.4s / var(--nova-speed, 1)) linear infinite;
}
.nv-grid-bg span { position: relative; z-index: 2; font-weight: 700; color: #F2F0FF; text-shadow: 0 2px 12px #0e1020; }
@keyframes nvGridMove { from { background-position: 0 0; } to { background-position: 0 28px; } }`,
      js: ""
    },
    {
      id: "particle-background",
      name: "Particle Background",
      description: "Constellation network on HTML5 Canvas connecting nearby drifting nodes with hairline links.",
      category: "backgrounds",
      tags: ["background", "particles", "constellation", "canvas"],
      technologies: ["HTML5", "Canvas", "JavaScript"],
      complexity: "Intermediate",
      responsive: true,
      accessibility: "Low-contrast decorative network suitable behind text",
      dependencies: "None",
      usage: "Adjust node count or link distance for subtle technical headers.",
      html: `<canvas id="partBg" width="350" height="155" aria-label="Constellation particle network"></canvas>`,
      css: `#partBg { width: min(350px, 100%); height: 155px; border-radius: var(--nova-radius, 12px); background: #0e1020; border: 1px solid rgba(185,166,255,0.2); }`,
      js: `const cv = document.getElementById('partBg');
const ctx = cv.getContext('2d');
const nodes = Array.from({ length: 26 }, () => ({
  x: Math.random() * cv.width, y: Math.random() * cv.height,
  vx: (Math.random() - 0.5) * 0.7, vy: (Math.random() - 0.5) * 0.7
}));
function loop() {
  ctx.clearRect(0, 0, cv.width, cv.height);
  for (const n of nodes) {
    n.x += n.vx; n.y += n.vy;
    if (n.x < 0 || n.x > cv.width) n.vx *= -1;
    if (n.y < 0 || n.y > cv.height) n.vy *= -1;
  }
  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      const d = Math.hypot(nodes[i].x - nodes[j].x, nodes[i].y - nodes[j].y);
      if (d < 76) {
        ctx.strokeStyle = \`rgba(119,101,245,\${(1 - d / 76) * 0.5})\`;
        ctx.beginPath(); ctx.moveTo(nodes[i].x, nodes[i].y); ctx.lineTo(nodes[j].x, nodes[j].y); ctx.stroke();
      }
    }
    ctx.fillStyle = '#35D6C5';
    ctx.beginPath(); ctx.arc(nodes[i].x, nodes[i].y, 2, 0, Math.PI * 2); ctx.fill();
  }
  requestAnimationFrame(loop);
}
loop();`
    },
    {
      id: "starfield-animation",
      name: "Starfield Animation",
      description: "3D warp-speed starfield flying toward the viewer via perspective Z-projection on Canvas.",
      category: "backgrounds",
      tags: ["background", "starfield", "space", "canvas"],
      technologies: ["HTML5", "Canvas", "JavaScript"],
      complexity: "Intermediate",
      responsive: true,
      accessibility: "Canvas labeled cleanly",
      dependencies: "None",
      usage: "Use behind dark launch banners or interactive 3D headers.",
      html: `<canvas id="sfCv" width="350" height="155" aria-label="3D starfield projection"></canvas>`,
      css: `#sfCv { width: min(350px, 100%); height: 155px; border-radius: var(--nova-radius, 12px); background: #0a0c18; border: 1px solid rgba(185,166,255,0.2); }`,
      js: `const cv = document.getElementById('sfCv');
const ctx = cv.getContext('2d');
const stars = Array.from({ length: 75 }, () => ({
  x: (Math.random() - 0.5) * 350, y: (Math.random() - 0.5) * 160, z: Math.random() * 200 + 20
}));
function loop() {
  ctx.fillStyle = 'rgba(10,12,24,0.38)';
  ctx.fillRect(0, 0, cv.width, cv.height);
  for (const s of stars) {
    s.z -= 2.2;
    if (s.z <= 2) { s.z = 210; s.x = (Math.random() - 0.5) * 350; s.y = (Math.random() - 0.5) * 160; }
    const k = 120 / s.z;
    const px = cv.width / 2 + s.x * k;
    const py = cv.height / 2 + s.y * k;
    const r = Math.max(0.6, (1 - s.z / 210) * 2.4);
    ctx.fillStyle = s.z < 90 ? '#35D6C5' : '#F2F0FF';
    ctx.beginPath(); ctx.arc(px, py, r, 0, Math.PI * 2); ctx.fill();
  }
  requestAnimationFrame(loop);
}
loop();`
    },
    {
      id: "aurora-background",
      name: "Aurora Background",
      description: "Slow-breathing northern aurora light curtains crafted with layered blurred CSS ellipses.",
      category: "backgrounds",
      tags: ["background", "aurora", "ambient", "css"],
      technologies: ["HTML5", "CSS3"],
      complexity: "Beginner",
      responsive: true,
      accessibility: "Controlled opacity keeps overlaid text strictly readable",
      dependencies: "None",
      usage: "Apply as a subtle atmospheric backdrop behind headings.",
      html: `<div class="nv-aurora"><span>Aurora Curtain</span></div>`,
      css: `.nv-aurora {
  position: relative; width: min(350px, 100%); height: 155px;
  border-radius: var(--nova-radius, 12px); overflow: hidden;
  background: #111322; border: 1px solid rgba(185,166,255,0.2);
  display: grid; place-items: center; font-weight: 700;
}
.nv-aurora::before, .nv-aurora::after {
  content: ''; position: absolute; width: 220px; height: 110px; border-radius: 50%; filter: blur(36px); opacity: 0.55;
  animation: nvAur calc(6s / var(--nova-speed, 1)) ease-in-out infinite alternate;
}
.nv-aurora::before { background: var(--nova-primary, #7765F5); left: -30px; top: -20px; }
.nv-aurora::after { background: var(--nova-secondary, #35D6C5); right: -30px; bottom: -25px; animation-delay: 1.5s; }
.nv-aurora span { position: relative; z-index: 2; }
@keyframes nvAur { from { transform: translate(0, 0) scale(1); } to { transform: translate(42px, 16px) scale(1.18); } }`,
      js: ""
    },
    {
      id: "noise-texture-background",
      name: "Noise Texture Background",
      description: "Procedural inline SVG feTurbulence film-grain overlay adding tactile analog depth to dark UI.",
      category: "backgrounds",
      tags: ["background", "noise", "grain", "svg"],
      technologies: ["HTML5", "CSS3", "SVG"],
      complexity: "Beginner",
      responsive: true,
      accessibility: "Zero external image requests; pure inline SVG filter",
      dependencies: "None",
      usage: "Layer at low opacity over dark surfaces to eliminate gradient banding.",
      html: `<div class="nv-noise">
  <svg aria-hidden="true"><filter id="nFilt"><feTurbulence type="fractalNoise" baseFrequency="0.82" numOctaves="3" stitchTiles="stitch"/></filter><rect width="100%" height="100%" filter="url(#nFilt)"/></svg>
  <span>Procedural Film Grain</span>
</div>`,
      css: `.nv-noise {
  position: relative; width: min(350px, 100%); height: 150px;
  border-radius: var(--nova-radius, 12px); overflow: hidden;
  background: radial-gradient(circle at 30% 30%, rgba(119,101,245,0.35), #15182d 70%);
  border: 1px solid rgba(185,166,255,0.2); display: grid; place-items: center; font-weight: 700;
}
.nv-noise svg { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0.22; mix-blend-mode: overlay; pointer-events: none; }
.nv-noise span { position: relative; z-index: 1; }`,
      js: ""
    },
    {
      id: "animated-mesh-gradient",
      name: "Animated Mesh Gradient",
      description: "Multi-point CSS radial mesh gradient orbiting smoothly through NOVA brand colors.",
      category: "backgrounds",
      tags: ["background", "mesh", "gradient", "css"],
      technologies: ["HTML5", "CSS3"],
      complexity: "Beginner",
      responsive: true,
      accessibility: "Dark scrim ensures WCAG AA foreground legibility",
      dependencies: "None",
      usage: "Use for showcase cards or launch hero sections.",
      html: `<div class="nv-mesh"><span>Organic Mesh Field</span></div>`,
      css: `.nv-mesh {
  width: min(350px, 100%); height: 150px; border-radius: var(--nova-radius, 12px);
  display: grid; place-items: center; font-weight: 700;
  border: 1px solid rgba(185,166,255,0.2);
  background-color: #111322;
  background-image:
    radial-gradient(at 18% 22%, rgba(119,101,245,0.55) 0, transparent 52%),
    radial-gradient(at 82% 28%, rgba(53,214,197,0.42) 0, transparent 48%),
    radial-gradient(at 52% 88%, rgba(242,166,107,0.3) 0, transparent 52%);
  background-size: 160% 160%;
  animation: nvMeshMove calc(8s / var(--nova-speed, 1)) ease-in-out infinite alternate;
}
@keyframes nvMeshMove { from { background-position: 0% 0%; } to { background-position: 100% 100%; } }`,
      js: ""
    },
    {
      id: "interactive-canvas-waves",
      name: "Interactive Canvas Waves",
      description: "Layered harmonic sine waves on HTML5 Canvas whose amplitude responds to cursor Y-height.",
      category: "backgrounds",
      tags: ["background", "waves", "canvas", "sine"],
      technologies: ["HTML5", "Canvas", "JavaScript"],
      complexity: "Intermediate",
      responsive: true,
      accessibility: "Canvas labeled; gracefully animates without pointer",
      dependencies: "None",
      featured: true,
      usage: "Move pointer vertically over the canvas to modulate wave amplitude.",
      html: `<canvas id="waveCv" width="350" height="155" aria-label="Interactive harmonic sine waves"></canvas>`,
      css: `#waveCv { width: min(350px, 100%); height: 155px; border-radius: var(--nova-radius, 12px); background: #0e1020; border: 1px solid rgba(185,166,255,0.2); }`,
      js: `const cv = document.getElementById('waveCv');
const ctx = cv.getContext('2d');
let phase = 0, amp = 22;
cv.addEventListener('pointermove', (e) => {
  const r = cv.getBoundingClientRect();
  amp = 8 + (1 - (e.clientY - r.top) / r.height) * 34;
});
function draw() {
  phase += 0.04;
  ctx.clearRect(0, 0, cv.width, cv.height);
  const cols = ['rgba(119,101,245,0.75)', 'rgba(53,214,197,0.75)', 'rgba(185,166,255,0.5)'];
  cols.forEach((col, idx) => {
    ctx.beginPath();
    ctx.strokeStyle = col;
    ctx.lineWidth = 2;
    for (let x = 0; x <= cv.width; x += 6) {
      const y = cv.height / 2 + Math.sin(x * 0.025 + phase + idx * 1.1) * (amp - idx * 4);
      if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
  });
  requestAnimationFrame(draw);
}
draw();`
    },
    {
      id: "holographic-background",
      name: "Holographic Background",
      description: "Prismatic metallic gradient plane shifting spectrum smoothly with subtle diagonal reflection.",
      category: "backgrounds",
      tags: ["background", "holographic", "prism", "css"],
      technologies: ["HTML5", "CSS3"],
      complexity: "Beginner",
      responsive: true,
      accessibility: "High contrast center badge over dark-tinted holographic surface",
      dependencies: "None",
      usage: "Great for creative showcase headers or badge surfaces.",
      html: `<div class="nv-holo-bg"><span>Prismatic Spectrum</span></div>`,
      css: `.nv-holo-bg {
  width: min(350px, 100%); height: 150px; border-radius: var(--nova-radius, 12px);
  display: grid; place-items: center; font-weight: 700; color: #F2F0FF;
  border: 1px solid rgba(185,166,255,0.28);
  background: linear-gradient(120deg, #1b1e3b, #4c3fb8, #1f5c6b, #7765F5, #2b2754);
  background-size: 320% 320%;
  animation: nvHoloShift calc(7s / var(--nova-speed, 1)) ease infinite;
}
@keyframes nvHoloShift { 0% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } 100% { background-position: 0% 50%; } }`,
      js: ""
    }
  ];

  // components/experiments/index.js
  var EXPERIMENT_COMPONENTS = [
    {
      id: "vector-flow-field",
      name: "Vector Flow Field",
      description: "Interactive directional vector grid whose arrows align smoothly toward your pointer.",
      category: "experiments",
      tags: ["canvas", "vectors", "experiment", "math"],
      technologies: ["HTML5", "Canvas", "JavaScript"],
      complexity: "Advanced",
      responsive: true,
      accessibility: "Canvas labeled for screen readers",
      dependencies: "None",
      featured: true,
      usage: "Move pointer over the vector lattice to bend the field lines in real time.",
      html: `<canvas id="vfCv" width="350" height="165" aria-label="Interactive vector flow field"></canvas>`,
      css: `#vfCv { width: min(350px, 100%); height: 165px; border-radius: var(--nova-radius, 12px); background: #0d1020; border: 1px solid rgba(185,166,255,0.22); }`,
      js: `const cv = document.getElementById('vfCv');
const ctx = cv.getContext('2d');
let mx = 175, my = 82;
cv.addEventListener('pointermove', (e) => {
  const r = cv.getBoundingClientRect();
  mx = (e.clientX - r.left) * (cv.width / r.width);
  my = (e.clientY - r.top) * (cv.height / r.height);
});
function draw() {
  ctx.clearRect(0, 0, cv.width, cv.height);
  for (let x = 20; x < cv.width; x += 26) {
    for (let y = 20; y < cv.height; y += 26) {
      const ang = Math.atan2(my - y, mx - x);
      const dist = Math.min(1, Math.hypot(mx - x, my - y) / 180);
      ctx.strokeStyle = dist < 0.45 ? '#35D6C5' : 'rgba(185,166,255,0.55)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(x - Math.cos(ang) * 7, y - Math.sin(ang) * 7);
      ctx.lineTo(x + Math.cos(ang) * 7, y + Math.sin(ang) * 7);
      ctx.stroke();
    }
  }
  requestAnimationFrame(draw);
}
draw();`
    },
    {
      id: "spring-physics-pendulum",
      name: "Spring Physics Pendulum",
      description: "Hooke-law damped spring node you can pull and release to observe harmonic oscillation.",
      category: "experiments",
      tags: ["physics", "spring", "canvas", "interactive"],
      technologies: ["HTML5", "Canvas", "JavaScript"],
      complexity: "Advanced",
      responsive: true,
      accessibility: "Supports mouse and touch drag inside canvas",
      dependencies: "None",
      usage: "Grab and fling the glowing bob to watch damped spring physics settle.",
      html: `<canvas id="spCv" width="350" height="165" aria-label="Interactive spring physics pendulum"></canvas>`,
      css: `#spCv { width: min(350px, 100%); height: 165px; border-radius: var(--nova-radius, 12px); background: #0d1020; border: 1px solid rgba(185,166,255,0.22); cursor: grab; touch-action: none; }`,
      js: `const cv = document.getElementById('spCv');
const ctx = cv.getContext('2d');
const ax = 175, ay = 24;
let x = 235, y = 105, vx = 0, vy = 0, drag = false;
cv.addEventListener('pointerdown', (e) => { drag = true; cv.setPointerCapture(e.pointerId); });
cv.addEventListener('pointermove', (e) => {
  if (!drag) return;
  const r = cv.getBoundingClientRect();
  x = (e.clientX - r.left) * (cv.width / r.width);
  y = (e.clientY - r.top) * (cv.height / r.height);
  vx = vy = 0;
});
cv.addEventListener('pointerup', () => { drag = false; });
function tick() {
  if (!drag) {
    vx = (vx + (ax - x) * 0.045) * 0.94;
    vy = (vy + (112 - y) * 0.045) * 0.94;
    x += vx; y += vy;
  }
  ctx.clearRect(0, 0, cv.width, cv.height);
  ctx.strokeStyle = 'rgba(185,166,255,0.6)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(x, y); ctx.stroke();
  ctx.fillStyle = '#35D6C5'; ctx.beginPath(); ctx.arc(ax, ay, 4, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#7765F5'; ctx.beginPath(); ctx.arc(x, y, 14, 0, Math.PI * 2); ctx.fill();
  requestAnimationFrame(tick);
}
tick();`
    },
    {
      id: "interactive-cellular-grid",
      name: "Interactive Cellular Grid",
      description: "Mini Conway Game of Life cellular automaton you can toggle, step, or randomize.",
      category: "experiments",
      tags: ["automaton", "grid", "experiment", "interactive"],
      technologies: ["HTML5", "CSS3", "JavaScript"],
      complexity: "Intermediate",
      responsive: true,
      accessibility: "Keyboard accessible Step and Randomize buttons",
      dependencies: "None",
      usage: "Click any cell to toggle it alive, or click Step / Randomize.",
      html: `<div class="nv-gol-wrap">
  <div class="nv-gol" id="golGrid"></div>
  <div class="nv-gol-bar">
    <button type="button" id="golStep">Step</button>
    <button type="button" id="golRand">Randomize</button>
  </div>
</div>`,
      css: `.nv-gol-wrap { display: flex; flex-direction: column; align-items: center; gap: 10px; }
.nv-gol { display: grid; grid-template-columns: repeat(10, 18px); gap: 3px; }
.nv-gol button { width: 18px; height: 18px; border: 0; border-radius: 3px; background: #1c213c; cursor: pointer; padding: 0; }
.nv-gol button.on { background: var(--nova-secondary, #35D6C5); }
.nv-gol-bar { display: flex; gap: 8px; }
.nv-gol-bar button { padding: 5px 12px; border-radius: 7px; border: 1px solid rgba(185,166,255,0.24); background: #171A2E; color: #F2F0FF; font-size: 0.76rem; cursor: pointer; }`,
      js: `const N = 10, rows = 6;
let cells = Array.from({ length: N * rows }, () => Math.random() > 0.68 ? 1 : 0);
const grid = document.getElementById('golGrid');
function render() {
  grid.innerHTML = cells.map((v, i) => '<button type="button" data-i="' + i + '" class="' + (v ? 'on' : '') + '" aria-label="Cell ' + i + '"></button>').join('');
}
function step() {
  cells = cells.map((v, i) => {
    const x = i % N, y = Math.floor(i / N);
    let n = 0;
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
      if (!dx && !dy) continue;
      const nx = x + dx, ny = y + dy;
      if (nx >= 0 && nx < N && ny >= 0 && ny < rows) n += cells[ny * N + nx];
    }
    return v ? (n === 2 || n === 3 ? 1 : 0) : (n === 3 ? 1 : 0);
  });
  render();
}
grid.addEventListener('click', (e) => { if (e.target.dataset.i !== undefined) { const i = Number(e.target.dataset.i); cells[i] = cells[i] ? 0 : 1; render(); } });
document.getElementById('golStep').addEventListener('click', step);
document.getElementById('golRand').addEventListener('click', () => { cells = cells.map(() => Math.random() > 0.68 ? 1 : 0); render(); });
render();`
    },
    {
      id: "webgl-shader-plasma",
      name: "WebGL Shader Plasma",
      description: "Native GLSL fragment shader generating fluid brand-tinted interference waves with Canvas 2D fallback.",
      category: "experiments",
      tags: ["webgl", "glsl", "shader", "experiment"],
      technologies: ["HTML5", "WebGL", "Canvas", "JavaScript"],
      complexity: "Advanced",
      responsive: true,
      accessibility: "Gracefully falls back to Canvas 2D if WebGL context is unavailable",
      dependencies: "None",
      usage: "Pure zero-library WebGL fragment shader running smoothly in a sandboxed frame.",
      html: `<canvas id="glCv" width="340" height="155" aria-label="Procedural WebGL shader plasma"></canvas>`,
      css: `#glCv { width: min(340px, 100%); height: 155px; border-radius: var(--nova-radius, 12px); border: 1px solid rgba(185,166,255,0.22); }`,
      js: `const cv = document.getElementById('glCv');
const gl = cv.getContext('webgl', { antialias: false, preserveDrawingBuffer: false });
if (gl) {
  const vs = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.0,1.0);}';
  const fs = 'precision mediump float;uniform float t;uniform vec2 r;void main(){vec2 uv=gl_FragCoord.xy/r;float v=sin(uv.x*6.0+t)+sin(uv.y*5.0-t*0.8)+sin((uv.x+uv.y)*5.0+t);v=v*0.16+0.5;vec3 c1=vec3(0.07,0.08,0.16);vec3 c2=vec3(0.47,0.40,0.96);vec3 c3=vec3(0.21,0.84,0.77);vec3 col=mix(c1,c2,smoothstep(0.15,0.65,v));col=mix(col,c3,smoothstep(0.6,0.98,v));gl_FragColor=vec4(col,1.0);}';
  const compile = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
  const prog = gl.createProgram();
  gl.attachShader(prog, compile(gl.VERTEX_SHADER, vs));
  gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, fs));
  gl.linkProgram(prog); gl.useProgram(prog);
  const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, 1,1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const ut = gl.getUniformLocation(prog, 't'); const ur = gl.getUniformLocation(prog, 'r');
  gl.uniform2f(ur, cv.width, cv.height);
  let start = performance.now();
  function frame(now) {
    gl.uniform1f(ut, (now - start) * 0.0012);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    setTimeout(() => requestAnimationFrame(frame), 34);
  }
  requestAnimationFrame(frame);
} else {
  const ctx = cv.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, cv.width, cv.height);
  g.addColorStop(0, '#111322'); g.addColorStop(0.5, '#7765F5'); g.addColorStop(1, '#35D6C5');
  ctx.fillStyle = g; ctx.fillRect(0, 0, cv.width, cv.height);
}`
    }
  ];

  // js/catalog.js
  var RAW_COMPONENTS = [
    ...BUTTON_COMPONENTS,
    ...FORM_COMPONENTS,
    ...CARD_COMPONENTS,
    ...NAVIGATION_COMPONENTS,
    ...ANIMATION_COMPONENTS,
    ...THREE_D_COMPONENTS,
    ...INTERACTION_COMPONENTS,
    ...LOADER_COMPONENTS,
    ...BACKGROUND_COMPONENTS,
    ...EXPERIMENT_COMPONENTS
  ];
  var CATEGORIES = categories_default;
  var COMPONENTS = RAW_COMPONENTS.map((comp, index) => ({
    ...comp,
    order: index + 1,
    responsive: comp.responsive !== false,
    dependencies: comp.dependencies || "None",
    customizable: true,
    sourceFiles: {
      html: `components/${comp.category}/${comp.id}/index.html`,
      css: `components/${comp.category}/${comp.id}/style.css`,
      js: `components/${comp.category}/${comp.id}/script.js`,
      metadata: `components/${comp.category}/${comp.id}/metadata.json`
    }
  }));
  var COMPONENT_MAP = new Map(COMPONENTS.map((c) => [c.id, c]));
  var CATEGORY_MAP = new Map(CATEGORIES.map((c) => [c.id, c]));
  function getAllComponents() {
    return COMPONENTS;
  }
  function getComponentById(id) {
    return COMPONENT_MAP.get(id) || null;
  }
  function getCategoryById(id) {
    return CATEGORY_MAP.get(id) || null;
  }
  function getComponentsByCategory(categoryId) {
    return COMPONENTS.filter((c) => c.category === categoryId);
  }
  function getFeaturedComponents(limit = 6) {
    const priorityIds = [
      "interactive-3d-cube",
      "gradient-button",
      "3d-tilt-card",
      "reptile-interactive-cursor",
      "glowing-flower-animation",
      "interactive-canvas-waves"
    ];
    const picked = [];
    const seen = /* @__PURE__ */ new Set();
    for (const id of priorityIds) {
      const item = COMPONENT_MAP.get(id);
      if (item && !seen.has(item.id)) {
        picked.push(item);
        seen.add(item.id);
      }
    }
    for (const comp of COMPONENTS) {
      if (picked.length >= limit) break;
      if (comp.featured && !seen.has(comp.id)) {
        picked.push(comp);
        seen.add(comp.id);
      }
    }
    return picked.slice(0, limit);
  }
  function getCategoryCounts() {
    const counts = {};
    for (const cat of CATEGORIES) {
      counts[cat.id] = 0;
    }
    for (const comp of COMPONENTS) {
      counts[comp.category] = (counts[comp.category] || 0) + 1;
    }
    return counts;
  }

  // js/router.js
  function parseRoute(rawHash) {
    const cleaned = String(rawHash || "").replace(/^#/, "").replace(/^\/+/, "").trim();
    if (!cleaned) {
      return { name: "dashboard", params: {}, path: "/" };
    }
    const [pathPart, queryPart] = cleaned.split("?");
    const segments = pathPart.split("/").filter(Boolean).map(decodeURIComponent);
    const query = Object.fromEntries(new URLSearchParams(queryPart || ""));
    const [head, second] = segments;
    if (head === "explore") {
      return { name: "explore", params: {}, query, path: "/explore" };
    }
    if (head === "category" && second) {
      return { name: "category", params: { slug: second }, query, path: `/category/${second}` };
    }
    if (head === "component" && second) {
      return { name: "component", params: { id: second }, query, path: `/component/${second}` };
    }
    if (head === "playground") {
      return { name: "playground", params: { id: second || null }, query, path: second ? `/playground/${second}` : "/playground" };
    }
    if (head === "favorites") {
      return { name: "favorites", params: {}, query, path: "/favorites" };
    }
    if (head === "recent") {
      return { name: "recent", params: {}, query, path: "/recent" };
    }
    if (head === "collections") {
      return { name: "collections", params: { id: second || null }, query, path: "/collections" };
    }
    if (head === "settings") {
      return { name: "settings", params: {}, query, path: "/settings" };
    }
    if (head === "about") {
      return { name: "about", params: {}, query, path: "/about" };
    }
    return { name: "not-found", params: { raw: cleaned }, query, path: `/${cleaned}` };
  }
  function navigate(path) {
    const normalized = path.startsWith("#") ? path : `#${path.startsWith("/") ? path : `/${path}`}`;
    if (window.location.hash === normalized) {
      window.dispatchEvent(new HashChangeEvent("hashchange"));
    } else {
      window.location.hash = normalized;
    }
  }
  function createRouter(onRoute) {
    const handle = () => {
      const route = parseRoute(window.location.hash);
      onRoute(route);
    };
    window.addEventListener("hashchange", handle);
    return {
      start: handle,
      destroy() {
        window.removeEventListener("hashchange", handle);
      }
    };
  }

  // js/storage.js
  var STORAGE_PREFIX = "nova_ui_v1:";
  var DEFAULT_SETTINGS = Object.freeze({
    reducedMotion: false,
    defaultPreviewBg: "midnight",
    codeWrap: false,
    sidebarCollapsed: false,
    autoRunPlayground: false
  });
  function getDefaultBackend() {
    try {
      if (typeof globalThis !== "undefined" && globalThis.localStorage) {
        return globalThis.localStorage;
      }
    } catch {
    }
    return null;
  }
  function createStorage(backend = getDefaultBackend()) {
    const memoryFallback = /* @__PURE__ */ new Map();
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
        }
      }
    }
    function getJSON(key, fallback, validator) {
      const raw = readRaw(key);
      if (raw === null || raw === void 0) {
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
      const raw = getJSON("settings", DEFAULT_SETTINGS, (v) => v && typeof v === "object" && !Array.isArray(v));
      const allowedBgs = /* @__PURE__ */ new Set(["midnight", "navy", "grid", "light"]);
      return {
        reducedMotion: Boolean(raw.reducedMotion),
        defaultPreviewBg: allowedBgs.has(raw.defaultPreviewBg) ? raw.defaultPreviewBg : DEFAULT_SETTINGS.defaultPreviewBg,
        codeWrap: Boolean(raw.codeWrap),
        sidebarCollapsed: Boolean(raw.sidebarCollapsed),
        autoRunPlayground: Boolean(raw.autoRunPlayground)
      };
    }
    function saveSettings(partial) {
      const next = { ...getSettings(), ...partial };
      setJSON("settings", next);
      return next;
    }
    function clearAll() {
      ["favorites", "recent", "collections", "settings"].forEach(removeRaw);
    }
    return {
      getJSON,
      setJSON,
      removeRaw,
      getSettings,
      saveSettings,
      clearAll
    };
  }
  var storage = createStorage();

  // js/favorites.js
  var MAX_RECENT = 24;
  function createFavoritesStore(store = storage) {
    function getFavorites() {
      const items = store.getJSON("favorites", [], (v) => Array.isArray(v));
      return items.filter((id) => typeof id === "string" && id.trim().length > 0);
    }
    function isFavorite(id) {
      return getFavorites().includes(id);
    }
    function toggleFavorite(id) {
      const current = getFavorites();
      const exists = current.includes(id);
      const next = exists ? current.filter((item) => item !== id) : [id, ...current];
      store.setJSON("favorites", next);
      return { favorited: !exists, favorites: next };
    }
    function removeFavorite(id) {
      const next = getFavorites().filter((item) => item !== id);
      store.setJSON("favorites", next);
      return next;
    }
    function getRecent() {
      const items = store.getJSON("recent", [], (v) => Array.isArray(v));
      return items.filter((id) => typeof id === "string" && id.trim().length > 0);
    }
    function recordView(id) {
      if (!id || typeof id !== "string") return getRecent();
      const current = getRecent().filter((item) => item !== id);
      const next = [id, ...current].slice(0, MAX_RECENT);
      store.setJSON("recent", next);
      return next;
    }
    function clearRecent() {
      store.setJSON("recent", []);
      return [];
    }
    return {
      getFavorites,
      isFavorite,
      toggleFavorite,
      removeFavorite,
      getRecent,
      recordView,
      clearRecent
    };
  }
  var favoritesStore = createFavoritesStore();

  // js/collections.js
  function isValidCollection(entry) {
    return entry && typeof entry === "object" && typeof entry.id === "string" && typeof entry.name === "string" && Array.isArray(entry.componentIds);
  }
  function createCollectionsStore(store = storage) {
    function getAll() {
      const list = store.getJSON("collections", [], (v) => Array.isArray(v));
      return list.filter(isValidCollection).map((c) => ({
        id: c.id,
        name: c.name.trim() || "Untitled Collection",
        createdAt: typeof c.createdAt === "string" ? c.createdAt : (/* @__PURE__ */ new Date()).toISOString(),
        componentIds: [...new Set(c.componentIds.filter((id) => typeof id === "string"))]
      }));
    }
    function save(list) {
      store.setJSON("collections", list);
      return list;
    }
    function createCollection(name) {
      const trimmed = String(name || "").trim();
      if (!trimmed) {
        return { error: "Collection name is required." };
      }
      if (trimmed.length > 60) {
        return { error: "Collection name must be 60 characters or fewer." };
      }
      const list = getAll();
      if (list.some((c) => c.name.toLowerCase() === trimmed.toLowerCase())) {
        return { error: "A collection with that name already exists." };
      }
      const item = {
        id: `col_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
        name: trimmed,
        createdAt: (/* @__PURE__ */ new Date()).toISOString(),
        componentIds: []
      };
      save([item, ...list]);
      return { collection: item };
    }
    function renameCollection(id, newName) {
      const trimmed = String(newName || "").trim();
      if (!trimmed) {
        return { error: "Collection name cannot be empty." };
      }
      if (trimmed.length > 60) {
        return { error: "Collection name must be 60 characters or fewer." };
      }
      const list = getAll();
      if (list.some((c) => c.id !== id && c.name.toLowerCase() === trimmed.toLowerCase())) {
        return { error: "Another collection already uses that name." };
      }
      let updated = null;
      const next = list.map((c) => {
        if (c.id === id) {
          updated = { ...c, name: trimmed };
          return updated;
        }
        return c;
      });
      if (!updated) return { error: "Collection not found." };
      save(next);
      return { collection: updated };
    }
    function deleteCollection(id) {
      const next = getAll().filter((c) => c.id !== id);
      save(next);
      return next;
    }
    function addComponent(collectionId, componentId) {
      const next = getAll().map((c) => {
        if (c.id !== collectionId) return c;
        if (c.componentIds.includes(componentId)) return c;
        return { ...c, componentIds: [...c.componentIds, componentId] };
      });
      save(next);
      return next.find((c) => c.id === collectionId) || null;
    }
    function removeComponent(collectionId, componentId) {
      const next = getAll().map((c) => {
        if (c.id !== collectionId) return c;
        return { ...c, componentIds: c.componentIds.filter((id) => id !== componentId) };
      });
      save(next);
      return next.find((c) => c.id === collectionId) || null;
    }
    function getCollectionsForComponent(componentId) {
      return getAll().filter((c) => c.componentIds.includes(componentId));
    }
    return {
      getAll,
      createCollection,
      renameCollection,
      deleteCollection,
      addComponent,
      removeComponent,
      getCollectionsForComponent
    };
  }
  var collectionsStore = createCollectionsStore();

  // js/preview-manager.js
  var DEFAULT_CUSTOMIZATION = Object.freeze({
    primaryColor: "#7765F5",
    secondaryColor: "#35D6C5",
    surfaceBg: "#171A2E",
    borderRadius: 12,
    width: 100,
    height: 100,
    shadowIntensity: 50,
    animSpeed: 1,
    animDirection: "normal",
    fontSize: 15
  });
  function buildCustomizationCss(custom = {}) {
    const merged = { ...DEFAULT_CUSTOMIZATION, ...custom };
    const shadowAlpha = Number(merged.shadowIntensity) / 100 * 0.65;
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
  function getBackgroundCss(bgMode = "midnight") {
    switch (bgMode) {
      case "light":
        return "background: #F4F5FB; color: #171A2E;";
      case "navy":
        return "background: #171A2E; color: #F2F0FF;";
      case "grid":
        return "background-color: #111322; background-image: linear-gradient(rgba(185,166,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(185,166,255,0.08) 1px, transparent 1px); background-size: 24px 24px; color: #F2F0FF;";
      case "midnight":
      default:
        return "background: #111322; color: #F2F0FF;";
    }
  }
  function composeCustomizedCss(rawCss, custom = null) {
    if (!custom) return rawCss || "";
    const varsBlock = buildCustomizationCss(custom);
    return `${varsBlock}

${rawCss || ""}`;
  }
  function buildPreviewDocument({
    html = "",
    css = "",
    js = "",
    bgMode = "midnight",
    custom = null,
    reducedMotion = false,
    compact = false,
    channelId = null,
    standalone = false
  }) {
    const customCss = custom ? buildCustomizationCss(custom) : buildCustomizationCss(DEFAULT_CUSTOMIZATION);
    const bgStyle = getBackgroundCss(bgMode);
    const safeJs = String(js || "").replace(/<\/script>/gi, "<\\/script>");
    const pad = compact ? "12px" : "24px";
    const errorBridgeScript = channelId ? `<script>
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
<\/script>` : "";
    const motionRule = reducedMotion ? "*, *::before, *::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; }" : "";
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
  overflow: ${compact ? "hidden" : "auto"};
}
.nova-stage {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}
${compact ? ".nova-stage { transform: scale(0.86); transform-origin: center; }" : ""}
${motionRule}
${css || ""}
</style>
${standalone ? "" : errorBridgeScript}
</head>
<body>
<div class="nova-stage">
${html || ""}
</div>
${safeJs ? `<script>
${safeJs}
<\/script>` : ""}
</body>
</html>`;
  }
  function validateJavaScriptSyntax(code) {
    const source = String(code || "").trim();
    if (!source) return { valid: true, error: null };
    try {
      new Function(source);
      return { valid: true, error: null };
    } catch (err) {
      return { valid: false, error: err && err.message ? err.message : "Syntax error in JavaScript" };
    }
  }
  function createCardPreviewObserver(getComponentById2, getSettings) {
    if (typeof IntersectionObserver === "undefined") {
      return { observe() {
      }, disconnect() {
      } };
    }
    const observer = new IntersectionObserver(
      (entries) => {
        const settings = getSettings();
        for (const entry of entries) {
          const stage = entry.target;
          const compId = stage.dataset.previewId;
          if (!compId) continue;
          if (entry.isIntersecting) {
            if (stage.dataset.loaded === "true") continue;
            const comp = getComponentById2(compId);
            if (!comp) continue;
            const iframe = document.createElement("iframe");
            iframe.className = "card-preview-frame";
            iframe.setAttribute("sandbox", "allow-scripts");
            iframe.setAttribute("loading", "lazy");
            iframe.setAttribute("title", `${comp.name} live preview`);
            iframe.srcdoc = buildPreviewDocument({
              html: comp.html,
              css: comp.css,
              js: comp.js,
              bgMode: settings.defaultPreviewBg || "midnight",
              reducedMotion: settings.reducedMotion,
              compact: true
            });
            stage.innerHTML = "";
            stage.appendChild(iframe);
            stage.dataset.loaded = "true";
          }
        }
      },
      { rootMargin: "140px 0px", threshold: 0.01 }
    );
    return {
      observe(element) {
        observer.observe(element);
      },
      disconnect() {
        observer.disconnect();
      }
    };
  }

  // js/code-viewer.js
  function escapeHtml(text) {
    return String(text || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function highlightLine(line, lang) {
    const escaped = escapeHtml(line);
    if (lang === "html") {
      if (escaped.trim().startsWith("&lt;!--")) {
        return `<span class="tok-comment">${escaped}</span>`;
      }
      return escaped.replace(/(&lt;\/?)([a-zA-Z0-9-]+)/g, '$1<span class="tok-tag">$2</span>').replace(/([a-zA-Z-:]+)=(&quot;[^&]*&quot;)/g, '<span class="tok-attr">$1</span>=<span class="tok-string">$2</span>');
    }
    if (lang === "css") {
      if (escaped.trim().startsWith("/*") || escaped.trim().startsWith("*")) {
        return `<span class="tok-comment">${escaped}</span>`;
      }
      return escaped.replace(/(--[a-zA-Z0-9-]+|[a-z-]+)(?=\s*:)/g, '<span class="tok-prop">$1</span>').replace(/(#[0-9a-fA-F]{3,8}\b|\b\d+(?:\.\d+)?(?:px|rem|em|%|deg|vh|vw|ms|s)?\b)/g, '<span class="tok-number">$1</span>').replace(/(@[a-z-]+)/g, '<span class="tok-keyword">$1</span>');
    }
    if (lang === "js") {
      if (escaped.trim().startsWith("//")) {
        return `<span class="tok-comment">${escaped}</span>`;
      }
      return escaped.replace(/(&#39;[^&#]*&#39;|'[^']*'|&quot;[^&]*&quot;|`[^`]*`)/g, '<span class="tok-string">$1</span>').replace(
        /\b(const|let|var|function|return|if|else|for|while|new|class|true|false|null|undefined|async|await|try|catch|document|window|Math)\b/g,
        '<span class="tok-keyword">$1</span>'
      ).replace(/\b(\d+(?:\.\d+)?)\b/g, '<span class="tok-number">$1</span>');
    }
    return escaped;
  }
  function renderHighlightedCodeTable(code, lang) {
    const raw = String(code || "").replace(/\r\n/g, "\n");
    const lines = raw ? raw.split("\n") : ["// No JavaScript required for this component"];
    const rows = lines.map(
      (line, idx) => `<tr><td class="code-line-num">${idx + 1}</td><td class="code-line-text">${highlightLine(line, lang) || " "}</td></tr>`
    ).join("");
    return `<table class="code-table" role="presentation"><tbody>${rows}</tbody></table>`;
  }
  async function copyToClipboard(text) {
    const value = String(text || "");
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(value);
        return true;
      }
    } catch {
    }
    try {
      const area = document.createElement("textarea");
      area.value = value;
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(area);
      return ok;
    } catch {
      return false;
    }
  }
  function triggerFileDownload(filename, content, mimeType = "text/plain;charset=utf-8") {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1e3);
  }
  function buildStandaloneBundle({ component, css, custom, bgMode = "midnight" }) {
    return buildPreviewDocument({
      html: component.html,
      css: css ?? component.css,
      js: component.js,
      custom,
      bgMode,
      standalone: true
    });
  }

  // js/search.js
  function normalizeQuery(query) {
    return String(query || "").trim().toLowerCase();
  }
  function scoreComponentMatch(component, query) {
    const q = normalizeQuery(query);
    if (!q) return 1;
    const tokens = q.split(/\s+/).filter(Boolean);
    const name = (component.name || "").toLowerCase();
    const desc = (component.description || "").toLowerCase();
    const category = (component.category || "").toLowerCase();
    const tags = (component.tags || []).map((t) => String(t).toLowerCase());
    const techs = (component.technologies || []).map((t) => String(t).toLowerCase());
    const id = (component.id || "").toLowerCase();
    let score = 0;
    for (const token of tokens) {
      let tokenMatched = false;
      if (name === token) {
        score += 120;
        tokenMatched = true;
      } else if (name.startsWith(token)) {
        score += 80;
        tokenMatched = true;
      } else if (name.includes(token)) {
        score += 55;
        tokenMatched = true;
      }
      if (id.includes(token)) {
        score += 30;
        tokenMatched = true;
      }
      if (tags.some((t) => t === token)) {
        score += 45;
        tokenMatched = true;
      } else if (tags.some((t) => t.includes(token))) {
        score += 28;
        tokenMatched = true;
      }
      if (techs.some((t) => t.includes(token))) {
        score += 30;
        tokenMatched = true;
      }
      if (category.includes(token)) {
        score += 22;
        tokenMatched = true;
      }
      if (desc.includes(token)) {
        score += 14;
        tokenMatched = true;
      }
      if (!tokenMatched) {
        return 0;
      }
    }
    return score;
  }
  function searchComponents(components, query) {
    const q = normalizeQuery(query);
    if (!q) return [...components];
    return components.map((component) => ({ component, score: scoreComponentMatch(component, q) })).filter((entry) => entry.score > 0).sort((a, b) => b.score - a.score || a.component.name.localeCompare(b.component.name)).map((entry) => entry.component);
  }

  // js/ui-helpers.js
  function showToast(message, variant = "default") {
    const root = document.getElementById("toast-root");
    if (!root) return;
    const el = document.createElement("div");
    el.className = `toast-item ${variant === "success" ? "is-success" : variant === "error" ? "is-error" : ""}`;
    el.setAttribute("role", "status");
    el.innerHTML = `<span>${escapeHtml(message)}</span><button type="button" class="icon-btn" aria-label="Dismiss notification">${icon("x", 15)}</button>`;
    const close = () => el.remove();
    el.querySelector("button").addEventListener("click", close);
    root.appendChild(el);
    setTimeout(close, 3400);
  }
  function closeModal() {
    const root = document.getElementById("modal-root");
    if (root) root.innerHTML = "";
  }
  function openModal({ title, bodyHtml, footerHtml = "", onMount }) {
    const root = document.getElementById("modal-root");
    if (!root) return;
    root.innerHTML = `
    <div class="modal-overlay" role="dialog" aria-modal="true" aria-labelledby="novaModalTitle">
      <div class="modal-panel">
        <div class="modal-header">
          <h2 id="novaModalTitle" class="section-title">${escapeHtml(title)}</h2>
          <button type="button" class="icon-btn" data-modal-close aria-label="Close dialog">${icon("x", 18)}</button>
        </div>
        <div class="modal-body">${bodyHtml}</div>
        ${footerHtml ? `<div class="modal-footer">${footerHtml}</div>` : ""}
      </div>
    </div>
  `;
    const overlay = root.querySelector(".modal-overlay");
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay || e.target.closest("[data-modal-close]")) {
        closeModal();
      }
    });
    if (onMount) onMount(root);
  }
  function openAddToCollectionModal(component, onUpdated) {
    const renderModal = () => {
      const collections = collectionsStore.getAll();
      const listHtml = collections.length ? collections.map((col) => {
        const has = col.componentIds.includes(component.id);
        return `
              <div class="setting-row">
                <div class="setting-copy">
                  <span class="setting-label">${escapeHtml(col.name)}</span>
                  <span class="setting-help tabular">${col.componentIds.length} component${col.componentIds.length === 1 ? "" : "s"}</span>
                </div>
                <button type="button" class="btn btn-sm ${has ? "btn-secondary" : "btn-primary"}" data-toggle-col="${escapeHtml(col.id)}">
                  ${has ? "Remove" : "Add"}
                </button>
              </div>
            `;
      }).join("") : `<p class="body-copy">You do not have any collections yet. Create one below to organize components.</p>`;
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
          root.querySelectorAll("[data-toggle-col]").forEach((btn) => {
            btn.addEventListener("click", () => {
              const colId = btn.dataset.toggleCol;
              const col = collectionsStore.getAll().find((c) => c.id === colId);
              if (!col) return;
              if (col.componentIds.includes(component.id)) {
                collectionsStore.removeComponent(colId, component.id);
                showToast(`Removed from ${col.name}`);
              } else {
                collectionsStore.addComponent(colId, component.id);
                showToast(`Added to ${col.name}`, "success");
              }
              if (onUpdated) onUpdated();
              renderModal();
            });
          });
          const form = root.querySelector("#quickCreateColForm");
          form.addEventListener("submit", (e) => {
            e.preventDefault();
            const input = root.querySelector("#quickColName");
            const err = root.querySelector("#quickColErr");
            const res = collectionsStore.createCollection(input.value);
            if (res.error) {
              err.textContent = res.error;
              return;
            }
            collectionsStore.addComponent(res.collection.id, component.id);
            showToast(`Created "${res.collection.name}" and added component`, "success");
            if (onUpdated) onUpdated();
            renderModal();
          });
        }
      });
    };
    renderModal();
  }
  function openGlobalSearchModal() {
    const all = getAllComponents();
    openModal({
      title: "Quick Search",
      bodyHtml: `
      <div class="search-input-wrap" style="width:100%;">
        ${icon("search", 16)}
        <input id="globalSearchInput" type="search" class="field-input" placeholder="Search 100+ components by name, tag, or tech..." aria-label="Search components" autocomplete="off" />
      </div>
      <div id="globalSearchResults" class="cmd-results" role="listbox" aria-label="Matching components"></div>
    `,
      onMount(root) {
        const input = root.querySelector("#globalSearchInput");
        const resultsEl = root.querySelector("#globalSearchResults");
        const render = (q) => {
          const matches = searchComponents(all, q).slice(0, 12);
          if (!matches.length) {
            resultsEl.innerHTML = `<p class="body-copy" style="padding:16px 4px;text-align:center;">No components match "${escapeHtml(q)}".</p>`;
            return;
          }
          resultsEl.innerHTML = matches.map((c) => {
            const cat = getCategoryById(c.category);
            return `
              <button type="button" class="cmd-item" data-go-comp="${escapeHtml(c.id)}">
                <div style="min-width:0;">
                  <div style="font-weight:600;color:var(--text-primary);font-size:0.9rem;">${escapeHtml(c.name)}</div>
                  <div class="meta-line">
                    <span>${escapeHtml(cat ? cat.name : c.category)}</span>
                    <span class="meta-sep">\xB7</span>
                    <span>${escapeHtml(c.complexity)}</span>
                  </div>
                </div>
                <span class="mono" style="font-size:0.74rem;color:var(--accent-cyan);">Inspect</span>
              </button>
            `;
          }).join("");
        };
        render("");
        input.focus();
        input.addEventListener("input", () => render(input.value));
        resultsEl.addEventListener("click", (e) => {
          const item = e.target.closest("[data-go-comp]");
          if (!item) return;
          closeModal();
          navigate(`/component/${item.dataset.goComp}`);
        });
      }
    });
  }
  function renderComponentCard(comp) {
    const isFav = favoritesStore.isFavorite(comp.id);
    const cat = getCategoryById(comp.category);
    const techs = (comp.technologies || []).slice(0, 3).join(" / ");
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
          <span class="meta-sep" aria-hidden="true">\xB7</span>
          <span>${escapeHtml(comp.complexity)}</span>
          <span class="meta-sep" aria-hidden="true">\xB7</span>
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
              class="icon-btn ${isFav ? "is-active" : ""}"
              data-fav-toggle="${escapeHtml(comp.id)}"
              aria-label="${isFav ? `Remove ${escapeHtml(comp.name)} from favorites` : `Add ${escapeHtml(comp.name)} to favorites`}"
              aria-pressed="${isFav}"
            >
              ${icon(isFav ? "heart-filled" : "heart", 16)}
            </button>
            <button
              type="button"
              class="icon-btn"
              data-col-add="${escapeHtml(comp.id)}"
              aria-label="Add ${escapeHtml(comp.name)} to collection"
            >
              ${icon("folder", 16)}
            </button>
          </div>
        </div>
      </div>
    </article>
  `;
  }
  function bindCardGridInteractions(container, getComponentById2, onStateChange) {
    container.addEventListener("click", (e) => {
      const favBtn = e.target.closest("[data-fav-toggle]");
      if (favBtn) {
        const id = favBtn.dataset.favToggle;
        const comp = getComponentById2(id);
        const { favorited } = favoritesStore.toggleFavorite(id);
        favBtn.classList.toggle("is-active", favorited);
        favBtn.setAttribute("aria-pressed", String(favorited));
        favBtn.innerHTML = icon(favorited ? "heart-filled" : "heart", 16);
        if (comp) {
          favBtn.setAttribute(
            "aria-label",
            favorited ? `Remove ${comp.name} from favorites` : `Add ${comp.name} to favorites`
          );
          showToast(favorited ? `Saved "${comp.name}" to Favorites` : `Removed "${comp.name}" from Favorites`, favorited ? "success" : "default");
        }
        if (onStateChange) onStateChange("favorites");
        return;
      }
      const colBtn = e.target.closest("[data-col-add]");
      if (colBtn) {
        const comp = getComponentById2(colBtn.dataset.colAdd);
        if (comp) {
          openAddToCollectionModal(comp, () => {
            if (onStateChange) onStateChange("collections");
          });
        }
      }
    });
  }

  // js/filters.js
  function filterAndSortComponents(components, options = {}) {
    const {
      query = "",
      category = "all",
      technology = "all",
      tag = "all",
      complexity = "all",
      sort = "newest",
      favorites = []
    } = options;
    let list = query ? searchComponents(components, query) : [...components];
    if (category && category !== "all") {
      list = list.filter((c) => c.category === category);
    }
    if (technology && technology !== "all") {
      const target = technology.toLowerCase();
      list = list.filter((c) => (c.technologies || []).some((t) => t.toLowerCase() === target));
    }
    if (tag && tag !== "all") {
      const target = tag.toLowerCase();
      list = list.filter((c) => (c.tags || []).some((t) => t.toLowerCase() === target));
    }
    if (complexity && complexity !== "all") {
      const target = complexity.toLowerCase();
      list = list.filter((c) => (c.complexity || "").toLowerCase() === target);
    }
    const favSet = new Set(favorites);
    if (sort === "alpha") {
      list.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sort === "favorites") {
      list.sort((a, b) => {
        const af = favSet.has(a.id) ? 1 : 0;
        const bf = favSet.has(b.id) ? 1 : 0;
        if (af !== bf) return bf - af;
        return a.name.localeCompare(b.name);
      });
    } else if (sort === "featured") {
      list.sort((a, b) => {
        const af = a.featured ? 1 : 0;
        const bf = b.featured ? 1 : 0;
        if (af !== bf) return bf - af;
        return (b.order || 0) - (a.order || 0);
      });
    } else {
      if (!query) {
        list.sort((a, b) => (b.order || 0) - (a.order || 0));
      }
    }
    return list;
  }
  function extractFacetOptions(components) {
    const techSet = /* @__PURE__ */ new Set();
    const tagCounts = /* @__PURE__ */ new Map();
    const complexities = ["Beginner", "Intermediate", "Advanced"];
    for (const c of components) {
      for (const t of c.technologies || []) techSet.add(t);
      for (const tag of c.tags || []) {
        tagCounts.set(tag, (tagCounts.get(tag) || 0) + 1);
      }
    }
    const topTags = [...tagCounts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, 32).map(([tag]) => tag);
    return {
      technologies: [...techSet].sort((a, b) => a.localeCompare(b)),
      tags: topTags,
      complexities
    };
  }

  // js/workspace-views.js
  function renderDashboardView(container, observePreviews2, onStateChange) {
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
          <a class="btn btn-primary" href="#/explore">${icon("compass", 16)} Explore All Components</a>
          <a class="btn btn-secondary" href="#/playground">${icon("terminal", 16)} Open Playground</a>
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
        ${featured.map(renderComponentCard).join("")}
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
    ).join("")}
      </div>
    </section>

    ${recentComps.length ? `
      <section class="section-block">
        <div class="section-header">
          <h2 class="section-title">Recently Viewed</h2>
          <a class="section-link" href="#/recent">See history &rarr;</a>
        </div>
        <div class="component-grid" id="dashRecentGrid">
          ${recentComps.map(renderComponentCard).join("")}
        </div>
      </section>
    ` : ""}
  `;
    bindCardGridInteractions(container, getComponentById, onStateChange);
    observePreviews2(container);
  }
  function renderCatalogBrowserView(container, { fixedCategory = null, title, description }, observePreviews2, onStateChange) {
    const all = fixedCategory ? getComponentsByCategory(fixedCategory) : getAllComponents();
    const facets = extractFacetOptions(all);
    const filterState = {
      query: "",
      category: fixedCategory || "all",
      technology: "all",
      tag: "all",
      complexity: "all",
      sort: "featured"
    };
    container.innerHTML = `
    <div class="page-header">
      <div class="page-header-copy">
        <h1 class="page-title">${escapeHtml(title)}</h1>
        <p class="lead-copy">${escapeHtml(description)}</p>
      </div>
      <div class="page-header-actions">
        <a class="btn btn-secondary" href="#/playground">${icon("terminal", 15)} Open Playground</a>
      </div>
    </div>

    <div class="filter-bar" role="search" aria-label="Filter components">
      <div class="search-input-wrap">
        ${icon("search", 16)}
        <input id="catSearch" type="search" class="field-input" placeholder="Search by name, tag, technology, or description..." aria-label="Search components" />
      </div>
      ${fixedCategory ? "" : `
        <div class="filter-select-wrap">
          <label class="sr-only" for="fCat">Category</label>
          <select id="fCat" class="field-select">
            <option value="all">All Categories</option>
            ${CATEGORIES.map((c) => `<option value="${escapeHtml(c.id)}">${escapeHtml(c.name)}</option>`).join("")}
          </select>
        </div>
      `}
      <div class="filter-select-wrap">
        <label class="sr-only" for="fTech">Technology</label>
        <select id="fTech" class="field-select">
          <option value="all">All Tech</option>
          ${facets.technologies.map((t) => `<option value="${escapeHtml(t)}">${escapeHtml(t)}</option>`).join("")}
        </select>
      </div>
      <div class="filter-select-wrap">
        <label class="sr-only" for="fComp">Complexity</label>
        <select id="fComp" class="field-select">
          <option value="all">All Levels</option>
          ${facets.complexities.map((c) => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join("")}
        </select>
      </div>
      <div class="filter-select-wrap">
        <label class="sr-only" for="fTag">Tag</label>
        <select id="fTag" class="field-select">
          <option value="all">All Tags</option>
          ${facets.tags.map((t) => `<option value="${escapeHtml(t)}">#${escapeHtml(t)}</option>`).join("")}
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
    const searchInput = container.querySelector("#catSearch");
    const catSel = container.querySelector("#fCat");
    const techSel = container.querySelector("#fTech");
    const compSel = container.querySelector("#fComp");
    const tagSel = container.querySelector("#fTag");
    const sortSel = container.querySelector("#fSort");
    const countEl = container.querySelector("#resultsCount");
    const clearBtn = container.querySelector("#clearFiltersBtn");
    const gridWrap = container.querySelector("#catalogGridWrap");
    function renderResults() {
      const filtered = filterAndSortComponents(all, {
        ...filterState,
        category: fixedCategory ? "all" : filterState.category,
        favorites: favoritesStore.getFavorites()
      });
      const hasFilters = Boolean(filterState.query) || !fixedCategory && filterState.category !== "all" || filterState.technology !== "all" || filterState.tag !== "all" || filterState.complexity !== "all";
      clearBtn.hidden = !hasFilters;
      countEl.textContent = `Showing ${filtered.length} of ${all.length} component${all.length === 1 ? "" : "s"}`;
      if (!filtered.length) {
        gridWrap.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon">${icon("search", 22)}</div>
          <h2 class="section-title">No matching components</h2>
          <p>Try broadening your search terms or clearing active technology and complexity filters.</p>
          <button type="button" id="emptyResetBtn" class="btn btn-primary">Reset All Filters</button>
        </div>
      `;
        gridWrap.querySelector("#emptyResetBtn").addEventListener("click", resetAll);
        return;
      }
      gridWrap.innerHTML = `<div class="component-grid">${filtered.map(renderComponentCard).join("")}</div>`;
      observePreviews2(gridWrap);
    }
    function resetAll() {
      filterState.query = "";
      filterState.category = fixedCategory || "all";
      filterState.technology = "all";
      filterState.tag = "all";
      filterState.complexity = "all";
      searchInput.value = "";
      if (catSel) catSel.value = "all";
      techSel.value = "all";
      compSel.value = "all";
      tagSel.value = "all";
      renderResults();
    }
    searchInput.addEventListener("input", () => {
      filterState.query = searchInput.value;
      renderResults();
    });
    if (catSel) {
      catSel.addEventListener("change", () => {
        filterState.category = catSel.value;
        renderResults();
      });
    }
    techSel.addEventListener("change", () => {
      filterState.technology = techSel.value;
      renderResults();
    });
    compSel.addEventListener("change", () => {
      filterState.complexity = compSel.value;
      renderResults();
    });
    tagSel.addEventListener("change", () => {
      filterState.tag = tagSel.value;
      renderResults();
    });
    sortSel.addEventListener("change", () => {
      filterState.sort = sortSel.value;
      renderResults();
    });
    clearBtn.addEventListener("click", resetAll);
    bindCardGridInteractions(gridWrap, getComponentById, (reason) => {
      if (onStateChange) onStateChange(reason);
      if (filterState.sort === "favorites") renderResults();
    });
    renderResults();
  }
  function renderFavoritesView(container, observePreviews2, onStateChange) {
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
      ${comps.length ? `<div class="component-grid" id="favGrid">${comps.map(renderComponentCard).join("")}</div>` : `
            <div class="empty-state">
              <div class="empty-state-icon">${icon("heart", 22)}</div>
              <h2 class="section-title">No favorites saved yet</h2>
              <p>Click the heart icon on any component card or detail page to keep your go-to patterns right here.</p>
              <a class="btn btn-primary" href="#/explore">Explore Components</a>
            </div>
          `}
    `;
      if (comps.length) {
        bindCardGridInteractions(container.querySelector("#favGrid"), getComponentById, (reason) => {
          if (onStateChange) onStateChange(reason);
          if (reason === "favorites") render();
        });
        observePreviews2(container);
      }
    };
    render();
  }
  function renderRecentView(container, observePreviews2, onStateChange) {
    const render = () => {
      const comps = favoritesStore.getRecent().map(getComponentById).filter(Boolean);
      container.innerHTML = `
      <div class="page-header">
        <div class="page-header-copy">
          <h1 class="page-title">Recently Viewed</h1>
          <p class="lead-copy">Your recent component inspection history stored locally in this browser.</p>
        </div>
        <div class="page-header-actions">
          ${comps.length ? `<button type="button" id="clearRecentBtn" class="btn btn-secondary">${icon("trash", 15)} Clear History</button>` : ""}
        </div>
      </div>
      ${comps.length ? `<div class="component-grid" id="recentGrid">${comps.map(renderComponentCard).join("")}</div>` : `
            <div class="empty-state">
              <div class="empty-state-icon">${icon("clock", 22)}</div>
              <h2 class="section-title">No recently viewed components</h2>
              <p>Open any component detail page to inspect its live preview and source code, and it will appear here automatically.</p>
              <a class="btn btn-primary" href="#/explore">Explore Components</a>
            </div>
          `}
    `;
      const clearBtn = container.querySelector("#clearRecentBtn");
      if (clearBtn) {
        clearBtn.addEventListener("click", () => {
          favoritesStore.clearRecent();
          showToast("Cleared recently viewed history");
          if (onStateChange) onStateChange("recent");
          render();
        });
      }
      if (comps.length) {
        bindCardGridInteractions(container.querySelector("#recentGrid"), getComponentById, onStateChange);
        observePreviews2(container);
      }
    };
    render();
  }
  function renderCollectionsView(container, observePreviews2, onStateChange) {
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
          <button type="button" id="newColBtn" class="btn btn-primary">${icon("plus", 15)} New Collection</button>
        </div>
      </div>

      ${!list.length ? `
            <div class="empty-state">
              <div class="empty-state-icon">${icon("folder", 22)}</div>
              <h2 class="section-title">Create your first collection</h2>
              <p>Organize buttons, forms, 3D scenes, and backgrounds into dedicated kits for client websites or experiments.</p>
              <button type="button" id="emptyNewColBtn" class="btn btn-primary">${icon("plus", 15)} Create Collection</button>
            </div>
          ` : `
            <div class="collections-layout">
              <aside class="collections-sidebar" aria-label="Your collections">
                <div class="meta-line" style="padding:0 6px;">${list.length} collection${list.length === 1 ? "" : "s"}</div>
                ${list.map(
        (c) => `
                  <button type="button" class="collection-row ${c.id === active.id ? "is-active" : ""}" data-select-col="${escapeHtml(c.id)}">
                    <span class="truncate" style="font-weight:600;font-size:0.9rem;">${escapeHtml(c.name)}</span>
                    <span class="mono" style="font-size:0.75rem;color:var(--text-muted);">${c.componentIds.length}</span>
                  </button>
                `
      ).join("")}
              </aside>

              <section aria-label="Selected collection contents">
                <div class="collection-detail-header">
                  <div>
                    <h2 class="section-title">${escapeHtml(active.name)}</h2>
                    <div class="meta-line tabular">${activeComps.length} component${activeComps.length === 1 ? "" : "s"}</div>
                  </div>
                  <div class="page-header-actions">
                    <button type="button" id="renameColBtn" class="btn btn-secondary btn-sm">${icon("edit", 14)} Rename</button>
                    <button type="button" id="deleteColBtn" class="btn btn-danger btn-sm">${icon("trash", 14)} Delete</button>
                  </div>
                </div>
                ${activeComps.length ? `<div class="component-grid" id="colCompGrid">
                        ${activeComps.map(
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
      ).join("")}
                      </div>` : `
                      <div class="empty-state">
                        <div class="empty-state-icon">${icon("bookmark", 22)}</div>
                        <h3 class="section-title">This collection is empty</h3>
                        <p>Browse the component catalog and click the folder icon on any component to add it to "${escapeHtml(active.name)}".</p>
                        <a class="btn btn-primary" href="#/explore">Browse Components</a>
                      </div>
                    `}
              </section>
            </div>
          `}
    `;
      const promptCreate = () => {
        openModal({
          title: "Create Collection",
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
            const inp = root.querySelector("#colNameInp");
            const err = root.querySelector("#colNameErr");
            inp.focus();
            root.querySelector("#createColForm").addEventListener("submit", (e) => {
              e.preventDefault();
              const res = collectionsStore.createCollection(inp.value);
              if (res.error) {
                err.textContent = res.error;
                return;
              }
              selectedColId = res.collection.id;
              closeModal();
              showToast(`Created collection "${res.collection.name}"`, "success");
              if (onStateChange) onStateChange("collections");
              render();
            });
          }
        });
      };
      const newBtn = container.querySelector("#newColBtn");
      const emptyNewBtn = container.querySelector("#emptyNewColBtn");
      if (newBtn) newBtn.addEventListener("click", promptCreate);
      if (emptyNewBtn) emptyNewBtn.addEventListener("click", promptCreate);
      container.querySelectorAll("[data-select-col]").forEach((btn) => {
        btn.addEventListener("click", () => {
          selectedColId = btn.dataset.selectCol;
          render();
        });
      });
      const renameBtn = container.querySelector("#renameColBtn");
      if (renameBtn && active) {
        renameBtn.addEventListener("click", () => {
          openModal({
            title: "Rename Collection",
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
              const inp = root.querySelector("#renInp");
              const err = root.querySelector("#renErr");
              inp.focus();
              inp.select();
              root.querySelector("#renameColForm").addEventListener("submit", (e) => {
                e.preventDefault();
                const res = collectionsStore.renameCollection(active.id, inp.value);
                if (res.error) {
                  err.textContent = res.error;
                  return;
                }
                closeModal();
                showToast(`Renamed to "${res.collection.name}"`, "success");
                if (onStateChange) onStateChange("collections");
                render();
              });
            }
          });
        });
      }
      const delBtn = container.querySelector("#deleteColBtn");
      if (delBtn && active) {
        delBtn.addEventListener("click", () => {
          collectionsStore.deleteCollection(active.id);
          showToast(`Deleted collection "${active.name}"`);
          if (onStateChange) onStateChange("collections");
          render();
        });
      }
      container.querySelectorAll("[data-remove-from-col]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (!active) return;
          collectionsStore.removeComponent(active.id, btn.dataset.removeFromCol);
          showToast(`Removed component from "${active.name}"`);
          if (onStateChange) onStateChange("collections");
          render();
        });
      });
      const grid = container.querySelector("#colCompGrid");
      if (grid) {
        bindCardGridInteractions(grid, getComponentById, onStateChange);
        observePreviews2(grid);
      }
    };
    render();
  }
  function renderSettingsView(container, onSettingsUpdated) {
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
            <option value="midnight" ${settings.defaultPreviewBg === "midnight" ? "selected" : ""}>Midnight</option>
            <option value="navy" ${settings.defaultPreviewBg === "navy" ? "selected" : ""}>Deep Navy</option>
            <option value="grid" ${settings.defaultPreviewBg === "grid" ? "selected" : ""}>Blueprint Grid</option>
            <option value="light" ${settings.defaultPreviewBg === "light" ? "selected" : ""}>Light</option>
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
      el.addEventListener("click", () => {
        const next = el.getAttribute("aria-checked") !== "true";
        el.setAttribute("aria-checked", String(next));
        const updated = storage.saveSettings({ [key]: next });
        if (onSettingsUpdated) onSettingsUpdated(updated);
        showToast("Preference saved", "success");
      });
    }
    wireSwitch("setReduced", "reducedMotion");
    wireSwitch("setWrap", "codeWrap");
    wireSwitch("setAutoRun", "autoRunPlayground");
    container.querySelector("#setBg").addEventListener("change", (e) => {
      const updated = storage.saveSettings({ defaultPreviewBg: e.target.value });
      if (onSettingsUpdated) onSettingsUpdated(updated);
      showToast("Default preview background updated", "success");
    });
    container.querySelector("#resetStorageBtn").addEventListener("click", () => {
      storage.clearAll();
      if (onSettingsUpdated) onSettingsUpdated(storage.getSettings(), true);
      showToast("Local workspace data cleared");
      renderSettingsView(container, onSettingsUpdated);
    });
  }
  function renderAboutView(container) {
    const all = getAllComponents();
    const palette = [
      { name: "Midnight", hex: "#111322", role: "Primary dark canvas" },
      { name: "Deep Navy", hex: "#171A2E", role: "Structural surfaces & sidebar" },
      { name: "Electric Violet", hex: "#7765F5", role: "Primary actions & accents" },
      { name: "Soft Lavender", hex: "#B9A6FF", role: "Secondary accent & highlights" },
      { name: "Electric Cyan", hex: "#35D6C5", role: "Selected interactive states" },
      { name: "Cloud White", hex: "#F2F0FF", role: "High-contrast primary text" },
      { name: "Warm Amber", hex: "#F2A66B", role: "Occasional highlights & warnings" }
    ];
    container.innerHTML = `
    <div class="page-header">
      <div class="page-header-copy">
        <h1 class="page-title">About NOVA UI</h1>
        <p class="lead-copy">
          The Frontend Experience Library \u2014 an independent, static-ready component library and interactive coding
          playground hosted at <a href="https://novaui.fatemeh-khalesinejad.ir/" style="color:var(--accent-cyan);text-decoration:underline;">novaui.fatemeh-khalesinejad.ir</a>
          for <a href="https://fatemeh-khalesinejad.ir/" target="_blank" rel="noopener noreferrer" style="color:var(--accent-lavender);text-decoration:underline;">fatemeh-khalesinejad.ir</a>.
        </p>
      </div>
    </div>

    <section class="section-block">
      <div class="about-grid">
        <article class="panel-surface">
          <h2 class="section-title">Pure Native Stack</h2>
          <p class="body-copy">
            Built strictly with semantic HTML5, modular CSS3 custom properties, Vanilla ES6+ JavaScript modules,
            SVG filters, HTML5 Canvas, native CSS 3D transforms, and WebGL \u2014 zero framework runtime or external API lock-in.
          </p>
        </article>
        <article class="panel-surface">
          <h2 class="section-title">Sandboxed Execution</h2>
          <p class="body-copy">
            Every live preview and playground experiment runs inside an isolated sandboxed iframe using srcdoc,
            ensuring component styles and scripts never leak into the NOVA UI workspace shell.
          </p>
        </article>
        <article class="panel-surface">
          <h2 class="section-title">Scalable Catalog</h2>
          <p class="body-copy">
            Currently shipping ${all.length} fully working components across ${CATEGORIES.length} categories. Adding a
            new component entry automatically registers it across Search, Filters, Detail Views, and Playground.
          </p>
        </article>
      </div>
    </section>

    <section class="section-block">
      <div class="section-header">
        <h2 class="section-title">Brand Color System</h2>
      </div>
      <div class="palette-swatches">
        ${palette.map(
      (p) => `
          <div class="swatch-card">
            <div class="swatch-color" style="background:${p.hex};"></div>
            <div class="swatch-info">
              <strong style="font-size:0.86rem;">${p.name}</strong>
              <span class="mono" style="font-size:0.76rem;color:var(--accent-cyan);">${p.hex}</span>
              <span style="font-size:0.74rem;color:var(--text-muted);">${p.role}</span>
            </div>
          </div>
        `
    ).join("")}
      </div>
    </section>
  `;
  }

  // js/detail-view.js
  function renderComponentDetailView(container, component, onGlobalStateChange) {
    favoritesStore.recordView(component.id);
    if (onGlobalStateChange) onGlobalStateChange("recent");
    const settings = storage.getSettings();
    const category = getCategoryById(component.category);
    const state = {
      viewport: "desktop",
      bgMode: settings.defaultPreviewBg || "midnight",
      fullscreen: false,
      codeTab: "html",
      custom: { ...DEFAULT_CUSTOMIZATION },
      customized: false
    };
    const isFav = favoritesStore.isFavorite(component.id);
    container.innerHTML = `
    <div class="page-header">
      <div class="page-header-copy">
        <div class="meta-line">
          <span>${escapeHtml(category ? category.name : component.category)}</span>
          <span class="meta-sep">\xB7</span>
          <span>${escapeHtml(component.complexity)}</span>
          <span class="meta-sep">\xB7</span>
          <span>${escapeHtml((component.technologies || []).join(" / "))}</span>
        </div>
        <h1 class="page-title">${escapeHtml(component.name)}</h1>
        <p class="lead-copy">${escapeHtml(component.description)}</p>
      </div>
      <div class="page-header-actions">
        <button type="button" id="detailFavBtn" class="btn btn-secondary" aria-pressed="${isFav}">
          ${icon(isFav ? "heart-filled" : "heart", 16)}
          <span>${isFav ? "Favorited" : "Favorite"}</span>
        </button>
        <button type="button" id="detailColBtn" class="btn btn-secondary">
          ${icon("folder", 16)}
          <span>Add to Collection</span>
        </button>
        <a class="btn btn-primary" href="#/playground/${escapeHtml(component.id)}">
          ${icon("terminal", 16)}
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
                <button type="button" class="segmented-btn is-active" data-vp="desktop">${icon("monitor", 14)} Desktop</button>
                <button type="button" class="segmented-btn" data-vp="tablet">${icon("tablet", 14)} Tablet</button>
                <button type="button" class="segmented-btn" data-vp="mobile">${icon("smartphone", 14)} Mobile</button>
              </div>
              <div class="segmented" role="group" aria-label="Preview background">
                <button type="button" class="segmented-btn ${state.bgMode === "midnight" ? "is-active" : ""}" data-bg="midnight">Midnight</button>
                <button type="button" class="segmented-btn ${state.bgMode === "navy" ? "is-active" : ""}" data-bg="navy">Navy</button>
                <button type="button" class="segmented-btn ${state.bgMode === "grid" ? "is-active" : ""}" data-bg="grid">Grid</button>
                <button type="button" class="segmented-btn ${state.bgMode === "light" ? "is-active" : ""}" data-bg="light">Light</button>
              </div>
            </div>
            <div class="preview-toolbar-group">
              <button type="button" id="detailResetPreview" class="btn btn-ghost btn-sm" title="Reset live preview">
                ${icon("refresh", 14)} Reset
              </button>
              <button type="button" id="detailFullscreenBtn" class="btn btn-ghost btn-sm" aria-pressed="false">
                ${icon("maximize", 14)} Fullscreen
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
              <button type="button" id="copyCurrentBtn" class="btn btn-secondary btn-sm">${icon("copy", 14)} Copy HTML</button>
              <button type="button" id="copyAllBtn" class="btn btn-secondary btn-sm">${icon("code", 14)} Copy All</button>
              <button type="button" id="downloadSrcBtn" class="btn btn-primary btn-sm">${icon("download", 14)} Download HTML</button>
            </div>
          </div>
          <div id="codeViewport" class="code-viewport ${settings.codeWrap ? "is-wrapped" : ""}"></div>
        </section>
      </div>

      <!-- Right Column: Metadata & Live Customization -->
      <aside class="detail-aside">
        <section class="panel-surface" aria-label="Component specifications">
          <h2 class="section-title">Component Info</h2>
          <div class="info-list">
            <div class="info-row"><span class="info-key">Category</span><span class="info-val">${escapeHtml(category ? category.name : component.category)}</span></div>
            <div class="info-row"><span class="info-key">Complexity</span><span class="info-val">${escapeHtml(component.complexity)}</span></div>
            <div class="info-row"><span class="info-key">Responsive</span><span class="info-val">${component.responsive ? "Yes" : "Adaptive"}</span></div>
            <div class="info-row"><span class="info-key">Dependencies</span><span class="info-val">${escapeHtml(component.dependencies)}</span></div>
            <div class="info-row"><span class="info-key">Technologies</span><span class="info-val">${escapeHtml((component.technologies || []).join(", "))}</span></div>
            <div class="info-row"><span class="info-key">Tags</span><span class="info-val">${escapeHtml((component.tags || []).join(" \xB7 "))}</span></div>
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
    const iframe = container.querySelector("#detailIframe");
    const frameShell = container.querySelector("#detailFrameShell");
    const canvasWrap = container.querySelector("#detailCanvasWrap");
    const previewPanel = container.querySelector("#detailPreviewPanel");
    const codeViewport = container.querySelector("#codeViewport");
    const copyCurrentBtn = container.querySelector("#copyCurrentBtn");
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
        reducedMotion: currentSettings.reducedMotion
      });
    }
    function refreshCode() {
      const map = {
        html: { code: component.html, label: "Copy HTML" },
        css: { code: getActiveCss(), label: "Copy CSS" },
        js: { code: component.js || "// No JavaScript required for this component", label: "Copy JS" }
      };
      const active = map[state.codeTab];
      codeViewport.innerHTML = renderHighlightedCodeTable(active.code, state.codeTab);
      copyCurrentBtn.innerHTML = `${icon("copy", 14)} ${active.label}`;
    }
    container.querySelectorAll("[data-vp]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.viewport = btn.dataset.vp;
        frameShell.dataset.viewport = state.viewport;
        container.querySelectorAll("[data-vp]").forEach((b) => b.classList.toggle("is-active", b === btn));
      });
    });
    container.querySelectorAll("[data-bg]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.bgMode = btn.dataset.bg;
        canvasWrap.dataset.bg = state.bgMode;
        container.querySelectorAll("[data-bg]").forEach((b) => b.classList.toggle("is-active", b === btn));
        refreshPreview();
      });
    });
    container.querySelector("#detailResetPreview").addEventListener("click", () => {
      refreshPreview();
      showToast("Preview reset");
    });
    const fsBtn = container.querySelector("#detailFullscreenBtn");
    fsBtn.addEventListener("click", () => {
      state.fullscreen = !state.fullscreen;
      previewPanel.classList.toggle("is-fullscreen", state.fullscreen);
      fsBtn.setAttribute("aria-pressed", String(state.fullscreen));
      fsBtn.innerHTML = state.fullscreen ? `${icon("minimize", 14)} Exit Fullscreen` : `${icon("maximize", 14)} Fullscreen`;
    });
    container.querySelectorAll("[data-code-tab]").forEach((tab) => {
      tab.addEventListener("click", () => {
        state.codeTab = tab.dataset.codeTab;
        container.querySelectorAll("[data-code-tab]").forEach((t) => {
          const active = t === tab;
          t.classList.toggle("is-active", active);
          t.setAttribute("aria-selected", String(active));
        });
        refreshCode();
      });
    });
    copyCurrentBtn.addEventListener("click", async () => {
      const text = state.codeTab === "html" ? component.html : state.codeTab === "css" ? getActiveCss() : component.js || "";
      const ok = await copyToClipboard(text);
      showToast(ok ? `Copied ${state.codeTab.toUpperCase()} to clipboard` : "Unable to copy automatically", ok ? "success" : "error");
    });
    container.querySelector("#copyAllBtn").addEventListener("click", async () => {
      const bundle = buildStandaloneBundle({
        component,
        css: component.css,
        custom: state.custom,
        bgMode: state.bgMode
      });
      const ok = await copyToClipboard(bundle);
      showToast(ok ? "Copied complete standalone HTML/CSS/JS bundle" : "Unable to copy automatically", ok ? "success" : "error");
    });
    container.querySelector("#downloadSrcBtn").addEventListener("click", () => {
      const bundle = buildStandaloneBundle({
        component,
        css: component.css,
        custom: state.custom,
        bgMode: state.bgMode
      });
      triggerFileDownload(`${component.id}.html`, bundle, "text/html;charset=utf-8");
      showToast(`Downloaded ${component.id}.html`, "success");
    });
    const favBtn = container.querySelector("#detailFavBtn");
    favBtn.addEventListener("click", () => {
      const { favorited } = favoritesStore.toggleFavorite(component.id);
      favBtn.setAttribute("aria-pressed", String(favorited));
      favBtn.innerHTML = `${icon(favorited ? "heart-filled" : "heart", 16)}<span>${favorited ? "Favorited" : "Favorite"}</span>`;
      showToast(favorited ? `Saved "${component.name}" to Favorites` : "Removed from Favorites", favorited ? "success" : "default");
      if (onGlobalStateChange) onGlobalStateChange("favorites");
    });
    container.querySelector("#detailColBtn").addEventListener("click", () => {
      openAddToCollectionModal(component, () => {
        if (onGlobalStateChange) onGlobalStateChange("collections");
      });
    });
    function bindColor(pickerId, hexId, valId, key) {
      const picker = container.querySelector(`#${pickerId}`);
      const hex = container.querySelector(`#${hexId}`);
      const val = container.querySelector(`#${valId}`);
      const apply = (color) => {
        state.custom[key] = color;
        state.customized = true;
        val.textContent = color;
        refreshPreview();
        if (state.codeTab === "css") refreshCode();
      };
      picker.addEventListener("input", () => {
        hex.value = picker.value;
        apply(picker.value);
      });
      hex.addEventListener("change", () => {
        if (/^#[0-9a-fA-F]{6}$/.test(hex.value.trim())) {
          picker.value = hex.value.trim();
          apply(hex.value.trim());
        }
      });
    }
    bindColor("cPrimary", "cPrimaryHex", "cPrimaryVal", "primaryColor");
    bindColor("cSecondary", "cSecondaryHex", "cSecondaryVal", "secondaryColor");
    bindColor("cSurface", "cSurfaceHex", "cSurfaceVal", "surfaceBg");
    function bindRange(id, valId, key, suffix) {
      const el = container.querySelector(`#${id}`);
      const out = container.querySelector(`#${valId}`);
      el.addEventListener("input", () => {
        state.custom[key] = Number(el.value);
        state.customized = true;
        out.textContent = `${el.value}${suffix}`;
        refreshPreview();
        if (state.codeTab === "css") refreshCode();
      });
    }
    bindRange("cRadius", "cRadiusVal", "borderRadius", "px");
    bindRange("cShadow", "cShadowVal", "shadowIntensity", "%");
    bindRange("cSpeed", "cSpeedVal", "animSpeed", "x");
    bindRange("cFont", "cFontVal", "fontSize", "px");
    const dirSel = container.querySelector("#cDir");
    dirSel.addEventListener("change", () => {
      state.custom.animDirection = dirSel.value;
      state.customized = true;
      refreshPreview();
      if (state.codeTab === "css") refreshCode();
    });
    container.querySelector("#resetCustomBtn").addEventListener("click", () => {
      state.custom = { ...DEFAULT_CUSTOMIZATION };
      state.customized = false;
      container.querySelector("#cPrimary").value = DEFAULT_CUSTOMIZATION.primaryColor;
      container.querySelector("#cPrimaryHex").value = DEFAULT_CUSTOMIZATION.primaryColor;
      container.querySelector("#cPrimaryVal").textContent = DEFAULT_CUSTOMIZATION.primaryColor;
      container.querySelector("#cSecondary").value = DEFAULT_CUSTOMIZATION.secondaryColor;
      container.querySelector("#cSecondaryHex").value = DEFAULT_CUSTOMIZATION.secondaryColor;
      container.querySelector("#cSecondaryVal").textContent = DEFAULT_CUSTOMIZATION.secondaryColor;
      container.querySelector("#cSurface").value = DEFAULT_CUSTOMIZATION.surfaceBg;
      container.querySelector("#cSurfaceHex").value = DEFAULT_CUSTOMIZATION.surfaceBg;
      container.querySelector("#cSurfaceVal").textContent = DEFAULT_CUSTOMIZATION.surfaceBg;
      container.querySelector("#cRadius").value = String(DEFAULT_CUSTOMIZATION.borderRadius);
      container.querySelector("#cRadiusVal").textContent = `${DEFAULT_CUSTOMIZATION.borderRadius}px`;
      container.querySelector("#cShadow").value = String(DEFAULT_CUSTOMIZATION.shadowIntensity);
      container.querySelector("#cShadowVal").textContent = `${DEFAULT_CUSTOMIZATION.shadowIntensity}%`;
      container.querySelector("#cSpeed").value = String(DEFAULT_CUSTOMIZATION.animSpeed);
      container.querySelector("#cSpeedVal").textContent = `${DEFAULT_CUSTOMIZATION.animSpeed}x`;
      container.querySelector("#cFont").value = String(DEFAULT_CUSTOMIZATION.fontSize);
      container.querySelector("#cFontVal").textContent = `${DEFAULT_CUSTOMIZATION.fontSize}px`;
      dirSel.value = DEFAULT_CUSTOMIZATION.animDirection;
      refreshPreview();
      refreshCode();
      showToast("Customization reset to defaults");
    });
    refreshPreview();
    refreshCode();
  }

  // js/playground.js
  function renderPlaygroundView(container, initialComponentId = null) {
    const all = getAllComponents();
    const initialComp = getComponentById(initialComponentId) || all[0];
    const settings = storage.getSettings();
    const channelId = `pg_${Date.now().toString(36)}`;
    const state = {
      selectedId: initialComp.id,
      activeTab: "html",
      html: initialComp.html,
      css: initialComp.css,
      js: initialComp.js || "",
      viewport: "desktop",
      bgMode: settings.defaultPreviewBg || "midnight",
      fullscreen: false,
      error: null,
      logs: []
    };
    const optionsHtml = all.map(
      (c) => `<option value="${escapeHtml(c.id)}" ${c.id === state.selectedId ? "selected" : ""}>${escapeHtml(c.name)}</option>`
    ).join("");
    container.innerHTML = `
    <div class="page-header">
      <div class="page-header-copy">
        <h1 class="page-title">Interactive Playground</h1>
        <p class="lead-copy">Edit HTML, CSS, and JavaScript inside an isolated sandboxed iframe without affecting NOVA UI.</p>
      </div>
      <div class="page-header-actions">
        <label class="sr-only" for="pgCompSelect">Load component template</label>
        <select id="pgCompSelect" class="field-select" style="width:240px;">${optionsHtml}</select>
        <button type="button" id="pgRunBtn" class="btn btn-primary">${icon("play", 15)} Run</button>
        <button type="button" id="pgResetBtn" class="btn btn-secondary">${icon("refresh", 15)} Reset</button>
        <button type="button" id="pgCopyBtn" class="btn btn-secondary">${icon("copy", 15)} Copy</button>
        <button type="button" id="pgDownloadBtn" class="btn btn-ghost">${icon("download", 15)} Export</button>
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
              <button type="button" class="segmented-btn is-active" data-pg-vp="desktop">${icon("monitor", 14)} Desktop</button>
              <button type="button" class="segmented-btn" data-pg-vp="tablet">${icon("tablet", 14)} Tablet</button>
              <button type="button" class="segmented-btn" data-pg-vp="mobile">${icon("smartphone", 14)} Mobile</button>
            </div>
            <div class="segmented" role="group" aria-label="Playground background">
              <button type="button" class="segmented-btn ${state.bgMode === "midnight" ? "is-active" : ""}" data-pg-bg="midnight">Midnight</button>
              <button type="button" class="segmented-btn ${state.bgMode === "grid" ? "is-active" : ""}" data-pg-bg="grid">Grid</button>
              <button type="button" class="segmented-btn ${state.bgMode === "light" ? "is-active" : ""}" data-pg-bg="light">Light</button>
            </div>
          </div>
          <button type="button" id="pgFsBtn" class="btn btn-ghost btn-sm" aria-pressed="false">
            ${icon("maximize", 14)} Fullscreen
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
    const editor = container.querySelector("#pgEditor");
    const iframe = container.querySelector("#pgIframe");
    const errorBanner = container.querySelector("#pgErrorBanner");
    const errorText = container.querySelector("#pgErrorText");
    const consoleBox = container.querySelector("#pgConsole");
    const frameShell = container.querySelector("#pgFrameShell");
    const canvasWrap = container.querySelector("#pgCanvasWrap");
    const previewPanel = container.querySelector("#pgPreviewPanel");
    const select = container.querySelector("#pgCompSelect");
    function syncEditorFromState() {
      editor.value = state[state.activeTab] || "";
    }
    function showError(msg) {
      state.error = msg;
      if (msg) {
        errorText.textContent = `Sandbox Error: ${msg}`;
        errorBanner.hidden = false;
        appendConsole(msg, "error");
      } else {
        errorBanner.hidden = true;
        errorText.textContent = "";
      }
    }
    function appendConsole(text, kind = "log") {
      const line = document.createElement("div");
      line.className = kind === "error" ? "console-entry-error" : "console-entry-log";
      line.textContent = `${kind === "error" ? "[Error]" : "[Log]"} ${text}`;
      consoleBox.appendChild(line);
      consoleBox.scrollTop = consoleBox.scrollHeight;
    }
    function runPreview() {
      state[state.activeTab] = editor.value;
      showError(null);
      consoleBox.innerHTML = "<span>Running in isolated sandbox...</span>";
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
        channelId
      });
    }
    const onMessage = (event) => {
      const data = event.data;
      if (!data || data.source !== "nova-sandbox" || data.channel !== channelId) return;
      if (data.type === "error") {
        showError(data.payload);
      } else if (data.type === "log") {
        appendConsole(data.payload, "log");
      }
    };
    window.addEventListener("message", onMessage);
    container.querySelectorAll("[data-ed-tab]").forEach((tab) => {
      tab.addEventListener("click", () => {
        state[state.activeTab] = editor.value;
        state.activeTab = tab.dataset.edTab;
        container.querySelectorAll("[data-ed-tab]").forEach((t) => {
          const active = t === tab;
          t.classList.toggle("is-active", active);
          t.setAttribute("aria-selected", String(active));
        });
        syncEditorFromState();
        editor.focus();
      });
    });
    let autoTimer = null;
    editor.addEventListener("input", () => {
      state[state.activeTab] = editor.value;
      if (storage.getSettings().autoRunPlayground) {
        clearTimeout(autoTimer);
        autoTimer = setTimeout(runPreview, 420);
      }
    });
    editor.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
        e.preventDefault();
        runPreview();
      }
    });
    select.addEventListener("change", () => {
      const comp = getComponentById(select.value);
      if (!comp) return;
      state.selectedId = comp.id;
      state.html = comp.html;
      state.css = comp.css;
      state.js = comp.js || "";
      syncEditorFromState();
      runPreview();
      showToast(`Loaded "${comp.name}" into Playground`);
    });
    container.querySelector("#pgRunBtn").addEventListener("click", runPreview);
    container.querySelector("#pgClearErr").addEventListener("click", () => showError(null));
    container.querySelector("#pgResetBtn").addEventListener("click", () => {
      const comp = getComponentById(state.selectedId) || initialComp;
      state.html = comp.html;
      state.css = comp.css;
      state.js = comp.js || "";
      syncEditorFromState();
      runPreview();
      showToast("Playground reset to component source");
    });
    container.querySelector("#pgCopyBtn").addEventListener("click", async () => {
      state[state.activeTab] = editor.value;
      const bundle = buildPreviewDocument({
        html: state.html,
        css: state.css,
        js: state.js,
        bgMode: state.bgMode,
        standalone: true
      });
      const ok = await copyToClipboard(bundle);
      showToast(ok ? "Copied sandbox HTML bundle" : "Unable to copy automatically", ok ? "success" : "error");
    });
    container.querySelector("#pgDownloadBtn").addEventListener("click", () => {
      state[state.activeTab] = editor.value;
      const bundle = buildPreviewDocument({
        html: state.html,
        css: state.css,
        js: state.js,
        bgMode: state.bgMode,
        standalone: true
      });
      triggerFileDownload(`${state.selectedId}-playground.html`, bundle, "text/html;charset=utf-8");
      showToast("Exported standalone HTML file", "success");
    });
    container.querySelectorAll("[data-pg-vp]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.viewport = btn.dataset.pgVp;
        frameShell.dataset.viewport = state.viewport;
        container.querySelectorAll("[data-pg-vp]").forEach((b) => b.classList.toggle("is-active", b === btn));
      });
    });
    container.querySelectorAll("[data-pg-bg]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.bgMode = btn.dataset.pgBg;
        canvasWrap.dataset.bg = state.bgMode;
        container.querySelectorAll("[data-pg-bg]").forEach((b) => b.classList.toggle("is-active", b === btn));
        runPreview();
      });
    });
    const fsBtn = container.querySelector("#pgFsBtn");
    fsBtn.addEventListener("click", () => {
      state.fullscreen = !state.fullscreen;
      previewPanel.classList.toggle("is-fullscreen", state.fullscreen);
      fsBtn.setAttribute("aria-pressed", String(state.fullscreen));
      fsBtn.innerHTML = state.fullscreen ? `${icon("minimize", 14)} Exit Fullscreen` : `${icon("maximize", 14)} Fullscreen`;
    });
    syncEditorFromState();
    runPreview();
    return () => {
      window.removeEventListener("message", onMessage);
      clearTimeout(autoTimer);
    };
  }

  // js/app.js
  var appRoot = document.getElementById("app");
  var categoryCounts = getCategoryCounts();
  var activeRoute = { name: "dashboard", params: {} };
  var cleanupCurrentView = null;
  var previewObserver = null;
  var mobileMenuOpen = false;
  function applyDocumentPreferences(settings) {
    document.documentElement.dataset.reducedMotion = String(Boolean(settings.reducedMotion));
    appRoot.classList.toggle("is-collapsed", Boolean(settings.sidebarCollapsed));
  }
  function buildSidebarHtml() {
    const favCount = favoritesStore.getFavorites().length;
    const colCount = collectionsStore.getAll().length;
    const recentCount = favoritesStore.getRecent().length;
    const totalCount = getAllComponents().length;
    const navLink = (href, key, label, ic, count = null) => {
      const isActive = key === "dashboard" && activeRoute.name === "dashboard" || key === "explore" && activeRoute.name === "explore" || key === "playground" && activeRoute.name === "playground" || key === "favorites" && activeRoute.name === "favorites" || key === "recent" && activeRoute.name === "recent" || key === "collections" && activeRoute.name === "collections" || key === "settings" && activeRoute.name === "settings" || key === "about" && activeRoute.name === "about" || activeRoute.name === "category" && key === `cat:${activeRoute.params.slug}`;
      return `
      <a
        href="${href}"
        class="nav-item ${isActive ? "is-active" : ""}"
        ${isActive ? 'aria-current="page"' : ""}
        title="${escapeHtml(label)}"
      >
        ${icon(ic, 17)}
        <span class="nav-label">${escapeHtml(label)}</span>
        ${count !== null ? `<span class="nav-count">${count}</span>` : ""}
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
          ${icon("panel-left", 17)}
        </button>
      </div>

      <nav class="sidebar-nav">
        <div class="nav-group">
          <div class="nav-section-label">Workspace</div>
          ${navLink("#/", "dashboard", "Dashboard", "home")}
          ${navLink("#/explore", "explore", "Explore Components", "compass", totalCount)}
          ${navLink("#/playground", "playground", "Playground", "terminal")}
        </div>

        <div class="nav-group">
          <div class="nav-section-label">Categories</div>
          ${CATEGORIES.map(
      (cat) => navLink(`#/category/${cat.id}`, `cat:${cat.id}`, cat.navLabel, cat.icon, categoryCounts[cat.id] || 0)
    ).join("")}
        </div>

        <div class="nav-group">
          <div class="nav-section-label">Personal</div>
          ${navLink("#/favorites", "favorites", "Favorites", "heart", favCount)}
          ${navLink("#/recent", "recent", "Recently Viewed", "clock", recentCount)}
          ${navLink("#/collections", "collections", "My Collections", "folder", colCount)}
        </div>

        <div class="nav-group">
          <div class="nav-section-label">System</div>
          ${navLink("#/settings", "settings", "Settings", "settings")}
          ${navLink("#/about", "about", "About NOVA UI", "info")}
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
    if (route.name === "dashboard") {
      parts.push(sep, `<span class="breadcrumb-current">Dashboard</span>`);
    } else if (route.name === "explore") {
      parts.push(sep, `<span class="breadcrumb-current">Explore Components</span>`);
    } else if (route.name === "category") {
      const cat = getCategoryById(route.params.slug);
      parts.push(sep, `<a class="breadcrumb-link" href="#/explore">Explore</a>`, sep, `<span class="breadcrumb-current">${escapeHtml(cat ? cat.name : route.params.slug)}</span>`);
    } else if (route.name === "component") {
      const comp = getComponentById(route.params.id);
      const cat = comp ? getCategoryById(comp.category) : null;
      if (cat) {
        parts.push(sep, `<a class="breadcrumb-link" href="#/category/${escapeHtml(cat.id)}">${escapeHtml(cat.name)}</a>`);
      }
      parts.push(sep, `<span class="breadcrumb-current">${escapeHtml(comp ? comp.name : "Component")}</span>`);
    } else if (route.name === "playground") {
      parts.push(sep, `<span class="breadcrumb-current">Interactive Playground</span>`);
    } else if (route.name === "favorites") {
      parts.push(sep, `<span class="breadcrumb-current">Favorites</span>`);
    } else if (route.name === "recent") {
      parts.push(sep, `<span class="breadcrumb-current">Recently Viewed</span>`);
    } else if (route.name === "collections") {
      parts.push(sep, `<span class="breadcrumb-current">My Collections</span>`);
    } else if (route.name === "settings") {
      parts.push(sep, `<span class="breadcrumb-current">Settings</span>`);
    } else if (route.name === "about") {
      parts.push(sep, `<span class="breadcrumb-current">About NOVA UI</span>`);
    } else {
      parts.push(sep, `<span class="breadcrumb-current">Not Found</span>`);
    }
    return parts.join("");
  }
  function setMobileDrawer(open) {
    mobileMenuOpen = open;
    appRoot.classList.toggle("is-mobile-open", open);
    const backdrop = document.getElementById("drawerBackdrop");
    if (backdrop) backdrop.classList.toggle("is-open", open);
    const btn = document.getElementById("mobileMenuBtn");
    if (btn) btn.setAttribute("aria-expanded", String(open));
  }
  function observePreviews(scope) {
    if (previewObserver) previewObserver.disconnect();
    previewObserver = createCardPreviewObserver(getComponentById, () => storage.getSettings());
    scope.querySelectorAll("[data-preview-id]").forEach((el) => previewObserver.observe(el));
  }
  function refreshSidebarCounts() {
    const sidebarEl = document.getElementById("novaSidebar");
    if (!sidebarEl) return;
    const wrapper = document.createElement("div");
    wrapper.innerHTML = buildSidebarHtml().trim();
    sidebarEl.replaceWith(wrapper.firstElementChild);
    bindSidebarToggle();
  }
  function bindSidebarToggle() {
    const collapseBtn = document.getElementById("sidebarCollapseBtn");
    if (collapseBtn) {
      collapseBtn.addEventListener("click", () => {
        const current = storage.getSettings();
        const updated = storage.saveSettings({ sidebarCollapsed: !current.sidebarCollapsed });
        applyDocumentPreferences(updated);
      });
    }
    const nav = document.querySelector("#novaSidebar .sidebar-nav");
    if (nav) {
      nav.addEventListener("click", (e) => {
        if (e.target.closest("a.nav-item") && mobileMenuOpen) {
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
            ${icon("menu", 18)}
          </button>
          <nav id="novaBreadcrumb" class="breadcrumb" aria-label="Breadcrumb"></nav>
        </div>
        <div class="topbar-actions">
          <button type="button" id="topbarSearchBtn" class="topbar-search-btn" aria-label="Search components">
            ${icon("search", 15)}
            <span class="topbar-search-label">Search library...</span>
            <span class="kbd-hint">Ctrl K</span>
          </button>
          <a href="#/playground" class="btn btn-primary btn-sm">
            ${icon("terminal", 14)}
            <span>Playground</span>
          </a>
        </div>
      </header>
      <main id="main-content" class="main-viewport" tabindex="-1"></main>
      <footer class="site-footer">
        <span>NOVA UI \xB7 The Frontend Experience Library</span>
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
    document.getElementById("mobileMenuBtn").addEventListener("click", () => setMobileDrawer(!mobileMenuOpen));
    document.getElementById("drawerBackdrop").addEventListener("click", () => setMobileDrawer(false));
    document.getElementById("topbarSearchBtn").addEventListener("click", openGlobalSearchModal);
    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        openGlobalSearchModal();
      } else if (e.key === "Escape") {
        closeModal();
        if (mobileMenuOpen) setMobileDrawer(false);
      }
    });
  }
  function renderRoute(route) {
    if (typeof cleanupCurrentView === "function") {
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
    const breadcrumbEl = document.getElementById("novaBreadcrumb");
    if (breadcrumbEl) breadcrumbEl.innerHTML = buildBreadcrumbHtml(route);
    const main = document.getElementById("main-content");
    window.scrollTo({ top: 0, behavior: "auto" });
    const onStateChange = () => refreshSidebarCounts();
    switch (route.name) {
      case "dashboard":
        document.title = "NOVA UI \u2014 The Frontend Experience Library";
        renderDashboardView(main, observePreviews, onStateChange);
        break;
      case "explore":
        document.title = "Explore Components | NOVA UI";
        renderCatalogBrowserView(
          main,
          {
            title: "Explore Components",
            description: "Search, filter, and sort all reusable vanilla HTML, CSS, and JavaScript components."
          },
          observePreviews,
          onStateChange
        );
        break;
      case "category": {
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
      case "component": {
        const comp = getComponentById(route.params.id);
        if (!comp) {
          renderNotFound(main);
          return;
        }
        document.title = `${comp.name} | NOVA UI`;
        renderComponentDetailView(main, comp, onStateChange);
        break;
      }
      case "playground":
        document.title = "Interactive Playground | NOVA UI";
        cleanupCurrentView = renderPlaygroundView(main, route.params.id);
        break;
      case "favorites":
        document.title = "Favorites | NOVA UI";
        renderFavoritesView(main, observePreviews, onStateChange);
        break;
      case "recent":
        document.title = "Recently Viewed | NOVA UI";
        renderRecentView(main, observePreviews, onStateChange);
        break;
      case "collections":
        document.title = "My Collections | NOVA UI";
        renderCollectionsView(main, observePreviews, onStateChange);
        break;
      case "settings":
        document.title = "Settings | NOVA UI";
        renderSettingsView(main, (updated, cleared) => {
          applyDocumentPreferences(updated);
          if (cleared) refreshSidebarCounts();
        });
        break;
      case "about":
        document.title = "About NOVA UI | NOVA UI";
        renderAboutView(main);
        break;
      default:
        renderNotFound(main);
        break;
    }
  }
  function renderNotFound(container) {
    document.title = "Not Found | NOVA UI";
    container.innerHTML = `
    <div class="empty-state">
      <div class="empty-state-icon">${icon("compass", 22)}</div>
      <h1 class="page-title">Route not found</h1>
      <p>The page or component identifier you requested could not be found in the NOVA UI catalog.</p>
      <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;">
        <a class="btn btn-primary" href="#/">Back to Dashboard</a>
        <a class="btn btn-secondary" href="#/explore">Explore Components</a>
      </div>
    </div>
  `;
  }
  applyDocumentPreferences(storage.getSettings());
  mountShell();
  var router = createRouter(renderRoute);
  router.start();
  window.__novaNavigate = navigate;
})();
