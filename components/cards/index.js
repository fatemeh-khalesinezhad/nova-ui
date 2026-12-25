/**
 * NOVA UI — Category: Cards & Layouts (12 components)
 */
export const CARD_COMPONENTS = [
  {
    id: 'glassmorphism-card',
    name: 'Glassmorphism Card',
    description: 'Layered frosted surface card with controlled ambient light and hairline top specular highlight.',
    category: 'cards',
    tags: ['card', 'glassmorphism', 'surface', 'layout'],
    technologies: ['HTML5', 'CSS3'],
    complexity: 'Beginner',
    responsive: true,
    accessibility: 'High contrast typography over dark frosted surface',
    dependencies: 'None',
    featured: true,
    usage: 'Drop into dark hero or feature grids where subtle depth is needed.',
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
    js: ''
  },
  {
    id: '3d-tilt-card',
    name: '3D Tilt Card',
    description: 'Pointer-responsive perspective tilt card with moving specular highlight sheen.',
    category: 'cards',
    tags: ['card', '3d', 'tilt', 'perspective'],
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    complexity: 'Intermediate',
    responsive: true,
    accessibility: 'Resets smoothly to flat orientation on pointer leave',
    dependencies: 'None',
    featured: true,
    usage: 'Hover and move pointer across the card to tilt in 3D space.',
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
    id: 'expanding-flex-cards',
    name: 'Expanding Flex Cards',
    description: 'Accordion-style horizontal flex gallery that expands the selected panel smoothly.',
    category: 'cards',
    tags: ['cards', 'flexbox', 'accordion', 'gallery'],
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    complexity: 'Beginner',
    responsive: true,
    accessibility: 'Interactive buttons with aria-expanded states',
    dependencies: 'None',
    usage: 'Click any panel to expand its focus width.',
    html: `<div class="nv-flex-cards" id="flexCards">
  <button type="button" class="nv-fc is-open" aria-expanded="true"><span>01 · Motion</span></button>
  <button type="button" class="nv-fc" aria-expanded="false"><span>02 · Depth</span></button>
  <button type="button" class="nv-fc" aria-expanded="false"><span>03 · Shader</span></button>
  <button type="button" class="nv-fc" aria-expanded="false"><span>04 · Grid</span></button>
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
    id: 'holographic-card',
    name: 'Holographic Card',
    description: 'Iridescent foil shimmer card whose chromatic reflection shifts with pointer angle.',
    category: 'cards',
    tags: ['card', 'holographic', 'foil', 'interactive'],
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    complexity: 'Intermediate',
    responsive: true,
    accessibility: 'Maintains readable foreground contrast on dark card backing',
    dependencies: 'None',
    usage: 'Sweep your cursor across the card to shift the holographic foil.',
    html: `<article class="nv-holo" id="holoCard">
  <span class="nv-holo-code">NOVA · 04</span>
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
    id: 'image-hover-card',
    name: 'Image Hover Card',
    description: 'Editorial media card with smooth scale zoom and scrim-protected caption reveal on hover.',
    category: 'cards',
    tags: ['card', 'media', 'hover', 'scrim'],
    technologies: ['HTML5', 'CSS3', 'SVG'],
    complexity: 'Beginner',
    responsive: true,
    accessibility: 'Measured dark scrim maintains text legibility',
    dependencies: 'None',
    usage: 'Hover or focus the card to zoom the artwork and reveal details.',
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
    js: ''
  },
  {
    id: 'profile-card',
    name: 'Profile Card',
    description: 'Compact developer profile card with geometric monogram avatar and interactive follow toggle.',
    category: 'cards',
    tags: ['card', 'profile', 'avatar', 'social'],
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    complexity: 'Beginner',
    responsive: true,
    accessibility: 'Uses aria-pressed for follow toggle state',
    dependencies: 'None',
    usage: 'Click Follow to toggle connection state.',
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
    id: 'pricing-card',
    name: 'Pricing Card',
    description: 'Tiered pricing card with Monthly/Annual billing switch and concrete specification limits.',
    category: 'cards',
    tags: ['card', 'pricing', 'billing', 'toggle'],
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    complexity: 'Beginner',
    responsive: true,
    accessibility: 'Tabular numerals prevent price jitter during cadence toggle',
    dependencies: 'None',
    usage: 'Toggle Monthly vs Annual to update displayed billing price.',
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
    id: 'interactive-product-card',
    name: 'Interactive Product Card',
    description: 'Hardware showcase card with live finish swatch selector and interactive bag counter.',
    category: 'cards',
    tags: ['card', 'product', 'swatches', 'commerce'],
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    complexity: 'Intermediate',
    responsive: true,
    accessibility: 'Swatch buttons have explicit aria-labels',
    dependencies: 'None',
    usage: 'Pick a colorway swatch to repaint the showcase preview.',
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
    id: 'flip-card',
    name: 'Flip Card',
    description: 'Double-sided card that flips 180 degrees smoothly on click or keyboard activation.',
    category: 'cards',
    tags: ['card', 'flip', '3d', 'interactive'],
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    complexity: 'Beginner',
    responsive: true,
    accessibility: 'Button trigger allows touch and keyboard users to flip reliably',
    dependencies: 'None',
    usage: 'Click the card to flip between front summary and back specification.',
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
    id: 'spotlight-card',
    name: 'Spotlight Card',
    description: 'Dark surface card illuminated by a radial spotlight cone tracking the pointer.',
    category: 'cards',
    tags: ['card', 'spotlight', 'pointer', 'radial'],
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    complexity: 'Intermediate',
    responsive: true,
    accessibility: 'Subtle lighting overlay never reduces text legibility',
    dependencies: 'None',
    usage: 'Move your cursor across the card to sweep the spotlight.',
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
    id: 'gradient-border-card',
    name: 'Gradient Border Card',
    description: 'Precision 1.5px dual-tone gradient outline card using background-clip padding-box technique.',
    category: 'cards',
    tags: ['card', 'gradient', 'border', 'css'],
    technologies: ['HTML5', 'CSS3'],
    complexity: 'Beginner',
    responsive: true,
    accessibility: 'Pure CSS, zero layout shift',
    dependencies: 'None',
    usage: 'Customize --nova-primary and --nova-secondary to adjust the gradient rim.',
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
    js: ''
  },
  {
    id: 'stacked-cards',
    name: 'Stacked Cards',
    description: 'Interactive layered card deck that cycles the top card to the back on click.',
    category: 'cards',
    tags: ['cards', 'stack', 'deck', 'interactive'],
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    complexity: 'Intermediate',
    responsive: true,
    accessibility: 'Includes explicit Next Card button for keyboard users',
    dependencies: 'None',
    usage: 'Click Next Card or the top card to cycle through the deck.',
    html: `<div class="nv-stack-wrap">
  <div class="nv-stack" id="nvStack">
    <div class="nv-sc"><strong>01 · Design Tokens</strong><span>Centralized CSS variables</span></div>
    <div class="nv-sc"><strong>02 · Sandboxed Preview</strong><span>Isolated iframe runtime</span></div>
    <div class="nv-sc"><strong>03 · Static Export</strong><span>Zero-framework bundle</span></div>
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
