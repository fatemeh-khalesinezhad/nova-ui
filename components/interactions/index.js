/**
 * NOVA UI — Category: Cursors & Interactive Effects (9 components)
 */
export const INTERACTION_COMPONENTS = [
  {
    id: 'custom-cursor',
    name: 'Custom Cursor',
    description: 'Precision dual-ring custom pointer that morphs scale smoothly over interactive targets.',
    category: 'interactions',
    tags: ['cursor', 'pointer', 'hover', 'interactive'],
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    complexity: 'Intermediate',
    responsive: true,
    accessibility: 'Scoped inside preview container without hijacking native OS cursor globally',
    dependencies: 'None',
    usage: 'Move pointer across the box and hover the action button.',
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
    id: 'magnetic-cursor',
    name: 'Magnetic Cursor',
    description: 'Smart pointer ring that snaps and locks tightly onto the bounds of hovered controls.',
    category: 'interactions',
    tags: ['cursor', 'magnetic', 'snap', 'interactive'],
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    complexity: 'Intermediate',
    responsive: true,
    accessibility: 'All targets remain regular focusable buttons',
    dependencies: 'None',
    usage: 'Sweep pointer over the three buttons to watch the magnetic frame lock onto each one.',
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
    id: 'reptile-interactive-cursor',
    name: 'Reptile-Inspired Interactive Cursor',
    description: 'Inverse-kinematic segmented spine rendered on Canvas that slithers smoothly after the pointer.',
    category: 'interactions',
    tags: ['cursor', 'kinematics', 'canvas', 'creature'],
    technologies: ['HTML5', 'Canvas', 'JavaScript'],
    complexity: 'Advanced',
    responsive: true,
    accessibility: 'Canvas labeled cleanly; idles on a figure-8 path without pointer input',
    dependencies: 'None',
    featured: true,
    usage: 'Guide your pointer around the arena to steer the articulated inverse-kinematic spine.',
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
    id: 'cursor-trail',
    name: 'Cursor Trail',
    description: 'Luminous fading ribbon trail rendered smoothly on Canvas following pointer velocity.',
    category: 'interactions',
    tags: ['cursor', 'trail', 'canvas', 'ribbon'],
    technologies: ['HTML5', 'Canvas', 'JavaScript'],
    complexity: 'Intermediate',
    responsive: true,
    accessibility: 'Bounded inside an interactive canvas container',
    dependencies: 'None',
    usage: 'Sweep pointer across the canvas to paint a fading cyan-violet ribbon.',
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
    id: 'interactive-spotlight',
    name: 'Interactive Spotlight',
    description: 'Dark-room radial mask lens that illuminates hidden typographic specs under the cursor.',
    category: 'interactions',
    tags: ['spotlight', 'mask', 'reveal', 'pointer'],
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    complexity: 'Intermediate',
    responsive: true,
    accessibility: 'Text remains accessible to screen readers inside DOM',
    dependencies: 'None',
    usage: 'Scan across the dark plate to reveal hidden specifications.',
    html: `<div class="nv-lens" id="lensBox">
  <div class="nv-lens-text">
    <strong>ZERO FRAMEWORKS</strong>
    <span>HTML5 · CSS3 · ES6+ · CANVAS · SVG</span>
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
    id: 'draggable-elements',
    name: 'Draggable Elements',
    description: 'Bounded pointer-event draggable cards with smooth elevation feedback and touch support.',
    category: 'interactions',
    tags: ['drag', 'pointer-events', 'interactive', 'workspace'],
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    complexity: 'Intermediate',
    responsive: true,
    accessibility: 'Bounded within stage container; supports touch-action: none',
    dependencies: 'None',
    usage: 'Drag either chip freely inside the bounded stage.',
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
    id: 'image-distortion-hover',
    name: 'Image Distortion Hover',
    description: 'SVG feTurbulence displacement-map ripple distortion triggered dynamically on pointer hover.',
    category: 'interactions',
    tags: ['svg', 'filter', 'distortion', 'hover'],
    technologies: ['HTML5', 'CSS3', 'SVG', 'JavaScript'],
    complexity: 'Advanced',
    responsive: true,
    accessibility: 'Smoothly returns to zero distortion on pointer leave',
    dependencies: 'None',
    usage: 'Hover the artwork frame to engage the SVG turbulence ripple filter.',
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
    id: 'magnetic-navigation',
    name: 'Magnetic Navigation',
    description: 'Row of navigation links where each item subtly translates toward the pointer on hover.',
    category: 'interactions',
    tags: ['navigation', 'magnetic', 'links', 'pointer'],
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    complexity: 'Beginner',
    responsive: true,
    accessibility: 'Standard keyboard-navigable buttons inside <nav>',
    dependencies: 'None',
    usage: 'Glide over the links to feel each navigation item subtly pull toward your cursor.',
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
    id: 'before-after-slider',
    name: 'Interactive Before/After Slider',
    description: 'Accessible comparison slider comparing wireframe vs rendered surface with range control.',
    category: 'interactions',
    tags: ['slider', 'comparison', 'before-after', 'interactive'],
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    complexity: 'Intermediate',
    responsive: true,
    accessibility: 'Powered by native <input type="range"> for full keyboard and touch accessibility',
    dependencies: 'None',
    featured: true,
    usage: 'Drag the handle or use arrow keys to compare Before and After surfaces.',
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
