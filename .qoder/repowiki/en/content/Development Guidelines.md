# Development Guidelines

<cite>
**Referenced Files in This Document**
- [package.json](file://package.json)
- [eslint.config.js](file://eslint.config.js)
- [tsconfig.json](file://tsconfig.json)
- [tsconfig.app.json](file://tsconfig.app.json)
- [tsconfig.node.json](file://tsconfig.node.json)
- [vite.config.ts](file://vite.config.ts)
- [tailwind.config.js](file://tailwind.config.js)
- [postcss.config.js](file://postcss.config.js)
- [components.json](file://components.json)
- [README.md](file://README.md)
- [src/main.tsx](file://src/main.tsx)
- [src/App.tsx](file://src/App.tsx)
- [src/lib/utils.ts](file://src/lib/utils.ts)
- [src/hooks/use-mobile.ts](file://src/hooks/use-mobile.ts)
- [src/components/layout/Layout.tsx](file://src/components/layout/Layout.tsx)
- [src/components/ui/button.tsx](file://src/components/ui/button.tsx)
- [src/components/WebGLBackground.tsx](file://src/components/WebGLBackground.tsx)
- [src/pages/Home.tsx](file://src/pages/Home.tsx)
- [src/types/index.ts](file://src/types/index.ts)
- [src/data/mock.ts](file://src/data/mock.ts)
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
This document provides comprehensive development guidelines for contributing to the Kimi Agent project. It covers code style conventions, TypeScript configuration, ESLint rules, component development patterns, performance optimization strategies, accessibility standards, testing approaches, code review processes, documentation standards, component composition best practices, state management patterns, architectural decision-making guidelines, debugging techniques, development tools configuration, and troubleshooting common development issues. The goal is to ensure consistent, maintainable, and scalable contributions across the codebase.

## Project Structure
The project follows a feature-based and layer-based organization:
- src/components: Shared UI components and layout components
- src/components/ui: Reusable UI primitives built with shadcn/ui and Radix UI
- src/hooks: Custom React hooks
- src/lib: Utility functions (e.g., Tailwind class merging)
- src/pages: Route-level page components
- src/types: TypeScript type definitions
- src/data: Mock data for development and demos
- Root config files: TypeScript, ESLint, Vite, Tailwind, PostCSS, and component aliases

```mermaid
graph TB
subgraph "Runtime"
MAIN["src/main.tsx"]
APP["src/App.tsx"]
end
subgraph "Routing"
ROUTES["src/App.tsx Routes"]
LAYOUT["src/components/layout/Layout.tsx"]
end
subgraph "Pages"
HOME["src/pages/Home.tsx"]
end
subgraph "Components"
BTN["src/components/ui/button.tsx"]
WEBGL["src/components/WebGLBackground.tsx"]
UTILS["src/lib/utils.ts"]
USEMOBILE["src/hooks/use-mobile.ts"]
end
MAIN --> APP
APP --> ROUTES
ROUTES --> LAYOUT
ROUTES --> HOME
HOME --> BTN
HOME --> WEBGL
LAYOUT --> WEBGL
BTN --> UTILS
USEMOBILE --> |"Responsive pattern"| HOME
```

**Diagram sources**
- [src/main.tsx](file://src/main.tsx#L1-L11)
- [src/App.tsx](file://src/App.tsx#L1-L45)
- [src/components/layout/Layout.tsx](file://src/components/layout/Layout.tsx#L1-L35)
- [src/pages/Home.tsx](file://src/pages/Home.tsx#L1-L137)
- [src/components/ui/button.tsx](file://src/components/ui/button.tsx#L1-L63)
- [src/components/WebGLBackground.tsx](file://src/components/WebGLBackground.tsx#L1-L75)
- [src/lib/utils.ts](file://src/lib/utils.ts#L1-L7)
- [src/hooks/use-mobile.ts](file://src/hooks/use-mobile.ts#L1-L20)

**Section sources**
- [src/main.tsx](file://src/main.tsx#L1-L11)
- [src/App.tsx](file://src/App.tsx#L1-L45)
- [src/components/layout/Layout.tsx](file://src/components/layout/Layout.tsx#L1-L35)
- [src/pages/Home.tsx](file://src/pages/Home.tsx#L1-L137)
- [src/components/ui/button.tsx](file://src/components/ui/button.tsx#L1-L63)
- [src/components/WebGLBackground.tsx](file://src/components/WebGLBackground.tsx#L1-L75)
- [src/lib/utils.ts](file://src/lib/utils.ts#L1-L7)
- [src/hooks/use-mobile.ts](file://src/hooks/use-mobile.ts#L1-L20)

## Core Components
- Routing and App shell: Centralized routing with protected layouts and public routes.
- Layout system: Sidebar, header, and outlet-based nested routing.
- UI primitives: Variants and sizes via class variance authority, composed with Tailwind utilities.
- Utilities: Class merging and responsive detection hooks.
- WebGL background: Lightweight animated background using React Three Fiber.

Key conventions:
- Path aliases: @/* resolves to src/.
- Strict mode enabled in root render.
- Global styles imported at app root.
- UI components expose variant and size props with consistent data attributes for testing.

**Section sources**
- [src/App.tsx](file://src/App.tsx#L1-L45)
- [src/components/layout/Layout.tsx](file://src/components/layout/Layout.tsx#L1-L35)
- [src/components/ui/button.tsx](file://src/components/ui/button.tsx#L1-L63)
- [src/lib/utils.ts](file://src/lib/utils.ts#L1-L7)
- [src/hooks/use-mobile.ts](file://src/hooks/use-mobile.ts#L1-L20)
- [src/components/WebGLBackground.tsx](file://src/components/WebGLBackground.tsx#L1-L75)

## Architecture Overview
The application uses React Router for navigation, Vite for bundling, TypeScript for type safety, ESLint for linting, and Tailwind CSS for styling. UI primitives are built with shadcn/ui and Radix UI, enabling consistent design tokens and accessibility.

```mermaid
graph TB
VITE["vite.config.ts"]
TSAPP["tsconfig.app.json"]
TSNODE["tsconfig.node.json"]
ESLINT["eslint.config.js"]
TAILWIND["tailwind.config.js"]
POSTCSS["postcss.config.js"]
COMPONENTSJSON["components.json"]
VITE --> |"alias @/ -> src/"| TSAPP
ESLINT --> |"TypeScript + React Hooks + Refresh"| VITE
TAILWIND --> |"content paths + plugins"| POSTCSS
COMPONENTSJSON --> |"aliases + registry"| VITE
TSAPP --> |"jsx: react-jsx"| VITE
TSNODE --> |"strict checks"| ESLINT
```

**Diagram sources**
- [vite.config.ts](file://vite.config.ts#L1-L16)
- [tsconfig.app.json](file://tsconfig.app.json#L1-L35)
- [tsconfig.node.json](file://tsconfig.node.json#L1-L27)
- [eslint.config.js](file://eslint.config.js#L1-L24)
- [tailwind.config.js](file://tailwind.config.js#L1-L141)
- [postcss.config.js](file://postcss.config.js#L1-L7)
- [components.json](file://components.json#L1-L23)

**Section sources**
- [vite.config.ts](file://vite.config.ts#L1-L16)
- [tsconfig.app.json](file://tsconfig.app.json#L1-L35)
- [tsconfig.node.json](file://tsconfig.node.json#L1-L27)
- [eslint.config.js](file://eslint.config.js#L1-L24)
- [tailwind.config.js](file://tailwind.config.js#L1-L141)
- [postcss.config.js](file://postcss.config.js#L1-L7)
- [components.json](file://components.json#L1-L23)

## Detailed Component Analysis

### UI Primitive: Button
The Button component demonstrates:
- Variant and size composition using class variance authority
- Slot pattern for semantic flexibility
- Tailwind class merging via cn
- Focus-visible and aria-invalid handling
- Data attributes for testability

```mermaid
classDiagram
class Button {
+variant : "default|destructive|outline|secondary|ghost|link"
+size : "default|sm|lg|icon|icon-sm|icon-lg"
+asChild : boolean
+className : string
}
class Utils {
+cn(inputs) : string
}
Button --> Utils : "uses"
```

**Diagram sources**
- [src/components/ui/button.tsx](file://src/components/ui/button.tsx#L1-L63)
- [src/lib/utils.ts](file://src/lib/utils.ts#L1-L7)

**Section sources**
- [src/components/ui/button.tsx](file://src/components/ui/button.tsx#L1-L63)
- [src/lib/utils.ts](file://src/lib/utils.ts#L1-L7)

### Layout Composition Pattern
The Layout component composes Sidebar, Header, and Outlet with a fixed sidebar width and relative z-index for overlay content. An alternate AuthLayout removes the sidebar for login/signup contexts.

```mermaid
sequenceDiagram
participant Browser as "Browser"
participant Router as "React Router"
participant Layout as "Layout.tsx"
participant Sidebar as "Sidebar.tsx"
participant Header as "Header.tsx"
participant Outlet as "Outlet"
Browser->>Router : Navigate to "/dashboard"
Router->>Layout : Render Layout(userRole)
Layout->>Sidebar : Render Sidebar(userRole)
Layout->>Header : Render Header(userRole)
Layout->>Outlet : Render child route
```

**Diagram sources**
- [src/App.tsx](file://src/App.tsx#L1-L45)
- [src/components/layout/Layout.tsx](file://src/components/layout/Layout.tsx#L1-L35)

**Section sources**
- [src/App.tsx](file://src/App.tsx#L1-L45)
- [src/components/layout/Layout.tsx](file://src/components/layout/Layout.tsx#L1-L35)

### Responsive Hook Pattern
The useIsMobile hook encapsulates media query logic and lifecycle cleanup, returning a boolean derived from window matchMedia events.

```mermaid
flowchart TD
Start(["Hook Init"]) --> SetState["Set initial state (undefined)"]
SetState --> CreateMQ["Create MediaQueryList for breakpoint"]
CreateMQ --> AddListener["Add 'change' listener"]
AddListener --> UpdateState["On change: set isMobile"]
UpdateState --> Cleanup["On unmount: remove listener"]
Cleanup --> End(["Return boolean"])
```

**Diagram sources**
- [src/hooks/use-mobile.ts](file://src/hooks/use-mobile.ts#L1-L20)

**Section sources**
- [src/hooks/use-mobile.ts](file://src/hooks/use-mobile.ts#L1-L20)

### WebGL Background Animation
The WebGLBackground component renders animated wireframe spheres using React Three Fiber, with gentle rotation and floating motion.

```mermaid
sequenceDiagram
participant Scene as "Three Scene"
participant Sphere as "LargeSphere"
participant Canvas as "Canvas"
Canvas->>Scene : Initialize ambient light
Canvas->>Sphere : Mount component
Sphere->>Sphere : useFrame loop updates rotation/position
Sphere-->>Canvas : Render frame
```

**Diagram sources**
- [src/components/WebGLBackground.tsx](file://src/components/WebGLBackground.tsx#L1-L75)

**Section sources**
- [src/components/WebGLBackground.tsx](file://src/components/WebGLBackground.tsx#L1-L75)

### Page Composition Example: Home
The Home page composes UI primitives, links, and the WebGL background, demonstrating:
- Semantic navigation and CTAs
- Feature cards with icons
- Responsive typography and spacing
- Z-index and overlay positioning

```mermaid
graph LR
HOME["Home.tsx"] --> BG["WebGLBackground.tsx"]
HOME --> NAV["Navigation Links"]
HOME --> HERO["Hero Section"]
HOME --> FEATURES["Feature Cards"]
HOME --> FOOTER["Footer"]
HERO --> BTN["Button (ui/button.tsx)"]
```

**Diagram sources**
- [src/pages/Home.tsx](file://src/pages/Home.tsx#L1-L137)
- [src/components/WebGLBackground.tsx](file://src/components/WebGLBackground.tsx#L1-L75)
- [src/components/ui/button.tsx](file://src/components/ui/button.tsx#L1-L63)

**Section sources**
- [src/pages/Home.tsx](file://src/pages/Home.tsx#L1-L137)
- [src/components/WebGLBackground.tsx](file://src/components/WebGLBackground.tsx#L1-L75)
- [src/components/ui/button.tsx](file://src/components/ui/button.tsx#L1-L63)

## Dependency Analysis
External libraries and their roles:
- React ecosystem: React, React DOM, React Router DOM
- UI primitives: Radix UI primitives, shadcn/ui components, Lucide icons
- Styling: Tailwind CSS, Tailwind merge, CSS animations plugin
- 3D graphics: Three.js, React Three Fiber, Drei
- Forms and validation: React Hook Form, Zod, @hookform/resolvers
- Charts: Recharts
- Theming: next-themes
- Performance: embla-carousel-react, react-resizable-panels
- Date/time: date-fns
- Development: Vite, React fast refresh, TypeScript, ESLint

```mermaid
graph TB
REACT["react + react-dom"]
ROUTER["react-router-dom"]
RADIX["@radix-ui/*"]
SHADCN["shadcn/ui components"]
ICONS["lucide-react"]
TAILWIND["tailwindcss + plugins"]
THREE["@react-three/fiber + three + drei"]
FORMS["react-hook-form + zod + @hookform/resolvers"]
CHARTS["recharts"]
THEME["next-themes"]
CAROUSEL["embla-carousel-react"]
PANELS["react-resizable-panels"]
DATE["date-fns"]
REACT --> ROUTER
REACT --> RADIX
RADIX --> SHADCN
SHADCN --> ICONS
SHADCN --> TAILWIND
REACT --> THREE
REACT --> FORMS
REACT --> CHARTS
REACT --> THEME
REACT --> CAROUSEL
REACT --> PANELS
REACT --> DATE
```

**Diagram sources**
- [package.json](file://package.json#L12-L61)

**Section sources**
- [package.json](file://package.json#L12-L61)

## Performance Considerations
- Prefer lightweight 3D effects: The WebGL background uses wireframe materials and low FOV to minimize GPU load.
- Use lazy loading for heavy components and images.
- Optimize Tailwind builds by scoping content globs and purging unused styles.
- Keep component re-renders predictable by memoizing expensive computations and avoiding unnecessary prop drilling.
- Use virtualization for long lists.
- Minimize heavy third-party dependencies; evaluate alternatives when performance is impacted.
- Leverage browser caching and asset optimization during build.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common development issues and resolutions:
- ESLint errors after adding new files:
  - Ensure new TS/TSX files are included in the appropriate tsconfig or glob patterns.
  - Run the linter script to validate and auto-fix where possible.
- Tailwind utilities not applied:
  - Verify content paths in Tailwind config include the new component paths.
  - Confirm PostCSS pipeline runs during build.
- Aliases not resolving:
  - Check Vite alias configuration and tsconfig path mapping.
- 3D rendering issues:
  - Validate Three.js and React Three Fiber versions compatibility.
  - Reduce material complexity or disable antialiasing temporarily for performance tests.
- Build failures:
  - Clear node_modules and reinstall dependencies if lockfile conflicts occur.
  - Review TypeScript strictness settings if type errors surface.

**Section sources**
- [eslint.config.js](file://eslint.config.js#L1-L24)
- [tailwind.config.js](file://tailwind.config.js#L1-L141)
- [postcss.config.js](file://postcss.config.js#L1-L7)
- [vite.config.ts](file://vite.config.ts#L1-L16)
- [tsconfig.json](file://tsconfig.json#L1-L17)
- [tsconfig.app.json](file://tsconfig.app.json#L1-L35)
- [tsconfig.node.json](file://tsconfig.node.json#L1-L27)

## Conclusion
These guidelines establish a consistent foundation for building, maintaining, and extending the Kimi Agent application. By adhering to the documented patterns—component composition, type safety, linting, styling, and performance—you contribute to a robust, accessible, and scalable codebase. Regular adherence to testing, code review, and documentation standards ensures long-term maintainability.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Code Style Conventions
- Naming: PascalCase for components, camelCase for props and variables, kebab-case for CSS classes.
- Imports: Use absolute aliases (@/*) for internal modules.
- Components: Prefer functional components with hooks; export explicit props interfaces.
- Styling: Use Tailwind utilities; avoid inline styles; leverage theme tokens.
- Accessibility: Provide labels, roles, and keyboard navigation; ensure sufficient color contrast.

[No sources needed since this section provides general guidance]

### TypeScript Configuration
- Application TSConfig:
  - JSX: react-jsx
  - Module resolution: bundler
  - Strictness: relaxed for app code
  - Path aliases: @/*
- Node TSConfig:
  - Strictness: enabled
  - Targets Node runtime
- Root TSConfig:
  - References app and node configs
  - Base URL and path mapping configured

**Section sources**
- [tsconfig.json](file://tsconfig.json#L1-L17)
- [tsconfig.app.json](file://tsconfig.app.json#L1-L35)
- [tsconfig.node.json](file://tsconfig.node.json#L1-L27)

### ESLint Rules
- Recommended base rules extended
- TypeScript ESLint recommended rules
- React Hooks recommended rules
- React Refresh rules for Vite
- Global browser environment configured
- Ignores dist folder globally

**Section sources**
- [eslint.config.js](file://eslint.config.js#L1-L24)
- [README.md](file://README.md#L14-L74)

### Component Development Patterns
- Composition: Compose layout and page components with shared UI primitives.
- Variants: Expose variant and size props for consistent styling.
- Slots: Use Slot pattern for semantic flexibility.
- Data attributes: Add data-variant, data-size for test targeting.
- Responsiveness: Encapsulate media queries in dedicated hooks.

**Section sources**
- [src/components/ui/button.tsx](file://src/components/ui/button.tsx#L1-L63)
- [src/hooks/use-mobile.ts](file://src/hooks/use-mobile.ts#L1-L20)

### Accessibility Standards
- Keyboard navigable components
- ARIA roles and labels where appropriate
- Focus management and visible focus indicators
- Sufficient color contrast and readable fonts
- Semantic HTML and landmarks

[No sources needed since this section provides general guidance]

### Testing Approaches
- Unit tests: Jest/React Testing Library for component logic and hooks
- Integration tests: Test routing and layout composition
- E2E tests: Playwright/Cypress for critical user flows
- Visual regression: Compare snapshots of key pages
- Mock data: Use src/data/mock.ts for deterministic fixtures

[No sources needed since this section provides general guidance]

### Code Review Processes
- Pull requests should include a summary of changes and rationale
- Ensure new components follow established patterns
- Verify linting and type checks pass
- Confirm accessibility and responsiveness
- Document breaking changes and migration steps

[No sources needed since this section provides general guidance]

### Documentation Standards
- Inline comments for complex logic
- README updates for new features
- Type definitions for public APIs
- Component docstrings for props and behavior
- Changelog entries for notable changes

[No sources needed since this section provides general guidance]

### State Management Patterns
- Local component state for UI state
- React Router for navigation state
- Context sparingly for cross-cutting concerns
- No external state library unless justified

[No sources needed since this section provides general guidance]

### Architectural Decision-Making Guidelines
- Prefer composition over inheritance
- Favor small, single-purpose components
- Keep business logic in hooks or separate modules
- Use mocks for external integrations
- Evaluate trade-offs between DX and performance

[No sources needed since this section provides general guidance]

### Debugging Techniques
- Use React DevTools Profiler to identify expensive renders
- Inspect Tailwind-generated CSS in browser devtools
- Validate ESLint rules locally before committing
- Test breakpoints and media queries with DevTools device toolbar
- Use React DevTools component stack to trace re-renders

[No sources needed since this section provides general guidance]

### Development Tools Configuration
- Vite: React plugin, path aliases, deduplication
- Tailwind: Content paths, plugins, dark mode strategy
- PostCSS: Tailwind and Autoprefixer
- shadcn/ui: Aliases and registry configuration

**Section sources**
- [vite.config.ts](file://vite.config.ts#L1-L16)
- [tailwind.config.js](file://tailwind.config.js#L1-L141)
- [postcss.config.js](file://postcss.config.js#L1-L7)
- [components.json](file://components.json#L1-L23)

### Types and Mock Data
- Strongly typed domain models in src/types
- Comprehensive mock data for development and demos
- Use mocks to simulate API responses and user states

**Section sources**
- [src/types/index.ts](file://src/types/index.ts#L1-L235)
- [src/data/mock.ts](file://src/data/mock.ts#L1-L559)