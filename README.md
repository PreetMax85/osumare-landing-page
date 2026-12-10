# Osumare — Real Estate Digital Marketing Landing Page

**Live Preview:** https://preetmax85.github.io/osumare-landing-page/

Responsive, accessible landing page built from the Osumare Marketing Solutions Figma design using semantic HTML5, modern CSS3, and lightweight vanilla JavaScript (bundled with Vite).

## Tech Stack

- **HTML5** — Semantic landmarks (`header`, `nav`, `main`, `section`, `article`, `footer`), proper heading hierarchy, and accessible interactive controls.
- **CSS3** — Design tokens via CSS Custom Properties (`tokens.css`), mobile-first responsive Grid/Flexbox layouts, fluid `clamp()` typography, and `prefers-reduced-motion` support.
- **Vanilla JavaScript (ES Modules)** — Partner testimonial carousel, accessible story modal, single-open FAQ accordion, and client-side contact form validation.
- **Vite** — Fast local dev server and optimized production bundle (`4.4 kB` CSS / `2.1 kB` JS gzipped).

## Getting Started

```bash
npm install
npm run dev
```

Build for production and preview locally:

```bash
npm run build
npm run preview
```

## Project Structure

```text
├── index.html
├── vite.config.js
├── package.json
└── src/
    ├── assets/
    │   ├── icons/       # Vector SVGs exported from Figma
    │   └── images/      # Illustrations & WebP/PNG optimized imagery
    ├── scripts/
    │   └── main.js      # Carousel, modal, accordion, and form validation
    └── styles/
        ├── tokens.css   # Color, typography, spacing, and shadow variables
        ├── base.css     # Reset, accessibility utilities, and button styles
        └── sections.css # Section layouts and responsive breakpoints
```

## Performance & Accessibility

- **Image Optimization:** Large raster images converted to WebP with `<picture>` PNG fallbacks (e.g., testimonial photo reduced from `1.3 MB` to `28 kB`, logo from `232 kB` to `13 kB`).
- **Loading Strategy:** Hero illustration uses `fetchpriority="high"`; all below-the-fold images use `loading="lazy"`, `decoding="async"`, and explicit `width`/`height` attributes to prevent layout shift (CLS).
- **WCAG 2.1 AA:** Skip-to-content link, `:focus-visible` rings, keyboard-operable accordion and modal (`Escape` to close, focus restoration), `aria-live` status updates, and labeled form fields with inline validation.

## Design Review & Refinements

While keeping layout, typography, colors, and spacing faithful to the Figma file, a few template copy inconsistencies were cleaned up for real estate domain consistency:

- Updated **Automotive SEO** → **Real Estate SEO** and adjusted automotive-specific copy in **Content Excellence**.
- Standardized title casing (**Video Marketing**) and removed the stray trailing colon on **Mobile-First Success**.
- Differentiated the duplicate **"Driving Property Inquiries to Conversions"** section heading into **"Strategies That Convert Property Inquiries"**.
- Updated the testimonials section from **"Pharma Partners"** to **"Real Estate Partners"** (with working carousel navigation across three partner quotes).
- Replaced the three repeated **"3. How does Osumare measure campaign success?"** FAQ labels with distinct, numbered (`1–3`) real estate marketing questions.
- Corrected the contact form email placeholder from *"Enter your Total No of Vehicles:"* to *"Enter your email"*.
