# Getting Started

<cite>
**Referenced Files in This Document**
- [package.json](file://package.json)
- [vite.config.ts](file://vite.config.ts)
- [tsconfig.json](file://tsconfig.json)
- [eslint.config.js](file://eslint.config.js)
- [tailwind.config.js](file://tailwind.config.js)
- [components.json](file://components.json)
- [.env](file://.env)
- [README.md](file://README.md)
- [index.html](file://index.html)
- [src/main.tsx](file://src/main.tsx)
- [src/App.tsx](file://src/App.tsx)
- [src/types/index.ts](file://src/types/index.ts)
- [src/data/mock.ts](file://src/data/mock.ts)
- [info.md](file://info.md)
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
This guide helps you set up the Kimi Agent development environment locally and prepare for deployment. You will install prerequisites, configure the environment, run the development server, build the project, and explore the codebase. It also covers first-time contributor workflows, common issues, and environment-specific considerations.

## Project Structure
The project is a React + TypeScript + Vite application with Tailwind CSS for styling and Radix UI + shadcn-inspired components. Key areas:
- Source code under src/, organized by pages, components, hooks, types, and data mocks
- Build and dev server powered by Vite
- TypeScript configuration split across app and node contexts
- Linting via ESLint flat config
- Tailwind CSS configured with custom theme and animations

```mermaid
graph TB
A["Root"] --> B["src/"]
A --> C["public/"]
A --> D["dist/"]
A --> E[".env"]
A --> F["vite.config.ts"]
A --> G["tsconfig.json"]
A --> H["eslint.config.js"]
A --> I["tailwind.config.js"]
A --> J["components.json"]
B --> B1["main.tsx"]
B --> B2["App.tsx"]
B --> B3["types/"]
B --> B4["data/"]
B --> B5["pages/"]
B --> B6["components/"]
B --> B7["hooks/"]
B --> B8["lib/"]
B --> B9["index.css"]
B --> B10["App.css"]
```

**Diagram sources**
- [vite.config.ts](file://vite.config.ts#L1-L16)
- [tsconfig.json](file://tsconfig.json#L1-L17)
- [tailwind.config.js](file://tailwind.config.js#L1-L141)
- [components.json](file://components.json#L1-L23)
- [src/main.tsx](file://src/main.tsx#L1-L11)
- [src/App.tsx](file://src/App.tsx#L1-L45)

**Section sources**
- [info.md](file://info.md#L1-L31)
- [README.md](file://README.md#L1-L74)

## Core Components
- Package scripts for development, building, linting, and previewing
- Vite configuration with React plugin, path aliases, and base path
- TypeScript project references for app and node configurations
- ESLint flat config enabling recommended rulesets
- Tailwind CSS configuration with custom fonts, colors, animations, and content paths
- Component registry configuration for shadcn-compatible aliases

Key capabilities:
- Hot module replacement during development
- Optimized production builds
- Strong typing across UI, data, and domain models
- Consistent styling with Tailwind and custom animations

**Section sources**
- [package.json](file://package.json#L6-L11)
- [vite.config.ts](file://vite.config.ts#L1-L16)
- [tsconfig.json](file://tsconfig.json#L1-L17)
- [eslint.config.js](file://eslint.config.js#L1-L24)
- [tailwind.config.js](file://tailwind.config.js#L1-L141)
- [components.json](file://components.json#L1-L23)

## Architecture Overview
High-level runtime architecture:
- Entry point renders the root React component
- App routes define public and protected sections with a shared layout
- Pages are organized under src/pages/
- UI primitives and components live under src/components/
- Mock data and typed models under src/data/ and src/types/

```mermaid
graph TB
subgraph "Browser Runtime"
R["index.html<br/>Service Worker registration"]
M["src/main.tsx<br/>createRoot(App)"]
A["src/App.tsx<br/>BrowserRouter + Routes"]
L["src/components/layout/Layout.tsx<br/>Shared layout"]
P["src/pages/*.tsx<br/>Route handlers"]
U["src/components/ui/*.tsx<br/>Reusable UI"]
T["src/types/index.ts<br/>Type definitions"]
D["src/data/mock.ts<br/>Sample data"]
end
R --> M --> A --> L
A --> P
L --> U
P --> T
P --> D
```

**Diagram sources**
- [index.html](file://index.html#L1-L58)
- [src/main.tsx](file://src/main.tsx#L1-L11)
- [src/App.tsx](file://src/App.tsx#L1-L45)
- [src/types/index.ts](file://src/types/index.ts#L1-L235)
- [src/data/mock.ts](file://src/data/mock.ts#L1-L559)

## Detailed Component Analysis

### Environment and Tooling Setup
- Prerequisites
  - Node.js 20.x (as indicated by project metadata)
  - npm or yarn (npm is used in scripts)
- Install dependencies
  - Run your package manager’s install command in the project root
- Configure environment variables
  - A public builder key is provided in .env for UI builder integration
- Verify TypeScript configuration
  - Two tsconfig files are referenced: app and node contexts
- Configure ESLint
  - Flat config enables recommended TypeScript and React rules
- Configure Tailwind
  - Content globs include HTML and TS/TSX sources
  - Theme extends fonts, colors, animations, and plugins

**Section sources**
- [info.md](file://info.md#L1-L1)
- [package.json](file://package.json#L63-L82)
- [.env](file://.env#L1-L3)
- [tsconfig.json](file://tsconfig.json#L1-L17)
- [eslint.config.js](file://eslint.config.js#L1-L24)
- [tailwind.config.js](file://tailwind.config.js#L1-L141)

### Development Server Startup
- Start the dev server
  - Use the script defined in package.json to launch Vite with hot reload
- Access the app
  - The index.html registers a service worker and mounts the React root
- Path aliases
  - Vite resolves @ to src/ for imports

```mermaid
sequenceDiagram
participant Dev as "Developer"
participant PM as "Package Manager"
participant Vite as "Vite Dev Server"
participant Browser as "Browser"
Dev->>PM : "Run dev script"
PM->>Vite : "Start dev server"
Vite-->>Dev : "Listening on localhost"
Browser->>Vite : "GET /"
Vite-->>Browser : "Serve index.html"
Browser->>Browser : "Load service worker and React root"
```

**Diagram sources**
- [package.json](file://package.json#L6-L11)
- [index.html](file://index.html#L27-L41)
- [src/main.tsx](file://src/main.tsx#L1-L11)

**Section sources**
- [package.json](file://package.json#L6-L11)
- [vite.config.ts](file://vite.config.ts#L7-L14)
- [index.html](file://index.html#L1-L58)

### Build Commands
- Build for production
  - TypeScript compilation followed by Vite build
- Preview production build locally
  - Serve the built assets with Vite preview
- Linting
  - Run ESLint across the project

```mermaid
flowchart TD
Start(["Start"]) --> Build["Run build script"]
Build --> TSC["TypeScript compile"]
TSC --> ViteBuild["Vite build"]
ViteBuild --> Dist["Emit dist/"]
Dist --> Preview["Run preview script"]
Preview --> Serve["Serve dist/ locally"]
Start --> Lint["Run lint script"]
Lint --> Report["ESLint report"]
```

**Diagram sources**
- [package.json](file://package.json#L6-L11)
- [vite.config.ts](file://vite.config.ts#L1-L16)

**Section sources**
- [package.json](file://package.json#L6-L11)

### Basic Usage Examples
- Explore pages
  - Navigate to public routes (home, login, signup)
  - Protected routes require the shared layout and include dashboard, profile, missions, publish, messages, payments, analytics, contracts, and AI
- UI components
  - Import reusable components from '@/components/ui' using the configured aliases
- Types and data
  - Use strongly-typed models from '@/types'
  - Reference mock data from '@/data' for development and prototyping

**Section sources**
- [src/App.tsx](file://src/App.tsx#L1-L45)
- [components.json](file://components.json#L14-L20)
- [src/types/index.ts](file://src/types/index.ts#L1-L235)
- [src/data/mock.ts](file://src/data/mock.ts#L1-L559)

### First-Time Contributor Walkthrough
- Understand the routing model
  - Public and protected routes are declared in App.tsx
- Work with the layout
  - The shared layout wraps protected routes and provides consistent navigation
- Use TypeScript types
  - Define and refine types under src/types/ for domain entities
- Iterate on UI
  - Place new components under src/components/ui/ and reuse them across pages
- Leverage mocks
  - Use src/data/mock.ts to seed development data and test views quickly

**Section sources**
- [src/App.tsx](file://src/App.tsx#L1-L45)
- [src/types/index.ts](file://src/types/index.ts#L1-L235)
- [src/data/mock.ts](file://src/data/mock.ts#L1-L559)

## Dependency Analysis
External libraries and tools:
- React and React DOM for UI
- React Router for client-side routing
- Radix UI primitives for accessible UI
- Tailwind CSS and related plugins for styling
- Three.js ecosystem for WebGL experiences
- Recharts for data visualization
- Form libraries and utilities for forms and validation
- Vite for build tooling and dev server
- TypeScript for type safety

```mermaid
graph LR
Pkg["package.json"] --> React["react + react-dom"]
Pkg --> Router["react-router-dom"]
Pkg --> UI["@radix-ui/*"]
Pkg --> Tailwind["tailwindcss + plugins"]
Pkg --> Three["three + @react-three/*"]
Pkg --> Charts["recharts"]
Pkg --> Forms["react-hook-form + zod"]
Pkg --> Vite["vite + @vitejs/plugin-react"]
Pkg --> TS["typescript + types"]
```

**Diagram sources**
- [package.json](file://package.json#L12-L61)
- [package.json](file://package.json#L63-L82)

**Section sources**
- [package.json](file://package.json#L12-L82)

## Performance Considerations
- Keep dependencies lean; remove unused UI components and third-party packages
- Prefer lazy loading for heavy pages or components
- Optimize images and assets; leverage the provided public assets folder
- Monitor bundle size with Vite’s preview and profiling tools
- Use Tailwind utilities efficiently to avoid bloated CSS

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common setup and runtime issues:
- Node.js version mismatch
  - Ensure Node.js 20.x is installed; some toolchains expect this version
- Missing environment variables
  - Confirm .env is present and contains the expected keys for the UI builder
- Port conflicts during development
  - Vite defaults to port 5173; change if needed via Vite config
- Alias resolution errors
  - Verify @ alias resolves to src/ in Vite and TypeScript configs
- Tailwind not generating styles
  - Ensure content globs include all TS/TSX and HTML sources
- ESLint errors
  - Run the lint script and fix reported issues; use recommended configs
- Service worker registration
  - The HTML registers a service worker; check browser console for registration logs

**Section sources**
- [info.md](file://info.md#L1-L1)
- [.env](file://.env#L1-L3)
- [vite.config.ts](file://vite.config.ts#L7-L14)
- [tsconfig.json](file://tsconfig.json#L11-L16)
- [tailwind.config.js](file://tailwind.config.js#L5-L5)
- [eslint.config.js](file://eslint.config.js#L1-L24)
- [index.html](file://index.html#L27-L41)

## Conclusion
You now have the essentials to develop locally, build for production, and contribute effectively. Use the scripts, configurations, and structure outlined here to onboard quickly and maintain a smooth workflow.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Appendix A: Quick Start Checklist
- Install Node.js 20.x
- Install dependencies
- Start the dev server
- Open the app in your browser
- Build for production and preview

**Section sources**
- [info.md](file://info.md#L1-L1)
- [package.json](file://package.json#L6-L11)
- [index.html](file://index.html#L1-L58)

### Appendix B: Environment Variables
- Public builder key is exposed to the client via Vite’s environment variable handling

**Section sources**
- [.env](file://.env#L1-L3)