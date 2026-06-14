# Section 5: Better System Behind Restaurants Redesign Spec

This document details the redesign strategy for the **Better System Behind Restaurants** technical architecture section of the Starfruit Express website.

---

## Current Problems
1. **Lack of Visual System Mapping**: The current layout lists technical features (like IoT tracking or auto-routing) as a static bulleted text list.
2. **Disconnected Tech vs. Physical Reality**: Fails to show how digital code connects with physical delivery trucks, warehouses, and kitchens.
3. **Low Engagement**: Users do not understand the scale and security of the cold-chain platform.

---

## Design Goal
Introduce an interactive, visual system architecture map that demonstrates the flow of data and fresh produce from the supplier's warehouse to the restaurant's kitchen.

---

## Redesign Specification: The "IoT Logistics Node Map"

```
+-----------------------------------------------------------------+
|                    THE STARFRUIT SYSTEM IN ACTION               |
|                                                                 |
|  (Supplier)                                       (Consolidation|
|   [Node 1] -----------------------------------------> Hub]      |
|   Sourcing API                                       [Node 2]   |
|                                                      Consolidate|
|                                                           |     |
|                                                           v     |
|  (Restaurant) <---------------- [Refrigerated Fleet] <----+     |
|   [Node 5]                        [Node 4]                      |
|   Kitchen POS                    Smart Dispatch                 |
|                                                                 |
|  * Active Node: Node 4 (Refrigerated Fleet)                     |
|    Details: Live GPS Tracking, IoT Temperature Log, Route Opt   |
+-----------------------------------------------------------------+
```

### 1. Visual & Layout Enhancements
- **Vector Network Map (SVG)**: A clean diagram linking 5 primary system nodes:
  1. *Supplier API Integrations*: Real-time inventory matching.
  2. *Consolidation Hubs*: Sorting and loading efficiency.
  3. *AI Route Optimizer*: Dispatch planning and delivery scheduling.
  4. *Smart Refrigerated Fleet*: IoT sensors tracking temperature and GPS position.
  5. *Kitchen Operating System*: Automated check-in, invoice parsing, and POS updates.
- **Atmospheric Visuals**: A glassmorphic control card below the network diagram displaying active telemetry metrics.

### 2. Interactive Mechanics
- **Active Node Highlight**: Clicking or hovering over a node updates the bottom detail card with the node's technical description, status, and live simulated logs (e.g. `"Temp: 36.4 F"`, `"Route: Optimal"`, `"Consolidation Efficiency: 94%"`).
- **Animated SVG Connectors**: Dotted lines between nodes animate using CSS `stroke-dashoffset` to represent the flow of data and logistics.
  ```css
  @keyframes flow {
    to { stroke-dashoffset: -20; }
  }
  .connector-line {
    stroke-dasharray: 5;
    animation: flow 1s linear infinite;
  }
  ```

### 3. Key Telemetry Displayed
- **IoT Sensors**: Continuous cold-chain validation.
- **Route Tracking**: Live ETAs and dispatch schedules.
- **Carbon Offset**: Savings gained by consolidating multiple distributor runs into a single delivery.

---

## Related Documents
- See design guidelines in [DESIGN_SYSTEM.md](file:///home/eisen/starfruit/docs/DESIGN_SYSTEM.md).
- Compare approaches in [claude.md](file:///home/eisen/starfruit/docs/claude.md) and [gemini.md](file:///home/eisen/starfruit/docs/gemini.md).
