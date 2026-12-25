/**
 * NOVA UI — Category: Backgrounds & Visual Effects (8 components)
 */
export const BACKGROUND_COMPONENTS = [
  {
    id: 'animated-grid-background',
    name: 'Animated Grid Background',
    description: 'Perspective blueprint grid scrolling gently into the horizon with radial edge vignette.',
    category: 'backgrounds',
    tags: ['background', 'grid', 'perspective', 'css'],
    technologies: ['HTML5', 'CSS3'],
    complexity: 'Beginner',
    responsive: true,
    accessibility: 'Decorative backdrop preserving foreground legibility',
    dependencies: 'None',
    featured: true,
    usage: 'Layer behind hero typography for architectural technical depth.',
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
    js: ''
  },
  {
    id: 'particle-background',
    name: 'Particle Background',
    description: 'Constellation network on HTML5 Canvas connecting nearby drifting nodes with hairline links.',
    category: 'backgrounds',
    tags: ['background', 'particles', 'constellation', 'canvas'],
    technologies: ['HTML5', 'Canvas', 'JavaScript'],
    complexity: 'Intermediate',
    responsive: true,
    accessibility: 'Low-contrast decorative network suitable behind text',
    dependencies: 'None',
    usage: 'Adjust node count or link distance for subtle technical headers.',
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
    id: 'starfield-animation',
    name: 'Starfield Animation',
    description: '3D warp-speed starfield flying toward the viewer via perspective Z-projection on Canvas.',
    category: 'backgrounds',
    tags: ['background', 'starfield', 'space', 'canvas'],
    technologies: ['HTML5', 'Canvas', 'JavaScript'],
    complexity: 'Intermediate',
    responsive: true,
    accessibility: 'Canvas labeled cleanly',
    dependencies: 'None',
    usage: 'Use behind dark launch banners or interactive 3D headers.',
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
    id: 'aurora-background',
    name: 'Aurora Background',
    description: 'Slow-breathing northern aurora light curtains crafted with layered blurred CSS ellipses.',
    category: 'backgrounds',
    tags: ['background', 'aurora', 'ambient', 'css'],
    technologies: ['HTML5', 'CSS3'],
    complexity: 'Beginner',
    responsive: true,
    accessibility: 'Controlled opacity keeps overlaid text strictly readable',
    dependencies: 'None',
    usage: 'Apply as a subtle atmospheric backdrop behind headings.',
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
    js: ''
  },
  {
    id: 'noise-texture-background',
    name: 'Noise Texture Background',
    description: 'Procedural inline SVG feTurbulence film-grain overlay adding tactile analog depth to dark UI.',
    category: 'backgrounds',
    tags: ['background', 'noise', 'grain', 'svg'],
    technologies: ['HTML5', 'CSS3', 'SVG'],
    complexity: 'Beginner',
    responsive: true,
    accessibility: 'Zero external image requests; pure inline SVG filter',
    dependencies: 'None',
    usage: 'Layer at low opacity over dark surfaces to eliminate gradient banding.',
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
    js: ''
  },
  {
    id: 'animated-mesh-gradient',
    name: 'Animated Mesh Gradient',
    description: 'Multi-point CSS radial mesh gradient orbiting smoothly through NOVA brand colors.',
    category: 'backgrounds',
    tags: ['background', 'mesh', 'gradient', 'css'],
    technologies: ['HTML5', 'CSS3'],
    complexity: 'Beginner',
    responsive: true,
    accessibility: 'Dark scrim ensures WCAG AA foreground legibility',
    dependencies: 'None',
    usage: 'Use for showcase cards or launch hero sections.',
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
    js: ''
  },
  {
    id: 'interactive-canvas-waves',
    name: 'Interactive Canvas Waves',
    description: 'Layered harmonic sine waves on HTML5 Canvas whose amplitude responds to cursor Y-height.',
    category: 'backgrounds',
    tags: ['background', 'waves', 'canvas', 'sine'],
    technologies: ['HTML5', 'Canvas', 'JavaScript'],
    complexity: 'Intermediate',
    responsive: true,
    accessibility: 'Canvas labeled; gracefully animates without pointer',
    dependencies: 'None',
    featured: true,
    usage: 'Move pointer vertically over the canvas to modulate wave amplitude.',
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
    id: 'holographic-background',
    name: 'Holographic Background',
    description: 'Prismatic metallic gradient plane shifting spectrum smoothly with subtle diagonal reflection.',
    category: 'backgrounds',
    tags: ['background', 'holographic', 'prism', 'css'],
    technologies: ['HTML5', 'CSS3'],
    complexity: 'Beginner',
    responsive: true,
    accessibility: 'High contrast center badge over dark-tinted holographic surface',
    dependencies: 'None',
    usage: 'Great for creative showcase headers or badge surfaces.',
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
    js: ''
  }
];
