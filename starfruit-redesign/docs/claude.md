# Claude's Design Proposal: Starfruit Express Redesign

This document outlines Claude's design guidelines, architectural choices, and component-level redesign proposals for the **Starfruit Express Redesign Challenge**.

---

## 1. Design & Aesthetic Philosophy
Claude's approach focuses on **premium minimalism**, **editorial typography**, and **structured clarity**. The goal is to elevate the brand to a high-end luxury hospitality tier while retaining a clean, sophisticated, and trustworthy technology platform presentation.

- **Grid System**: 12-column rigid grid with generous margins and padding to establish breathing room.
- **Composition**: Left-aligned, structured blocks of text contrasted with high-resolution imagery.
- **Atmosphere**: Calm, luxury, and professional. Minimalist layout with focus on fine lines, high contrast, and white space.

---

## 2. Recommended Styling & Technology Stack
- **Framework**: Next.js (App Router) with Tailwind CSS for rapid, utility-first structured styling.
- **Typography**:
  - **Display / Headers**: *Cormorant Garamond* (Serif, Elegant, Editorial)
  - **Body Text**: *Inter* (Sans-serif, Highly readable, Clean)
  - **Monospace Labels**: *IBM Plex Mono* (Technical, Structured)
- **Palette**:
  - **Base Cream**: `#FAF9F6` (Warm, premium backdrop)
  - **Charcoal**: `#1A1A1A` (Elegant high-contrast text)
  - **Primary Emerald**: `#094F29` (Deep heritage green)
  - **Secondary Marigold**: `#E67E22` (Warm orange accent)

---

## 3. Section Redesign Strategies

### Section 1: Hero
- **Concept**: A split-screen layout. Left side features an editorial title and clean CTA. Right side features a high-fidelity cinematic image of premium ingredients arriving at a luxury restaurant.
- **Interaction**: Gentle fade-in animations on page load (0ms to 600ms).
- **Highlights**: Minimalist value proposition card with key performance indicators (KPIs) in monospace labels.

### Section 2: Typical Tuesday
- **Concept**: Vertical chronological timeline.
- **Aesthetic**: Thin line connectors, clean status indicators.
- **Content**: A side-by-side comparison of "Traditional Broadline Distributor Chaos" vs "Starfruit Express Efficiency".
- **Focus**: Storytelling through text blocks and structural clarity.

### Section 3: Restaurant Next Door
- **Concept**: Interactive side-by-side cards comparing "Restaurant A" (Traditional) and "Restaurant B" (Starfruit Partner).
- **Aesthetic**: High contrast, card-based grid with hover state shadows.
- **Features**: Live tab selection to toggle between different cost drivers (Logistics, Sourcing, Tracking).

### Section 4: Supplier Profit Model
- **Concept**: Clean SVG-based stacked bar charts.
- **Aesthetic**: Flat design, precise labels, color-coded sections for clear margin visualization.
- **Key Metrics**: Cost of Goods Sold (COGS), distributor markup, logistics fee, and final restaurant margin.

### Section 5: Better System Behind Restaurants
- **Concept**: Monochromatic system diagram.
- **Aesthetic**: Connected nodes representing the software stack, consolidation warehouses, refrigerated fleet, and restaurant kitchens.
- **Interaction**: Hovering over nodes reveals details in a sidebar.

---

## 4. Implementation Guidelines
- Prioritize semantic HTML elements (`<section>`, `<article>`, `<header>`, `<nav>`).
- Use CSS transitions for subtle hover states (`150ms-250ms`).
- Ensure all text passes WCAG AAA contrast accessibility requirements against the cream background.
