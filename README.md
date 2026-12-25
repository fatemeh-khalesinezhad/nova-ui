# NOVA UI

**The Frontend Experience Library.**

NOVA UI is a static, zero-framework frontend component library, 3D showcase, and interactive sandboxed code playground built with pure HTML5, CSS3, and modular ES6+ JavaScript.

Production URL: `https://novaui.fatemeh-khalesinejad.ir/`  
Main Website: `https://fatemeh-khalesinejad.ir/`

---

## Screenshots

- **Dashboard**: Overview hero, live catalog summary counters, featured interactive previews, and category directory.
- **Explore & Categories**: Live search, multi-facet filtering by category, technology, complexity, and tag, plus sorting controls.
- **Component Detail**: Responsive preview workbench (Desktop / Tablet / Mobile), background switcher, live CSS token customizer, and syntax-highlighted code viewer.
- **Interactive Playground**: Split HTML/CSS/JavaScript editor running inside a sandboxed `iframe` with syntax validation and runtime error reporting.

*(Capture production screenshots after deploying to your hosting provider and place them under `assets/images/`.)*

---

## Main Features

- **104 Working Components** across 10 curated categories with zero placeholder entries.
- **Sandboxed Live Previews** isolated via `<iframe sandbox="allow-scripts">` and lazy-mounted with `IntersectionObserver` for smooth scrolling performance.
- **Component Detail Workbench**: Desktop/Tablet/Mobile viewport switching, Midnight/Navy/Grid/Light preview backdrops, Reset, and Fullscreen inspection.
- **Live Customization System**: Real-time adjustment of primary color, secondary color, surface background, border radius, shadow intensity, animation speed, direction, and font size — dynamically updating both the preview and copyable CSS.
- **Code Viewer & Exporter**: Syntax-highlighted HTML, CSS, and JavaScript tabs with line numbers, one-click Copy HTML/CSS/JS/All, and standalone `.html` file downloads.
- **Interactive Playground**: Dedicated HTML/CSS/JS editor with template selector, pre-run JavaScript syntax validation, live runtime console/error bridge, and standalone export.
- **Personal Workspace**: Persistent Favorites, Recently Viewed history, custom Collections (create, rename, delete, add/remove components), and Settings backed by resilient `localStorage` with automatic corruption recovery.
- **Accessibility & Motion Discipline**: Semantic landmarks, keyboard navigation (`Ctrl+K` quick search, `Escape` dismissal, arrow-key tabs), visible focus rings, and `prefers-reduced-motion` support.

---

## Component Categories

1. **Buttons & Controls** (15 components)
2. **Forms & Inputs** (13 components)
3. **Cards & Layouts** (12 components)
4. **Navigation** (8 components)
5. **Animations & Motion** (15 components)
6. **3D Playground** (12 components)
7. **Interactive Effects** (9 components)
8. **Loaders** (8 components)
9. **Backgrounds** (8 components)
10. **Mini Experiments** (4 components)

---

## Technology Stack

- **HTML5** (semantic landmarks, ARIA where needed, sandboxed `srcdoc` previews)
- **CSS3** (CSS Grid, Flexbox, Custom Properties, 3D Transforms, `@property`, SVG filters)
- **Vanilla JavaScript (ES6+ Modules)** — no React, Vue, Angular, Next.js, or Tailwind runtime dependency
- **HTML5 Canvas, SVG & WebGL** for interactive graphics and creative coding experiments
- **Static build compatibility** via relative asset paths and hash-based client routing

---

## Project Architecture

```text
NOVA-UI/
├── index.html                  # Application entry point & SEO/Open Graph metadata
├── 404.html                    # Custom static 404 fallback page
├── assets/
│   └── icons/
│       └── favicon.svg         # Brand SVG favicon
├── css/
│   ├── reset.css               # Base reset, focus states, reduced-motion support
│   ├── variables.css           # Brand palette, spacing, type, motion, z-index tokens
│   ├── typography.css          # Display, body, monospace, and tabular figure rules
│   ├── layout.css              # Collapsible sidebar, mobile drawer, sticky topbar
│   ├── components.css          # Reusable buttons, cards, filters, modals, toasts
│   ├── dashboard.css           # Hero, category grid, collections, settings, about
│   ├── playground.css          # Detail workbench, code viewer, customizer, editors
│   └── responsive.css          # Laptop, tablet, and mobile breakpoints
├── js/
│   ├── app.js                  # Shell controller, navigation, keyboard shortcuts
│   ├── router.js               # Static-safe hash router
│   ├── catalog.js              # Centralized data-driven component registry
│   ├── search.js               # Multi-field relevance search engine
│   ├── filters.js              # Multi-facet filtering and sorting engine
│   ├── favorites.js            # Favorites & recently viewed store
│   ├── collections.js          # Personal collections CRUD store
│   ├── storage.js              # Safe LocalStorage adapter with corruption recovery
│   ├── preview-manager.js      # Sandboxed iframe builder, customizer, lazy observer
│   ├── code-viewer.js          # Syntax highlighter, clipboard, standalone downloader
│   ├── detail-view.js          # Component detail page & customizer UI
│   ├── playground.js           # Dedicated sandboxed interactive playground
│   ├── workspace-views.js      # Dashboard, Explore, Favorites, Collections, Settings, About
│   ├── ui-helpers.js           # Cards, command search modal, collection modal, toasts
│   └── icons.js                # Zero-dependency inline SVG icon set
├── data/
│   └── categories.json         # Category definitions & icons
├── components/
│   ├── buttons/index.js
│   ├── forms/index.js
│   ├── cards/index.js
│   ├── navigation/index.js
│   ├── animations/index.js
│   ├── 3d/index.js
│   ├── interactions/index.js
│   ├── loaders/index.js
│   ├── backgrounds/index.js
│   └── experiments/index.js
├── tests/
│   └── nova.test.ts            # Unit test suite covering catalog, search, storage, router
├── README.md
└── LICENSE
```

