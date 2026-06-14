# Section 4: Supplier Profit Model Redesign Spec

This document details the redesign strategy for the **Supplier Profit Model** section of the Starfruit Express website.

---

## Current Problems
1. **Opaque & Static Charts**: The existing graphs do not clearly explain *how* money is split between suppliers, distributors, and restaurants.
2. **Confusing Margin Representations**: Hard for suppliers to quickly see that broadliners squeeze their margins while inflating restaurant costs.
3. **No Dynamic Adjustment**: Suppliers can't simulate their specific case, making the value proposition feel generic.

---

## Design Goal
Create a visual, interactive chart that clarifies the division of margins and demonstrates how Starfruit’s flat fee model benefits both suppliers (higher take-home margins) and restaurants (lower final prices).

---

## Redesign Specification: The "Dynamic Margin Stack"

```
+-------------------------------------------------------------------+
|                     SUPPLIER PROFIT SIMULATOR                     |
|                                                                 |
|  Traditional Distributor             Starfruit Express Model     |
|  +--------------------+              +--------------------+     |
|  |  Broadliner Take  |  (30% markup) |   Flat Platform    | (8%)|
|  |                    |              |      SaaS Fee      |     |
|  +--------------------+              +--------------------+     |
|  |  Supplier Revenue  |  (COGS $70)  |  Supplier Revenue  | $70 |
|  |                    |              |  (Retained Margin) |     |
|  +--------------------+              +--------------------+     |
|  Restaurant Pays: $100               Restaurant Pays: $75.60     |
|                                                                 |
|  [Volume Slider] ============================ 2,500 cases/month  |
+-------------------------------------------------------------------+
```

### 1. Visual & Layout Enhancements
- **Dynamic Stacked Bar Chart (SVG)**: A live-drawing SVG bar chart representing the components of a $100 case of produce.
- **Color Coding**:
  - *Supplier Base Cost/Margin*: Deep forest green.
  - *Traditional Markup*: Soft red/charcoal (showing inefficiency).
  - *Starfruit Fee*: Warm marigold (showing thin, fair logistics pricing).
- **Clean Labeling**: Use monospace labels (`IBM Plex Mono`) to highlight precise dollar values and percentages.

### 2. Interactive Simulator
- **Volume & Price Sliders**:
  - Slider 1: *Sourcing volume (cases per month)*.
  - Slider 2: *Base cost per case ($)*.
- **Dynamic Path Animation**: When sliders move, the height of the SVG blocks transitions smoothly (`d` path updates via Javascript requestAnimationFrame or CSS transitions).
- **Telemetric Outputs**:
  - *Suppliers’ extra profit generated*
  - *Restaurants' total cost reduction*
  - *Traditional markup saved*

### 3. Key Concepts Illustrated
- **Traditional Broadline Markups**: Often range from 15% to 35% with hidden delivery premiums.
- **Starfruit Platform Alignment**: A transparent, flat platform fee per delivery or per case, ensuring supplier pricing is passed directly through to the restaurant.

---

## Related Documents
- See design guidelines in [DESIGN_SYSTEM.md](file:///home/eisen/starfruit/docs/DESIGN_SYSTEM.md).
- Compare approaches in [claude.md](file:///home/eisen/starfruit/docs/claude.md) and [gemini.md](file:///home/eisen/starfruit/docs/gemini.md).
