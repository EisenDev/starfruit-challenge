# Section 1: Hero Section Redesign Spec

This document details the redesign strategy for the landing page Hero section of Starfruit Express.

---

## Current Problems
1. **Relies Heavily on Generic Restaurant Imagery**: Fails to distinguish the logistics/procurement nature of the company.
2. **Obscured Procurement Intelligence**: The software power, dashboard features, and smart tracking remain hidden from first view.
3. **Static Presentation**: There is no animation to guide user interest.
4. **Limited Visual Engagement**: Standard layout makes it look like a generic restaurant service rather than a high-end hospitality logistics platform.

---

## Design Goal
Create a premium hospitality-tech hero that immediately communicates:
- **Profitability**: Clear visibility of margin improvements.
- **Purchasing Intelligence**: Smarter sourcing insights.
- **Supplier Visibility**: Comprehensive vendor alignment.
- **Operational Efficiency**: Streamlined back-of-house logistics.

---

## Redesign Specification

```
+-----------------------------------------------------------------------+
|  [Logo]                                                  [Contact Us] |
|                                                                       |
|  THE CULINARY OPERATING SYSTEM                                         |
|  Intelligence                                                         |
|  That Feeds Profit.              +---------------------------------+  |
|                                  |   [ Floating Intelligence Card ]|  |
|  Consolidate orders, optimize    |   * Real-time Cold Chain Status |  |
|  pricing, and secure your supply |   * IoT Temp Sensor: 36.5° F    |  |
|  chain with premium delivery.    |   * Estimated Savings: 14.8%    |  |
|                                  +---------------------------------+  |
|  [ Get Started ]  [ Learn More ]                                      |
|                                                                       |
|  * $1.2M+ Spend Managed    * 99.8% On-Time Delivery    * 14.8% Saved  |
+-----------------------------------------------------------------------+
```

### 1. Visual & Layout Enhancements
- **Cinematic Backdrop**: Replace stock photos with an atmospheric high-contrast image of fresh organic produce arriving in a clean, modern kitchen space.
- **Layered Hierarchy**: Overlay a **glassmorphic telemetry card** above the right side of the hero image. This card presents live mock data (e.g. current shipping status, IoT temperature, and saving rate).

### 2. Motion & Interactive Details
- **Headline Mask Reveal**: The main headline (*"Intelligence That Feeds Profit."*) reveals with a staggered upward translation.
- **Floating Telemetry Card**: Has a slow floating animation (`@keyframes float`) and uses Javascript for a minor 3D mouse hover tilt effect.
- **KPI Count-Up**: Key statistics (Spend Managed, Delivery Reliability, Savings Rate) count up from zero once active on screen.

### 3. UX and Actions
- **Primary CTA**: High contrast button (Deep Forest Green base with Orange accent borders). Hovering expands the button width slightly and transitions background opacity.
- **Secondary CTA**: Minimal text button with an animated underline trigger.

---

## Related Documents
- See design guidelines in [DESIGN_SYSTEM.md](file:///home/eisen/starfruit/docs/DESIGN_SYSTEM.md).
- Compare approaches in [claude.md](file:///home/eisen/starfruit/docs/claude.md) and [gemini.md](file:///home/eisen/starfruit/docs/gemini.md).