---

## Local Setup

You can open `index.html` directly in any modern browser by double-clicking it (`file://`), or run it with a local development server:

```bash
# Development server (port 3000)
npm run dev

# Rebuild js/nova-bundle.js after editing modular JS source files
npm run bundle

# Build static production output into dist/
npm run build

# Run unit tests
npx --yes tsx --test tests/nova.test.ts
```

---

## Component Registration & Adding New Components

NOVA UI is completely data-driven. Adding a new component requires zero dashboard layout edits:

1. Open the relevant category module under `components/<category>/index.js`.
2. Append a new component object with the standard schema:
   - `id` (unique kebab-case slug)
   - `name`, `description`, `category`, `tags`, `technologies`, `complexity`
   - `responsive`, `accessibility`, `dependencies`, `usage`
   - `html`, `css`, `js` (complete standalone code using optional `--nova-*` CSS custom properties)
3. The component is automatically indexed in `js/catalog.js` and immediately appears in Dashboard counts, Explore, Category views, Search, Filters, Detail View, and the Playground.

---

## Customization System

Components consume standardized CSS custom properties injected into the sandboxed preview:

- `--nova-primary`
- `--nova-secondary`
- `--nova-surface`
- `--nova-radius`
- `--nova-shadow-alpha`
- `--nova-speed`
- `--nova-direction`
- `--nova-font-size`

Adjusting controls on any Component Detail page updates the live iframe immediately and updates the CSS tab, Copy All output, and downloaded standalone `.html` bundle.

---

## Playground Instructions

1. Open **Playground** from the sidebar or click **Open in Playground** on any component page.
2. Switch between `index.html`, `style.css`, and `script.js` tabs.
3. Click **Run** (or press `Ctrl+Enter` / `Cmd+Enter`) to execute inside the sandboxed iframe.
4. Syntax and runtime errors are caught and displayed in the Playground console banner without impacting the main NOVA UI shell.
5. Click **Copy** or **Export** to save your modified standalone HTML file.

---

## Deployment Guide (`https://novaui.fatemeh-khalesinejad.ir/`)

NOVA UI is a 100% static site with relative asset paths (`./`) and hash routing, so you can upload it directly to any static host (cPanel / DirectAdmin shared hosting, GitHub Pages, Cloudflare Pages, Netlify, Vercel, Nginx, or Apache) or open `index.html` locally by double-clicking it.

### Option 1: cPanel / DirectAdmin Hosting (Same server as `fatemeh-khalesinejad.ir`)

1. In cPanel/DirectAdmin, open **Domains / Subdomains** and create the subdomain `novaui.fatemeh-khalesinejad.ir` (document root e.g. `/public_html/novaui` or `/novaui.fatemeh-khalesinejad.ir`).
2. Upload these files/folders into that subdomain's folder (no build step required after downloading):
   - `index.html`
   - `404.html`
   - `css/`
   - `js/nova-bundle.js` (or the whole `js/` folder)
   - `assets/`
   - `data/`
   *(Alternatively, run `npm run build` and upload the contents of `dist/`.)*
3. Enable free SSL/TLS (AutoSSL / Let's Encrypt) for `novaui.fatemeh-khalesinejad.ir`.
4. Optional custom 404 in `.htaccess`: `ErrorDocument 404 /404.html`.

### Option 2: GitHub Pages / Cloudflare Pages / Netlify

1. Push the project to a GitHub repository (the root already includes a `CNAME` file set to `novaui.fatemeh-khalesinejad.ir`).
2. Enable **GitHub Pages** (Deploy from branch `main`, root `/`) — or connect the repo to **Cloudflare Pages** / **Netlify** (publish directory `/` or `dist` after `npm run build`).
3. In your DNS panel for `fatemeh-khalesinejad.ir`, add a **CNAME** record:
   - **Type**: `CNAME`
   - **Name / Host**: `novaui`
   - **Target / Value**: `<your-github-username>.github.io` (or your Cloudflare Pages / Netlify target domain)
4. Enable **Enforce HTTPS** once DNS propagates (typically 5–30 minutes).

### Verify Production Deployment

1. Open `https://novaui.fatemeh-khalesinejad.ir/` and confirm the Dashboard loads over HTTPS with zero console or 404 errors.
2. Refresh on `#/explore` and `#/component/interactive-3d-cube`.
3. Navigate to a nonexistent path such as `/missing-page` and confirm `404.html` renders cleanly.

---

## Known Limitations

- Favorites, Collections, Recently Viewed history, and Settings are stored locally per browser in `localStorage` (no cloud sync by design).
- WebGL Shader Plasma falls back gracefully to a static Canvas 2D gradient on devices where WebGL is disabled.
- All authentication form components validate inputs client-side for demonstration only and do not connect to a backend server.

---

## Credits & License

Created for **NOVA UI** (`https://novaui.fatemeh-khalesinejad.ir/`) — part of [`fatemeh-khalesinejad.ir`](https://fatemeh-khalesinejad.ir/).  
Licensed under the **MIT License** — see [LICENSE](./LICENSE).
