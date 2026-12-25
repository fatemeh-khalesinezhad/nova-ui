/**
 * NOVA UI — Category: Buttons & Controls (15 components)
 */
export const BUTTON_COMPONENTS = [
  {
    id: 'gradient-button',
    name: 'Gradient Button',
    description: 'Smooth directional gradient CTA with hover sheen, active press depth, and disabled state.',
    category: 'buttons',
    tags: ['button', 'gradient', 'cta', 'hover'],
    technologies: ['HTML5', 'CSS3'],
    complexity: 'Beginner',
    responsive: true,
    accessibility: 'WCAG AA contrast, keyboard focus ring, disabled attribute',
    dependencies: 'None',
    featured: true,
    usage: 'Use for primary actions. Customize --nova-primary and --nova-secondary to shift the gradient angle and hues.',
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
    js: ''
  },
  {
    id: 'neon-glow-button',
    name: 'Neon Glow Button',
    description: 'Crisp luminous outline button with controlled radial halo on hover and toggleable active state.',
    category: 'buttons',
    tags: ['button', 'neon', 'glow', 'interactive'],
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    complexity: 'Beginner',
    responsive: true,
    accessibility: 'aria-pressed toggle state with visible focus outline',
    dependencies: 'None',
    featured: true,
    usage: 'Click to toggle active engagement. Adjust --nova-secondary to change the glow color.',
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
    id: 'glass-button',
    name: 'Glass Button',
    description: 'Frosted translucent glass button over layered ambient depth with fine specular rim lighting.',
    category: 'buttons',
    tags: ['button', 'glassmorphism', 'backdrop-filter'],
    technologies: ['HTML5', 'CSS3'],
    complexity: 'Beginner',
    responsive: true,
    accessibility: 'High-contrast label text and focus ring',
    dependencies: 'None',
    usage: 'Place over dark or gradient surfaces for translucent frosted glass contrast.',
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
    js: ''
  },
  {
    id: 'magnetic-button',
    name: 'Magnetic Button',
    description: 'Pointer-tracking button that smoothly pulls toward the cursor and snaps back with spring easing.',
    category: 'buttons',
    tags: ['button', 'magnetic', 'pointer', 'micro-interaction'],
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    complexity: 'Intermediate',
    responsive: true,
    accessibility: 'Gracefully degrades to standard focus/click on keyboard and touch',
    dependencies: 'None',
    featured: true,
    usage: 'Move the cursor over the button area to feel the magnetic pull.',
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
    id: 'animated-border-button',
    name: 'Animated Border Button',
    description: 'Conic-gradient rotating border beam framing a crisp dark interior surface.',
    category: 'buttons',
    tags: ['button', 'border', 'conic-gradient', 'animation'],
    technologies: ['HTML5', 'CSS3'],
    complexity: 'Intermediate',
    responsive: true,
    accessibility: 'High contrast interior label with keyboard focus support',
    dependencies: 'None',
    usage: 'Adjust --nova-speed to control border orbit speed.',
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
    js: ''
  },
  {
    id: 'liquid-button',
    name: 'Liquid Button',
    description: 'Rising liquid wave fill that floods the button smoothly on hover and focus.',
    category: 'buttons',
    tags: ['button', 'liquid', 'wave', 'hover'],
    technologies: ['HTML5', 'CSS3'],
    complexity: 'Intermediate',
    responsive: true,
    accessibility: 'Readable contrast before and after fill transition',
    dependencies: 'None',
    usage: 'Hover or focus the button to trigger the rising liquid wave.',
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
    js: ''
  },
  {
    id: 'ripple-button',
    name: 'Ripple Button',
    description: 'Pointer-origin radial ink ripple feedback triggered precisely at click coordinates.',
    category: 'buttons',
    tags: ['button', 'ripple', 'material', 'click'],
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    complexity: 'Beginner',
    responsive: true,
    accessibility: 'Supports both mouse click and keyboard Enter/Space activation',
    dependencies: 'None',
    usage: 'Click anywhere on the button to spawn a radial ripple from your pointer.',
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
    id: 'sparkle-button',
    name: 'Sparkle Button',
    description: 'Action button that emits burst particle sparks on click with clean DOM cleanup.',
    category: 'buttons',
    tags: ['button', 'sparkle', 'particles', 'burst'],
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    complexity: 'Intermediate',
    responsive: true,
    accessibility: 'Decorative particles use aria-hidden and self-remove after animation',
    dependencies: 'None',
    usage: 'Click the button to burst geometric sparks outward.',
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
    id: 'shimmer-button',
    name: 'Shimmer Button',
    description: 'High-polish button with a periodic diagonal light sweep across its surface.',
    category: 'buttons',
    tags: ['button', 'shimmer', 'sheen', 'cta'],
    technologies: ['HTML5', 'CSS3'],
    complexity: 'Beginner',
    responsive: true,
    accessibility: 'Pure CSS pseudo-element sheen; full keyboard focus visibility',
    dependencies: 'None',
    usage: 'Use sparingly for a single hero CTA on a screen.',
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
    js: ''
  },
  {
    id: '3d-press-button',
    name: '3D Press Button',
    description: 'Tactile hardware-style push button with physical Z-depth shadow lip and click depression.',
    category: 'buttons',
    tags: ['button', '3d', 'tactile', 'press'],
    technologies: ['HTML5', 'CSS3'],
    complexity: 'Beginner',
    responsive: true,
    accessibility: 'Immediate press feedback on mouse and keyboard Space/Enter',
    dependencies: 'None',
    usage: 'Press and hold to feel the mechanical travel depth.',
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
    js: ''
  },
  {
    id: 'morphing-button',
    name: 'Morphing Button',
    description: 'Interactive action button that smoothly morphs into a confirmed checkmark badge and resets.',
    category: 'buttons',
    tags: ['button', 'morph', 'state', 'feedback'],
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    complexity: 'Intermediate',
    responsive: true,
    accessibility: 'Live status text update announces completion to assistive tech',
    dependencies: 'None',
    usage: 'Click to morph from Save Changes into a confirmed checkmark.',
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
  btn.textContent = '✓';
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
    id: 'loading-button',
    name: 'Loading Button',
    description: 'Async-ready button managing idle, loading spinner, and completed confirmation states.',
    category: 'buttons',
    tags: ['button', 'loading', 'spinner', 'async'],
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    complexity: 'Beginner',
    responsive: true,
    accessibility: 'Sets aria-busy and disabled during pending work',
    dependencies: 'None',
    usage: 'Click to simulate an asynchronous save with automatic completion.',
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
    id: 'toggle-switch',
    name: 'Toggle Switch',
    description: 'Accessible role="switch" control with smooth sliding thumb and live state label.',
    category: 'buttons',
    tags: ['switch', 'toggle', 'control', 'a11y'],
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    complexity: 'Beginner',
    responsive: true,
    accessibility: 'Uses role="switch", aria-checked, and visible On/Off text state',
    dependencies: 'None',
    usage: 'Click or press Space/Enter to toggle.',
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
    id: 'animated-checkbox',
    name: 'Animated Checkbox',
    description: 'Native accessible checkbox styled with an SVG stroke-draw checkmark animation.',
    category: 'buttons',
    tags: ['checkbox', 'svg', 'form', 'control'],
    technologies: ['HTML5', 'CSS3', 'SVG'],
    complexity: 'Beginner',
    responsive: true,
    accessibility: 'Uses native <input type="checkbox"> with keyboard and screen reader support',
    dependencies: 'None',
    usage: 'Toggle options cleanly with crisp SVG stroke transitions.',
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
    js: ''
  },
  {
    id: 'radio-button-group',
    name: 'Radio Button Group',
    description: 'Accessible segmented radio card group with keyboard arrow navigation and live selection indicator.',
    category: 'buttons',
    tags: ['radio', 'group', 'selection', 'control'],
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    complexity: 'Beginner',
    responsive: true,
    accessibility: 'Uses native fieldset, legend, and radio inputs',
    dependencies: 'None',
    usage: 'Select a target rendering tier using click or arrow keys.',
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
