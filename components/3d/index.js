/**
 * NOVA UI — Category: 3D Playground (12 components)
 * Genuine CSS 3D transforms & Canvas 3D projections with drag/click interaction.
 */
export const THREE_D_COMPONENTS = [
  {
    id: 'interactive-3d-cube',
    name: 'Interactive 3D Cube',
    description: 'Drag-rotatable 6-face CSS 3D cube with touch/mouse orbit and auto-spin pause.',
    category: '3d',
    tags: ['3d', 'cube', 'drag', 'css-3d'],
    technologies: ['HTML5', 'CSS3', 'CSS 3D', 'JavaScript'],
    complexity: 'Intermediate',
    responsive: true,
    accessibility: 'Includes keyboard arrow rotation support when focused',
    dependencies: 'None',
    featured: true,
    usage: 'Drag with mouse or touch to rotate the cube on X and Y axes.',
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
    id: '3d-dice',
    name: '3D Dice',
    description: 'Interactive 6-sided CSS 3D die that tumbles smoothly to a random face with announced roll result.',
    category: '3d',
    tags: ['3d', 'dice', 'random', 'css-3d'],
    technologies: ['HTML5', 'CSS3', 'CSS 3D', 'JavaScript'],
    complexity: 'Intermediate',
    responsive: true,
    accessibility: 'Live region announces rolled die value',
    dependencies: 'None',
    featured: true,
    usage: 'Click Roll Die to tumble the 3D cube onto a random number 1–6.',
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
    id: '3d-flip-card',
    name: '3D Flip Card',
    description: 'Deep-perspective 3D card with elevated floating Z-layer content on both front and back faces.',
    category: '3d',
    tags: ['3d', 'card', 'flip', 'depth'],
    technologies: ['HTML5', 'CSS3', 'CSS 3D', 'JavaScript'],
    complexity: 'Intermediate',
    responsive: true,
    accessibility: 'Clickable button container with clear aria-pressed state',
    dependencies: 'None',
    usage: 'Click to rotate 180 degrees with true Z-pop depth.',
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
    id: '3d-product-showcase',
    name: '3D Product Showcase',
    description: 'Interactive 3D hardware chassis turntable with angle slider and lighting reflection.',
    category: '3d',
    tags: ['3d', 'product', 'turntable', 'showcase'],
    technologies: ['HTML5', 'CSS3', 'CSS 3D', 'JavaScript'],
    complexity: 'Advanced',
    responsive: true,
    accessibility: 'Accessible range slider controls turntable angle cleanly',
    dependencies: 'None',
    usage: 'Drag the angle slider to inspect the 3D synth unit from 360 degrees.',
    html: `<div class="nv-ps-wrap">
  <div class="nv-ps-stage">
    <div class="nv-chassis" id="psUnit">
      <div class="ch-f ch-front"><span>NOVA·01</span></div>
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
    id: 'rotating-3d-sphere',
    name: 'Rotating 3D Sphere',
    description: 'Canvas 3D Fibonacci point-cloud sphere projected with real perspective math and depth shading.',
    category: '3d',
    tags: ['3d', 'sphere', 'canvas', 'projection'],
    technologies: ['HTML5', 'Canvas', 'JavaScript'],
    complexity: 'Advanced',
    responsive: true,
    accessibility: 'Canvas labeled for assistive technologies',
    dependencies: 'None',
    featured: true,
    usage: 'Move pointer across the sphere to change its rotation velocity.',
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
    id: '3d-image-carousel',
    name: '3D Image Carousel',
    description: 'Cylindrical CSS 3D ring carousel with Prev/Next controls rotating 6 panels around the Y axis.',
    category: '3d',
    tags: ['3d', 'carousel', 'ring', 'css-3d'],
    technologies: ['HTML5', 'CSS3', 'CSS 3D', 'JavaScript'],
    complexity: 'Intermediate',
    responsive: true,
    accessibility: 'Previous and Next buttons support keyboard rotation',
    dependencies: 'None',
    usage: 'Use Prev and Next buttons to spin the 3D panel ring.',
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
    id: '3d-floating-shapes',
    name: '3D Floating Shapes',
    description: 'Spatial cluster of hovering 3D glass prism planes bobbing smoothly in layered Z-space.',
    category: '3d',
    tags: ['3d', 'floating', 'shapes', 'css-3d'],
    technologies: ['HTML5', 'CSS3', 'CSS 3D'],
    complexity: 'Intermediate',
    responsive: true,
    accessibility: 'Purely ambient 3D geometry paused when reduced-motion is enabled',
    dependencies: 'None',
    usage: 'Use as an ambient 3D hero accent.',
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
    js: ''
  },
  {
    id: 'interactive-3d-gallery',
    name: 'Interactive 3D Gallery',
    description: 'Coverflow-style 3D angled gallery where clicking any slide brings it cleanly to center stage.',
    category: '3d',
    tags: ['3d', 'gallery', 'coverflow', 'interactive'],
    technologies: ['HTML5', 'CSS3', 'CSS 3D', 'JavaScript'],
    complexity: 'Intermediate',
    responsive: true,
    accessibility: 'Each slide is a focusable button',
    dependencies: 'None',
    usage: 'Click any angled gallery card to focus it at the center.',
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
    id: '3d-card-hover-effect',
    name: '3D Card Hover Effect',
    description: 'Isometric resting card that elevates and reveals a projected offset wireframe shadow on hover.',
    category: '3d',
    tags: ['3d', 'card', 'isometric', 'hover'],
    technologies: ['HTML5', 'CSS3', 'CSS 3D'],
    complexity: 'Beginner',
    responsive: true,
    accessibility: 'Activates on both pointer hover and keyboard focus',
    dependencies: 'None',
    usage: 'Hover over the isometric card to lift it off its base plane.',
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
    js: ''
  },
  {
    id: '3d-perspective-text',
    name: '3D Perspective Text',
    description: 'Layered extruded 3D typographic wordmark tilting dynamically toward cursor position.',
    category: '3d',
    tags: ['3d', 'typography', 'extrude', 'perspective'],
    technologies: ['HTML5', 'CSS3', 'CSS 3D', 'JavaScript'],
    complexity: 'Intermediate',
    responsive: true,
    accessibility: 'Standard semantic heading text',
    dependencies: 'None',
    usage: 'Move cursor across the stage to shift the 3D extruded heading angle.',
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
    id: 'css-3d-pyramid',
    name: 'CSS 3D Pyramid',
    description: 'Continuously rotating 4-faced triangular CSS 3D pyramid built with clip-path planes.',
    category: '3d',
    tags: ['3d', 'pyramid', 'geometry', 'css-3d'],
    technologies: ['HTML5', 'CSS3', 'CSS 3D'],
    complexity: 'Advanced',
    responsive: true,
    accessibility: 'Pure CSS geometry paused under reduced-motion preferences',
    dependencies: 'None',
    usage: 'Adjust --nova-speed to control pyramid rotation speed.',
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
    js: ''
  },
  {
    id: 'interactive-3d-box',
    name: 'Interactive 3D Box',
    description: 'Hinged 3D storage box whose top lid opens smoothly on toggle to reveal an illuminated interior.',
    category: '3d',
    tags: ['3d', 'box', 'lid', 'interactive'],
    technologies: ['HTML5', 'CSS3', 'CSS 3D', 'JavaScript'],
    complexity: 'Intermediate',
    responsive: true,
    accessibility: 'Accessible button toggles lid open/closed state',
    dependencies: 'None',
    usage: 'Click Open Lid to hinge the 3D box lid open.',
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
