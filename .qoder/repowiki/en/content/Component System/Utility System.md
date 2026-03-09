# Utility System

<cite>
**Referenced Files in This Document**
- [utils.ts](file://src/lib/utils.ts)
- [use-mobile.ts](file://src/hooks/use-mobile.ts)
- [button.tsx](file://src/components/ui/button.tsx)
- [card.tsx](file://src/components/ui/card.tsx)
- [dialog.tsx](file://src/components/ui/dialog.tsx)
- [form.tsx](file://src/components/ui/form.tsx)
- [input.tsx](file://src/components/ui/input.tsx)
- [Sidebar.tsx](file://src/components/layout/Sidebar.tsx)
- [Header.tsx](file://src/components/layout/Header.tsx)
- [tailwind.config.js](file://tailwind.config.js)
- [package.json](file://package.json)
</cite>

## Table of Contents
1. [Introduction](#introduction)
2. [Project Structure](#project-structure)
3. [Core Components](#core-components)
4. [Architecture Overview](#architecture-overview)
5. [Detailed Component Analysis](#detailed-component-analysis)
6. [Dependency Analysis](#dependency-analysis)
7. [Performance Considerations](#performance-considerations)
8. [Troubleshooting Guide](#troubleshooting-guide)
9. [Conclusion](#conclusion)

## Introduction
This document describes the utility system that provides shared functionality across the component architecture. It focuses on:
- Class merging utility for Tailwind CSS composition
- Conditional styling patterns used throughout UI components
- Component composition helpers that standardize markup and behavior
- Custom hooks for responsive behavior and state management patterns
- Integration patterns with Tailwind CSS and the overall component architecture

The goal is to enable consistent component behavior, responsive design implementation, and performance optimization while maintaining a clean separation of concerns.

## Project Structure
The utility system spans three main areas:
- Shared utilities library under src/lib
- Custom hooks under src/hooks
- UI components under src/components that consume these utilities

```mermaid
graph TB
subgraph "Utilities"
U1["src/lib/utils.ts<br/>Class merging utility"]
end
subgraph "Custom Hooks"
H1["src/hooks/use-mobile.ts<br/>Mobile detection hook"]
end
subgraph "UI Components"
C1["src/components/ui/button.tsx<br/>Button with variants"]
C2["src/components/ui/card.tsx<br/>Card composition"]
C3["src/components/ui/dialog.tsx<br/>Dialog composition"]
C4["src/components/ui/form.tsx<br/>Form composition"]
C5["src/components/ui/input.tsx<br/>Styled input"]
L1["src/components/layout/Sidebar.tsx<br/>Layout with cn usage"]
L2["src/components/layout/Header.tsx<br/>Header with UI components"]
end
subgraph "Styling"
T1["tailwind.config.js<br/>Tailwind configuration"]
end
U1 --> C1
U1 --> C2
U1 --> C3
U1 --> C4
U1 --> C5
U1 --> L1
H1 --> L2
T1 --> U1
```

**Diagram sources**
- [utils.ts](file://src/lib/utils.ts#L1-L7)
- [use-mobile.ts](file://src/hooks/use-mobile.ts#L1-L20)
- [button.tsx](file://src/components/ui/button.tsx#L1-L63)
- [card.tsx](file://src/components/ui/card.tsx#L1-L93)
- [dialog.tsx](file://src/components/ui/dialog.tsx#L1-L142)
- [form.tsx](file://src/components/ui/form.tsx#L1-L168)
- [input.tsx](file://src/components/ui/input.tsx#L1-L22)
- [Sidebar.tsx](file://src/components/layout/Sidebar.tsx#L1-L164)
- [Header.tsx](file://src/components/layout/Header.tsx#L1-L183)
- [tailwind.config.js](file://tailwind.config.js#L1-L141)

**Section sources**
- [utils.ts](file://src/lib/utils.ts#L1-L7)
- [use-mobile.ts](file://src/hooks/use-mobile.ts#L1-L20)
- [button.tsx](file://src/components/ui/button.tsx#L1-L63)
- [card.tsx](file://src/components/ui/card.tsx#L1-L93)
- [dialog.tsx](file://src/components/ui/dialog.tsx#L1-L142)
- [form.tsx](file://src/components/ui/form.tsx#L1-L168)
- [input.tsx](file://src/components/ui/input.tsx#L1-L22)
- [Sidebar.tsx](file://src/components/layout/Sidebar.tsx#L1-L164)
- [Header.tsx](file://src/components/layout/Header.tsx#L1-L183)
- [tailwind.config.js](file://tailwind.config.js#L1-L141)

## Core Components
This section documents the core utilities and their roles in the system.

- Class merging utility (cn)
  - Purpose: Merge and deduplicate Tailwind CSS classes while resolving conflicts.
  - Implementation: Combines clsx for conditional class evaluation and tailwind-merge for conflict resolution.
  - Usage pattern: Apply cn(...) to compute final className values in components.

- Mobile detection hook (useIsMobile)
  - Purpose: Provide responsive-aware state based on viewport width.
  - Implementation: Uses MediaQueryList to listen for width changes and sets state accordingly.
  - Usage pattern: Call useIsMobile() to conditionally render responsive layouts or adjust component behavior.

**Section sources**
- [utils.ts](file://src/lib/utils.ts#L1-L7)
- [use-mobile.ts](file://src/hooks/use-mobile.ts#L1-L20)

## Architecture Overview
The utility system integrates with the component architecture through two primary pathways:
- Class composition via cn(...) in UI components
- Responsive behavior via useIsMobile() in layout components

```mermaid
sequenceDiagram
participant Dev as "Developer"
participant Hook as "useIsMobile()"
participant Layout as "Sidebar/Header"
participant UI as "UI Components"
participant Util as "cn(...)"
participant TW as "Tailwind CSS"
Dev->>Hook : "Call useIsMobile()"
Hook->>Hook : "Initialize state and media query listener"
Hook-->>Layout : "Return boolean isMobile"
Layout->>UI : "Render with conditional className"
UI->>Util : "Compute className with cn(...)"
Util->>TW : "Merge and resolve classes"
TW-->>UI : "Final computed styles"
UI-->>Dev : "Rendered component"
```

**Diagram sources**
- [use-mobile.ts](file://src/hooks/use-mobile.ts#L1-L20)
- [Sidebar.tsx](file://src/components/layout/Sidebar.tsx#L1-L164)
- [button.tsx](file://src/components/ui/button.tsx#L1-L63)
- [utils.ts](file://src/lib/utils.ts#L1-L7)

## Detailed Component Analysis

### Class Merging Utility (cn)
The cn utility centralizes class composition across the app. It:
- Accepts multiple inputs that can be strings, objects, arrays, or nullish values
- Uses clsx to evaluate truthiness and produce a normalized class string
- Applies tailwind-merge to prevent conflicting Tailwind utilities from stacking

```mermaid
flowchart TD
Start(["Call cn(...inputs)"]) --> Normalize["Normalize inputs with clsx"]
Normalize --> Merge["Apply tailwind-merge to resolve conflicts"]
Merge --> Result["Return final className string"]
Result --> End(["Use className in component"])
```

**Diagram sources**
- [utils.ts](file://src/lib/utils.ts#L1-L7)

Usage examples (paths only):
- [button.tsx](file://src/components/ui/button.tsx#L56)
- [card.tsx](file://src/components/ui/card.tsx#L9-L12)
- [dialog.tsx](file://src/components/ui/dialog.tsx#L38-L41)
- [form.tsx](file://src/components/ui/form.tsx#L82-L83)
- [input.tsx](file://src/components/ui/input.tsx#L10-L15)
- [Sidebar.tsx](file://src/components/layout/Sidebar.tsx#L54-L57)

**Section sources**
- [utils.ts](file://src/lib/utils.ts#L1-L7)
- [button.tsx](file://src/components/ui/button.tsx#L1-L63)
- [card.tsx](file://src/components/ui/card.tsx#L1-L93)
- [dialog.tsx](file://src/components/ui/dialog.tsx#L1-L142)
- [form.tsx](file://src/components/ui/form.tsx#L1-L168)
- [input.tsx](file://src/components/ui/input.tsx#L1-L22)
- [Sidebar.tsx](file://src/components/layout/Sidebar.tsx#L1-L164)

### Conditional Styling Patterns
Components consistently apply conditional styling using cn(...) combined with:
- Variant classes (e.g., button variants)
- State-driven classes (e.g., active, hover, focus-visible)
- Responsive adjustments (e.g., collapsed sidebar)

Key patterns:
- Variants: Use cva with buttonVariants to derive base + variant + size classes
- State: Apply aria-* attributes and data-* slots to drive conditional styles
- Composition: Combine static base classes with dynamic inputs via cn(...)

Examples (paths only):
- [button.tsx](file://src/components/ui/button.tsx#L7-L37)
- [button.tsx](file://src/components/ui/button.tsx#L49-L58)
- [card.tsx](file://src/components/ui/card.tsx#L5-L15)
- [card.tsx](file://src/components/ui/card.tsx#L18-L28)
- [card.tsx](file://src/components/ui/card.tsx#L31-L38)
- [card.tsx](file://src/components/ui/card.tsx#L41-L48)
- [card.tsx](file://src/components/ui/card.tsx#L51-L61)
- [card.tsx](file://src/components/ui/card.tsx#L64-L71)
- [card.tsx](file://src/components/ui/card.tsx#L74-L81)
- [input.tsx](file://src/components/ui/input.tsx#L5-L18)
- [dialog.tsx](file://src/components/ui/dialog.tsx#L31-L44)
- [dialog.tsx](file://src/components/ui/dialog.tsx#L47-L78)
- [dialog.tsx](file://src/components/ui/dialog.tsx#L81-L88)
- [dialog.tsx](file://src/components/ui/dialog.tsx#L91-L101)
- [dialog.tsx](file://src/components/ui/dialog.tsx#L104-L114)
- [dialog.tsx](file://src/components/ui/dialog.tsx#L117-L127)

**Section sources**
- [button.tsx](file://src/components/ui/button.tsx#L1-L63)
- [card.tsx](file://src/components/ui/card.tsx#L1-L93)
- [dialog.tsx](file://src/components/ui/dialog.tsx#L1-L142)
- [input.tsx](file://src/components/ui/input.tsx#L1-L22)

### Component Composition Helpers
The UI components demonstrate standardized composition patterns:
- Base containers with consistent spacing and borders
- Header/content/footer sections for structured layouts
- Dialog primitives with overlay, portal, and close button composition
- Form composition with context providers and slot-based controls

Examples (paths only):
- [card.tsx](file://src/components/ui/card.tsx#L5-L15)
- [card.tsx](file://src/components/ui/card.tsx#L18-L28)
- [card.tsx](file://src/components/ui/card.tsx#L31-L38)
- [card.tsx](file://src/components/ui/card.tsx#L41-L48)
- [card.tsx](file://src/components/ui/card.tsx#L51-L61)
- [card.tsx](file://src/components/ui/card.tsx#L64-L71)
- [card.tsx](file://src/components/ui/card.tsx#L74-L81)
- [dialog.tsx](file://src/components/ui/dialog.tsx#L7-L11)
- [dialog.tsx](file://src/components/ui/dialog.tsx#L13-L17)
- [dialog.tsx](file://src/components/ui/dialog.tsx#L19-L23)
- [dialog.tsx](file://src/components/ui/dialog.tsx#L25-L29)
- [dialog.tsx](file://src/components/ui/dialog.tsx#L31-L44)
- [dialog.tsx](file://src/components/ui/dialog.tsx#L47-L78)
- [dialog.tsx](file://src/components/ui/dialog.tsx#L81-L101)
- [dialog.tsx](file://src/components/ui/dialog.tsx#L104-L127)
- [dialog.tsx](file://src/components/ui/dialog.tsx#L130-L141)

**Section sources**
- [card.tsx](file://src/components/ui/card.tsx#L1-L93)
- [dialog.tsx](file://src/components/ui/dialog.tsx#L1-L142)

### Custom Hook: Mobile Detection (useIsMobile)
The useIsMobile hook provides responsive-aware state:
- Initializes state with undefined, then computes initial value
- Subscribes to MediaQueryList change events
- Updates state when screen size crosses the mobile breakpoint
- Returns a boolean indicating mobile viewport

```mermaid
flowchart TD
Init(["Mount hook"]) --> Setup["Create MediaQueryList for (max-width: 767px)"]
Setup --> Bind["Add event listener for 'change'"]
Bind --> Compute["Set initial isMobile based on window.innerWidth"]
Compute --> Render["Return !!isMobile to caller"]
Setup -.-> Cleanup["Remove event listener on unmount"]
```

**Diagram sources**
- [use-mobile.ts](file://src/hooks/use-mobile.ts#L1-L20)

Usage example (path only):
- [Header.tsx](file://src/components/layout/Header.tsx#L31-L35)

**Section sources**
- [use-mobile.ts](file://src/hooks/use-mobile.ts#L1-L20)
- [Header.tsx](file://src/components/layout/Header.tsx#L1-L183)

### State Management Patterns in Forms
The form composition demonstrates robust state management:
- Context providers for field and item contexts
- useFormContext and useFormState for reactive field state
- useFormField to derive ids and error states
- Slot-based controls for accessibility and composition

```mermaid
sequenceDiagram
participant Provider as "FormProvider"
participant Field as "FormField"
participant Item as "FormItem"
participant Control as "FormControl"
participant Hook as "useFormField"
Provider->>Field : "Provide form context"
Field->>Item : "Create item context with generated id"
Control->>Hook : "Read field state and ids"
Hook-->>Control : "Return { id, name, formItemId, ... }"
Control-->>Provider : "Render child with aria attributes"
```

**Diagram sources**
- [form.tsx](file://src/components/ui/form.tsx#L19-L43)
- [form.tsx](file://src/components/ui/form.tsx#L76-L88)
- [form.tsx](file://src/components/ui/form.tsx#L107-L122)
- [form.tsx](file://src/components/ui/form.tsx#L45-L66)

Usage examples (paths only):
- [form.tsx](file://src/components/ui/form.tsx#L32-L43)
- [form.tsx](file://src/components/ui/form.tsx#L76-L88)
- [form.tsx](file://src/components/ui/form.tsx#L90-L104)
- [form.tsx](file://src/components/ui/form.tsx#L107-L122)
- [form.tsx](file://src/components/ui/form.tsx#L125-L135)
- [form.tsx](file://src/components/ui/form.tsx#L138-L155)

**Section sources**
- [form.tsx](file://src/components/ui/form.tsx#L1-L168)

## Dependency Analysis
The utility system relies on external libraries and Tailwind configuration:
- clsx: Conditional class evaluation
- tailwind-merge: Conflict-free class merging
- Tailwind CSS: Design system and utilities
- Radix UI: Accessible primitives for dialogs and forms
- class-variance-authority: Variant-based component styling

```mermaid
graph LR
P["package.json<br/>Dependencies"] --> CLSX["clsx"]
P --> TM["tailwind-merge"]
P --> RUI["@radix-ui/*"]
P --> CVA["class-variance-authority"]
U["src/lib/utils.ts"] --> CLSX
U --> TM
BTN["src/components/ui/button.tsx"] --> CVA
BTN --> U
DIALOG["src/components/ui/dialog.tsx"] --> RUI
DIALOG --> U
FORM["src/components/ui/form.tsx"] --> RUI
FORM --> U
CFG["tailwind.config.js"] --> TW["Tailwind Utilities"]
U --> TW
```

**Diagram sources**
- [package.json](file://package.json#L12-L61)
- [utils.ts](file://src/lib/utils.ts#L1-L7)
- [button.tsx](file://src/components/ui/button.tsx#L1-L63)
- [dialog.tsx](file://src/components/ui/dialog.tsx#L1-L142)
- [form.tsx](file://src/components/ui/form.tsx#L1-L168)
- [tailwind.config.js](file://tailwind.config.js#L1-L141)

**Section sources**
- [package.json](file://package.json#L12-L61)
- [utils.ts](file://src/lib/utils.ts#L1-L7)
- [button.tsx](file://src/components/ui/button.tsx#L1-L63)
- [dialog.tsx](file://src/components/ui/dialog.tsx#L1-L142)
- [form.tsx](file://src/components/ui/form.tsx#L1-L168)
- [tailwind.config.js](file://tailwind.config.js#L1-L141)

## Performance Considerations
- Prefer cn(...) for dynamic class computation to avoid redundant DOM updates
- Use useIsMobile() sparingly; cache results when appropriate to minimize re-renders
- Leverage cva variants to keep style logic centralized and efficient
- Keep conditional classes minimal; avoid excessive nesting that increases merge cost
- Use data-* and aria-* attributes to drive styles declaratively rather than imperatively

## Troubleshooting Guide
Common issues and resolutions:
- Conflicting Tailwind classes
  - Symptom: Unexpected overrides or missing styles
  - Resolution: Ensure cn(...) is used to merge classes; rely on tailwind-merge to resolve conflicts
  - Reference: [utils.ts](file://src/lib/utils.ts#L1-L7)

- Media query listener leaks
  - Symptom: Memory leaks or stale state after unmount
  - Resolution: Verify cleanup removes event listeners in useEffect
  - Reference: [use-mobile.ts](file://src/hooks/use-mobile.ts#L13-L15)

- Form accessibility attributes missing
  - Symptom: Screen reader issues or invalid ARIA usage
  - Resolution: Ensure useFormField is used within FormItem/FormField context and aria-* attributes are applied
  - Reference: [form.tsx](file://src/components/ui/form.tsx#L45-L66), [form.tsx](file://src/components/ui/form.tsx#L107-L122)

- Variant class precedence
  - Symptom: Variant styles not applying as expected
  - Resolution: Confirm cva variant keys match prop values and cn(...) merges variant classes correctly
  - Reference: [button.tsx](file://src/components/ui/button.tsx#L7-L37), [button.tsx](file://src/components/ui/button.tsx#L49-L58)

**Section sources**
- [utils.ts](file://src/lib/utils.ts#L1-L7)
- [use-mobile.ts](file://src/hooks/use-mobile.ts#L1-L20)
- [form.tsx](file://src/components/ui/form.tsx#L1-L168)
- [button.tsx](file://src/components/ui/button.tsx#L1-L63)

## Conclusion
The utility system provides a cohesive foundation for consistent styling, responsive behavior, and maintainable component composition. By centralizing class merging, standardizing composition patterns, and offering responsive hooks, the system enables scalable UI development with predictable performance and accessibility.