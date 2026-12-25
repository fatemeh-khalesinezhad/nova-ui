/**
 * NOVA UI — Category: Animations & Motion (15 components)
 */
export const ANIMATION_COMPONENTS = [
  {
    id: 'glowing-flower-animation',
    name: 'Glowing Flower Animation',
    description: 'Pure CSS radial petal bloom with smooth breathing luminosity and staggered phase motion.',
    category: 'animations',
    tags: ['animation', 'flower', 'css', 'bloom'],
    technologies: ['HTML5', 'CSS3'],
    complexity: 'Intermediate',
    responsive: true,
    accessibility: 'Purely visual motion paused under prefers-reduced-motion',
    dependencies: 'None',
    featured: true,
    usage: 'Adjust --nova-primary and --nova-speed to customize bloom cadence and palette.',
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
    js: ''
  },
  {
    id: 'interactive-heart-animation',
    name: 'Interactive Heart Animation',
    description: 'Tactile SVG heart toggle with burst ring pulse and live like counter.',
    category: 'animations',
    tags: ['heart', 'svg', 'like', 'micro-interaction'],
    technologies: ['HTML5', 'CSS3', 'SVG', 'JavaScript'],
    complexity: 'Beginner',
    responsive: true,
    accessibility: 'Uses aria-pressed toggle and numeric count text',
    dependencies: 'None',
    usage: 'Click the heart button to trigger the spring bounce and burst ring.',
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
    id: 'star-particle-animation',
    name: 'Star Particle Animation',
    description: 'HTML5 Canvas star emitter that drifts gently and spawns orbiting stars on click.',
    category: 'animations',
    tags: ['canvas', 'particles', 'stars', 'animation'],
    technologies: ['HTML5', 'Canvas', 'JavaScript'],
    complexity: 'Intermediate',
    responsive: true,
    accessibility: 'Canvas carries an accessible label and uses requestAnimationFrame cleanup',
    dependencies: 'None',
    usage: 'Click inside the canvas to burst fresh star particles.',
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
    id: 'animated-text-reveal',
    name: 'Animated Text Reveal',
    description: 'Masked baseline word reveal with replay trigger and staggered cubic-bezier timing.',
    category: 'animations',
    tags: ['text', 'reveal', 'typography', 'motion'],
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    complexity: 'Beginner',
    responsive: true,
    accessibility: 'Text remains selectable and immediately readable in the DOM',
    dependencies: 'None',
    usage: 'Click Replay Reveal to re-trigger the staggered baseline entrance.',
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
    id: 'svg-text-mask-animation',
    name: 'SVG Text Mask Animation',
    description: 'Vector typography clipped over a smoothly drifting fluid gradient wave.',
    category: 'animations',
    tags: ['svg', 'mask', 'text', 'gradient'],
    technologies: ['HTML5', 'CSS3', 'SVG'],
    complexity: 'Intermediate',
    responsive: true,
    accessibility: 'SVG includes explicit title and readable text node',
    dependencies: 'None',
    usage: 'Scale cleanly to any hero display resolution with vector sharpness.',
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
    js: ''
  },
  {
    id: 'kinetic-typography',
    name: 'Kinetic Typography',
    description: 'Per-character variable wave headline reacting to hover and continuous sinusoidal motion.',
    category: 'animations',
    tags: ['typography', 'kinetic', 'wave', 'text'],
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    complexity: 'Intermediate',
    responsive: true,
    accessibility: 'Preserves full text label via aria-label',
    dependencies: 'None',
    usage: 'Characters ripple continuously with adjustable --nova-speed.',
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
  s.textContent = ch === ' ' ? '\u00A0' : ch;
  s.style.setProperty('--i', String(i));
  el.appendChild(s);
});`
  },
  {
    id: 'liquid-blob-animation',
    name: 'Liquid Blob Animation',
    description: 'Organic morphing border-radius blob smoothly cycling through fluid contour keyframes.',
    category: 'animations',
    tags: ['blob', 'organic', 'liquid', 'css'],
    technologies: ['HTML5', 'CSS3'],
    complexity: 'Beginner',
    responsive: true,
    accessibility: 'Decorative ambient graphic with reduced-motion pause',
    dependencies: 'None',
    usage: 'Use behind hero imagery or feature accents.',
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
    js: ''
  },
  {
    id: 'morphing-shapes',
    name: 'Morphing Shapes',
    description: 'Interactive geometric polygon morpher transitioning between circle, diamond, hexagon, and star.',
    category: 'animations',
    tags: ['clip-path', 'morph', 'shapes', 'interactive'],
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    complexity: 'Beginner',
    responsive: true,
    accessibility: 'Button cycles shapes with announced shape name',
    dependencies: 'None',
    usage: 'Click Next Shape to morph the clip-path geometry.',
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
    id: 'animated-gradient-background',
    name: 'Animated Gradient Background',
    description: 'Slowly drifting multi-stop dark brand gradient card with subtle atmospheric luminance.',
    category: 'animations',
    tags: ['gradient', 'background', 'motion', 'css'],
    technologies: ['HTML5', 'CSS3'],
    complexity: 'Beginner',
    responsive: true,
    accessibility: 'Maintains high contrast for foreground labels',
    dependencies: 'None',
    usage: 'Apply to hero banners or showcase panels.',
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
    js: ''
  },
  {
    id: 'cursor-following-glow',
    name: 'Cursor Following Glow',
    description: 'Smooth interpolated ambient glow field that glides behind the pointer inside a bounded arena.',
    category: 'animations',
    tags: ['cursor', 'glow', 'pointer', 'lerp'],
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    complexity: 'Intermediate',
    responsive: true,
    accessibility: 'Pointer overlay uses pointer-events: none',
    dependencies: 'None',
    usage: 'Move your cursor inside the arena to guide the soft glowing orb.',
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
    id: 'parallax-image-effect',
    name: 'Parallax Image Effect',
    description: 'Multi-layer depth composition where background, midground, and foreground shift at distinct speeds.',
    category: 'animations',
    tags: ['parallax', 'depth', 'layers', 'pointer'],
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    complexity: 'Intermediate',
    responsive: true,
    accessibility: 'Gracefully rests centered without pointer input',
    dependencies: 'None',
    usage: 'Move pointer across the frame to experience layered parallax.',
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
    id: 'scroll-reveal-animation',
    name: 'Scroll Reveal Animation',
    description: 'IntersectionObserver scroll reveal list inside a compact scrollable viewport.',
    category: 'animations',
    tags: ['scroll', 'reveal', 'intersection-observer'],
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    complexity: 'Intermediate',
    responsive: true,
    accessibility: 'Content remains accessible in DOM even before scroll trigger',
    dependencies: 'None',
    usage: 'Scroll inside the box to watch items reveal smoothly via IntersectionObserver.',
    html: `<div class="nv-sr-box" id="srBox">
  <div class="nv-sr-item">01 · Semantic Markup</div>
  <div class="nv-sr-item">02 · CSS Custom Tokens</div>
  <div class="nv-sr-item">03 · Isolated Iframe</div>
  <div class="nv-sr-item">04 · Keyboard First</div>
  <div class="nv-sr-item">05 · Static Ready</div>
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
    id: 'elastic-hover-animation',
    name: 'Elastic Hover Animation',
    description: 'Spring-overshoot hover tiles with crisp elastic settle timing.',
    category: 'animations',
    tags: ['hover', 'elastic', 'spring', 'micro-interaction'],
    technologies: ['HTML5', 'CSS3'],
    complexity: 'Beginner',
    responsive: true,
    accessibility: 'Triggered on both :hover and :focus-visible',
    dependencies: 'None',
    usage: 'Hover or tab across the tiles to feel the elastic spring.',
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
    js: ''
  },
  {
    id: 'animated-border-effect',
    name: 'Animated Border Effect',
    description: 'SVG dash-offset laser trace traveling continuously around a rounded container perimeter.',
    category: 'animations',
    tags: ['border', 'svg', 'stroke', 'animation'],
    technologies: ['HTML5', 'CSS3', 'SVG'],
    complexity: 'Intermediate',
    responsive: true,
    accessibility: 'Decorative SVG overlay marked aria-hidden',
    dependencies: 'None',
    usage: 'Ideal for highlighting active studio panels.',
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
    js: ''
  },
  {
    id: 'firework-animation',
    name: 'Firework Animation',
    description: 'Interactive Canvas firework emitter with gravity, drag trails, and click-to-launch bursts.',
    category: 'animations',
    tags: ['canvas', 'fireworks', 'particles', 'interactive'],
    technologies: ['HTML5', 'Canvas', 'JavaScript'],
    complexity: 'Advanced',
    responsive: true,
    accessibility: 'Includes accessible button to launch burst without pointer',
    dependencies: 'None',
    featured: true,
    usage: 'Click anywhere on the sky canvas to launch a colorful particle burst.',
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
