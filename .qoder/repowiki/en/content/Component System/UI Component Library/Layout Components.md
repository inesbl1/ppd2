# Layout Components

<cite>
**Referenced Files in This Document**
- [Layout.tsx](file://src/components/layout/Layout.tsx)
- [Header.tsx](file://src/components/layout/Header.tsx)
- [Sidebar.tsx](file://src/components/layout/Sidebar.tsx)
- [dialog.tsx](file://src/components/ui/dialog.tsx)
- [drawer.tsx](file://src/components/ui/drawer.tsx)
- [sheet.tsx](file://src/components/ui/sheet.tsx)
- [card.tsx](file://src/components/ui/card.tsx)
- [alert.tsx](file://src/components/ui/alert.tsx)
- [alert-dialog.tsx](file://src/components/ui/alert-dialog.tsx)
- [sonner.tsx](file://src/components/ui/sonner.tsx)
- [use-mobile.ts](file://src/hooks/use-mobile.ts)
- [utils.ts](file://src/lib/utils.ts)
- [mock.ts](file://src/data/mock.ts)
- [Dashboard.tsx](file://src/pages/Dashboard.tsx)
- [App.tsx](file://src/App.tsx)
- [index.ts](file://src/types/index.ts)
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
10. [Appendices](#appendices)

## Introduction
This document explains the layout and container components that structure content and provide visual separation in the application. It covers modals (dialogs), drawers, sheets, cards, alerts, and notifications, and details overlay management, focus trapping, keyboard navigation, and accessibility compliance. It also describes component variants, positioning strategies, animation patterns, and responsive behavior across screen sizes.

## Project Structure
The layout system centers around a shared page shell with a persistent header and collapsible sidebar, while reusable UI primitives handle overlays and containers. Pages render inside the layout shell, and notifications are globally surfaced via a toast system.

```mermaid
graph TB
subgraph "Routing Shell"
APP["App.tsx"]
LAYOUT["Layout.tsx"]
HEADER["Header.tsx"]
SIDEBAR["Sidebar.tsx"]
end
subgraph "Pages"
DASHBOARD["Dashboard.tsx"]
end
subgraph "UI Primitives"
DLG["dialog.tsx"]
DRW["drawer.tsx"]
SHT["sheet.tsx"]
CARD["card.tsx"]
ALERT["alert.tsx"]
ADLG["alert-dialog.tsx"]
SONNER["sonner.tsx"]
end
subgraph "Utilities"
UTILS["utils.ts"]
USEMOBILE["use-mobile.ts"]
MOCK["mock.ts"]
TYPES["types.ts"]
end
APP --> LAYOUT
LAYOUT --> HEADER
LAYOUT --> SIDEBAR
LAYOUT --> DASHBOARD
DASHBOARD --> CARD
DASHBOARD --> DLG
DASHBOARD --> SHT
DASHBOARD --> DRW
DASHBOARD --> ALERT
DASHBOARD --> ADLG
APP --> SONNER
DLG -.-> UTILS
SHT -.-> UTILS
DRW -.-> UTILS
CARD -.-> UTILS
ALERT -.-> UTILS
ADLG -.-> UTILS
HEADER -.-> MOCK
HEADER -.-> TYPES
DASHBOARD -.-> MOCK
DASHBOARD -.-> TYPES
USEMOBILE -.-> DASHBOARD
```

**Diagram sources**
- [App.tsx](file://src/App.tsx#L17-L42)
- [Layout.tsx](file://src/components/layout/Layout.tsx#L10-L34)
- [Header.tsx](file://src/components/layout/Header.tsx#L31-L182)
- [Sidebar.tsx](file://src/components/layout/Sidebar.tsx#L47-L163)
- [Dashboard.tsx](file://src/pages/Dashboard.tsx#L45-L419)
- [dialog.tsx](file://src/components/ui/dialog.tsx#L7-L141)
- [sheet.tsx](file://src/components/ui/sheet.tsx#L7-L137)
- [drawer.tsx](file://src/components/ui/drawer.tsx#L8-L135)
- [card.tsx](file://src/components/ui/card.tsx#L5-L92)
- [alert.tsx](file://src/components/ui/alert.tsx#L22-L66)
- [alert-dialog.tsx](file://src/components/ui/alert-dialog.tsx#L7-L155)
- [sonner.tsx](file://src/components/ui/sonner.tsx#L11-L38)
- [utils.ts](file://src/lib/utils.ts#L4-L6)
- [use-mobile.ts](file://src/hooks/use-mobile.ts#L5-L18)
- [mock.ts](file://src/data/mock.ts#L431-L459)
- [index.ts](file://src/types/index.ts#L208-L216)

**Section sources**
- [App.tsx](file://src/App.tsx#L17-L42)
- [Layout.tsx](file://src/components/layout/Layout.tsx#L10-L34)
- [Dashboard.tsx](file://src/pages/Dashboard.tsx#L45-L419)

## Core Components
- Layout: Provides the main page shell with a fixed sidebar and sticky header, and renders child routes via Outlet.
- Header: Implements a sticky top bar with search, notifications dropdown, settings, and user menu.
- Sidebar: Fixed navigation with collapsible behavior, role-aware items, and bottom actions.
- Dialog: Modal overlay with animated entrance/exit, optional close button, and slot-based subcomponents.
- Sheet: Drawer-like panel that slides in from a chosen side (top/right/bottom/left).
- Drawer: Touch-friendly drawer with directional variants and backdrop overlay.
- Card: Container with header/content/footer slots and semantic subcomponents.
- Alert: Informative or destructive notice with title and description.
- Alert Dialog: Confirmation-style modal with action/cancel buttons.
- Notifications: Global toast system with themed icons and dynamic styles.

**Section sources**
- [Layout.tsx](file://src/components/layout/Layout.tsx#L10-L34)
- [Header.tsx](file://src/components/layout/Header.tsx#L31-L182)
- [Sidebar.tsx](file://src/components/layout/Sidebar.tsx#L47-L163)
- [dialog.tsx](file://src/components/ui/dialog.tsx#L7-L141)
- [sheet.tsx](file://src/components/ui/sheet.tsx#L7-L137)
- [drawer.tsx](file://src/components/ui/drawer.tsx#L8-L135)
- [card.tsx](file://src/components/ui/card.tsx#L5-L92)
- [alert.tsx](file://src/components/ui/alert.tsx#L22-L66)
- [alert-dialog.tsx](file://src/components/ui/alert-dialog.tsx#L7-L155)
- [sonner.tsx](file://src/components/ui/sonner.tsx#L11-L38)

## Architecture Overview
The layout composes a global header and sidebar around page content. Overlays (Dialog, Sheet, Drawer, Alert Dialog) are portal-based and rely on Radix UI or Vaul for state and animations. Cards encapsulate content sections. Notifications are rendered globally via a toast provider.

```mermaid
graph TB
L["Layout.tsx"] --> H["Header.tsx"]
L --> SB["Sidebar.tsx"]
L --> OUTLET["Outlet (pages)"]
subgraph "Overlays"
D["Dialog (Radix)"]
SD["Sheet (Radix)"]
DR["Drawer (Vaul)"]
AD["Alert Dialog (Radix)"]
end
subgraph "Containers"
C["Card"]
A["Alert"]
end
P["Pages (e.g., Dashboard)"] --> C
P --> D
P --> SD
P --> DR
P --> A
P --> AD
APP["App.tsx"] --> TOSTER["Toaster (sonner.tsx)"]
```

**Diagram sources**
- [Layout.tsx](file://src/components/layout/Layout.tsx#L10-L34)
- [Header.tsx](file://src/components/layout/Header.tsx#L31-L182)
- [Sidebar.tsx](file://src/components/layout/Sidebar.tsx#L47-L163)
- [dialog.tsx](file://src/components/ui/dialog.tsx#L7-L141)
- [sheet.tsx](file://src/components/ui/sheet.tsx#L7-L137)
- [drawer.tsx](file://src/components/ui/drawer.tsx#L8-L135)
- [card.tsx](file://src/components/ui/card.tsx#L5-L92)
- [alert.tsx](file://src/components/ui/alert.tsx#L22-L66)
- [alert-dialog.tsx](file://src/components/ui/alert-dialog.tsx#L7-L155)
- [sonner.tsx](file://src/components/ui/sonner.tsx#L11-L38)
- [App.tsx](file://src/App.tsx#L17-L42)

## Detailed Component Analysis

### Layout and Page Shell
- Structure: Fixed sidebar with z-index stacking, main content area with sticky header, and outlet for routed pages.
- Spacing: Sidebar width and main content margin are established via Tailwind classes; background uses a WebGL component behind the scenes.
- Auth layout variant: Alternative shell for public routes without sidebar.

```mermaid
flowchart TD
Start(["Render Layout"]) --> BG["Render Background"]
BG --> Side["Render Sidebar"]
Side --> Main["Render Main Column"]
Main --> Head["Render Header"]
Head --> Outlet["Render Outlet (Page)"]
Outlet --> End(["Done"])
```

**Diagram sources**
- [Layout.tsx](file://src/components/layout/Layout.tsx#L10-L34)

**Section sources**
- [Layout.tsx](file://src/components/layout/Layout.tsx#L10-L34)

### Header
- Sticky top bar with backdrop blur and border.
- Search input with icon and controlled state.
- Notifications dropdown with unread indicators and grouped items.
- User menu with avatar, role label, and logout action.
- Uses mock data for notifications and current user.

```mermaid
sequenceDiagram
participant U as "User"
participant H as "Header"
participant DD as "DropdownMenu"
participant N as "Notifications"
U->>H : Focus search or click actions
H->>DD : Open notifications menu
DD->>N : Render list from mock data
U->>DD : Click mark all read / view all
DD-->>U : Close menu
```

**Diagram sources**
- [Header.tsx](file://src/components/layout/Header.tsx#L31-L182)
- [mock.ts](file://src/data/mock.ts#L431-L459)
- [index.ts](file://src/types/index.ts#L208-L216)

**Section sources**
- [Header.tsx](file://src/components/layout/Header.tsx#L31-L182)
- [mock.ts](file://src/data/mock.ts#L431-L459)
- [index.ts](file://src/types/index.ts#L208-L216)

### Sidebar
- Fixed position with backdrop blur and border.
- Collapsible behavior toggles width and tooltip labels.
- Role-aware navigation items (freelancer vs company).
- Bottom actions for settings, help, and logout.

```mermaid
flowchart TD
Init(["Sidebar Mount"]) --> LoadNav["Load Nav Items by Role"]
LoadNav --> Render["Render Logo + Nav + Actions"]
Render --> Toggle{"Collapse?"}
Toggle --> |Yes| WidthSmall["Set narrow width"]
Toggle --> |No| WidthLarge["Set wide width"]
WidthSmall --> HoverTips["Show tooltips on hover"]
WidthLarge --> HoverTips
HoverTips --> End(["Idle"])
```

**Diagram sources**
- [Sidebar.tsx](file://src/components/layout/Sidebar.tsx#L47-L163)

**Section sources**
- [Sidebar.tsx](file://src/components/layout/Sidebar.tsx#L47-L163)

### Dialog
- Portal-based overlay with fade and zoom transitions.
- Optional close button with accessible label.
- Subcomponents for header, footer, title, and description.

```mermaid
classDiagram
class DialogRoot {
+open()
+close()
}
class DialogContent {
+overlay
+closeButton
}
class DialogSub {
+Header
+Footer
+Title
+Description
}
DialogRoot --> DialogContent : "contains"
DialogContent --> DialogSub : "slots"
```

**Diagram sources**
- [dialog.tsx](file://src/components/ui/dialog.tsx#L7-L141)

**Section sources**
- [dialog.tsx](file://src/components/ui/dialog.tsx#L7-L141)

### Sheet
- Slides in from a chosen side with slide-in/out animations.
- Overlay fades in/out; close button included.
- Directional variants: top, right, bottom, left.

```mermaid
sequenceDiagram
participant U as "User"
participant S as "Sheet"
participant O as "Overlay"
participant C as "Content"
U->>S : Open
S->>O : Fade in
S->>C : Slide from side
U->>C : Interact / Close
C->>S : Close event
S->>O : Fade out
S->>C : Slide out
```

**Diagram sources**
- [sheet.tsx](file://src/components/ui/sheet.tsx#L45-L80)

**Section sources**
- [sheet.tsx](file://src/components/ui/sheet.tsx#L45-L80)

### Drawer
- Touch-friendly drawer powered by Vaul with directional variants.
- Overlay and content adapt to direction (top/bottom/left/right).
- Small drag handle visible on bottom/top directions.

```mermaid
flowchart TD
Open["Open Drawer"] --> Overlay["Overlay Fade In"]
Overlay --> Direction{"Direction"}
Direction --> Top["Top: Slide Down"]
Direction --> Bottom["Bottom: Slide Up"]
Direction --> Left["Left: Slide Right"]
Direction --> Right["Right: Slide Left"]
Top --> Close["Close"]
Bottom --> Close
Left --> Close
Right --> Close
Close --> OverlayFade["Overlay Fade Out"]
OverlayFade --> Done["Closed"]
```

**Diagram sources**
- [drawer.tsx](file://src/components/ui/drawer.tsx#L48-L73)

**Section sources**
- [drawer.tsx](file://src/components/ui/drawer.tsx#L48-L73)

### Card
- Structured container with header, title, description, content, action, and footer slots.
- Responsive grid and alignment helpers for structured layouts.

```mermaid
classDiagram
class Card {
+CardHeader
+CardTitle
+CardDescription
+CardContent
+CardAction
+CardFooter
}
```

**Diagram sources**
- [card.tsx](file://src/components/ui/card.tsx#L5-L92)

**Section sources**
- [card.tsx](file://src/components/ui/card.tsx#L5-L92)

### Alert and Alert Dialog
- Alert: Informative or destructive variant with title and description.
- Alert Dialog: Confirmation modal with action and cancel buttons, overlay, and portal.

```mermaid
sequenceDiagram
participant P as "Page"
participant AD as "Alert Dialog"
participant O as "Overlay"
P->>AD : Trigger open
AD->>O : Show overlay
AD-->>P : User confirms or cancels
AD->>O : Hide overlay
AD-->>P : Callback fired
```

**Diagram sources**
- [alert-dialog.tsx](file://src/components/ui/alert-dialog.tsx#L45-L62)
- [alert.tsx](file://src/components/ui/alert.tsx#L22-L35)

**Section sources**
- [alert-dialog.tsx](file://src/components/ui/alert-dialog.tsx#L45-L62)
- [alert.tsx](file://src/components/ui/alert.tsx#L22-L35)

### Notifications (Toasts)
- Toast provider integrates with a theme-aware system and maps icons per toast type.
- Uses CSS custom properties to align with design tokens.

```mermaid
flowchart TD
Trigger["Application triggers toast"] --> Provider["Toaster (sonner.tsx)"]
Provider --> Theme["Resolve theme (light/dark/system)"]
Theme --> Render["Render toast with icon and styles"]
Render --> Dismiss["Auto-dismiss or user dismiss"]
```

**Diagram sources**
- [sonner.tsx](file://src/components/ui/sonner.tsx#L11-L38)

**Section sources**
- [sonner.tsx](file://src/components/ui/sonner.tsx#L11-L38)

## Dependency Analysis
- Utility composition: Shared cn() merges clsx and tailwind-merge for class merging.
- Responsive hook: useIsMobile detects viewport breakpoints for adaptive UI.
- Mock data: Notifications and user profiles feed UI components.
- Routing: App sets up protected routes with Layout wrapper.

```mermaid
graph LR
UTILS["utils.ts"] --> DLG["dialog.tsx"]
UTILS --> SHT["sheet.tsx"]
UTILS --> DRW["drawer.tsx"]
UTILS --> CARD["card.tsx"]
UTILS --> ALERT["alert.tsx"]
UTILS --> ADLG["alert-dialog.tsx"]
USEMOBILE["use-mobile.ts"] --> DASH["Dashboard.tsx"]
MOCK["mock.ts"] --> HEADER["Header.tsx"]
TYPES["types.ts"] --> HEADER
TYPES --> DASH
APP["App.tsx"] --> LAYOUT["Layout.tsx"]
LAYOUT --> HEADER
LAYOUT --> SIDEBAR["Sidebar.tsx"]
LAYOUT --> DASH
```

**Diagram sources**
- [utils.ts](file://src/lib/utils.ts#L4-L6)
- [use-mobile.ts](file://src/hooks/use-mobile.ts#L5-L18)
- [mock.ts](file://src/data/mock.ts#L431-L459)
- [index.ts](file://src/types/index.ts#L208-L216)
- [App.tsx](file://src/App.tsx#L17-L42)
- [Layout.tsx](file://src/components/layout/Layout.tsx#L10-L34)
- [Header.tsx](file://src/components/layout/Header.tsx#L31-L182)
- [Sidebar.tsx](file://src/components/layout/Sidebar.tsx#L47-L163)
- [Dashboard.tsx](file://src/pages/Dashboard.tsx#L45-L419)

**Section sources**
- [utils.ts](file://src/lib/utils.ts#L4-L6)
- [use-mobile.ts](file://src/hooks/use-mobile.ts#L5-L18)
- [mock.ts](file://src/data/mock.ts#L431-L459)
- [index.ts](file://src/types/index.ts#L208-L216)
- [App.tsx](file://src/App.tsx#L17-L42)

## Performance Considerations
- Overlay rendering: Portal-based overlays avoid deep DOM nesting and reduce reflows.
- Animations: CSS transitions and transforms are hardware-accelerated; keep overlay content lightweight.
- Responsive behavior: Prefer CSS media queries and breakpoint-aware props rather than frequent re-renders.
- Virtualization: Large lists (e.g., notifications) should consider virtualized scrolling for performance.

## Troubleshooting Guide
- Overlays not closing: Verify trigger events and ensure portal mounts correctly.
- Focus trapping: Confirm that focus-return logic is intact after overlay closes.
- Keyboard navigation: Ensure Tab order respects overlay boundaries and Escape closes overlays.
- Accessibility: Verify ARIA roles and labels are present for dialogs and menus.

## Conclusion
The layout system provides a robust foundation with a sticky header, collapsible sidebar, and page shell. The overlay primitives (Dialog, Sheet, Drawer, Alert Dialog) offer consistent animation and accessibility patterns. Containers like Card and Alerts improve content organization and communication. The toast system centralizes notifications. Together, these components enable a scalable, accessible, and responsive UI.

## Appendices

### Overlay Management and Accessibility
- Overlays use portals to attach to the document body, ensuring proper stacking contexts and z-index isolation.
- Focus trapping and Escape handling are managed by underlying libraries (Radix UI and Vaul).
- Accessible labels and roles are applied to close buttons and titles.

**Section sources**
- [dialog.tsx](file://src/components/ui/dialog.tsx#L31-L79)
- [sheet.tsx](file://src/components/ui/sheet.tsx#L29-L80)
- [drawer.tsx](file://src/components/ui/drawer.tsx#L32-L73)
- [alert-dialog.tsx](file://src/components/ui/alert-dialog.tsx#L29-L62)

### Positioning Strategies
- Dialog: Centered absolute positioning with translate transforms.
- Sheet: Side-specific slide animations with inset positioning.
- Drawer: Directional placement with dynamic class selectors.

**Section sources**
- [dialog.tsx](file://src/components/ui/dialog.tsx#L56-L64)
- [sheet.tsx](file://src/components/ui/sheet.tsx#L56-L69)
- [drawer.tsx](file://src/components/ui/drawer.tsx#L56-L65)

### Animation Patterns
- Fade in/out for overlays.
- Zoom and slide transitions for content.
- Duration and easing are defined per component.

**Section sources**
- [dialog.tsx](file://src/components/ui/dialog.tsx#L36-L44)
- [sheet.tsx](file://src/components/ui/sheet.tsx#L56-L69)
- [drawer.tsx](file://src/components/ui/drawer.tsx#L36-L45)

### Responsive Behavior
- useIsMobile hook detects small screens for adaptive UI decisions.
- Dashboard uses grid breakpoints to adjust column layouts.

**Section sources**
- [use-mobile.ts](file://src/hooks/use-mobile.ts#L5-L18)
- [Dashboard.tsx](file://src/pages/Dashboard.tsx#L104-L184)