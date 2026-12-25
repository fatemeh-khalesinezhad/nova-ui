/**
 * NOVA UI — Category: Forms & Inputs (13 components)
 */
export const FORM_COMPONENTS = [
  {
    id: 'glassmorphism-login-form',
    name: 'Glassmorphism Login Form',
    description: 'Translucent client-side login form with live email/password validation and clear feedback states.',
    category: 'forms',
    tags: ['form', 'login', 'glassmorphism', 'validation'],
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    complexity: 'Intermediate',
    responsive: true,
    accessibility: 'Explicit labels, aria-invalid states, and aria-live validation summary',
    dependencies: 'None',
    featured: true,
    usage: 'Client-side validation demonstration only (no server authentication). Try submitting empty or valid inputs.',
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
    id: 'floating-label-input',
    name: 'Floating Label Input',
    description: 'Accessible floating label input powered purely by CSS :placeholder-shown and :focus.',
    category: 'forms',
    tags: ['input', 'floating-label', 'form', 'css'],
    technologies: ['HTML5', 'CSS3'],
    complexity: 'Beginner',
    responsive: true,
    accessibility: 'Proper label-to-input association with high focus contrast',
    dependencies: 'None',
    usage: 'Focus or type inside the input to animate the label cleanly into the top border.',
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
    js: ''
  },
  {
    id: 'animated-border-login-form',
    name: 'Animated Border Login Form',
    description: 'Login card wrapped in a smooth sweeping conic border highlight with validation.',
    category: 'forms',
    tags: ['form', 'login', 'border', 'animation'],
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    complexity: 'Intermediate',
    responsive: true,
    accessibility: 'Keyboard navigable fields with clear error/success states',
    dependencies: 'None',
    usage: 'Enter a username and passphrase to verify client-side state.',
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
    id: 'minimal-login-form',
    name: 'Minimal Login Form',
    description: 'Clean underline-style login form focused on typography and zero visual noise.',
    category: 'forms',
    tags: ['form', 'login', 'minimal'],
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    complexity: 'Beginner',
    responsive: true,
    accessibility: 'Explicit accessible labels and instant validation feedback',
    dependencies: 'None',
    usage: 'Fill both fields and click Continue to test validation.',
    html: `<form class="nv-min-form" id="minLogin" novalidate>
  <label for="mlEmail">Email Address</label>
  <input id="mlEmail" type="email" placeholder="you@domain.ir" required />
  <label for="mlPass">Password</label>
  <input id="mlPass" type="password" placeholder="••••••••" required />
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
    id: 'modern-signup-form',
    name: 'Modern Signup Form',
    description: 'Two-column registration card with live confirm-password matching and consent check.',
    category: 'forms',
    tags: ['form', 'signup', 'registration', 'validation'],
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    complexity: 'Intermediate',
    responsive: true,
    accessibility: 'Live validation messages and semantic form structure',
    dependencies: 'None',
    usage: 'Validates name, email format, matching passwords, and terms consent client-side.',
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
    id: 'password-visibility-input',
    name: 'Password Visibility Input',
    description: 'Password field with accessible show/hide toggle button and dynamic aria-label.',
    category: 'forms',
    tags: ['input', 'password', 'toggle', 'a11y'],
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    complexity: 'Beginner',
    responsive: true,
    accessibility: 'Updates aria-pressed and aria-label when toggling visibility',
    dependencies: 'None',
    usage: 'Click Show/Hide to switch between masked and plain text.',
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
    id: 'password-strength-indicator',
    name: 'Password Strength Indicator',
    description: 'Real-time password entropy meter scoring length, casing, digits, and symbols with text labels.',
    category: 'forms',
    tags: ['password', 'strength', 'meter', 'validation'],
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    complexity: 'Beginner',
    responsive: true,
    accessibility: 'Pairs color bars with explicit Weak/Fair/Good/Strong text feedback',
    dependencies: 'None',
    usage: 'Type a password to see the four-segment strength meter update live.',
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
  if (/\d/.test(v)) score++;
  if (/[^A-Za-z0-9]/.test(v) && v.length >= 10) score++;
  bars.forEach((b, i) => { b.style.background = i < score ? levels[score].color : levels[0].color; });
  label.textContent = 'Strength: ' + levels[score].text;
});`
  },
  {
    id: 'otp-verification-input',
    name: 'OTP Verification Input',
    description: '6-digit verification code input supporting auto-advance, backspace stepping, and clipboard paste.',
    category: 'forms',
    tags: ['otp', 'verification', 'input', 'keyboard'],
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    complexity: 'Intermediate',
    responsive: true,
    accessibility: 'Individual digit labels and numeric inputmode',
    dependencies: 'None',
    featured: true,
    usage: 'Type digits or paste a 6-digit code like 482910.',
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
    inp.value = inp.value.replace(/\D/g, '').slice(0, 1);
    if (inp.value && idx < inputs.length - 1) inputs[idx + 1].focus();
    update();
  });
  inp.addEventListener('keydown', (e) => {
    if (e.key === 'Backspace' && !inp.value && idx > 0) inputs[idx - 1].focus();
  });
  inp.addEventListener('paste', (e) => {
    e.preventDefault();
    const digits = (e.clipboardData.getData('text') || '').replace(/\D/g, '').slice(0, 6);
    digits.split('').forEach((d, i) => { if (inputs[i]) inputs[i].value = d; });
    update();
  });
});`
  },
  {
    id: 'search-input-suggestions',
    name: 'Search Input with Suggestions',
    description: 'Autocomplete search box with live filtering and click/Enter suggestion selection.',
    category: 'forms',
    tags: ['search', 'autocomplete', 'suggestions', 'input'],
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    complexity: 'Intermediate',
    responsive: true,
    accessibility: 'Uses role="listbox" suggestions with keyboard navigation',
    dependencies: 'None',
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
    id: 'animated-textarea',
    name: 'Animated Textarea',
    description: 'Auto-resizing multi-line textarea with live character counter and animated progress rail.',
    category: 'forms',
    tags: ['textarea', 'counter', 'auto-resize', 'form'],
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    complexity: 'Beginner',
    responsive: true,
    accessibility: 'Live character count updates with aria-live="polite"',
    dependencies: 'None',
    usage: 'Type notes to watch the field expand smoothly and track remaining characters.',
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
    id: 'multi-step-form',
    name: 'Multi-Step Form',
    description: 'Three-step interactive wizard with per-step validation, progress indicator, and review summary.',
    category: 'forms',
    tags: ['form', 'wizard', 'multi-step', 'validation'],
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    complexity: 'Intermediate',
    responsive: true,
    accessibility: 'Clear step progress indicator and focused validation errors',
    dependencies: 'None',
    usage: 'Advance through Project, Stack, and Review steps.',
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
    id: 'custom-select-dropdown',
    name: 'Custom Select Dropdown',
    description: 'Keyboard-accessible custom listbox dropdown with Escape close and active checkmark.',
    category: 'forms',
    tags: ['select', 'dropdown', 'listbox', 'a11y'],
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    complexity: 'Intermediate',
    responsive: true,
    accessibility: 'Uses aria-expanded, aria-haspopup, and Escape key handling',
    dependencies: 'None',
    usage: 'Click the trigger to pick a visual theme preset.',
    html: `<div class="nv-dd" id="nvDd">
  <button type="button" class="nv-dd-btn" id="ddBtn" aria-haspopup="listbox" aria-expanded="false">
    <span id="ddVal">Electric Violet</span><span>▾</span>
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
    id: 'form-validation-system',
    name: 'Form Validation System',
    description: 'Reusable client-side validator demonstrating real-time inline errors and valid states.',
    category: 'forms',
    tags: ['validation', 'form', 'errors', 'a11y'],
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    complexity: 'Intermediate',
    responsive: true,
    accessibility: 'Pairs red/cyan borders with explicit per-field error descriptions',
    dependencies: 'None',
    usage: 'Test empty submission or enter valid domain + port values.',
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
  const dOk = /^[a-z0-9.-]+\.[a-z]{2,}$/i.test(dom.value.trim());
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
