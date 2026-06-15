# Section 3: Restaurant Next Door Redesign Spec

This document details the redesign strategy for the **Restaurant Next Door** comparison section of the Starfruit Express website.

---

## Current Problems
1. **Ineffective Bulleted Comparisons**: Static lists fail to capture the financial and operational impact of switching platforms.
2. **Abstract Financial Value**: Tells operators they save money without letting them calculate or visualize it directly.
3. **Flat Card Design**: Cards look plain and lack modern, premium depth.

---

## Design Goal
Provide an elegant comparison that illustrates the performance gap between a restaurant using standard food distributors and one powered by Starfruit Express.

---

## Redesign Specification: The "Interactive Comparison Grid & Calculator"

```
+-----------------------------------------------------------------+
|                   THE RESTAURANT NEXT DOOR                      |
|                                                                 |
|  Traditional Operator                    Starfruit Partner      |
|  [ The Standard Way ]                    [ The Intelligent Way] |
|  * 4-6% invoice price error rate         * 0% error (auto-audit)|
|  * 4 vendors, 4 invoices                 * Consolidated billing |
|  * Opaque pricing models                 * 100% price transparency|
|                                                                 |
|  ====================== SAVINGS CALCULATOR ===================  |
|  Enter Monthly Spend: [ $15,000 ]                               |
|  Estimated Monthly Sourcing Waste: $1,250 (Recovered by Starfruit)|
+-----------------------------------------------------------------+
```

### 1. Visual & Layout Enhancements
- **Side-by-Side Card Comparison**: Two large cards with fine, low-opacity borders.
  - **Left Card**: "Traditional Operator" - styled with subtle warnings and red accents showing lost margin.
  - **Right Card**: "Starfruit Partner" - styled in Forest Green with warm Marigold highlights showing optimal performance.
- **Micro-Shadows & Glassmorphism**: Use `box-shadow: 0 10px 30px hsla(0, 0%, 0%, 0.03)` and `backdrop-filter: blur(8px)` to make elements float over the Cream background.

### 2. Interactive Calculator Component
- **Live Input Slider / Input Box**: A field where the user inputs their monthly food/ingredient spend (e.g. $10,000 to $100,000).
- **Dynamic Calculation**: Using Vanilla JS, calculate:
  - *Sourcing Waste* (average of 8.3% due to hidden distributor markups and invoice mistakes).
  - *Administrative Overhead Hours* saved (estimated at 12 hours/month).
  - *Consolidated Delivery Fees saved*.
- **Result Animation**: Numbers roll up dynamically as the spend input changes.

### 3. Key Metrics Tracked
- **Invoice Auditing**: Automated comparison checks against contract agreements.
- **Logistics Consolidation**: Shipping multiple orders under one refrigerated logistics chain.
- **Direct Sourcing Rebates**: Passing manufacturer volume rebates straight back to the restaurant operator.

---

## Related Documents
- See design guidelines in [DESIGN_SYSTEM.md](file:///home/eisen/starfruit/docs/DESIGN_SYSTEM.md).
- Compare approaches in [claude.md](file:///home/eisen/starfruit/docs/claude.md) and [gemini.md](file:///home/eisen/starfruit/docs/gemini.md).
