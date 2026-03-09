# Component System

<cite>
**Referenced Files in This Document**
- [Layout.tsx](file://src/components/layout/Layout.tsx)
- [Header.tsx](file://src/components/layout/Header.tsx)
- [Sidebar.tsx](file://src/components/layout/Sidebar.tsx)
- [WebGLBackground.tsx](file://src/components/WebGLBackground.tsx)
- [button.tsx](file://src/components/ui/button.tsx)
- [input.tsx](file://src/components/ui/input.tsx)
- [avatar.tsx](file://src/components/ui/avatar.tsx)
- [dropdown-menu.tsx](file://src/components/ui/dropdown-menu.tsx)
- [dialog.tsx](file://src/components/ui/dialog.tsx)
- [utils.ts](file://src/lib/utils.ts)
- [App.tsx](file://src/App.tsx)
- [tailwind.config.js](file://tailwind.config.js)
- [postcss.config.js](file://postcss.config.js)
- [components.json](file://components.json)
- [package.json](file://package.json)
- [use-mobile.ts](file://src/hooks/use-mobile.ts)
- [mock.ts](file://src/data/mock.ts)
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
This document describes the component system architecture of the application, focusing on the dual-layer structure: layout components that define the page shell and structural foundation, and UI components that act as reusable building blocks. It explains how shadcn/ui integrates with Radix UI primitives and Tailwind CSS, documents custom component implementations, and outlines composition patterns. Utility functions, styling via Tailwind CSS, and theme customization are covered alongside component usage patterns, prop interfaces, responsive design, accessibility, and performance optimization strategies.

## Project Structure
The component system is organized into two primary layers:
- Layout components: responsible for the global page structure, navigation, and shell rendering.
- UI components: small, composable, and styled building blocks that follow shadcn/ui conventions.

Key directories and files:
- Layout: [Layout.tsx](file://src/components/layout/Layout.tsx), [Header.tsx](file://src/components/layout/Header.tsx), [Sidebar.tsx](file://src/components/layout/Sidebar.tsx), [WebGLBackground.tsx](file://src/components/WebGLBackground.tsx)
- UI: [button.tsx](file://src/components/ui/button.tsx), [input.tsx](file://src/components/ui/input.tsx), [avatar.tsx](file://src/components/ui/avatar.tsx), [dropdown-menu.tsx](file://src/components/ui/dropdown-menu.tsx), [dialog.tsx](file://src/components/ui/dialog.tsx)
- Utilities: [utils.ts](file://src/lib/utils.ts)
- Styling: [tailwind.config.js](file://tailwind.config.js), [postcss.config.js](file://postcss.config.js), [components.json](file://components.json)
- Routing and composition: [App.tsx](file://src/App.tsx)
- Responsive hook: [use-mobile.ts](file://src/hooks/use-mobile.ts)
- Mock data: [mock.ts](file://src/data/mock.ts)

```mermaid
graph TB
subgraph "Layout Layer"
L1["Layout.tsx"]
L2["Header.tsx"]
L3["Sidebar.tsx"]
L4["WebGLBackground.tsx"]
end
subgraph "UI Layer"
U1["button.tsx"]
U2["input.tsx"]
U3["avatar.tsx"]
U4["dropdown-menu.tsx"]
U5["dialog.tsx"]
end
subgraph "Styling"
S1["tailwind.config.js"]
S2["postcss.config.js"]
S3["components.json"]
end
subgraph "Routing"
R1["App.tsx"]
end
L1 --> L2
L1 --> L3
L1 --> L4
L2 --> U1
L2 --> U2
L2 --> U3
L2 --> U4
L3 --> U1
L4 --> S1
U1 --> S1
U2 --> S1
U3 --> S1
U4 --> S1
U5 --> S1
R1 --> L1
```

**Diagram sources**
- [Layout.tsx](file://src/components/layout/Layout.tsx#L1-L35)
- [Header.tsx](file://src/components/layout/Header.tsx#L1-L183)
- [Sidebar.tsx](file://src/components/layout/Sidebar.tsx#L1-L164)
- [WebGLBackground.tsx](file://src/components/WebGLBackground.tsx#L1-L75)
- [button.tsx](file://src/components/ui/button.tsx#L1-L63)
- [input.tsx](file://src/components/ui/input.tsx#L1-L22)
- [avatar.tsx](file://src/components/ui/avatar.tsx#L1-L52)
- [dropdown-menu.tsx](file://src/components/ui/dropdown-menu.tsx#L1-L256)
- [dialog.tsx](file://src/components/ui/dialog.tsx#L1-L142)
- [tailwind.config.js](file://tailwind.config.js#L1-L141)
- [postcss.config.js](file://postcss.config.js#L1-L7)
- [components.json](file://components.json#L1-L23)
- [App.tsx](file://src/App.tsx#L1-L45)

**Section sources**
- [Layout.tsx](file://src/components/layout/Layout.tsx#L1-L35)
- [App.tsx](file://src/App.tsx#L1-L45)

## Core Components
This section introduces the foundational components and their roles.

- Layout shell
  - Provides the main page container, sidebar, header, and background canvas.
  - Supports protected routes and an alternate auth layout without sidebar.
  - Props: userRole for role-specific navigation and branding.

- Header
  - Implements a sticky top bar with search, notifications dropdown, settings, and user menu.
  - Integrates UI primitives: Button, Input, Avatar, DropdownMenu.
  - Uses mock data for notifications and current user.

- Sidebar
  - Fixed navigation with collapsible behavior, role-aware items, and active state indicators.
  - Uses icons from lucide-react and links via react-router-dom.

- Background canvas
  - Renders a lightweight animated wireframe sphere scene using @react-three/fiber and three.

- UI primitives
  - Button: variant and size variants with class variance authority.
  - Input: standardized text input with focus and validation states.
  - Avatar: composite component with Root/Image/Fallback parts.
  - DropdownMenu: comprehensive menu system with items, checkboxes, radios, labels, separators, and submenus.
  - Dialog: overlay, content, header/footer/title/description, and close button.

- Utilities
  - cn: merges Tailwind classes safely using clsx and tailwind-merge.

**Section sources**
- [Layout.tsx](file://src/components/layout/Layout.tsx#L6-L35)
- [Header.tsx](file://src/components/layout/Header.tsx#L27-L183)
- [Sidebar.tsx](file://src/components/layout/Sidebar.tsx#L22-L164)
- [WebGLBackground.tsx](file://src/components/WebGLBackground.tsx#L61-L75)
- [button.tsx](file://src/components/ui/button.tsx#L7-L63)
- [input.tsx](file://src/components/ui/input.tsx#L5-L22)
- [avatar.tsx](file://src/components/ui/avatar.tsx#L6-L52)
- [dropdown-menu.tsx](file://src/components/ui/dropdown-menu.tsx#L7-L256)
- [dialog.tsx](file://src/components/ui/dialog.tsx#L7-L142)
- [utils.ts](file://src/lib/utils.ts#L4-L7)

## Architecture Overview
The system follows a layered architecture:
- Presentation layer: Layout components render the shell and orchestrate child components.
- UI layer: Reusable, themeable components built on Radix UI and styled with Tailwind.
- Styling layer: Tailwind CSS with CSS variables, custom color palettes, and animations.
- Data layer: Mock data for UI samples and runtime state.

```mermaid
graph TB
A["App.tsx<br/>Routing"] --> B["Layout.tsx<br/>Protected/Auth layouts"]
B --> C["Sidebar.tsx<br/>Navigation"]
B --> D["Header.tsx<br/>Actions & Menus"]
D --> E["UI Primitives<br/>button, input, avatar, dropdown-menu"]
B --> F["WebGLBackground.tsx<br/>Canvas background"]
E --> G["tailwind.config.js<br/>Theme & tokens"]
F --> G
```

**Diagram sources**
- [App.tsx](file://src/App.tsx#L17-L42)
- [Layout.tsx](file://src/components/layout/Layout.tsx#L10-L35)
- [Sidebar.tsx](file://src/components/layout/Sidebar.tsx#L47-L164)
- [Header.tsx](file://src/components/layout/Header.tsx#L31-L183)
- [WebGLBackground.tsx](file://src/components/WebGLBackground.tsx#L61-L75)
- [button.tsx](file://src/components/ui/button.tsx#L39-L63)
- [input.tsx](file://src/components/ui/input.tsx#L5-L22)
- [avatar.tsx](file://src/components/ui/avatar.tsx#L6-L52)
- [dropdown-menu.tsx](file://src/components/ui/dropdown-menu.tsx#L7-L256)
- [tailwind.config.js](file://tailwind.config.js#L3-L141)

## Detailed Component Analysis

### Layout Components
- Layout
  - Renders background, sidebar, and main content area.
  - Exposes userRole prop to drive role-specific UI.
  - Provides AuthLayout variant for login/signup pages.

- Header
  - Search input with controlled state.
  - Notifications dropdown with unread indicators and timestamps.
  - User menu with profile, settings, and logout actions.
  - Uses mock currentUser and notifications.

- Sidebar
  - Role-aware navigation items.
  - Collapsible design with hover tooltips.
  - Active route highlighting and persistent bottom actions.

```mermaid
sequenceDiagram
participant Router as "React Router"
participant Layout as "Layout.tsx"
participant Sidebar as "Sidebar.tsx"
participant Header as "Header.tsx"
Router->>Layout : Render with userRole
Layout->>Sidebar : Pass userRole
Layout->>Header : Pass userRole
Sidebar->>Sidebar : Compute navItems by userRole
Header->>Header : Filter unread notifications
Layout-->>Router : Outlet renders page content
```

**Diagram sources**
- [Layout.tsx](file://src/components/layout/Layout.tsx#L10-L35)
- [Sidebar.tsx](file://src/components/layout/Sidebar.tsx#L47-L50)
- [Header.tsx](file://src/components/layout/Header.tsx#L32-L34)

**Section sources**
- [Layout.tsx](file://src/components/layout/Layout.tsx#L6-L35)
- [Header.tsx](file://src/components/layout/Header.tsx#L27-L183)
- [Sidebar.tsx](file://src/components/layout/Sidebar.tsx#L22-L164)

### UI Component Library
- Button
  - Variants: default, destructive, outline, secondary, ghost, link.
  - Sizes: default, sm, lg, icon, icon-sm, icon-lg.
  - Uses Slot pattern for composition and data attributes for testing.

- Input
  - Standardized focus, invalid, disabled states.
  - Accessible placeholder and selection styles.

- Avatar
  - Composite structure: Root, Image, Fallback.
  - Ensures fallback when image fails to load.

- DropdownMenu
  - Rich set of primitives: Root, Portal, Trigger, Content, Item variants, Checkbox/Radio items, Label, Separator, Sub menus.
  - Supports inset, destructive variants, and keyboard navigation.

- Dialog
  - Overlay, Content, Header/Footer, Title/Description, Close button.
  - Controlled visibility and optional close button.

```mermaid
classDiagram
class Button {
+variant : "default|destructive|outline|secondary|ghost|link"
+size : "default|sm|lg|icon|icon-sm|icon-lg"
+asChild : boolean
}
class Input {
+type : string
}
class Avatar {
+Root
+Image
+Fallback
}
class DropdownMenu {
+Root
+Portal
+Trigger
+Content
+Item
+CheckboxItem
+RadioItem
+Label
+Separator
+Sub
+SubTrigger
+SubContent
}
class Dialog {
+Root
+Portal
+Trigger
+Overlay
+Content
+Header
+Footer
+Title
+Description
+Close
}
```

**Diagram sources**
- [button.tsx](file://src/components/ui/button.tsx#L39-L63)
- [input.tsx](file://src/components/ui/input.tsx#L5-L22)
- [avatar.tsx](file://src/components/ui/avatar.tsx#L6-L52)
- [dropdown-menu.tsx](file://src/components/ui/dropdown-menu.tsx#L7-L256)
- [dialog.tsx](file://src/components/ui/dialog.tsx#L7-L142)

**Section sources**
- [button.tsx](file://src/components/ui/button.tsx#L7-L63)
- [input.tsx](file://src/components/ui/input.tsx#L5-L22)
- [avatar.tsx](file://src/components/ui/avatar.tsx#L6-L52)
- [dropdown-menu.tsx](file://src/components/ui/dropdown-menu.tsx#L32-L81)
- [dialog.tsx](file://src/components/ui/dialog.tsx#L47-L80)

### Composition Patterns
- Layout composes UI primitives:
  - Header composes Button, Input, Avatar, and DropdownMenu.
  - Sidebar composes Button and uses NavLink for routing.
- UI components compose Radix UI primitives and expose consistent props.
- Utility cn centralizes class merging to avoid conflicts.

**Section sources**
- [Header.tsx](file://src/components/layout/Header.tsx#L3-L25)
- [Sidebar.tsx](file://src/components/layout/Sidebar.tsx#L19-L20)
- [utils.ts](file://src/lib/utils.ts#L4-L7)

### Shadcn/UI Integration and Customization
- Registry configuration:
  - Style: "new-york"
  - TSX enabled
  - Tailwind config path and base color configured
  - Aliases for components, utils, ui, lib, hooks
  - Icon library: lucide

- Theme customization:
  - Tailwind CSS variables for colors, radii, typography, and animations.
  - Custom smoke and slate palettes.
  - Dark mode via class strategy.

- Integration with Radix UI:
  - All UI components wrap Radix primitives (e.g., Dialog, DropdownMenu, Avatar).
  - Consistent data-slot attributes for testing and styling hooks.

**Section sources**
- [components.json](file://components.json#L1-L23)
- [tailwind.config.js](file://tailwind.config.js#L3-L141)
- [postcss.config.js](file://postcss.config.js#L1-L7)

### Styling System and Theme Customization
- Tailwind configuration extends:
  - Font families and font sizes
  - Color system with semantic tokens and custom palettes
  - Border radius tokens
  - Keyframes and animations
- PostCSS pipeline enables Tailwind and autoprefixing.
- cn utility ensures deterministic class merging.

**Section sources**
- [tailwind.config.js](file://tailwind.config.js#L15-L139)
- [postcss.config.js](file://postcss.config.js#L1-L7)
- [utils.ts](file://src/lib/utils.ts#L4-L7)

### Responsive Design and Accessibility
- Responsive hook:
  - useIsMobile detects viewport width below 768px.
- Accessibility features present:
  - Dialog includes sr-only close label.
  - DropdownMenu supports keyboard navigation and focus states.
  - Button and Input include focus-visible rings and aria-invalid states.
  - Avatar fallback improves accessibility when images fail.

**Section sources**
- [use-mobile.ts](file://src/hooks/use-mobile.ts#L3-L19)
- [dialog.tsx](file://src/components/ui/dialog.tsx#L67-L75)
- [dropdown-menu.tsx](file://src/components/ui/dropdown-menu.tsx#L36-L50)
- [button.tsx](file://src/components/ui/button.tsx#L39-L60)
- [input.tsx](file://src/components/ui/input.tsx#L5-L22)
- [avatar.tsx](file://src/components/ui/avatar.tsx#L6-L52)

### Component Usage Patterns and Prop Interfaces
- Layout
  - Props: userRole (optional, defaults to "freelancer")
  - Returns: shell with background, sidebar, header, and outlet

- Header
  - Props: userRole
  - State: searchQuery
  - Uses: Button, Input, Avatar, DropdownMenu

- Sidebar
  - Props: userRole
  - State: collapsed
  - Uses: NavLink, Button, icons

- UI Primitives
  - Button: variant, size, asChild, className
  - Input: type, className
  - Avatar: Root/Image/Fallback accept className
  - DropdownMenu: Content, Item, CheckboxItem, RadioItem, Label, Separator, Sub triggers and content
  - Dialog: Overlay, Content, Header/Footer, Title/Description, Close

**Section sources**
- [Layout.tsx](file://src/components/layout/Layout.tsx#L6-L35)
- [Header.tsx](file://src/components/layout/Header.tsx#L27-L34)
- [Sidebar.tsx](file://src/components/layout/Sidebar.tsx#L22-L50)
- [button.tsx](file://src/components/ui/button.tsx#L39-L63)
- [input.tsx](file://src/components/ui/input.tsx#L5-L22)
- [avatar.tsx](file://src/components/ui/avatar.tsx#L6-L52)
- [dropdown-menu.tsx](file://src/components/ui/dropdown-menu.tsx#L32-L81)
- [dialog.tsx](file://src/components/ui/dialog.tsx#L47-L80)

## Dependency Analysis
External libraries and their roles:
- Radix UI: Dialog, DropdownMenu, Avatar, Accordion, etc.
- Lucide React: Icons used across UI and layout components.
- Tailwind ecosystem: Tailwind CSS, tailwind-merge, clsx, tailwindcss-animate.
- Three.js and @react-three/fiber: WebGL background rendering.
- React Router DOM: Routing and nested routes.
- Sonner: Toast notifications.

```mermaid
graph TB
P["package.json"] --> R["react-router-dom"]
P --> T["tailwindcss"]
P --> M["tailwind-merge"]
P --> C["clsx"]
P --> A["tailwindcss-animate"]
P --> D["@radix-ui/*"]
P --> L["lucide-react"]
P --> F["@react-three/fiber"]
P --> H["three"]
P --> S["sonner"]
```

**Diagram sources**
- [package.json](file://package.json#L12-L61)

**Section sources**
- [package.json](file://package.json#L12-L61)

## Performance Considerations
- Canvas background
  - Lightweight wireframe geometry and minimal materials.
  - Frame updates use requestAnimationFrame internally via @react-three/fiber.
- Class merging
  - cn utility reduces class duplication and improves cache hits.
- Primitive composition
  - Using Radix UI primitives avoids heavy abstractions and leverages optimized internals.
- Animations
  - Tailwind animations are CSS-driven and GPU-friendly.
- Recommendations
  - Keep background animation subtle; consider disabling on low-power devices.
  - Memoize expensive computations in Header (e.g., notifications filtering) if data grows.
  - Lazy-load heavy pages to reduce initial bundle impact.

**Section sources**
- [WebGLBackground.tsx](file://src/components/WebGLBackground.tsx#L15-L29)
- [utils.ts](file://src/lib/utils.ts#L4-L7)
- [tailwind.config.js](file://tailwind.config.js#L108-L136)

## Troubleshooting Guide
- Styling not applied
  - Verify Tailwind content paths and ensure files are included.
  - Confirm CSS variables are defined in theme and not overridden.
- Dialog or DropdownMenu misalignment
  - Check Portal usage and ensure proper z-index stacking.
  - Validate sideOffset and alignment props.
- Button or Input focus styles
  - Ensure focus-visible rings are visible and not hidden by parent styles.
- Canvas background flicker
  - Confirm antialiasing and alpha settings; adjust dpr if needed.
- Notifications not updating
  - Verify mock data structure and unread flag logic in Header.

**Section sources**
- [tailwind.config.js](file://tailwind.config.js#L5-L141)
- [dialog.tsx](file://src/components/ui/dialog.tsx#L31-L45)
- [dropdown-menu.tsx](file://src/components/ui/dropdown-menu.tsx#L32-L50)
- [button.tsx](file://src/components/ui/button.tsx#L39-L60)
- [input.tsx](file://src/components/ui/input.tsx#L5-L22)
- [WebGLBackground.tsx](file://src/components/WebGLBackground.tsx#L64-L72)
- [Header.tsx](file://src/components/layout/Header.tsx#L32-L34)

## Conclusion
The component system combines a robust layout layer with a comprehensive UI primitive library. shadcn/ui and Radix UI enable accessible, testable, and themeable components, while Tailwind CSS and the cn utility provide a consistent styling foundation. The dual-layer structure promotes reusability, maintainability, and scalability, with clear patterns for composition, responsive behavior, and performance.

## Appendices

### Component Composition Flow
```mermaid
flowchart TD
Start(["Page Load"]) --> Router["React Router"]
Router --> Layout["Layout Shell"]
Layout --> Sidebar["Sidebar Navigation"]
Layout --> Header["Header Actions"]
Header --> UI["UI Primitives"]
Sidebar --> UI
UI --> Styles["Tailwind Theme"]
Styles --> End(["Rendered UI"])
```

**Diagram sources**
- [App.tsx](file://src/App.tsx#L17-L42)
- [Layout.tsx](file://src/components/layout/Layout.tsx#L10-L35)
- [Sidebar.tsx](file://src/components/layout/Sidebar.tsx#L47-L164)
- [Header.tsx](file://src/components/layout/Header.tsx#L31-L183)
- [button.tsx](file://src/components/ui/button.tsx#L39-L63)
- [tailwind.config.js](file://tailwind.config.js#L3-L141)