# Project Overview

<cite>
**Referenced Files in This Document**
- [README.md](file://README.md)
- [package.json](file://package.json)
- [src/App.tsx](file://src/App.tsx)
- [src/main.tsx](file://src/main.tsx)
- [src/types/index.ts](file://src/types/index.ts)
- [src/components/layout/Layout.tsx](file://src/components/layout/Layout.tsx)
- [src/components/layout/Header.tsx](file://src/components/layout/Header.tsx)
- [src/components/layout/Sidebar.tsx](file://src/components/layout/Sidebar.tsx)
- [src/pages/Home.tsx](file://src/pages/Home.tsx)
- [src/pages/Dashboard.tsx](file://src/pages/Dashboard.tsx)
- [src/pages/Missions.tsx](file://src/pages/Missions.tsx)
- [src/pages/Contracts.tsx](file://src/pages/Contracts.tsx)
- [src/pages/Analytics.tsx](file://src/pages/Analytics.tsx)
- [src/pages/Publish.tsx](file://src/pages/Publish.tsx)
- [src/pages/Messages.tsx](file://src/pages/Messages.tsx)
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
Kimi Agent is a freelancer platform dashboard application designed to connect freelancers and companies within a unified ecosystem. The platform centers around three core value propositions:
- Mission-centric project orchestration: structured workflows for defining, tracking, and delivering projects.
- Contract lifecycle management: secure, milestone-driven agreements with digital signature readiness.
- AI-driven analytics: performance insights and recommendations to optimize outcomes for freelancers and companies.

The application is implemented with React 19.2.0, TypeScript, and modern web technologies, emphasizing a responsive, interactive dashboard experience with a clean, accessible UI.

## Project Structure
The project follows a feature-based structure under src/, organized into pages, components, hooks, lib, types, and data. The routing is handled via React Router v7.13.0, and the UI is built with a set of reusable components layered atop Radix UI primitives and Tailwind CSS utilities.

```mermaid
graph TB
A["src/main.tsx<br/>Application entry"] --> B["src/App.tsx<br/>Routing and layout"]
B --> C["src/components/layout/Layout.tsx<br/>Main layout wrapper"]
C --> D["src/components/layout/Sidebar.tsx<br/>Navigation"]
C --> E["src/components/layout/Header.tsx<br/>Top bar"]
B --> F["src/pages/Home.tsx<br/>Public landing"]
B --> G["src/pages/Dashboard.tsx<br/>Role-based dashboard"]
B --> H["src/pages/Missions.tsx<br/>Mission management"]
B --> I["src/pages/Contracts.tsx<br/>Contract lifecycle"]
B --> J["src/pages/Analytics.tsx<br/>Performance analytics"]
B --> K["src/pages/Publish.tsx<br/>Post missions"]
B --> L["src/pages/Messages.tsx<br/>Messaging"]
M["src/types/index.ts<br/>Domain types"] --- G
M --- H
M --- I
M --- J
N["src/data/mock.ts<br/>Mock data"] --- G
N --- H
N --- I
N --- J
N --- L
```

**Diagram sources**
- [src/main.tsx](file://src/main.tsx#L1-L11)
- [src/App.tsx](file://src/App.tsx#L1-L45)
- [src/components/layout/Layout.tsx](file://src/components/layout/Layout.tsx#L1-L35)
- [src/components/layout/Sidebar.tsx](file://src/components/layout/Sidebar.tsx#L1-L164)
- [src/components/layout/Header.tsx](file://src/components/layout/Header.tsx#L1-L183)
- [src/pages/Home.tsx](file://src/pages/Home.tsx#L1-L137)
- [src/pages/Dashboard.tsx](file://src/pages/Dashboard.tsx#L1-L454)
- [src/pages/Missions.tsx](file://src/pages/Missions.tsx#L1-L365)
- [src/pages/Contracts.tsx](file://src/pages/Contracts.tsx#L1-L393)
- [src/pages/Analytics.tsx](file://src/pages/Analytics.tsx#L1-L492)
- [src/pages/Publish.tsx](file://src/pages/Publish.tsx#L1-L485)
- [src/pages/Messages.tsx](file://src/pages/Messages.tsx#L1-L317)
- [src/types/index.ts](file://src/types/index.ts#L1-L235)
- [src/data/mock.ts](file://src/data/mock.ts#L1-L559)

**Section sources**
- [src/App.tsx](file://src/App.tsx#L1-L45)
- [src/main.tsx](file://src/main.tsx#L1-L11)
- [src/types/index.ts](file://src/types/index.ts#L1-L235)
- [src/data/mock.ts](file://src/data/mock.ts#L1-L559)

## Core Components
- Domain model: The types module defines core entities such as User, Freelancer, Company, Mission, Task, Contract, Milestone, Transaction, and PerformanceMetrics. These types unify the data contracts across pages and components.
- Layout system: The layout composes a persistent sidebar and header, with a main outlet for protected routes. The sidebar adapts per user role (freelancer vs company), while the header provides search, notifications, and user actions.
- Pages: The dashboard presents role-specific summaries, charts, and quick links. Missions offers a Kanban-style board for mission tracking. Contracts manages contract statuses and milestone progress. Analytics surfaces performance metrics and AI recommendations. Publish enables companies to post missions. Messages provides a chat interface for team collaboration.

Key features grounded in the codebase:
- Missions: structured project lifecycles with status transitions, priorities, deadlines, and progress tracking.
- Contracts: milestone-based agreements with status indicators and digital signature readiness.
- Analytics: performance scoring, reliability metrics, peer benchmarking, and AI-driven recommendations.
- Messaging: threaded conversations with read receipts and file attachments.

**Section sources**
- [src/types/index.ts](file://src/types/index.ts#L1-L235)
- [src/components/layout/Layout.tsx](file://src/components/layout/Layout.tsx#L1-L35)
- [src/components/layout/Sidebar.tsx](file://src/components/layout/Sidebar.tsx#L1-L164)
- [src/components/layout/Header.tsx](file://src/components/layout/Header.tsx#L1-L183)
- [src/pages/Dashboard.tsx](file://src/pages/Dashboard.tsx#L1-L454)
- [src/pages/Missions.tsx](file://src/pages/Missions.tsx#L1-L365)
- [src/pages/Contracts.tsx](file://src/pages/Contracts.tsx#L1-L393)
- [src/pages/Analytics.tsx](file://src/pages/Analytics.tsx#L1-L492)
- [src/pages/Publish.tsx](file://src/pages/Publish.tsx#L1-L485)
- [src/pages/Messages.tsx](file://src/pages/Messages.tsx#L1-L317)

## Architecture Overview
The application uses a client-side routing model with React Router. The main App component configures public and protected routes, wraps protected routes in a shared Layout, and renders page components. Mock data is consumed directly in pages to simulate backend interactions during development.

```mermaid
graph TB
subgraph "Client Runtime"
R["React 19.2.0"]
RR["React Router 7.13.0"]
TS["TypeScript"]
end
subgraph "UI Layer"
L["Layout.tsx"]
SB["Sidebar.tsx"]
HD["Header.tsx"]
UI["Radix UI + Tailwind Components"]
end
subgraph "Pages"
D["Dashboard.tsx"]
M["Missions.tsx"]
C["Contracts.tsx"]
A["Analytics.tsx"]
P["Publish.tsx"]
MSG["Messages.tsx"]
end
subgraph "Data"
T["types/index.ts"]
MOCK["data/mock.ts"]
end
R --> RR
RR --> L
L --> SB
L --> HD
L --> D
L --> M
L --> C
L --> A
L --> P
L --> MSG
D --> UI
M --> UI
C --> UI
A --> UI
P --> UI
MSG --> UI
D --> T
M --> T
C --> T
A --> T
P --> T
MSG --> T
D --> MOCK
M --> MOCK
C --> MOCK
A --> MOCK
MSG --> MOCK
```

**Diagram sources**
- [src/App.tsx](file://src/App.tsx#L1-L45)
- [src/components/layout/Layout.tsx](file://src/components/layout/Layout.tsx#L1-L35)
- [src/components/layout/Sidebar.tsx](file://src/components/layout/Sidebar.tsx#L1-L164)
- [src/components/layout/Header.tsx](file://src/components/layout/Header.tsx#L1-L183)
- [src/pages/Dashboard.tsx](file://src/pages/Dashboard.tsx#L1-L454)
- [src/pages/Missions.tsx](file://src/pages/Missions.tsx#L1-L365)
- [src/pages/Contracts.tsx](file://src/pages/Contracts.tsx#L1-L393)
- [src/pages/Analytics.tsx](file://src/pages/Analytics.tsx#L1-L492)
- [src/pages/Publish.tsx](file://src/pages/Publish.tsx#L1-L485)
- [src/pages/Messages.tsx](file://src/pages/Messages.tsx#L1-L317)
- [src/types/index.ts](file://src/types/index.ts#L1-L235)
- [src/data/mock.ts](file://src/data/mock.ts#L1-L559)

## Detailed Component Analysis

### Dashboard: Role-Aware Analytics and Mission Tracking
The dashboard dynamically switches between freelancer and company views, rendering relevant metrics, charts, and actionable lists. It integrates area charts for earnings, pie charts for performance scores, and lists of active missions and upcoming deadlines.

```mermaid
flowchart TD
Start(["Load Dashboard"]) --> Role["Detect user role"]
Role --> View{"Freelancer or Company?"}
View --> |Freelancer| FStats["Render freelancer stats"]
View --> |Company| CStats["Render company stats"]
FStats --> Charts["Render earnings chart and performance score"]
CStats --> Charts
Charts --> Lists["Show active missions and upcoming deadlines"]
Lists --> End(["Ready"])
```

**Diagram sources**
- [src/pages/Dashboard.tsx](file://src/pages/Dashboard.tsx#L1-L454)

**Section sources**
- [src/pages/Dashboard.tsx](file://src/pages/Dashboard.tsx#L1-L454)

### Missions: Kanban Board and Mission Details
The missions page organizes missions across status columns (To Do, In Progress, In Review, Completed), supports filtering and searching, and opens a modal with detailed mission information, required skills, tasks, and client metadata.

```mermaid
sequenceDiagram
participant U as "User"
participant M as "Missions.tsx"
participant Modal as "MissionDetailsModal"
U->>M : Open missions list
M->>M : Filter/search missions
U->>M : Click mission card
M->>Modal : Render mission details
Modal-->>U : Display description, budget, deadline, tasks
U->>Modal : Close
Modal-->>M : Hide modal
```

**Diagram sources**
- [src/pages/Missions.tsx](file://src/pages/Missions.tsx#L1-L365)

**Section sources**
- [src/pages/Missions.tsx](file://src/pages/Missions.tsx#L1-L365)

### Contracts: Lifecycle and Milestone Tracking
The contracts page categorizes contracts by status, displays progress bars for milestone completion, and opens a modal detailing parties, terms, milestones, and actions (preview/download/sign).

```mermaid
sequenceDiagram
participant U as "User"
participant C as "Contracts.tsx"
participant Detail as "ContractDetailsModal"
U->>C : View contracts list
C->>C : Filter by tab (All/Active/Pending/Completed)
U->>C : Select contract
C->>Detail : Show contract details
Detail-->>U : Display client/freelancer, terms, milestones, actions
U->>Detail : Close
Detail-->>C : Hide modal
```

**Diagram sources**
- [src/pages/Contracts.tsx](file://src/pages/Contracts.tsx#L1-L393)

**Section sources**
- [src/pages/Contracts.tsx](file://src/pages/Contracts.tsx#L1-L393)

### Analytics: Performance Insights and AI Recommendations
The analytics page aggregates performance metrics, displays time-series charts, and surfaces AI recommendations with priority and action text. It also includes peer benchmarking and recent project summaries.

```mermaid
flowchart TD
Load(["Open Analytics"]) --> Metrics["Fetch performance metrics"]
Metrics --> Charts["Render work quality score chart"]
Charts --> Recs["Display AI recommendations"]
Recs --> Bench["Show peer benchmarking"]
Bench --> Projects["List recent projects summary"]
Projects --> Done(["Done"])
```

**Diagram sources**
- [src/pages/Analytics.tsx](file://src/pages/Analytics.tsx#L1-L492)

**Section sources**
- [src/pages/Analytics.tsx](file://src/pages/Analytics.tsx#L1-L492)

### Publish: Mission Creation Workflow
The publish page implements a guided wizard to create missions: general info, skills and budget, and review. It validates steps and prepares mission data for submission.

```mermaid
flowchart TD
Start(["Open Publish"]) --> Step1["Step 1: General Info"]
Step1 --> Step2["Step 2: Skills & Budget"]
Step2 --> Step3["Step 3: Review & Post"]
Step3 --> Submit["Submit mission"]
Submit --> End(["Mission Created"])
```

**Diagram sources**
- [src/pages/Publish.tsx](file://src/pages/Publish.tsx#L1-L485)

**Section sources**
- [src/pages/Publish.tsx](file://src/pages/Publish.tsx#L1-L485)

### Messages: Conversation and File Sharing
The messages page lists conversations, allows switching between messages and alerts, and renders a chat window with typing, file attachments, and read receipts.

```mermaid
sequenceDiagram
participant U as "User"
participant MS as "Messages.tsx"
participant Chat as "Chat Window"
U->>MS : Select conversation
MS->>Chat : Render messages
U->>Chat : Type and send message
Chat-->>MS : Append new message
MS-->>U : Update UI with new message
```

**Diagram sources**
- [src/pages/Messages.tsx](file://src/pages/Messages.tsx#L1-L317)

**Section sources**
- [src/pages/Messages.tsx](file://src/pages/Messages.tsx#L1-L317)

### Conceptual Overview
- Purpose: A dual-role platform enabling freelancers to manage missions, contracts, and analytics while allowing companies to post missions, collaborate, and track outcomes.
- Relationship to freelancing ecosystem: The platform encapsulates the end-to-end freelance workflow—mission discovery, contract execution, milestone-based payments, and performance analytics—within a single dashboard.
- Technology stack: React 19.2.0, TypeScript, React Router 7.13.0, Radix UI, Tailwind CSS, Recharts for visualization, and Three.js for immersive backgrounds.

[No sources needed since this section provides a conceptual overview]

## Dependency Analysis
The application’s runtime dependencies include React, React Router, UI libraries (Radix UI, Tailwind), visualization (Recharts), and utility libraries (date-fns, zod, react-hook-form). The build toolchain uses Vite with TypeScript compilation.

```mermaid
graph LR
P["package.json"] --> R["react@19.2.0"]
P --> RR["react-router-dom@7.13.0"]
P --> UI["@radix-ui/*"]
P --> CHARTS["recharts@2.15.4"]
P --> UTILS["date-fns@4.1.0", "zod@4.3.5", "react-hook-form@7.70.0"]
P --> BUILD["vite@7.2.4", "typescript@~5.9.3"]
```

**Diagram sources**
- [package.json](file://package.json#L1-L84)

**Section sources**
- [package.json](file://package.json#L1-L84)

## Performance Considerations
- Client-side rendering: The app relies on client-side routing and local state; ensure efficient re-renders by keeping components pure and memoizing heavy computations.
- Data visualization: Recharts is used for charts; avoid unnecessary re-computation of datasets and leverage responsive containers appropriately.
- Asset delivery: The service worker and prebuilt assets are included; ensure caching strategies align with content updates.
- Bundle size: Keep UI components modular and lazy-load non-critical features to reduce initial payload.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
- Routing issues: Verify route definitions and nested routes in the main App component.
- Layout problems: Confirm the Layout wrapper is applied to protected routes and that Sidebar/Header render within the layout container.
- Data mismatches: Ensure mock data keys align with type definitions; mismatched fields can cause runtime errors in charts and modals.
- Build/lint errors: Follow the ESLint configuration and TypeScript project references defined in the repository.

**Section sources**
- [src/App.tsx](file://src/App.tsx#L1-L45)
- [src/components/layout/Layout.tsx](file://src/components/layout/Layout.tsx#L1-L35)
- [src/types/index.ts](file://src/types/index.ts#L1-L235)
- [src/data/mock.ts](file://src/data/mock.ts#L1-L559)

## Conclusion
Kimi Agent delivers a cohesive, role-aware dashboard for freelancers and companies, anchored by structured missions, secure contracts, and actionable analytics. Built with modern React and TypeScript tooling, it provides a scalable foundation for further enhancements in the freelancing ecosystem.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices
- Target audience: Freelancers seeking visibility and control over their missions and earnings; companies managing projects and talent.
- Practical examples:
  - Freelancers use the dashboard to monitor active missions, upcoming deadlines, and performance metrics, while accessing analytics and AI recommendations to improve outcomes.
  - Companies post missions via the Publish wizard, track proposals, and manage contracts with milestone-based payments and digital signatures.
- Relationship to broader ecosystem: The platform mirrors industry-standard freelance workflows—project scoping, contract negotiation, milestone execution, and performance measurement—while integrating AI insights to drive continuous improvement.

[No sources needed since this section provides general guidance]