# Design System: Starfruit Express Redesign

This design system establishes the visual foundation for all five redesigned sections, bridging high-end hospitality and modern logistical technology.

---

## 1. Typography

| Font Family | Usage | Characteristics |
| :--- | :--- | :--- |
| **Cormorant Garamond** | Display headings, titles, hero text | Elegant Serif, wide tracking, editorial luxury feel |
| **Inter** | Body copy, descriptions, details | Neutral Sans-Serif, highly readable at all sizes |
| **IBM Plex Mono** | Labels, statistics, telemetry markers | Monospace, uppercase, spaced-out, technical accuracy |

### Typographic Scale
- **Display Heading**: `font-family: 'Cormorant Garamond'; font-size: 4.5rem; line-height: 1.1; font-weight: 300;`
- **Section Heading**: `font-family: 'Cormorant Garamond'; font-size: 2.75rem; line-height: 1.2; font-weight: 400;`
- **Sub-heading**: `font-family: 'Inter'; font-size: 1.25rem; line-height: 1.6; font-weight: 500; color: var(--color-orange);`
- **Body Text**: `font-family: 'Inter'; font-size: 1rem; line-height: 1.6; font-weight: 400; color: var(--color-charcoal);`
- **Label / Telecom**: `font-family: 'IBM Plex Mono'; font-size: 0.75rem; text-transform: uppercase; letter-spacing: 0.15em; font-weight: 600;`

---

## 2. Color Palette (HSL System)

We define colors in HSL to enable smooth state transitions, hover effects, and opacity controls (e.g. glassmorphism).

```css
:root {
  /* Brand Core Colors */
  --color-green-primary: hsl(145, 60%, 15%);    /* Deep luxury Forest Green (#094F29 equivalent) */
  --color-green-light:   hsl(145, 40%, 95%);    /* Soft container green backdrops */
  --color-orange-brand:  hsl(25, 85%, 55%);     /* Warm Secondary Orange / Marigold (#E67E22 equivalent) */
  
  /* Neutral Color Tones */
  --color-cream-bg:      hsl(43, 30%, 96%);     /* Soft luxury Warm Ivory background (#FAF9F6 equivalent) */
  --color-charcoal-txt:  hsl(210, 15%, 12%);    /* Soft high-contrast Charcoal (#1A1A1A equivalent) */
  --color-white:         hsl(0, 0%, 100%);
  
  /* Glassmorphism Overlays */
  --color-glass-white:   hsla(0, 0%, 100%, 0.6);
  --color-glass-border:  hsla(0, 0%, 100%, 0.4);
  --color-border-subtle: hsla(210, 15%, 12%, 0.1);
}
```

---

## 3. Motion & Animation Principles

Animations are tailored to enhance value and trust. No random spin-ins or flash animations; only purposeful visual physics.

### Timing Profiles
- **Page Load Reveal**: `500ms` to `1200ms` staggered delays.
- **Hover Transitions**: `150ms` to `250ms` using `cubic-bezier(0.4, 0, 0.2, 1)`.
- **Scroll Effects**: Parallax movements only. Scroll indicators must guide the reader's eye naturally.

### Transition Easing Curves
- **Standard Transition**: `transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);`
- **Premium Entrance Reveal**: `transition: transform 0.8s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.8s ease-out;`

---

## Related Proposals
- Review [Claude's Minimalist Design](file:///home/eisen/starfruit/docs/claude.md) specifications.
- Review [Gemini's Interactive & Motion Design](file:///home/eisen/starfruit/docs/gemini.md) guidelines.
