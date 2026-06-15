# Section 1: Hero Section Specification

This document defines the visual layout, typographic details, component structure, assets, and motion specifications for the redesigned landing page Hero section of Starfruit Express.

---

## 1. Visual Layout & Composition

Based on the target editorial design, the Hero section uses a split-screen structure over a warm `#F7F3EE` backdrop:

```
+-----------------------------------------------------------------------------------------+
|  Time is Money. We Save You Both.                                                       |
|                                                                                         |
|  RESTAURANTS                                              +--------------------------+  |
|  ARE WORKING                                              |  [Floating Card 1]       |  |
|  HARDER THAN EVER                                         |  $10M+ Hidden Profits    |  |
|  while keeping                                            +--------------------------+  |
|  less profit.                                                          /                |
|                                                     +-----------------+                 |
|  We help restaurants uncover hidden                 | [Floating Card 2]               |  |
|  profits, simplify purchasing...                    | 1,000+ Served   |                 |
|                                                     +-----------------+                 |
|  [ Talk with our team -> ]  [ See how we help > ]         /                             |
|                                                          /                              |
|  (Avatars) 4.9/5 Stars    [Shield] Trusted               /  [ Cliffside Restaurant ]    |
|                                                          /  [ Sunset & Clouds Backdrop ]|
+-----------------------------------------------------------------------------------------+
```

### Left Column (Copy & Editorial Details)
*   **Tagline Divider**: A thin green horizontal rule leading into the phrase *"Time is Money. We Save You Both."* in medium weight green serif.
*   **Main Display Heading**: 
    *   `font-family: 'Cormorant Garamond'`
    *   *"Restaurants are working harder than ever"* in deep forest green/charcoal.
    *   *"while keeping less profit."* in warm orange-gold (`#D8923A`) with a custom bottom gradient underline (orange to emerald).
*   **Description Text**: *"We help restaurants uncover hidden profits, simplify purchasing, and reduce operational stress — all without adding more work to your team."* in body sans-serif (`Inter`).
*   **Call-to-Action Group**:
    *   *Primary Button*: `"Talk with our team ->"` - Deep emerald green background, white text, pill-shaped, hover scaling.
    *   *Secondary Button*: `"See how we help >"` - Cream backdrop with a thin orange-gold border, dark text, pill-shaped.
*   **Trust Indicators**:
    *   *Social Proof*: Three stacked overlapping round operator avatars next to 5 gold stars and the text *"4.9/5 from 300+ restaurants"*.
    *   *Sovereign Trust*: A green checkmark shield next to the text *"Trusted by operators across North America"*.

### Right Column (Cinematic Showcase & Telemetry)
*   **Backdrop**: High-contrast, premium photograph of a cliffside luxury restaurant overlooking mountains and a sea of clouds at sunset.
*   **Glider Trajectory**: A dotted curved vector path sweeping up from bottom-left to top-center, with a white paper airplane glider flying upwards along it.
*   **Staggered Floating Cards**: Connected along the dotted trajectory:
    1.  **$10M+** in hidden profits found for clients (with coin icon).
    2.  **1,000+** restaurants served (with bag icon).
    3.  **100+** hours saved per location / year (with clock icon).
    4.  **Built on** real conversations with operators (with shield icon).
*   **The Promise Badge**: Floating in the bottom right corner of the media frame is a dark glassmorphic capsule badge:
    *   *"OUR PROMISE"* (Small label)
    *   *"The Restaurant's Ally - We only get paid when you profit."* (Main title)
    *   *Icon*: Glowing teal circular hand-heart badge.

---

## 2. Component Structure

```
src/components/hero/
├── Hero.tsx              # Main coordinate wrapper
├── HeroHeadline.tsx      # Split display typography and tagline
├── HeroDescription.tsx   # Body text and description
├── HeroActions.tsx       # Pill button CTA components
├── HeroStats.tsx         # Bottom trust indicators (stars, shields, avatars)
├── HeroImage.tsx         # Background sunset media wrapper
├── FloatingCards.tsx     # Curved dotted path & staggered telemetry cards
└── HeroAnimations.tsx    # Animation states and transition configs
```

---

## 3. Motion Specs

*   **Entrance Reveal**:
    *   Display heading lines mask reveal upwards with `y: [30, 0]` and `opacity: [0, 1]`.
    *   Secondary elements (tagline, description, buttons) fade and slide up sequentially (staggered by `0.1s`).
    *   Dotted path draws in using `strokeDashoffset` from `100` to `0`.
    *   Telemetry cards float in one-by-one following the trajectory path.
*   **Active Hover**:
    *   Primary buttons expand scale slightly (`scale: 1.02`).
    *   Telemetry cards have a subtle hover translateY offset and shadow blur expand.
*   **Parallax**:
    *   Slight scroll-driven parallax shift between the background cliffside image and the overlaying telemetry cards.
