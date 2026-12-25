/**
 * NOVA UI — Category: Mini Experiments (4 creative coding sandboxes)
 */
export const EXPERIMENT_COMPONENTS = [
  {
    id: 'vector-flow-field',
    name: 'Vector Flow Field',
    description: 'Interactive directional vector grid whose arrows align smoothly toward your pointer.',
    category: 'experiments',
    tags: ['canvas', 'vectors', 'experiment', 'math'],
    technologies: ['HTML5', 'Canvas', 'JavaScript'],
    complexity: 'Advanced',
    responsive: true,
    accessibility: 'Canvas labeled for screen readers',
    dependencies: 'None',
    featured: true,
    usage: 'Move pointer over the vector lattice to bend the field lines in real time.',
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
    id: 'spring-physics-pendulum',
    name: 'Spring Physics Pendulum',
    description: 'Hooke-law damped spring node you can pull and release to observe harmonic oscillation.',
    category: 'experiments',
    tags: ['physics', 'spring', 'canvas', 'interactive'],
    technologies: ['HTML5', 'Canvas', 'JavaScript'],
    complexity: 'Advanced',
    responsive: true,
    accessibility: 'Supports mouse and touch drag inside canvas',
    dependencies: 'None',
    usage: 'Grab and fling the glowing bob to watch damped spring physics settle.',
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
    id: 'interactive-cellular-grid',
    name: 'Interactive Cellular Grid',
    description: 'Mini Conway Game of Life cellular automaton you can toggle, step, or randomize.',
    category: 'experiments',
    tags: ['automaton', 'grid', 'experiment', 'interactive'],
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    complexity: 'Intermediate',
    responsive: true,
    accessibility: 'Keyboard accessible Step and Randomize buttons',
    dependencies: 'None',
    usage: 'Click any cell to toggle it alive, or click Step / Randomize.',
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
    id: 'webgl-shader-plasma',
    name: 'WebGL Shader Plasma',
    description: 'Native GLSL fragment shader generating fluid brand-tinted interference waves with Canvas 2D fallback.',
    category: 'experiments',
    tags: ['webgl', 'glsl', 'shader', 'experiment'],
    technologies: ['HTML5', 'WebGL', 'Canvas', 'JavaScript'],
    complexity: 'Advanced',
    responsive: true,
    accessibility: 'Gracefully falls back to Canvas 2D if WebGL context is unavailable',
    dependencies: 'None',
    usage: 'Pure zero-library WebGL fragment shader running smoothly in a sandboxed frame.',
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
