# Feedback Components

<cite>
**Referenced Files in This Document**
- [tooltip.tsx](file://src/components/ui/tooltip.tsx)
- [popover.tsx](file://src/components/ui/popover.tsx)
- [context-menu.tsx](file://src/components/ui/context-menu.tsx)
- [hover-card.tsx](file://src/components/ui/hover-card.tsx)
- [chart.tsx](file://src/components/ui/chart.tsx)
- [empty.tsx](file://src/components/ui/empty.tsx)
- [progress.tsx](file://src/components/ui/progress.tsx)
- [spinner.tsx](file://src/components/ui/spinner.tsx)
- [skeleton.tsx](file://src/components/ui/skeleton.tsx)
- [alert.tsx](file://src/components/ui/alert.tsx)
- [sonner.tsx](file://src/components/ui/sonner.tsx)
- [badge.tsx](file://src/components/ui/badge.tsx)
- [utils.ts](file://src/lib/utils.ts)
- [Dashboard.tsx](file://src/pages/Dashboard.tsx)
</cite>

## Table of Contents
1. [Introduction](#introduction)
2. [Project Structure](#project-structure)
3. [Core Components](#core-components)
4. [Architecture Overview](#architecture-overview)
5. [Detailed Component Analysis](#detailed-component-analysis)
6. [Dependency Analysis](#dependency-analysis)
7. [Performance Considerations](#performance-considerations)
8. [Accessibility Compliance](#accessibility-compliance)
9. [Troubleshooting Guide](#troubleshooting-guide)
10. [Conclusion](#conclusion)

## Introduction
This document provides comprehensive documentation for feedback and status display components in the application. It covers tooltips, popovers, context menus, hover cards, charts, loading indicators, skeletons, progress indicators, alerts, toasts, badges, and empty states. For each component, we explain trigger mechanisms, positioning algorithms, interaction patterns, and practical usage examples. We also address performance considerations for large datasets and accessibility compliance for assistive technologies.

## Project Structure
The feedback and status components are implemented as reusable UI primitives under the UI library. They integrate with Radix UI primitives for accessible behavior and Recharts for data visualization. Utility functions provide consistent styling and composition.

```mermaid
graph TB
subgraph "UI Library"
T["tooltip.tsx"]
P["popover.tsx"]
CM["context-menu.tsx"]
HC["hover-card.tsx"]
CH["chart.tsx"]
EM["empty.tsx"]
PR["progress.tsx"]
SP["spinner.tsx"]
SK["skeleton.tsx"]
AL["alert.tsx"]
SN["sonner.tsx"]
BD["badge.tsx"]
end
U["utils.ts"]
T --> U
P --> U
CM --> U
HC --> U
CH --> U
EM --> U
PR --> U
SP --> U
SK --> U
AL --> U
SN --> U
BD --> U
```

**Diagram sources**
- [tooltip.tsx](file://src/components/ui/tooltip.tsx#L1-L62)
- [popover.tsx](file://src/components/ui/popover.tsx#L1-L49)
- [context-menu.tsx](file://src/components/ui/context-menu.tsx#L1-L253)
- [hover-card.tsx](file://src/components/ui/hover-card.tsx#L1-L45)
- [chart.tsx](file://src/components/ui/chart.tsx#L1-L358)
- [empty.tsx](file://src/components/ui/empty.tsx#L1-L105)
- [progress.tsx](file://src/components/ui/progress.tsx#L1-L30)
- [spinner.tsx](file://src/components/ui/spinner.tsx#L1-L17)
- [skeleton.tsx](file://src/components/ui/skeleton.tsx#L1-L14)
- [alert.tsx](file://src/components/ui/alert.tsx#L1-L67)
- [sonner.tsx](file://src/components/ui/sonner.tsx#L1-L39)
- [badge.tsx](file://src/components/ui/badge.tsx#L1-L47)
- [utils.ts](file://src/lib/utils.ts#L1-L7)

**Section sources**
- [tooltip.tsx](file://src/components/ui/tooltip.tsx#L1-L62)
- [popover.tsx](file://src/components/ui/popover.tsx#L1-L49)
- [context-menu.tsx](file://src/components/ui/context-menu.tsx#L1-L253)
- [hover-card.tsx](file://src/components/ui/hover-card.tsx#L1-L45)
- [chart.tsx](file://src/components/ui/chart.tsx#L1-L358)
- [empty.tsx](file://src/components/ui/empty.tsx#L1-L105)
- [progress.tsx](file://src/components/ui/progress.tsx#L1-L30)
- [spinner.tsx](file://src/components/ui/spinner.tsx#L1-L17)
- [skeleton.tsx](file://src/components/ui/skeleton.tsx#L1-L14)
- [alert.tsx](file://src/components/ui/alert.tsx#L1-L67)
- [sonner.tsx](file://src/components/ui/sonner.tsx#L1-L39)
- [badge.tsx](file://src/components/ui/badge.tsx#L1-L47)
- [utils.ts](file://src/lib/utils.ts#L1-L7)

## Core Components
This section summarizes the primary feedback and status components and their responsibilities:
- Tooltip: Provides contextual information on hover or focus.
- Popover: Displays overlay content triggered by click or focus.
- Context Menu: Offers right-click or keyboard-triggered menus with submenus and items.
- Hover Card: Shows detailed content on pointer hover with portal rendering.
- Charts: Recharts-based containers with theme-aware styling, tooltips, and legends.
- Empty State: Structured layout for empty collections with media, title, description, and actions.
- Progress Indicator: Visual progress bar with animated indicator.
- Loading Indicators: Spinner and skeleton loaders for async content.
- Alerts: Notification containers with optional icons and variants.
- Toasts: Global notifications via a toast manager with themed icons.
- Badges: Status labels with variants and semantic roles.

**Section sources**
- [tooltip.tsx](file://src/components/ui/tooltip.tsx#L21-L61)
- [popover.tsx](file://src/components/ui/popover.tsx#L8-L48)
- [context-menu.tsx](file://src/components/ui/context-menu.tsx#L9-L252)
- [hover-card.tsx](file://src/components/ui/hover-card.tsx#L8-L44)
- [chart.tsx](file://src/components/ui/chart.tsx#L37-L357)
- [empty.tsx](file://src/components/ui/empty.tsx#L5-L104)
- [progress.tsx](file://src/components/ui/progress.tsx#L6-L29)
- [spinner.tsx](file://src/components/ui/spinner.tsx#L5-L16)
- [skeleton.tsx](file://src/components/ui/skeleton.tsx#L3-L13)
- [alert.tsx](file://src/components/ui/alert.tsx#L22-L66)
- [sonner.tsx](file://src/components/ui/sonner.tsx#L11-L38)
- [badge.tsx](file://src/components/ui/badge.tsx#L28-L46)

## Architecture Overview
The feedback components rely on:
- Radix UI primitives for accessible base behavior (providers, roots, triggers, portals, content).
- Recharts for responsive chart containers and interactive tooltips/legends.
- Tailwind-based styling with a shared utility function for merging classes.
- Theme-aware styling for charts and toasts.

```mermaid
graph TB
subgraph "Radix Providers"
TP["Tooltip Provider"]
PP["Popover Root"]
CMP["Context Menu Root"]
HCP["Hover Card Root"]
end
subgraph "Recharts"
RC["Responsive Container"]
CT["Chart Tooltip"]
CL["Chart Legend"]
end
subgraph "Utilities"
UT["cn()"]
end
TP --> UT
PP --> UT
CMP --> UT
HCP --> UT
RC --> UT
CT --> UT
CL --> UT
```

**Diagram sources**
- [tooltip.tsx](file://src/components/ui/tooltip.tsx#L8-L29)
- [popover.tsx](file://src/components/ui/popover.tsx#L8-L40)
- [context-menu.tsx](file://src/components/ui/context-menu.tsx#L9-L112)
- [hover-card.tsx](file://src/components/ui/hover-card.tsx#L8-L42)
- [chart.tsx](file://src/components/ui/chart.tsx#L37-L70)
- [utils.ts](file://src/lib/utils.ts#L4-L6)

## Detailed Component Analysis

### Tooltip
- Trigger mechanism: Uses a provider with configurable delay and a trigger element. The content renders inside a portal with animations.
- Positioning: Side offset controls distance; animations adapt based on side and open/close states.
- Interaction pattern: Opens on hover/focus; arrow orientation adapts to side.

```mermaid
sequenceDiagram
participant U as "User"
participant TR as "TooltipTrigger"
participant PR as "TooltipProvider"
participant CT as "TooltipContent"
U->>TR : "Hover/Focus"
TR->>PR : "Activate"
PR->>CT : "Render content via Portal"
CT-->>U : "Display tooltip with arrow"
```

**Diagram sources**
- [tooltip.tsx](file://src/components/ui/tooltip.tsx#L8-L59)

**Section sources**
- [tooltip.tsx](file://src/components/ui/tooltip.tsx#L8-L59)

### Popover
- Trigger mechanism: Root manages open state; trigger toggles visibility; anchor allows positioning relative to an element.
- Positioning: Align and side offset control placement; animations slide in/out per side.
- Interaction pattern: Click/toggle opens; outside clicks or Escape dismiss.

```mermaid
sequenceDiagram
participant U as "User"
participant TR as "PopoverTrigger"
participant PR as "Popover Root"
participant CT as "PopoverContent"
U->>TR : "Click"
TR->>PR : "Toggle open"
PR->>CT : "Render content via Portal"
CT-->>U : "Overlay positioned with align/sideOffset"
```

**Diagram sources**
- [popover.tsx](file://src/components/ui/popover.tsx#L8-L40)

**Section sources**
- [popover.tsx](file://src/components/ui/popover.tsx#L8-L48)

### Context Menu
- Trigger mechanism: Root manages global menu state; trigger opens at pointer location; portal renders content.
- Submenus: Sub roots support nested groups and triggers with chevrons.
- Positioning: Automatically fits within available viewport height; supports inset labels and variants.
- Interaction pattern: Right-click or keyboard activation; supports checkboxes, radios, and shortcuts.

```mermaid
flowchart TD
Start(["Open Context Menu"]) --> Trigger["Trigger opens menu"]
Trigger --> Render["Render content via Portal"]
Render --> Items{"Has subitems?"}
Items --> |Yes| Submenu["Open submenu on hover/click"]
Items --> |No| Interact["Select item / toggle"]
Submenu --> Interact
Interact --> Close["Close on selection or outside click"]
```

**Diagram sources**
- [context-menu.tsx](file://src/components/ui/context-menu.tsx#L9-L112)

**Section sources**
- [context-menu.tsx](file://src/components/ui/context-menu.tsx#L9-L252)

### Hover Card
- Trigger mechanism: Root manages open state; trigger activates on pointer enter; portal renders content.
- Positioning: Similar to popover with align and side offset; animations per side.
- Interaction pattern: Hover-based activation with portal rendering for isolation.

```mermaid
sequenceDiagram
participant U as "User"
participant TR as "HoverCardTrigger"
participant PR as "HoverCard Root"
participant CT as "HoverCardContent"
U->>TR : "Pointer enter"
TR->>PR : "Open"
PR->>CT : "Render content via Portal"
CT-->>U : "Show detailed content"
```

**Diagram sources**
- [hover-card.tsx](file://src/components/ui/hover-card.tsx#L8-L42)

**Section sources**
- [hover-card.tsx](file://src/components/ui/hover-card.tsx#L8-L44)

### Charts
- Container: Provides theme-aware CSS variables and wraps children in a responsive container.
- Tooltip: Configurable label, formatter, indicator styles, and label nesting.
- Legend: Horizontal legend with optional icons and alignment.
- Integration: Works with Recharts primitives for axes, grids, and series.

```mermaid
classDiagram
class ChartContainer {
+config : ChartConfig
+children : RechartsChildren
+ResponsiveContainer
}
class ChartTooltipContent {
+active : boolean
+payload : array
+indicator : "line"|"dot"|"dashed"
+labelFormatter(fn?)
+formatter(fn?)
}
class ChartLegendContent {
+payload : array
+verticalAlign : "top"|"bottom"
+hideIcon : boolean
}
ChartContainer --> ChartTooltipContent : "provides context"
ChartContainer --> ChartLegendContent : "provides context"
```

**Diagram sources**
- [chart.tsx](file://src/components/ui/chart.tsx#L37-L70)
- [chart.tsx](file://src/components/ui/chart.tsx#L107-L251)
- [chart.tsx](file://src/components/ui/chart.tsx#L255-L309)

**Section sources**
- [chart.tsx](file://src/components/ui/chart.tsx#L37-L357)

### Empty State
- Composition: Empty container with header/media/title/description/content slots and variants for media.
- Usage pattern: Ideal for lists, filters, and search results with optional actions.

```mermaid
flowchart TD
Root["Empty"] --> Header["EmptyHeader"]
Root --> Media["EmptyMedia (variant: default|icon)"]
Root --> Title["EmptyTitle"]
Root --> Desc["EmptyDescription"]
Root --> Content["EmptyContent"]
```

**Diagram sources**
- [empty.tsx](file://src/components/ui/empty.tsx#L5-L104)

**Section sources**
- [empty.tsx](file://src/components/ui/empty.tsx#L5-L104)

### Progress Indicator
- Behavior: Indicator width animates based on value; background indicates total capacity.
- Styling: Uses primary color tokens and transitions for smooth updates.

```mermaid
flowchart TD
Start(["Render Progress"]) --> SetRoot["Set root classes"]
SetRoot --> Calc["Calculate translateX(-100 + value%)"]
Calc --> Apply["Apply indicator style"]
Apply --> End(["Visible progress"])
```

**Diagram sources**
- [progress.tsx](file://src/components/ui/progress.tsx#L6-L27)

**Section sources**
- [progress.tsx](file://src/components/ui/progress.tsx#L6-L29)

### Loading Indicators
- Spinner: Animated loader with accessible role and label.
- Skeleton: Pulse animation for placeholder content.

```mermaid
sequenceDiagram
participant C as "Component"
participant S as "Spinner"
participant K as "Skeleton"
C->>S : "Render loading state"
S-->>C : "Animated spinner"
C->>K : "Render skeleton placeholders"
K-->>C : "Pulsing skeleton"
```

**Diagram sources**
- [spinner.tsx](file://src/components/ui/spinner.tsx#L5-L16)
- [skeleton.tsx](file://src/components/ui/skeleton.tsx#L3-L13)

**Section sources**
- [spinner.tsx](file://src/components/ui/spinner.tsx#L5-L16)
- [skeleton.tsx](file://src/components/ui/skeleton.tsx#L3-L13)

### Alerts and Badges
- Alert: Variants for default and destructive; structured title and description slots.
- Badge: Variants for default, secondary, destructive, and outline; supports slot wrapper.

```mermaid
classDiagram
class Alert {
+variant : "default"|"destructive"
+titleSlot
+descriptionSlot
}
class Badge {
+variant : "default"|"secondary"|"destructive"|"outline"
+asChild : boolean
}
```

**Diagram sources**
- [alert.tsx](file://src/components/ui/alert.tsx#L22-L66)
- [badge.tsx](file://src/components/ui/badge.tsx#L28-L46)

**Section sources**
- [alert.tsx](file://src/components/ui/alert.tsx#L22-L66)
- [badge.tsx](file://src/components/ui/badge.tsx#L28-L46)

### Toasts
- Toaster: Integrates a toast manager with theme-aware styling and icons for different toast types.

```mermaid
sequenceDiagram
participant App as "App"
participant TS as "Toaster"
participant TM as "Toast Manager"
App->>TS : "Initialize with theme"
TS->>TM : "Register icons and styles"
TM-->>App : "Ready to show toasts"
```

**Diagram sources**
- [sonner.tsx](file://src/components/ui/sonner.tsx#L11-L38)

**Section sources**
- [sonner.tsx](file://src/components/ui/sonner.tsx#L11-L38)

### Practical Usage Examples
- Dashboard charts: The dashboard page demonstrates area charts, pie charts, and responsive containers integrated with the chart components.
- Progress and badges: Used alongside cards and metrics to indicate completion and status.

**Section sources**
- [Dashboard.tsx](file://src/pages/Dashboard.tsx#L18-L29)
- [Dashboard.tsx](file://src/pages/Dashboard.tsx#L188-L200)

## Dependency Analysis
- Internal dependencies: All components depend on the shared utility function for class merging.
- External dependencies: Radix UI for accessible primitives, Recharts for charts, Sonner for toasts, and Lucide icons for visuals.
- Coupling: Components are loosely coupled; they expose small, focused APIs and rely on portals for overlay rendering.

```mermaid
graph LR
Utils["utils.ts"] --> Tooltip["tooltip.tsx"]
Utils --> Popover["popover.tsx"]
Utils --> Context["context-menu.tsx"]
Utils --> Hover["hover-card.tsx"]
Utils --> Chart["chart.tsx"]
Utils --> Empty["empty.tsx"]
Utils --> Progress["progress.tsx"]
Utils --> Spinner["spinner.tsx"]
Utils --> Skeleton["skeleton.tsx"]
Utils --> Alert["alert.tsx"]
Utils --> Sonner["sonner.tsx"]
Utils --> Badge["badge.tsx"]
```

**Diagram sources**
- [utils.ts](file://src/lib/utils.ts#L4-L6)
- [tooltip.tsx](file://src/components/ui/tooltip.tsx#L6-L6)
- [popover.tsx](file://src/components/ui/popover.tsx#L6-L6)
- [context-menu.tsx](file://src/components/ui/context-menu.tsx#L7-L7)
- [hover-card.tsx](file://src/components/ui/hover-card.tsx#L6-L6)
- [chart.tsx](file://src/components/ui/chart.tsx#L6-L6)
- [empty.tsx](file://src/components/ui/empty.tsx#L3-L3)
- [progress.tsx](file://src/components/ui/progress.tsx#L4-L4)
- [spinner.tsx](file://src/components/ui/spinner.tsx#L3-L3)
- [skeleton.tsx](file://src/components/ui/skeleton.tsx#L1-L1)
- [alert.tsx](file://src/components/ui/alert.tsx#L4-L4)
- [sonner.tsx](file://src/components/ui/sonner.tsx#L8-L8)
- [badge.tsx](file://src/components/ui/badge.tsx#L5-L5)

**Section sources**
- [utils.ts](file://src/lib/utils.ts#L4-L6)
- [tooltip.tsx](file://src/components/ui/tooltip.tsx#L6-L6)
- [popover.tsx](file://src/components/ui/popover.tsx#L6-L6)
- [context-menu.tsx](file://src/components/ui/context-menu.tsx#L7-L7)
- [hover-card.tsx](file://src/components/ui/hover-card.tsx#L6-L6)
- [chart.tsx](file://src/components/ui/chart.tsx#L6-L6)
- [empty.tsx](file://src/components/ui/empty.tsx#L3-L3)
- [progress.tsx](file://src/components/ui/progress.tsx#L4-L4)
- [spinner.tsx](file://src/components/ui/spinner.tsx#L3-L3)
- [skeleton.tsx](file://src/components/ui/skeleton.tsx#L1-L1)
- [alert.tsx](file://src/components/ui/alert.tsx#L4-L4)
- [sonner.tsx](file://src/components/ui/sonner.tsx#L8-L8)
- [badge.tsx](file://src/components/ui/badge.tsx#L5-L5)

## Performance Considerations
- Large datasets in charts:
  - Prefer virtualization or sampling for dense series.
  - Limit tooltip payload rendering by filtering unnecessary fields.
  - Use memoization for label/formatter functions to avoid re-renders.
- Overlay components (tooltip/popover/context menu):
  - Keep content lightweight; defer heavy computations until opened.
  - Use portal rendering to avoid layout thrashing.
- Progress and skeletons:
  - Minimize DOM nodes inside progress bars; keep indicator styles efficient.
  - Use skeleton sparingly to avoid excessive animations.
- Accessibility:
  - Ensure focus management and keyboard navigation for overlays.
  - Provide concise, meaningful labels for spinners and alerts.
- Theming:
  - Precompute theme CSS variables to reduce style recalculations.

[No sources needed since this section provides general guidance]

## Accessibility Compliance
- Focus and keyboard:
  - Overlays support keyboard dismissal (Escape) and focus trapping via Radix providers.
- Screen readers:
  - Spinners expose role and aria-label; alerts use role="alert".
  - Tooltips and popovers should remain visible while interacting with their content.
- Contrast and semantics:
  - Use semantic variants for destructive alerts and badges.
  - Ensure sufficient color contrast for legends and indicators.
- Landmark and labeling:
  - Group related feedback elements and provide clear titles for alerts and empty states.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
- Tooltip does not appear:
  - Verify provider delay and trigger usage; ensure portal rendering occurs.
- Popover overlaps content:
  - Adjust align and sideOffset; confirm parent has adequate space.
- Context menu clipped:
  - Rely on automatic viewport height; avoid fixed heights exceeding available space.
- Chart colors not applied:
  - Confirm ChartContainer config includes theme or color entries; verify CSS variable injection.
- Toast icons missing:
  - Ensure theme is set and icons are registered in the Toaster configuration.
- Skeleton remains visible too long:
  - Replace with real content promptly; avoid indefinite skeleton states.

**Section sources**
- [tooltip.tsx](file://src/components/ui/tooltip.tsx#L8-L59)
- [popover.tsx](file://src/components/ui/popover.tsx#L20-L40)
- [context-menu.tsx](file://src/components/ui/context-menu.tsx#L96-L112)
- [chart.tsx](file://src/components/ui/chart.tsx#L72-L103)
- [sonner.tsx](file://src/components/ui/sonner.tsx#L11-L38)

## Conclusion
The feedback and status components provide a cohesive, accessible, and performant toolkit for displaying tooltips, overlays, context menus, charts, progress, loading states, alerts, toasts, badges, and empty states. By leveraging Radix UI primitives, Recharts, and shared utilities, the system ensures consistent behavior and styling across the application. Following the performance and accessibility recommendations will help maintain responsiveness and inclusivity at scale.

[No sources needed since this section summarizes without analyzing specific files]