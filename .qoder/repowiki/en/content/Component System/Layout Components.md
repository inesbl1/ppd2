# Layout Components

<cite>
**Referenced Files in This Document**
- [Layout.tsx](file://src/components/layout/Layout.tsx)
- [Header.tsx](file://src/components/layout/Header.tsx)
- [Sidebar.tsx](file://src/components/layout/Sidebar.tsx)
- [WebGLBackground.tsx](file://src/components/WebGLBackground.tsx)
- [App.tsx](file://src/App.tsx)
- [Login.tsx](file://src/pages/Login.tsx)
- [Signup.tsx](file://src/pages/Signup.tsx)
- [Home.tsx](file://src/pages/Home.tsx)
- [mock.ts](file://src/data/mock.ts)
- [use-mobile.ts](file://src/hooks/use-mobile.ts)
- [utils.ts](file://src/lib/utils.ts)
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
This document describes the layout component system used across the application. It covers the main Layout component with sidebar navigation, header controls, and responsive design patterns. It documents the AuthLayout variant for authentication pages and the role-based UI adaptation. It explains component composition patterns, prop interfaces, and integration with React Router Outlet. Usage examples show how to wrap pages with appropriate layouts, handle user role variations, and implement responsive breakpoints. Finally, it addresses the WebGL background integration and z-index layering strategy.

## Project Structure
The layout system is organized under a dedicated layout folder and integrates with shared UI components, routing, and data mocks. Authentication pages are standalone and do not use the main Layout wrapper.

```mermaid
graph TB
subgraph "Routing"
R["React Router"]
A["App.tsx"]
end
subgraph "Layout System"
L["Layout.tsx"]
S["Sidebar.tsx"]
H["Header.tsx"]
W["WebGLBackground.tsx"]
end
subgraph "Pages"
P1["Protected Pages<br/>Dashboard, Profile, Missions, ..."]
P2["Auth Pages<br/>Login, Signup"]
P3["Public Page<br/>Home"]
end
R --> A
A --> L
A --> P2
A --> P3
L --> S
L --> H
L --> W
L --> P1
P2 --> W
P3 --> W
```

**Diagram sources**
- [App.tsx](file://src/App.tsx#L17-L42)
- [Layout.tsx](file://src/components/layout/Layout.tsx#L1-L35)
- [Sidebar.tsx](file://src/components/layout/Sidebar.tsx#L1-L164)
- [Header.tsx](file://src/components/layout/Header.tsx#L1-L183)
- [WebGLBackground.tsx](file://src/components/WebGLBackground.tsx#L1-L75)
- [Login.tsx](file://src/pages/Login.tsx#L1-L190)
- [Signup.tsx](file://src/pages/Signup.tsx#L1-L240)
- [Home.tsx](file://src/pages/Home.tsx#L1-L137)

**Section sources**
- [App.tsx](file://src/App.tsx#L17-L42)
- [Layout.tsx](file://src/components/layout/Layout.tsx#L1-L35)

## Core Components
- Layout: Main application shell with sidebar, header, and outlet for protected routes. Supports user role prop for role-based UI.
- AuthLayout: Minimal layout variant for authentication pages without sidebar.
- Sidebar: Role-aware navigation drawer with collapsible behavior and dynamic items.
- Header: Top bar with search, notifications, settings, and user menu; role-aware display.
- WebGLBackground: Fullscreen animated background using Three.js via @react-three/fiber.

Key props and roles:
- LayoutProps: userRole with values 'freelancer' | 'company'.
- SidebarProps: userRole used to render different navigation sets.
- HeaderProps: userRole used to display role-specific labels and actions.

Integration points:
- React Router Outlet renders page components inside Layout and AuthLayout.
- z-index layering ensures background is behind UI, overlay content is above.

**Section sources**
- [Layout.tsx](file://src/components/layout/Layout.tsx#L6-L35)
- [Sidebar.tsx](file://src/components/layout/Sidebar.tsx#L22-L50)
- [Header.tsx](file://src/components/layout/Header.tsx#L27-L29)
- [WebGLBackground.tsx](file://src/components/WebGLBackground.tsx#L61-L75)

## Architecture Overview
The layout system composes reusable UI elements around page content. Protected routes use Layout, while authentication routes use AuthLayout. Both incorporate a WebGL background rendered below the UI stack.

```mermaid
sequenceDiagram
participant Router as "React Router"
participant App as "App.tsx"
participant Layout as "Layout.tsx"
participant Sidebar as "Sidebar.tsx"
participant Header as "Header.tsx"
participant Outlet as "Outlet"
participant Page as "Page Component"
Router->>App : Render route tree
App->>Layout : Wrap protected routes
Layout->>Layout : Render WebGLBackground
Layout->>Sidebar : userRole prop
Layout->>Layout : marginLeft for sidebar width
Layout->>Header : userRole prop
Layout->>Outlet : Render child route
Outlet->>Page : Render page content
```

**Diagram sources**
- [App.tsx](file://src/App.tsx#L26-L37)
- [Layout.tsx](file://src/components/layout/Layout.tsx#L10-L23)
- [Sidebar.tsx](file://src/components/layout/Sidebar.tsx#L47-L50)
- [Header.tsx](file://src/components/layout/Header.tsx#L31-L31)

## Detailed Component Analysis

### Layout Component
Responsibilities:
- Provides a full-height container for the app.
- Renders a WebGL background beneath all interactive UI.
- Hosts Sidebar and Header.
- Wraps Outlet for page rendering.
- Exposes userRole prop to adapt UI for freelancer/company.

Props:
- userRole: 'freelancer' | 'company'

Behavior:
- Sidebar is fixed left with a static width.
- Main content area has a left margin equal to sidebar width.
- Header sits atop main content.
- Outlet renders the current route.

AuthLayout:
- Minimal layout variant for auth pages.
- Renders WebGLBackground and wraps Outlet without sidebar.
- Uses relative positioning and z-index to layer content.

Responsive strategy:
- Sidebar collapses to icons-only mode with a narrow width.
- Header adapts to smaller widths and hides labels on small screens.
- Auth pages use full-width content with centered forms.

**Section sources**
- [Layout.tsx](file://src/components/layout/Layout.tsx#L10-L35)

#### Class Diagram: Layout Composition
```mermaid
classDiagram
class Layout {
+userRole : "freelancer"|"company"
+render()
}
class AuthLayout {
+render()
}
class Sidebar {
+userRole : "freelancer"|"company"
+render()
}
class Header {
+userRole : "freelancer"|"company"
+render()
}
class Outlet {
+render()
}
class WebGLBackground {
+render()
}
Layout --> Sidebar : "renders"
Layout --> Header : "renders"
Layout --> Outlet : "wraps"
Layout --> WebGLBackground : "renders"
AuthLayout --> Outlet : "wraps"
AuthLayout --> WebGLBackground : "renders"
```

**Diagram sources**
- [Layout.tsx](file://src/components/layout/Layout.tsx#L1-L35)
- [Sidebar.tsx](file://src/components/layout/Sidebar.tsx#L47-L50)
- [Header.tsx](file://src/components/layout/Header.tsx#L31-L31)
- [WebGLBackground.tsx](file://src/components/WebGLBackground.tsx#L61-L75)

### Sidebar Component
Responsibilities:
- Fixed left navigation drawer with role-aware items.
- Collapsible behavior with smooth transitions.
- Active state highlighting based on current location.
- Bottom actions for settings, support, and logout.

Navigation items:
- Freelancer: Dashboard, Missions, Profile, Messages, Payments, Analytics, Contracts, AI Insights.
- Company: Dashboard, Post Mission, Missions, Messages, Payments, Contracts, Analytics.

Interaction:
- Uses NavLink to detect active route.
- Collapse toggle adjusts width and label visibility.
- Hover tooltips appear when collapsed.

Accessibility and UX:
- Smooth transitions for collapse/expand.
- Clear visual indicators for active item.
- Responsive labels and tooltips.

**Section sources**
- [Sidebar.tsx](file://src/components/layout/Sidebar.tsx#L26-L164)

#### Flowchart: Sidebar Collapsible Behavior
```mermaid
flowchart TD
Start(["Sidebar Mount"]) --> Init["Initialize collapsed=false"]
Init --> Render["Render Drawer"]
Render --> CheckCollapse{"Collapsed?"}
CheckCollapse --> |No| ShowLabels["Show full labels and close button"]
CheckCollapse --> |Yes| HideLabels["Hide labels and show expand button"]
ShowLabels --> HoverItem["Hover Nav Item"]
HideLabels --> HoverItem
HoverItem --> Tooltip["Show tooltip with label"]
Tooltip --> ClickExpand["Click expand button"]
ClickExpand --> CollapseFalse["Set collapsed=false"]
CollapseFalse --> Render
ClickExpand --> HoverItem
```

**Diagram sources**
- [Sidebar.tsx](file://src/components/layout/Sidebar.tsx#L47-L94)

### Header Component
Responsibilities:
- Sticky top bar with search, notifications, settings, and user menu.
- Displays current user avatar and role-specific title.
- Role-aware labels and actions.

Features:
- Search input with controlled state.
- Notifications dropdown with unread indicators and grouped by type.
- User menu with profile, settings, and logout.
- Role label updates based on userRole prop.

Mock integration:
- Uses currentUser and notifications from mock data.

Responsive behavior:
- Hides user name on small screens.
- Adapts spacing and alignment for smaller widths.

**Section sources**
- [Header.tsx](file://src/components/layout/Header.tsx#L31-L183)
- [mock.ts](file://src/data/mock.ts#L17-L459)

#### Sequence Diagram: Notifications Dropdown
```mermaid
sequenceDiagram
participant User as "User"
participant Header as "Header.tsx"
participant Dropdown as "DropdownMenu"
participant Mock as "mock.ts"
User->>Header : Click bell icon
Header->>Mock : Filter unread notifications
Header->>Dropdown : Render notification list
Dropdown-->>User : Show dropdown with items
User->>Dropdown : Click "Mark all read"
Dropdown-->>Header : Update read state
Dropdown-->>User : Close dropdown
```

**Diagram sources**
- [Header.tsx](file://src/components/layout/Header.tsx#L55-L120)
- [mock.ts](file://src/data/mock.ts#L431-L459)

### WebGLBackground Component
Responsibilities:
- Fullscreen animated background using Three.js via @react-three/fiber.
- Renders a layered wireframe sphere with subtle motion.
- Fixed position with low z-index to stay behind UI.

Scene setup:
- Canvas with camera position and FOV.
- Ambient light for soft illumination.
- Two spheres: large outer wireframe and smaller inner wireframe.
- Smooth rotation and gentle translation over time.

Layering strategy:
- Positioned absolutely to cover viewport.
- z-index kept low so UI overlays remain visible.
- Pointer events disabled to allow clicks through background.

**Section sources**
- [WebGLBackground.tsx](file://src/components/WebGLBackground.tsx#L61-L75)

#### Class Diagram: WebGL Scene
```mermaid
classDiagram
class WebGLBackground {
+render()
}
class Canvas {
+camera
+gl
+dpr
}
class LargeSphere {
+meshRef
+outerSphere
+useFrame()
+render()
}
WebGLBackground --> Canvas : "renders"
WebGLBackground --> LargeSphere : "contains"
```

**Diagram sources**
- [WebGLBackground.tsx](file://src/components/WebGLBackground.tsx#L61-L75)

### AuthLayout and Authentication Pages
AuthLayout:
- Minimal wrapper for login/signup pages.
- Renders WebGLBackground and wraps Outlet without sidebar.
- Uses relative positioning and z-index to layer content.

Authentication pages:
- Login: Hero section with features, login form, social logins, and toggle to signup.
- Signup: Hero section, user type selection, registration form, and terms agreement.

Responsive patterns:
- Left hero section hidden on small screens.
- Form section centered and padded for readability.
- Toggle buttons adjust active state with visual feedback.

**Section sources**
- [Layout.tsx](file://src/components/layout/Layout.tsx#L25-L35)
- [Login.tsx](file://src/pages/Login.tsx#L24-L190)
- [Signup.tsx](file://src/pages/Signup.tsx#L27-L240)

#### Sequence Diagram: Auth Page Navigation
```mermaid
sequenceDiagram
participant User as "User"
participant LoginPage as "Login.tsx"
participant AuthLayout as "AuthLayout"
participant Router as "React Router"
User->>LoginPage : Submit login form
LoginPage->>Router : Navigate to "/dashboard"
Router-->>AuthLayout : Render AuthLayout (no-op)
Router-->>User : Show protected dashboard
```

**Diagram sources**
- [Login.tsx](file://src/pages/Login.tsx#L30-L33)
- [Layout.tsx](file://src/components/layout/Layout.tsx#L25-L35)

### Role-Based UI Adaptation
Role awareness:
- Layout accepts userRole prop.
- Sidebar displays different navigation items based on role.
- Header displays role-specific labels (e.g., Pro Freelancer vs Company Admin).
- Mock data provides currentUser with role information.

Composition:
- Role prop flows from App routing to Layout, then to Sidebar and Header.
- Components conditionally render based on userRole.

**Section sources**
- [Layout.tsx](file://src/components/layout/Layout.tsx#L6-L8)
- [Sidebar.tsx](file://src/components/layout/Sidebar.tsx#L47-L50)
- [Header.tsx](file://src/components/layout/Header.tsx#L144-L148)
- [mock.ts](file://src/data/mock.ts#L17-L22)

### Responsive Design Patterns
Breakpoints and helpers:
- useIsMobile hook detects mobile viewport using a media query.
- Tailwind utilities drive responsive behavior (e.g., hidden on small screens).
- Sidebar collapses to icons-only mode on small screens.
- Header hides user name and adjusts spacing.

Patterns:
- Collapsible sidebar with hover tooltips.
- Flexible grid and padding for forms.
- Relative z-index stacking for background and overlays.

**Section sources**
- [use-mobile.ts](file://src/hooks/use-mobile.ts#L3-L19)
- [Sidebar.tsx](file://src/components/layout/Sidebar.tsx#L48-L94)
- [Header.tsx](file://src/components/layout/Header.tsx#L144-L150)
- [Login.tsx](file://src/pages/Login.tsx#L41-L82)

## Dependency Analysis
External libraries and modules:
- @react-three/fiber for WebGL rendering.
- lucide-react for UI icons.
- react-router-dom for routing and navigation.
- Tailwind CSS utilities for responsive styles.

Internal dependencies:
- Layout depends on Sidebar, Header, and WebGLBackground.
- Sidebar and Header depend on UI primitives and mock data.
- App defines route nesting with Layout wrapper.

```mermaid
graph LR
App["App.tsx"] --> Layout["Layout.tsx"]
Layout --> Sidebar["Sidebar.tsx"]
Layout --> Header["Header.tsx"]
Layout --> WebGL["WebGLBackground.tsx"]
Sidebar --> Utils["utils.ts"]
Header --> Mock["mock.ts"]
Login["Login.tsx"] --> WebGL
Signup["Signup.tsx"] --> WebGL
Home["Home.tsx"] --> WebGL
```

**Diagram sources**
- [App.tsx](file://src/App.tsx#L1-L45)
- [Layout.tsx](file://src/components/layout/Layout.tsx#L1-L4)
- [Sidebar.tsx](file://src/components/layout/Sidebar.tsx#L1-L20)
- [Header.tsx](file://src/components/layout/Header.tsx#L1-L25)
- [WebGLBackground.tsx](file://src/components/WebGLBackground.tsx#L1-L3)
- [Login.tsx](file://src/pages/Login.tsx#L1-L7)
- [Signup.tsx](file://src/pages/Signup.tsx#L1-L8)
- [Home.tsx](file://src/pages/Home.tsx#L1-L4)
- [utils.ts](file://src/lib/utils.ts#L1-L7)
- [mock.ts](file://src/data/mock.ts#L1-L15)

**Section sources**
- [App.tsx](file://src/App.tsx#L1-L45)
- [Layout.tsx](file://src/components/layout/Layout.tsx#L1-L4)
- [Sidebar.tsx](file://src/components/layout/Sidebar.tsx#L1-L20)
- [Header.tsx](file://src/components/layout/Header.tsx#L1-L25)
- [WebGLBackground.tsx](file://src/components/WebGLBackground.tsx#L1-L3)
- [Login.tsx](file://src/pages/Login.tsx#L1-L7)
- [Signup.tsx](file://src/pages/Signup.tsx#L1-L8)
- [Home.tsx](file://src/pages/Home.tsx#L1-L4)
- [utils.ts](file://src/lib/utils.ts#L1-L7)
- [mock.ts](file://src/data/mock.ts#L1-L15)

## Performance Considerations
- WebGL background uses a lightweight wireframe scene with minimal geometry and transparent materials. The animation loop rotates and translates objects slightly to avoid heavy computations.
- z-index strategy keeps the background fixed and behind all interactive UI, preventing reflows during scroll or resize.
- Collapsible sidebar reduces layout shift on small screens by switching to icon-only mode.
- useIsMobile hook uses a media query listener to efficiently detect viewport changes without excessive re-renders.
- Outlet rendering defers page component mounting until route activation, minimizing initial bundle impact.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- WebGL not rendering:
  - Ensure @react-three/fiber and three are installed.
  - Verify Canvas props (camera position, FOV) and ambient light are present.
  - Confirm pointer-events are disabled on the background container to allow UI interactions.
- Sidebar overlaps content:
  - Check that main content has sufficient left margin equal to sidebar width.
  - Verify z-index values: background z-index lower than UI overlays.
- Notifications dropdown not updating:
  - Confirm mock data unread flag toggles correctly.
  - Ensure DropdownMenu triggers and content are rendered conditionally.
- Auth page layout shifts:
  - On small screens, hide hero section and center form content.
  - Use relative positioning and z-index to layer background and foreground.

**Section sources**
- [WebGLBackground.tsx](file://src/components/WebGLBackground.tsx#L61-L75)
- [Layout.tsx](file://src/components/layout/Layout.tsx#L15-L20)
- [Header.tsx](file://src/components/layout/Header.tsx#L63-L66)
- [Login.tsx](file://src/pages/Login.tsx#L41-L82)

## Conclusion
The layout system provides a robust, role-aware foundation for both authenticated and unauthenticated experiences. It combines a responsive sidebar, a sticky header, and a visually engaging WebGL background with careful z-index layering. Protected routes leverage Layout with userRole props, while authentication pages use AuthLayout for streamlined access. The system’s modular design and clear prop interfaces enable easy extension and maintenance.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Usage Examples

- Wrap protected pages with Layout:
  - Define a parent route that renders Layout with userRole.
  - Nest page routes under Layout to render inside Outlet.

- Use AuthLayout for authentication:
  - Define routes for Login and Signup that render AuthLayout.
  - Place Outlet inside AuthLayout to render the form components.

- Handle user role variations:
  - Pass userRole to Layout and forward to Sidebar and Header.
  - Conditionally render navigation items and labels based on role.

- Implement responsive breakpoints:
  - Use useIsMobile hook to adapt UI behavior.
  - Leverage Tailwind utilities for responsive layouts.

**Section sources**
- [App.tsx](file://src/App.tsx#L26-L37)
- [Layout.tsx](file://src/components/layout/Layout.tsx#L25-L35)
- [Sidebar.tsx](file://src/components/layout/Sidebar.tsx#L47-L50)
- [Header.tsx](file://src/components/layout/Header.tsx#L144-L148)
- [use-mobile.ts](file://src/hooks/use-mobile.ts#L3-L19)