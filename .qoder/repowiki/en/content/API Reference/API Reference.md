# API Reference

<cite>
**Referenced Files in This Document**
- [use-mobile.ts](file://src/hooks/use-mobile.ts)
- [utils.ts](file://src/lib/utils.ts)
- [index.ts](file://src/types/index.ts)
- [Layout.tsx](file://src/components/layout/Layout.tsx)
- [Header.tsx](file://src/components/layout/Header.tsx)
- [Sidebar.tsx](file://src/components/layout/Sidebar.tsx)
- [button.tsx](file://src/components/ui/button.tsx)
- [input.tsx](file://src/components/ui/input.tsx)
- [card.tsx](file://src/components/ui/card.tsx)
- [badge.tsx](file://src/components/ui/badge.tsx)
- [label.tsx](file://src/components/ui/label.tsx)
- [progress.tsx](file://src/components/ui/progress.tsx)
- [form.tsx](file://src/components/ui/form.tsx)
- [Dashboard.tsx](file://src/pages/Dashboard.tsx)
- [mock.ts](file://src/data/mock.ts)
- [App.tsx](file://src/App.tsx)
- [main.tsx](file://src/main.tsx)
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
10. [Appendices](#appendices)

## Introduction
This API reference documents the Kimi Agent component interfaces, hooks, and utility functions. It covers TypeScript type definitions, component prop interfaces, function signatures, and usage guidance. It also includes hook specifications, utility function reference, and component API documentation with parameter and return value descriptions. Migration notes and version compatibility information are provided to help maintain type safety and evolve the API over time.

## Project Structure
The project follows a feature-based structure with clear separation of concerns:
- Hooks: reusable logic for UI behavior
- Lib: shared utilities
- Types: centralized TypeScript interfaces and types
- Components: layout and UI primitives
- Pages: route-level views
- Data: mock datasets for development
- Root app and entry point

```mermaid
graph TB
subgraph "Root"
APP["App.tsx"]
MAIN["main.tsx"]
end
subgraph "Hooks"
USE_MOBILE["hooks/use-mobile.ts"]
end
subgraph "Lib"
UTILS["lib/utils.ts"]
end
subgraph "Types"
TYPES["types/index.ts"]
end
subgraph "Components"
LAYOUT["components/layout/Layout.tsx"]
HEADER["components/layout/Header.tsx"]
SIDEBAR["components/layout/Sidebar.tsx"]
UI_BUTTON["components/ui/button.tsx"]
UI_INPUT["components/ui/input.tsx"]
UI_CARD["components/ui/card.tsx"]
UI_BADGE["components/ui/badge.tsx"]
UI_LABEL["components/ui/label.tsx"]
UI_PROGRESS["components/ui/progress.tsx"]
UI_FORM["components/ui/form.tsx"]
end
subgraph "Pages"
DASHBOARD["pages/Dashboard.tsx"]
end
subgraph "Data"
MOCK["data/mock.ts"]
end
APP --> LAYOUT
LAYOUT --> HEADER
LAYOUT --> SIDEBAR
DASHBOARD --> UI_CARD
DASHBOARD --> UI_BADGE
DASHBOARD --> UI_PROGRESS
DASHBOARD --> UI_BUTTON
DASHBOARD --> UI_INPUT
DASHBOARD --> UI_FORM
DASHBOARD --> MOCK
MAIN --> APP
UTILS --> UI_BUTTON
UTILS --> UI_INPUT
UTILS --> UI_CARD
UTILS --> UI_BADGE
UTILS --> UI_LABEL
UTILS --> UI_PROGRESS
TYPES --> DASHBOARD
TYPES --> MOCK
```

**Diagram sources**
- [App.tsx](file://src/App.tsx#L1-L45)
- [main.tsx](file://src/main.tsx#L1-L11)
- [use-mobile.ts](file://src/hooks/use-mobile.ts#L1-L20)
- [utils.ts](file://src/lib/utils.ts#L1-L7)
- [index.ts](file://src/types/index.ts#L1-L235)
- [Layout.tsx](file://src/components/layout/Layout.tsx#L1-L35)
- [Header.tsx](file://src/components/layout/Header.tsx#L1-L183)
- [Sidebar.tsx](file://src/components/layout/Sidebar.tsx#L1-L164)
- [button.tsx](file://src/components/ui/button.tsx#L1-L63)
- [input.tsx](file://src/components/ui/input.tsx#L1-L22)
- [card.tsx](file://src/components/ui/card.tsx#L1-L93)
- [badge.tsx](file://src/components/ui/badge.tsx#L1-L47)
- [label.tsx](file://src/components/ui/label.tsx#L1-L25)
- [progress.tsx](file://src/components/ui/progress.tsx#L1-L30)
- [form.tsx](file://src/components/ui/form.tsx#L1-L168)
- [Dashboard.tsx](file://src/pages/Dashboard.tsx#L1-L454)
- [mock.ts](file://src/data/mock.ts#L1-L559)

**Section sources**
- [App.tsx](file://src/App.tsx#L1-L45)
- [main.tsx](file://src/main.tsx#L1-L11)

## Core Components
This section documents the primary hooks and utilities used across the application.

- Hook: useIsMobile
  - Purpose: Detects whether the current viewport width is below a mobile breakpoint and updates on resize.
  - Signature: useIsMobile(): boolean
  - Parameters: none
  - Returns: boolean indicating mobile viewport
  - Behavior: Initializes state, attaches media query listener, and cleans up on unmount
  - Usage example: const isMobile = useIsMobile()

- Utility: cn
  - Purpose: Merges Tailwind classes with clsx and tailwind-merge to avoid conflicts.
  - Signature: cn(...inputs: ClassValue[]): string
  - Parameters: variadic list of class inputs
  - Returns: merged class string
  - Usage example: cn("bg-blue-500", className)

**Section sources**
- [use-mobile.ts](file://src/hooks/use-mobile.ts#L1-L20)
- [utils.ts](file://src/lib/utils.ts#L1-L7)

## Architecture Overview
The application initializes via the root entry and renders a routed layout with protected routes. The layout composes a sidebar and header, while pages consume UI primitives and typed data.

```mermaid
sequenceDiagram
participant Browser as "Browser"
participant Main as "main.tsx"
participant App as "App.tsx"
participant Router as "react-router-dom"
participant Layout as "Layout.tsx"
participant Header as "Header.tsx"
participant Sidebar as "Sidebar.tsx"
Browser->>Main : Load app
Main->>App : Render <App/>
App->>Router : Define routes
Router->>Layout : Render Layout for protected routes
Layout->>Sidebar : Render Sidebar(userRole)
Layout->>Header : Render Header(userRole)
Note over Layout,Header : Protected routes wrap <Outlet/>
```

**Diagram sources**
- [main.tsx](file://src/main.tsx#L1-L11)
- [App.tsx](file://src/App.tsx#L1-L45)
- [Layout.tsx](file://src/components/layout/Layout.tsx#L1-L35)
- [Header.tsx](file://src/components/layout/Header.tsx#L1-L183)
- [Sidebar.tsx](file://src/components/layout/Sidebar.tsx#L1-L164)

## Detailed Component Analysis

### Type Definitions
Centralized type definitions under src/types define domain models and enums used across components and pages.

Key types and interfaces:
- User, Freelancer, Company: user profiles and roles
- Skill, Project, FreelancerStats, CompanyStats: professional metadata
- Mission, Task, MissionStatus: project lifecycle entities
- Conversation, Message, Attachment: messaging domain
- Transaction, Wallet: financial records
- PerformanceMetrics, TimeSeriesData, AIRecommendation: analytics and AI insights
- Contract, ContractTerms, Milestone: legal and milestone tracking
- Notification: system alerts
- BehavioralAnalysis, SkillAssessment: AI analysis models

Type safety highlights:
- Discriminated unions for role-specific interfaces
- Enum-like string unions for statuses and priorities
- Optional fields for nullable properties
- Generic constraints in form-related types

Usage examples:
- Import types in components and pages to strongly type props and state
- Use union types for role-based rendering and logic branching

**Section sources**
- [index.ts](file://src/types/index.ts#L1-L235)

### Hook Specifications

#### useIsMobile
- Description: Provides a boolean flag for mobile viewport detection with automatic updates on resize.
- Parameters: none
- Returns: boolean
- Implementation notes: Uses a media query listener and React effect lifecycle
- Example usage: const isMobile = useIsMobile()

```mermaid
flowchart TD
Start(["Call useIsMobile"]) --> Init["Initialize state and media query"]
Init --> Attach["Attach 'change' event listener"]
Attach --> SetState["Set initial isMobile"]
SetState --> Cleanup["Return cleanup to remove listener"]
Cleanup --> End(["Return boolean"])
```

**Diagram sources**
- [use-mobile.ts](file://src/hooks/use-mobile.ts#L1-L20)

**Section sources**
- [use-mobile.ts](file://src/hooks/use-mobile.ts#L1-L20)

### Utility Functions

#### cn
- Description: Merges Tailwind classes with clsx and tailwind-merge to prevent conflicting utilities.
- Parameters: variadic ClassValue inputs
- Returns: string
- Example usage: cn("bg-blue-500", className)

**Section sources**
- [utils.ts](file://src/lib/utils.ts#L1-L7)

### Component Prop Interfaces

#### Layout
- Props:
  - userRole?: "freelancer" | "company"
- Behavior: Renders background, sidebar, header, and outlet content area
- Example usage: <Layout userRole="freelancer" />

```mermaid
classDiagram
class LayoutProps {
+userRole? : "freelancer"|"company"
}
class Layout {
+render() : JSX.Element
}
Layout --> LayoutProps : "accepts"
```

**Diagram sources**
- [Layout.tsx](file://src/components/layout/Layout.tsx#L6-L8)

**Section sources**
- [Layout.tsx](file://src/components/layout/Layout.tsx#L1-L35)

#### Header
- Props:
  - userRole: "freelancer" | "company"
- Behavior: Provides search input, notifications dropdown, settings, and user menu
- Example usage: <Header userRole="freelancer" />

```mermaid
classDiagram
class HeaderProps {
+userRole : "freelancer"|"company"
}
class Header {
+render() : JSX.Element
}
Header --> HeaderProps : "accepts"
```

**Diagram sources**
- [Header.tsx](file://src/components/layout/Header.tsx#L27-L29)

**Section sources**
- [Header.tsx](file://src/components/layout/Header.tsx#L1-L183)

#### Sidebar
- Props:
  - userRole: "freelancer" | "company"
- Behavior: Renders role-aware navigation items and collapsible layout
- Example usage: <Sidebar userRole="freelancer" />

```mermaid
classDiagram
class SidebarProps {
+userRole : "freelancer"|"company"
}
class Sidebar {
+render() : JSX.Element
}
Sidebar --> SidebarProps : "accepts"
```

**Diagram sources**
- [Sidebar.tsx](file://src/components/layout/Sidebar.tsx#L22-L24)

**Section sources**
- [Sidebar.tsx](file://src/components/layout/Sidebar.tsx#L1-L164)

### UI Primitive Components

#### Button
- Props: Inherits button attributes; adds variant, size, and asChild
- Variants: default, destructive, outline, secondary, ghost, link
- Sizes: default, sm, lg, icon, icon-sm, icon-lg
- Behavior: Applies class variations via cva and merges with cn
- Example usage: <Button variant="outline">Click me</Button>

```mermaid
classDiagram
class ButtonProps {
+className? : string
+variant? : "default"|"destructive"|"outline"|"secondary"|"ghost"|"link"
+size? : "default"|"sm"|"lg"|"icon"|"icon-sm"|"icon-lg"
+asChild? : boolean
}
class Button {
+render() : JSX.Element
}
Button --> ButtonProps : "accepts"
```

**Diagram sources**
- [button.tsx](file://src/components/ui/button.tsx#L39-L48)

**Section sources**
- [button.tsx](file://src/components/ui/button.tsx#L1-L63)

#### Input
- Props: Inherits input attributes; applies standardized styling
- Behavior: Adds focus, invalid, and responsive styles
- Example usage: <Input type="email" placeholder="Email" />

**Section sources**
- [input.tsx](file://src/components/ui/input.tsx#L1-L22)

#### Card
- Components: Card, CardHeader, CardTitle, CardDescription, CardAction, CardContent, CardFooter
- Props: Accepts className and forwards to underlying div
- Behavior: Standardized card layout with data-slot attributes
- Example usage: <Card><CardHeader><CardTitle>Title</CardTitle></CardHeader></Card>

**Section sources**
- [card.tsx](file://src/components/ui/card.tsx#L1-L93)

#### Badge
- Props: Inherits span attributes; adds variant and asChild
- Variants: default, secondary, destructive, outline
- Behavior: Applies variant classes via cva and merges with cn
- Example usage: <Badge variant="secondary">Draft</Badge>

**Section sources**
- [badge.tsx](file://src/components/ui/badge.tsx#L1-L47)

#### Label
- Props: Inherits label attributes
- Behavior: Adds standardized label styling
- Example usage: <Label>Username</Label>

**Section sources**
- [label.tsx](file://src/components/ui/label.tsx#L1-L25)

#### Progress
- Props: Inherits progress attributes; accepts value
- Behavior: Renders progress indicator with translateX animation
- Example usage: <Progress value={mission.progress} />

**Section sources**
- [progress.tsx](file://src/components/ui/progress.tsx#L1-L30)

#### Form (Form Provider and Helpers)
- Components: Form, FormItem, FormLabel, FormControl, FormDescription, FormMessage, FormField
- Hooks: useFormField
- Generics: TFieldValues, TName constrained by react-hook-form types
- Behavior: Provides form context, field state, and accessibility attributes
- Example usage: <Form {...methods}><FormField.../></Form>

```mermaid
sequenceDiagram
participant Parent as "Parent Component"
participant Form as "Form Provider"
participant Field as "FormField"
participant Hook as "useFormField"
Parent->>Form : Wrap children
Parent->>Field : Render field with Controller
Field->>Hook : useFormField()
Hook-->>Field : {id, name, formItemId, formDescriptionId, formMessageId, ...state}
Field-->>Parent : Render control with aria attributes
```

**Diagram sources**
- [form.tsx](file://src/components/ui/form.tsx#L32-L66)

**Section sources**
- [form.tsx](file://src/components/ui/form.tsx#L1-L168)

### Page-Level Component API

#### Dashboard
- Props: none
- Behavior: Role-based rendering, statistics cards, charts, and lists
- Example usage: <Dashboard />

```mermaid
flowchart TD
Start(["Render Dashboard"]) --> RoleToggle["Toggle userRole"]
RoleToggle --> FetchData["Load mock data"]
FetchData --> Stats["Render stats grid"]
Stats --> Charts["Render charts"]
Charts --> Lists["Render lists"]
Lists --> End(["Done"])
```

**Diagram sources**
- [Dashboard.tsx](file://src/pages/Dashboard.tsx#L45-L420)

**Section sources**
- [Dashboard.tsx](file://src/pages/Dashboard.tsx#L1-L454)

### Mock Data Reference
Mock datasets under src/data/mock provide realistic test data aligned with type definitions. They include:
- Users (Freelancer, Company)
- Missions, Tasks
- Conversations, Messages, Attachments
- Transactions, Wallet
- Contracts, Milestones
- Notifications, AIRecommendations
- Analytics data (PerformanceMetrics, TimeSeriesData, BehavioralAnalysis)

These mocks are imported by pages and components to render realistic UI during development.

**Section sources**
- [mock.ts](file://src/data/mock.ts#L1-L559)

## Dependency Analysis
External dependencies relevant to the API surface include UI primitives, routing, forms, and charting libraries.

```mermaid
graph LR
Pkg["package.json"]
Pkg --> React["react"]
Pkg --> Router["react-router-dom"]
Pkg --> Radix["@radix-ui/*"]
Pkg --> CVA["class-variance-authority"]
Pkg --> Clsx["clsx"]
Pkg --> TailwindMerge["tailwind-merge"]
Pkg --> HookForm["react-hook-form"]
Pkg --> Recharts["recharts"]
Pkg --> Lucide["lucide-react"]
```

**Diagram sources**
- [package.json](file://package.json#L12-L61)

**Section sources**
- [package.json](file://package.json#L1-L84)

## Performance Considerations
- Prefer memoization for expensive computations in pages and components.
- Use lazy loading for heavy charts and modals.
- Minimize re-renders by keeping props shallow and stable.
- Leverage cn for efficient class merging and avoid excessive DOM nodes.

## Troubleshooting Guide
Common issues and resolutions:
- Missing form context: Ensure Form provider wraps FormField components.
- Incorrect variant/sizes: Verify variant and size values match supported options.
- Class conflicts: Use cn to merge classes and avoid duplicate Tailwind utilities.
- Media query listener leaks: Confirm useEffect cleanup removes listeners.

**Section sources**
- [form.tsx](file://src/components/ui/form.tsx#L45-L66)
- [button.tsx](file://src/components/ui/button.tsx#L39-L60)
- [utils.ts](file://src/lib/utils.ts#L4-L6)
- [use-mobile.ts](file://src/hooks/use-mobile.ts#L8-L16)

## Conclusion
This API reference consolidates the Kimi Agent’s hooks, utilities, type definitions, and component interfaces. By adhering to the documented signatures, prop interfaces, and usage patterns, developers can maintain type safety, consistency, and extensibility across the application.

## Appendices

### Migration and Version Compatibility
- React and React DOM: v19.x
- react-router-dom: v7.x
- react-hook-form: v7.x
- class-variance-authority: v0.7.x
- tailwind-merge: v3.x
- lucide-react: Latest
- recharts: v2.x

Guidelines:
- When upgrading major versions, verify component prop changes and variant names.
- Keep cn usage consistent to prevent Tailwind class conflicts after upgrades.
- Test form validation and field state hooks after react-hook-form updates.

**Section sources**
- [package.json](file://package.json#L50-L61)