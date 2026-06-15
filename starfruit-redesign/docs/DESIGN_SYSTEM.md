# Design System: Starfruit Express Redesign

This document serves as the single source of truth for the styling, spacing, typography, and motion principles across all redesigned sections of Starfruit Express.

---

## 1. Color Tokens

We utilize premium hospitality-grade colors to create a warm, luxury editorial backdrop.

| CSS Variable | Hex Code | Usage |
| :--- | :--- | :--- |
| `--background` | `#F7F3EE` | Warm cream/ivory background |
| `--primary-green` | `#2F6A52` | Deep editorial Forest Green (Primary brand accent) |
| `--secondary-green` | `#6C8C7A` | Muted Sage Green for sub-borders, badges, secondary indicators |
| `--accent-orange` | `#D8923A` | Warm Tangerine/Gold for highlights, active tabs, CTA borders |
| `--text-primary` | `#1C1C1C` | Charcoal black for high-contrast legible headings |
| `--text-secondary` | `#565656` | Soft slate grey for readable body copy |

---

## 2. Typography Hierarchy

*   **Display Header**: *Cormorant Garamond* (Elegant Serif, lightweight, tracking-tight).
*   **Body Font**: *Inter* (Neutral Sans-serif, high legibility, optimized leading).
*   **Labels / Tech Indicators**: *IBM Plex Mono* (Structured Monospace, spaced uppercase).

### Font Scale Settings
*   **Display 1 (Hero)**: `font-size: 3.5rem` to `4.5rem`, `line-height: 1.1`, `font-weight: 300` (light) or `400` (normal).
*   **Section Header**: `font-size: 2.25rem` to `2.75rem`, `line-height: 1.2`, `font-weight: 400`.
*   **Body Copy**: `font-size: 1rem`, `line-height: 1.6`, `font-weight: 400`.
*   **Caps Label**: `font-size: 0.75rem`, `letter-spacing: 0.15em`, `text-transform: uppercase`, `font-weight: 600`.

---

## 3. Spacing Grid (8px Base System)
All margins, paddings, and flex/grid gaps must adhere to the 8px layout system:
- `8px` (xs)
- `16px` (sm)
- `24px` (md)
- `32px` (lg)
- `48px` (xl)
- `64px` (2xl)
- `96px` (3xl)
- `128px` (4xl)

---

## 4. Container Corner Radius
Avoid sharp tech edges. Containers use organic rounded shapes:
- **Card Containers**: `16px`
- **Section Elements**: `24px`
- **Large Layout Media Blocks**: `32px`
- **Pill Buttons & Badges**: `9999px` (Full circle)

---

## 5. Luxury Shadows
We avoid harsh, saturated startup shadows in favor of soft, diffused luxury lighting shadows:
```css
/* Diffused luxury shadow (representing ambient lighting reflection) */
box-shadow: 0 10px 40px -15px rgba(28, 28, 28, 0.04), 
            0 24px 64px -20px rgba(47, 106, 82, 0.05);
```

---

## 6. Motion & Animation Language

Motion must feel organic, purposeful, and premium. **No flashy, bouncy, or over-animated transitions.**

### Motion Rules
*   **Hero Entrance**:
    *   *Navbar*: Fades down.
    *   *Headline*: Letter-by-letter or line-by-line reveal mask.
    *   *Description*: Fade-in.
    *   *Buttons*: Slide-up and fade.
    *   *Stats*: requestAnimationFrame count-up.
    *   *Cards*: Staggered float-in.
*   **Hover Behaviors**:
    *   *Interactions*: Smooth scaling (`scale: 1.02`), soft shadow expansion, and minor parallax translation on cursor tracking.
    *   *Eases*: Standard `cubic-bezier(0.16, 1, 0.3, 1)` (GSAP Power4.out equivalent).
*   **Scroll Behaviors**:
    *   *Smooth Scrolling*: Lenis integration.
    *   *Media Parallax*: Slight zoom-in/out on viewport scroll.
    *   *Section reveals*: Reveal container elements as they enter the screen.
