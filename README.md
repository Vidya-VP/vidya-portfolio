# Vidya Patil — 3D Developer Portfolio

A modern, interactive portfolio for **Vidya Patil**, Software Developer based in Bengaluru. Built with React, Tailwind CSS, Three.js, and Framer Motion.

The site features a live wireframe particle core with orbiting rings, cursor parallax, touch-drag interaction, scroll-linked camera movement, glassmorphism cards, scroll-reveal animations, tilt project cards, and a validated contact form.

---

## Quick start

**Prerequisites:** Node.js 20.19+ (or 22.12+) and npm.

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev

# 3. Build for production
npm run build

# 4. Preview the production build
npm run preview
```

The dev server runs at `http://localhost:5173`.

### Installing the 3D & animation stack manually

If you are recreating this project from scratch, install the runtime dependencies with:

```bash
npm install three @react-three/fiber framer-motion lucide-react react react-dom
```

Then install the Vite + Tailwind toolchain:

```bash
npm install -D vite @vitejs/plugin-react tailwindcss @tailwindcss/vite
```

---

## Tech stack

| Layer | Tooling |
| --- | --- |
| Framework | React 19 + Vite |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite`) |
| 3D | Three.js + `@react-three/fiber` |
| Animation | Framer Motion |
| Icons | Lucide React + custom brand SVGs |
| Fonts | Inter, Space Grotesk, JetBrains Mono (Google Fonts) |

---

## Project structure

```text
.
├── index.html
├── vite.config.js
├── public/
│   └── favicon.svg
└── src/
    ├── App.jsx                  # Page composition + fixed background layers
    ├── main.jsx
    ├── index.css                # Tailwind theme, glass/button styles, animations
    ├── data/
    │   └── portfolio.js         # Single source of truth for all content
    ├── hooks/
    │   └── useMediaQuery.js     # Responsive + reduced-motion hooks
    └── components/
        ├── Navbar.jsx           # Scroll-aware nav + mobile menu
        ├── Hero.jsx             # Hero copy, CTAs, floating badges, tech marquee
        ├── Hero3D.jsx           # Three.js scene, mouse parallax, scroll rig, fallbacks
        ├── About.jsx            # Summary + terminal-style profile card
        ├── Skills.jsx           # Categorized skill cards with hover states
        ├── Projects.jsx         # 3D tilt cards with tech tags and highlights
        ├── Education.jsx        # Timeline + animated academic snapshot
        ├── Contact.jsx          # Validated contact form + contact links
        ├── Footer.jsx
        ├── TiltCard.jsx         # Reusable mouse-tilt + spotlight wrapper
        ├── Reveal.jsx           # Scroll-reveal primitives
        ├── SectionHeading.jsx
        ├── BrandIcons.jsx       # GitHub / LinkedIn SVGs
        ├── ScrollProgress.jsx
        └── CursorGlow.jsx
```

---

## Features

### 3D hero scene
- Nested cyan/violet wireframe icosahedron core with a faceted body, glowing corner nodes, and a pulsing nucleus.
- Three tilted orbital rings with glowing satellites.
- Additive cyan/violet particle dust — no image textures or shader-heavy materials.
- Cursor parallax on desktop, touch-drag rotation on mobile (release eases back home) + scroll-linked camera dolly.
- Pauses the render loop when the hero scrolls out of view.

### Performance & fallbacks
- Lower geometry, node count, particle count, DPR, ring glow, and disabled antialiasing on screens under 768px.
- WebGL capability detection with a CSS orb fallback.
- Full fallback for `prefers-reduced-motion` visitors.
- Graphite grid, gradient glows, and glass surfaces are pure CSS — no external image assets.

### Interaction & content
- Smooth-scrolling nav with active-section highlighting and an animated pill.
- Resume download links in the hero and desktop navbar (`public/Vidya_Patil_Resume.pdf`).
- Scroll-triggered reveal animations throughout.
- Project cards tilt in 3D and follow the pointer with a cyan/violet spotlight.
- Categorized skills with six interactive domains.
- Education timeline with animated score bars.
- Contact form with accessible inline validation, `mailto` handoff, and one-click email copy.
- Keyboard-friendly markup, skip link, focus states, and `aria-invalid` / `role="alert"` on form errors.

---

## Customizing content

Nearly all text and links live in **`src/data/portfolio.js`**:

- `profile` — name, role, location, email, phone, social URLs, summary, hero tagline.
- `skills` — categories, accents, and tags.
- `projects` — titles, categories, highlights, tech stacks.
- `education` — degrees, institutions, periods, scores.
- `navLinks`, `techMarquee`, `focusAreas`.

Theme tokens live in the `@theme` block of **`src/index.css`** (`--color-ink-900`, `--color-cyan-accent`, `--color-violet-accent`, font families). Component-level glass/button styles are in the same file.

> The contact form deliberately uses a `mailto:` handoff, so no backend or API keys are required. Submissions open the visitor's email client with the message prefilled.

### Resume PDF

The resume buttons link to **`/Vidya_Patil_Resume.pdf`** with the HTML `download` attribute. The current PDF lives at:

```text
public/Vidya_Patil_Resume.pdf
```

To publish an updated resume, replace that file while keeping the same filename. Vite copies files from `public/` into the build output automatically, so the same path works in development and production.

---

## Deployment

`npm run build` outputs a static site to `dist/`. Deploy that folder to Vercel, Netlify, Cloudflare Pages, or any static host.

No environment variables are required.
