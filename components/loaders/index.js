/**
 * NOVA UI — Category: Loaders & Feedback (8 components)
 */
export const LOADER_COMPONENTS = [
  {
    id: 'css3-loader-spinner',
    name: 'CSS3 Loader Spinner',
    description: 'Smooth gradient-conic ring spinner with accessible role="status" announcement.',
    category: 'loaders',
    tags: ['loader', 'spinner', 'css', 'status'],
    technologies: ['HTML5', 'CSS3'],
    complexity: 'Beginner',
    responsive: true,
    accessibility: 'Includes role="status" and visually-hidden Loading text',
    dependencies: 'None',
    usage: 'Drop into async cards or buttons while content resolves.',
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
    js: ''
  },
  {
    id: 'dual-ring-loader',
    name: 'Dual Ring Loader',
    description: 'Counter-rotating concentric rings in Electric Violet and Electric Cyan.',
    category: 'loaders',
    tags: ['loader', 'dual-ring', 'spinner', 'animation'],
    technologies: ['HTML5', 'CSS3'],
    complexity: 'Beginner',
    responsive: true,
    accessibility: 'Semantic status region',
    dependencies: 'None',
    usage: 'Ideal for full-panel loading views.',
    html: `<div class="nv-dual" role="status" aria-label="Processing"><span></span><i></i></div>`,
    css: `.nv-dual { position: relative; width: 54px; height: 54px; display: grid; place-items: center; }
.nv-dual span, .nv-dual i { position: absolute; border-radius: 50%; border: 3px solid transparent; }
.nv-dual span { inset: 0; border-top-color: var(--nova-primary, #7765F5); border-bottom-color: var(--nova-primary, #7765F5); animation: nvD1 calc(1.1s / var(--nova-speed, 1)) linear infinite; }
.nv-dual i { inset: 10px; border-left-color: var(--nova-secondary, #35D6C5); border-right-color: var(--nova-secondary, #35D6C5); animation: nvD2 calc(0.85s / var(--nova-speed, 1)) linear infinite; }
@keyframes nvD1 { to { transform: rotate(360deg); } }
@keyframes nvD2 { to { transform: rotate(-360deg); } }`,
    js: ''
  },
  {
    id: 'morphing-loader',
    name: 'Morphing Loader',
    description: 'Geometric square-to-circle rotating morph loader with soft shadow pulse.',
    category: 'loaders',
    tags: ['loader', 'morph', 'geometry', 'css'],
    technologies: ['HTML5', 'CSS3'],
    complexity: 'Beginner',
    responsive: true,
    accessibility: 'Uses role="status" with accessible label',
    dependencies: 'None',
    usage: 'Customize --nova-speed to speed up or slow down the morph rhythm.',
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
    js: ''
  },
  {
    id: 'skeleton-loading',
    name: 'Skeleton Loading',
    description: 'Layout-matched card skeleton shimmer placeholder preventing cumulative layout shift.',
    category: 'loaders',
    tags: ['skeleton', 'placeholder', 'shimmer', 'loading'],
    technologies: ['HTML5', 'CSS3'],
    complexity: 'Beginner',
    responsive: true,
    accessibility: 'Uses aria-busy="true" on the loading container',
    dependencies: 'None',
    usage: 'Match geometry to your destination card before async data arrives.',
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
    js: ''
  },
  {
    id: 'progress-bar-animation',
    name: 'Progress Bar Animation',
    description: 'Interactive determinate progress bar with tabular percentage readout and simulate button.',
    category: 'loaders',
    tags: ['progress', 'bar', 'feedback', 'a11y'],
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    complexity: 'Beginner',
    responsive: true,
    accessibility: 'Implements role="progressbar" with aria-valuenow/min/max',
    dependencies: 'None',
    usage: 'Click Advance to animate progress smoothly to 100%.',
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
    id: 'circular-progress-indicator',
    name: 'Circular Progress Indicator',
    description: 'SVG radial stroke progress gauge driven by a live interactive percentage slider.',
    category: 'loaders',
    tags: ['progress', 'circular', 'svg', 'gauge'],
    technologies: ['HTML5', 'CSS3', 'SVG', 'JavaScript'],
    complexity: 'Intermediate',
    responsive: true,
    accessibility: 'Range control labeled clearly with tabular numeric readout',
    dependencies: 'None',
    usage: 'Drag the slider to animate the radial stroke offset.',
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
    id: 'toast-notification',
    name: 'Toast Notification',
    description: 'Non-blocking dismissible notification stack with auto-expire timer and aria-live announcements.',
    category: 'loaders',
    tags: ['toast', 'notification', 'feedback', 'a11y'],
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    complexity: 'Beginner',
    responsive: true,
    accessibility: 'Uses role="status" and aria-live="polite"',
    dependencies: 'None',
    usage: 'Click Trigger Toast to spawn a self-dismissing notification.',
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
  el.innerHTML = '<span>Snippet #' + n + ' copied to clipboard</span><button type="button" aria-label="Dismiss">×</button>';
  el.querySelector('button').addEventListener('click', () => el.remove());
  stack.prepend(el);
  setTimeout(() => el.remove(), 3200);
});`
  },
  {
    id: 'interactive-tooltip',
    name: 'Interactive Tooltip',
    description: 'Accessible hover and keyboard-focus tooltip positioned cleanly with pointer arrow.',
    category: 'loaders',
    tags: ['tooltip', 'popover', 'a11y', 'css'],
    technologies: ['HTML5', 'CSS3'],
    complexity: 'Beginner',
    responsive: true,
    accessibility: 'Uses aria-describedby and shows on both :hover and :focus-visible',
    dependencies: 'None',
    usage: 'Hover or focus the trigger button to inspect the tooltip.',
    html: `<div class="nv-tt-wrap">
  <button type="button" class="nv-tt-btn" aria-describedby="nvTip">Hover or Focus Me</button>
  <span role="tooltip" id="nvTip" class="nv-tt-bubble">Pure CSS tooltip · Zero JS</span>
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
    js: ''
  }
];
