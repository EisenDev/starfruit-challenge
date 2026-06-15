# Submission Notes: Starfruit Express Redesign

This document outlines the implementation guidelines, performance objectives, accessibility considerations, and deployment checklist for the Starfruit Express redesign.

---

## 1. Production Implementation Checklist
Before deploying the code, ensure the following steps are verified:
- [ ] **Asset Optimization**: High-resolution kitchen and produce imagery must be compressed (WebP/AVIF format) to minimize layout shifts (LCP < 2.5s).
- [ ] **Responsive Viewports**: All components must be tested across mobile (375px), tablet (768px), laptop (1024px), and desktop (1440px) sizes.
- [ ] **Animation Integrity**: Verify that SVG node animations and timeline slider drags run at a stable 60fps without layout jittering.
- [ ] **Data Simulator Validation**: Ensure calculators and sliders perform mathematical calculations accurately based on standard distributor markup figures.

---

## 2. Performance & SEO Best Practices
- **SEO Elements**: Every main page must include a single `<h1>` tag, proper heading hierarchy (`h1` -> `h2` -> `h3`), descriptive meta titles, and alt text for images.
- **Semantic HTML**: Use native container tags like `<section>`, `<article>`, `<aside>`, and `<nav>` to facilitate easy search engine indexing.
- **Fast Load Target**: Keep core bundle size small by avoiding large JavaScript libraries. Use native CSS Custom Properties and Vanilla JS for sliders and graphs to ensure immediate page delivery.

---

## 3. Accessibility (A11y)
- **Contrast Ratios**: All text (Inter body and Cormorant display) must maintain a minimum contrast ratio of 4.5:1 against the Ivory cream backdrop.
- **Keyboard Navigation**: The interactive kitchen slider, savings calculator inputs, and architecture nodes must be focusable (`tabindex`) and controllable using arrow/tab keys.
- **ARIA Attributes**: Use explicit attributes (e.g. `aria-valuenow`, `aria-valuemin`, `aria-valuemax` on simulators and slider components).

---

## 4. Architectural Summary
- Core styles are encapsulated in `/app/index.css` to prevent selector conflicts.
- Interactive scripts are isolated in dedicated component files for easier maintainability.
- Motion easings are standardized across the site using CSS variables.

---

## Related Documents
- Refer back to the core objectives in the [DESIGN_STRATEGY.md](file:///home/eisen/starfruit/docs/DESIGN_STRATEGY.md).
- Verify styling guidelines in the [DESIGN_SYSTEM.md](file:///home/eisen/starfruit/docs/DESIGN_SYSTEM.md).
