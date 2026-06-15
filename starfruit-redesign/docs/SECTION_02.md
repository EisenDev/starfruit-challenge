# Section 2: Typical Tuesday Redesign Spec

This document details the redesign strategy for the **Typical Tuesday** storytelling section of the Starfruit Express website.

---

## Current Problems
1. **Static Copy-Heavy Layout**: The current presentation reads like a standard testimonial or blog post, lacking emotional weight.
2. **Missing Contrast**: It fails to visually emphasize the transition from chaos (traditional methods) to calm (Starfruit Express).
3. **No Interactive Hook**: Users scan past the text without absorbing the day-to-day pain points of restaurant operations.

---

## Design Goal
Tell a compelling, interactive visual story that demonstrates the contrast between a kitchen manager's chaotic "Traditional Tuesday" and a calm, consolidated "Starfruit Tuesday."

---

## Redesign Specification: The "Kitchen Serenity Slider"

```
      Traditional Tuesday (Drag Handle) Starfruit Tuesday
+---------------------------[||]---------------------------+
| CHAOS (B&W / Grainy)      |    | CALM (Warm / Premium)   |
|                           |    |                         |
| * 4 delivery trucks       |    | * 1 consolidated truck  |
| * Overcharged invoices    |    | * Digitized billing     |
| * Broken cold-chain       |    | * IoT temp: 36°F        |
| * Kitchen prep delayed    |    | * Kitchen ahead of schedule|
|                           |    |                         |
+---------------------------[||]---------------------------+
```

### 1. Visual & Layout Enhancements
- **Split-Screen Interactive Container**: A full-width viewport split in half by a vertical slider handle.
- **Left Side (Traditional)**: Black-and-white, high-noise CSS filter grain, showing a kitchen manager stressed under stacks of delivery papers, late trucks, and rotten produce.
- **Right Side (Starfruit)**: Warm-toned, rich color grading, displaying a calm kitchen setup with organized fresh produce and a chef holding a tablet tracking a delivery.

### 2. Interactive Mechanics (JS & CSS)
- **Comparison Slider**: Users drag the handle horizontally (or hover) to reveal more of either side.
- **Telemetry Indicators**: Hovering over specific spots on either side reveals tooltips:
  - On the Traditional side: *"Failed Cold Chain: Milk arriving at 48°F"*
  - On the Starfruit side: *"IoT Monitored: Fresh herbs kept at constant 36.5°F"*
- **Transition Curve**: Smooth dragging using CSS Custom Properties:
  ```css
  --clip-position: 50%; /* Modified dynamically by JS pointermove */
  .traditional-pane {
    clip-path: polygon(0 0, var(--clip-position) 0, var(--clip-position) 100%, 0 100%);
  }
  ```

### 3. Messaging Strategy
- Highlight the operational nightmare of broadline distributors vs. the unified, consolidated, and transparent platform offered by Starfruit.
- Align with the principle of "We win when you spend less."

---

## Related Documents
- See design guidelines in [DESIGN_SYSTEM.md](file:///home/eisen/starfruit/docs/DESIGN_SYSTEM.md).
- Compare approaches in [claude.md](file:///home/eisen/starfruit/docs/claude.md) and [gemini.md](file:///home/eisen/starfruit/docs/gemini.md).
