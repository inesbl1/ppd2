# Hook APIs

<cite>
**Referenced Files in This Document**
- [use-mobile.ts](file://src/hooks/use-mobile.ts)
- [carousel.tsx](file://src/components/ui/carousel.tsx)
- [Header.tsx](file://src/components/layout/Header.tsx)
- [Layout.tsx](file://src/components/layout/Layout.tsx)
- [App.tsx](file://src/App.tsx)
- [mock.ts](file://src/data/mock.ts)
- [index.ts](file://src/types/index.ts)
- [utils.ts](file://src/lib/utils.ts)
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
This document provides comprehensive API documentation for the custom React hooks in the Kimi Agent application. It focuses on the useIsMobile hook and the useCarousel hook, detailing function signatures, parameters, return values, usage patterns, TypeScript type definitions, and best practices. It also explains how these hooks integrate with components and the broader application architecture.

## Project Structure
The hooks are located under src/hooks, while reusable UI components (including the carousel with its internal hook) live under src/components/ui. The application’s routing and layout demonstrate how hooks are consumed at the component level.

```mermaid
graph TB
subgraph "Hooks"
UM["src/hooks/use-mobile.ts"]
end
subgraph "UI Components"
CAR["src/components/ui/carousel.tsx"]
end
subgraph "Pages & Layout"
LYT["src/components/layout/Layout.tsx"]
HDR["src/components/layout/Header.tsx"]
APP["src/App.tsx"]
end
subgraph "Data & Types"
MCK["src/data/mock.ts"]
TYP["src/types/index.ts"]
UT["src/lib/utils.ts"]
end
UM --> LYT
UM --> HDR
CAR --> LYT
APP --> LYT
LYT --> HDR
HDR --> MCK
LYT --> TYP
CAR --> UT
```

**Diagram sources**
- [use-mobile.ts](file://src/hooks/use-mobile.ts#L1-L20)
- [carousel.tsx](file://src/components/ui/carousel.tsx#L1-L240)
- [Layout.tsx](file://src/components/layout/Layout.tsx#L1-L35)
- [Header.tsx](file://src/components/layout/Header.tsx#L1-L183)
- [App.tsx](file://src/App.tsx#L1-L45)
- [mock.ts](file://src/data/mock.ts#L1-L559)
- [index.ts](file://src/types/index.ts#L1-L235)
- [utils.ts](file://src/lib/utils.ts#L1-L7)

**Section sources**
- [use-mobile.ts](file://src/hooks/use-mobile.ts#L1-L20)
- [carousel.tsx](file://src/components/ui/carousel.tsx#L1-L240)
- [Layout.tsx](file://src/components/layout/Layout.tsx#L1-L35)
- [Header.tsx](file://src/components/layout/Header.tsx#L1-L183)
- [App.tsx](file://src/App.tsx#L1-L45)

## Core Components
This section documents the custom hooks and their associated types.

- useIsMobile
  - Purpose: Detects whether the current viewport width is below a mobile breakpoint.
  - Signature: useIsMobile()
  - Parameters: None
  - Returns: boolean (true if viewport width is less than the mobile breakpoint)
  - Dependencies: React, window.matchMedia
  - Notes: Uses a media query listener and cleans up on unmount.

- useCarousel
  - Purpose: Provides carousel state and controls via React context for carousel components.
  - Signature: useCarousel()
  - Parameters: None
  - Returns: CarouselContextProps (includes carouselRef, api, scrollPrev, scrollNext, canScrollPrev, canScrollNext, orientation, opts, setApi)
  - Dependencies: React, embla-carousel-react
  - Notes: Throws an error if used outside a Carousel provider.

**Section sources**
- [use-mobile.ts](file://src/hooks/use-mobile.ts#L1-L20)
- [carousel.tsx](file://src/components/ui/carousel.tsx#L31-L41)

## Architecture Overview
The hooks integrate with the UI layer and application routes. The useIsMobile hook is ideal for responsive UI decisions, while useCarousel enables carousel functionality across multiple components.

```mermaid
sequenceDiagram
participant Browser as "Browser Window"
participant Hook as "useIsMobile()"
participant Comp as "Header Component"
participant Layout as "Layout Component"
Browser->>Hook : "Initialize effect"
Hook->>Browser : "Add matchMedia listener"
Browser-->>Hook : "Viewport change event"
Hook-->>Comp : "Boolean flag for mobile"
Comp-->>Layout : "Render responsive UI"
Hook->>Browser : "Cleanup on unmount"
```

**Diagram sources**
- [use-mobile.ts](file://src/hooks/use-mobile.ts#L5-L19)
- [Header.tsx](file://src/components/layout/Header.tsx#L31-L183)
- [Layout.tsx](file://src/components/layout/Layout.tsx#L10-L23)

## Detailed Component Analysis

### useIsMobile Hook
- Function signature: useIsMobile()
- Parameters: None
- Return type: boolean
- Behavior:
  - Initializes state with undefined.
  - Subscribes to a media query change event for widths below the mobile breakpoint.
  - Updates state on initial load and on viewport changes.
  - Removes the event listener on component unmount.
- Usage patterns:
  - Conditional rendering of mobile-specific layouts.
  - Adjusting component sizes or visibility based on device type.
- TypeScript type definition:
  - The hook returns a boolean derived from a state variable initialized as boolean | undefined and normalized to boolean before return.

```mermaid
flowchart TD
Start(["Call useIsMobile"]) --> Init["Initialize state to undefined"]
Init --> Subscribe["Subscribe to matchMedia change"]
Subscribe --> FirstSet["Set initial state based on current width"]
FirstSet --> Wait["Wait for events"]
Wait --> Change{"Width changed?"}
Change --> |Yes| Update["Update state from media query"]
Update --> Wait
Change --> |No| Wait
Update --> Cleanup["Remove event listener on unmount"]
Cleanup --> End(["Return boolean"])
```

**Diagram sources**
- [use-mobile.ts](file://src/hooks/use-mobile.ts#L5-L19)

**Section sources**
- [use-mobile.ts](file://src/hooks/use-mobile.ts#L1-L20)

### useCarousel Hook
- Function signature: useCarousel()
- Parameters: None
- Return type: CarouselContextProps
- Behavior:
  - Retrieves carousel context from React context.
  - Throws an error if used outside a Carousel provider.
  - Exposes carouselRef, api, scrollPrev, scrollNext, canScrollPrev, canScrollNext, orientation, opts, setApi.
- Usage patterns:
  - Used inside CarouselContent, CarouselItem, CarouselPrevious, and CarouselNext to control and render carousel slides.
- TypeScript type definitions:
  - CarouselContextProps includes carouselRef, api, scrollPrev, scrollNext, canScrollPrev, canScrollNext, orientation, opts, setApi.
  - CarouselApi is imported from embla-carousel-react.

```mermaid
classDiagram
class CarouselContextProps {
+carouselRef
+api
+scrollPrev()
+scrollNext()
+canScrollPrev : boolean
+canScrollNext : boolean
+orientation : "horizontal"|"vertical"
+opts
+setApi(api)
}
class useCarousel {
+returns CarouselContextProps
}
class Carousel {
+props : CarouselProps
+state : canScrollPrev, canScrollNext
+effects : subscribe to api events
}
useCarousel --> CarouselContextProps : "returns"
Carousel --> CarouselContextProps : "provides via context"
```

**Diagram sources**
- [carousel.tsx](file://src/components/ui/carousel.tsx#L22-L41)
- [carousel.tsx](file://src/components/ui/carousel.tsx#L43-L131)

**Section sources**
- [carousel.tsx](file://src/components/ui/carousel.tsx#L1-L240)

### Integration Examples
- useIsMobile in Header:
  - The Header component receives userRole as a prop but does not directly consume useIsMobile in the provided snippet. However, it demonstrates how layout props and state influence rendering.
- useCarousel in Layout:
  - The Layout component composes Header and Sidebar and renders child routes. While Layout itself does not directly call useCarousel, carousel components can be rendered within page components and use the hook internally.

**Section sources**
- [Header.tsx](file://src/components/layout/Header.tsx#L31-L183)
- [Layout.tsx](file://src/components/layout/Layout.tsx#L10-L23)

## Dependency Analysis
- Internal dependencies:
  - useIsMobile depends on React and browser APIs (window.matchMedia).
  - useCarousel depends on React and embla-carousel-react.
- External dependencies:
  - embla-carousel-react is used by the carousel component.
- Type dependencies:
  - The carousel types rely on UseEmblaCarouselType for CarouselApi and related options.

```mermaid
graph LR
UM["useIsMobile"] --> RE["React"]
UM --> WM["window.matchMedia"]
CAR["useCarousel"] --> RE
CAR --> EM["embla-carousel-react"]
LYT["Layout"] --> HDR["Header"]
LYT --> CAR
APP["App"] --> LYT
```

**Diagram sources**
- [use-mobile.ts](file://src/hooks/use-mobile.ts#L1-L20)
- [carousel.tsx](file://src/components/ui/carousel.tsx#L1-L10)
- [Layout.tsx](file://src/components/layout/Layout.tsx#L1-L35)
- [App.tsx](file://src/App.tsx#L1-L45)

**Section sources**
- [use-mobile.ts](file://src/hooks/use-mobile.ts#L1-L20)
- [carousel.tsx](file://src/components/ui/carousel.tsx#L1-L240)
- [App.tsx](file://src/App.tsx#L1-L45)

## Performance Considerations
- useIsMobile:
  - Uses a single media query listener; cleanup removes the listener to prevent memory leaks.
  - Initial state is undefined to avoid immediate re-renders until the first measurement.
- useCarousel:
  - Uses React.useCallback for scroll handlers to prevent unnecessary re-renders of child components.
  - Subscribes to embla-carousel events efficiently and unsubscribes on unmount.
- General best practices:
  - Keep hook logic minimal and delegate heavy computations to effects or callbacks.
  - Memoize expensive calculations with React.useMemo or React.useCallback when appropriate.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
- useIsMobile:
  - Symptom: Hook returns undefined initially.
    - Cause: State initialization sets to undefined; it updates after the first measurement.
    - Resolution: Conditionally render components or apply fallback styles until the hook resolves.
  - Symptom: No updates on resize.
    - Cause: Listener not attached or removed prematurely.
    - Resolution: Ensure the component remains mounted during resize; verify cleanup runs on unmount.
- useCarousel:
  - Symptom: Error indicating useCarousel must be used within a Carousel.
    - Cause: Hook invoked outside a Carousel provider.
    - Resolution: Wrap components using useCarousel (CarouselContent, CarouselItem, CarouselPrevious, CarouselNext) within a Carousel provider.
  - Symptom: Navigation buttons disabled unexpectedly.
    - Cause: api state not yet initialized or setApi not provided.
    - Resolution: Ensure setApi is passed to the Carousel and that the effect initializes api state.

**Section sources**
- [use-mobile.ts](file://src/hooks/use-mobile.ts#L5-L19)
- [carousel.tsx](file://src/components/ui/carousel.tsx#L33-L41)
- [carousel.tsx](file://src/components/ui/carousel.tsx#L89-L103)

## Conclusion
The Kimi Agent application includes two primary custom hooks:
- useIsMobile: A lightweight responsive detection hook suitable for conditional rendering and layout adjustments.
- useCarousel: A context-driven hook enabling carousel functionality with robust state and control APIs.

These hooks integrate cleanly with the existing UI components and routing, supporting scalable and maintainable UI logic. Following the documented patterns and best practices ensures predictable behavior and optimal performance.