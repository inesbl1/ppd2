# Data Flow Patterns

<cite>
**Referenced Files in This Document**
- [mock.ts](file://src/data/mock.ts)
- [index.ts](file://src/types/index.ts)
- [use-mobile.ts](file://src/hooks/use-mobile.ts)
- [App.tsx](file://src/App.tsx)
- [main.tsx](file://src/main.tsx)
- [Layout.tsx](file://src/components/layout/Layout.tsx)
- [Header.tsx](file://src/components/layout/Header.tsx)
- [Dashboard.tsx](file://src/pages/Dashboard.tsx)
- [Missions.tsx](file://src/pages/Missions.tsx)
- [Messages.tsx](file://src/pages/Messages.tsx)
- [Analytics.tsx](file://src/pages/Analytics.tsx)
- [Login.tsx](file://src/pages/Login.tsx)
- [utils.ts](file://src/lib/utils.ts)
- [sw.js](file://public/sw.js)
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
This document explains the data flow patterns in the Kimi Agent system. The application uses a mock data layer to simulate backend resources, TypeScript interfaces for type safety, and React hooks for local state management. Data flows from mock sources into page components, which transform and render UI. The system demonstrates role-based views, filtering, and simulated real-time updates via local state. We also cover caching strategies, error handling, validation, and integration points for future external API connectivity.

## Project Structure
The project follows a feature-based structure with clear separation of concerns:
- Data layer: mock datasets and typed models
- Types: shared TypeScript interfaces
- Hooks: reusable state/logic utilities
- Pages: route-level components implementing business logic
- Components: UI primitives and layout
- Utilities: helper functions

```mermaid
graph TB
subgraph "Entry Point"
MAIN["main.tsx"]
APP["App.tsx"]
end
subgraph "Layout"
LAYOUT["Layout.tsx"]
HEADER["Header.tsx"]
end
subgraph "Pages"
DASH["Dashboard.tsx"]
MISSIONS["Missions.tsx"]
MESSAGES["Messages.tsx"]
ANALYTICS["Analytics.tsx"]
LOGIN["Login.tsx"]
end
subgraph "Data & Types"
MOCK["mock.ts"]
TYPES["types/index.ts"]
UTILS["lib/utils.ts"]
end
subgraph "Hooks"
USEMOBILE["hooks/use-mobile.ts"]
end
MAIN --> APP
APP --> LAYOUT
LAYOUT --> HEADER
LAYOUT --> DASH
LAYOUT --> MISSIONS
LAYOUT --> MESSAGES
LAYOUT --> ANALYTICS
APP --> LOGIN
DASH --> MOCK
MISSIONS --> MOCK
MESSAGES --> MOCK
ANALYTICS --> MOCK
DASH --> TYPES
MISSIONS --> TYPES
MESSAGES --> TYPES
ANALYTICS --> TYPES
HEADER --> MOCK
HEADER --> TYPES
DASH --> UTILS
MISSIONS --> UTILS
MESSAGES --> UTILS
ANALYTICS --> UTILS
LOGIN --> UTILS
DASH --> USEMOBILE
MISSIONS --> USEMOBILE
MESSAGES --> USEMOBILE
ANALYTICS --> USEMOBILE
LOGIN --> USEMOBILE
```

**Diagram sources**
- [main.tsx](file://src/main.tsx#L1-L11)
- [App.tsx](file://src/App.tsx#L1-L45)
- [Layout.tsx](file://src/components/layout/Layout.tsx#L1-L35)
- [Header.tsx](file://src/components/layout/Header.tsx#L1-L183)
- [Dashboard.tsx](file://src/pages/Dashboard.tsx#L1-L454)
- [Missions.tsx](file://src/pages/Missions.tsx#L1-L365)
- [Messages.tsx](file://src/pages/Messages.tsx#L1-L317)
- [Analytics.tsx](file://src/pages/Analytics.tsx#L1-L492)
- [Login.tsx](file://src/pages/Login.tsx#L1-L190)
- [mock.ts](file://src/data/mock.ts#L1-L559)
- [index.ts](file://src/types/index.ts#L1-L235)
- [utils.ts](file://src/lib/utils.ts#L1-L7)
- [use-mobile.ts](file://src/hooks/use-mobile.ts#L1-L20)

**Section sources**
- [main.tsx](file://src/main.tsx#L1-L11)
- [App.tsx](file://src/App.tsx#L1-L45)
- [Layout.tsx](file://src/components/layout/Layout.tsx#L1-L35)
- [Header.tsx](file://src/components/layout/Header.tsx#L1-L183)
- [Dashboard.tsx](file://src/pages/Dashboard.tsx#L1-L454)
- [Missions.tsx](file://src/pages/Missions.tsx#L1-L365)
- [Messages.tsx](file://src/pages/Messages.tsx#L1-L317)
- [Analytics.tsx](file://src/pages/Analytics.tsx#L1-L492)
- [Login.tsx](file://src/pages/Login.tsx#L1-L190)
- [mock.ts](file://src/data/mock.ts#L1-L559)
- [index.ts](file://src/types/index.ts#L1-L235)
- [utils.ts](file://src/lib/utils.ts#L1-L7)
- [use-mobile.ts](file://src/hooks/use-mobile.ts#L1-L20)

## Core Components
- Mock data layer: centralized datasets for users, missions, tasks, conversations, messages, analytics, and contracts.
- TypeScript interfaces: strongly typed models ensuring consistency across components.
- Page components: implement UI logic, filtering, and transformations using React hooks.
- Layout and header: orchestrate navigation and shared UI; consume mock data for notifications and user info.
- Utilities and hooks: provide cross-cutting helpers and responsive behavior.

Key data sources and consumers:
- Dashboard consumes user profiles, missions, and analytics charts.
- Missions consumes missions and tasks; renders a kanban board with filtering.
- Messages consumes conversations and messages; simulates real-time updates via local state.
- Analytics consumes performance metrics, recommendations, and benchmarking data.
- Header consumes notifications and user profile for the top navigation bar.

**Section sources**
- [mock.ts](file://src/data/mock.ts#L1-L559)
- [index.ts](file://src/types/index.ts#L1-L235)
- [Dashboard.tsx](file://src/pages/Dashboard.tsx#L1-L454)
- [Missions.tsx](file://src/pages/Missions.tsx#L1-L365)
- [Messages.tsx](file://src/pages/Messages.tsx#L1-L317)
- [Analytics.tsx](file://src/pages/Analytics.tsx#L1-L492)
- [Header.tsx](file://src/components/layout/Header.tsx#L1-L183)

## Architecture Overview
The system follows a unidirectional data flow:
- Mock data is imported into page components.
- Components compute derived data (filters, aggregations, transforms).
- Components render UI using typed props and pass callbacks upward for state changes.
- Layout composes pages and provides shared UI.

```mermaid
sequenceDiagram
participant Browser as "Browser"
participant Main as "main.tsx"
participant Router as "App.tsx"
participant Layout as "Layout.tsx"
participant Page as "Page Component"
participant Mock as "mock.ts"
participant Types as "types/index.ts"
Browser->>Main : Load app
Main->>Router : Render routes
Router->>Layout : Wrap protected routes
Layout->>Page : Render Outlet content
Page->>Mock : Import datasets
Page->>Types : Use typed models
Page-->>Browser : Render UI with derived data
```

**Diagram sources**
- [main.tsx](file://src/main.tsx#L1-L11)
- [App.tsx](file://src/App.tsx#L1-L45)
- [Layout.tsx](file://src/components/layout/Layout.tsx#L1-L35)
- [Dashboard.tsx](file://src/pages/Dashboard.tsx#L1-L454)
- [mock.ts](file://src/data/mock.ts#L1-L559)
- [index.ts](file://src/types/index.ts#L1-L235)

## Detailed Component Analysis

### Data Model and Type Safety
The system defines strict TypeScript interfaces for all domain entities, ensuring compile-time validation and IDE support. Interfaces model users, missions, tasks, conversations, messages, analytics, contracts, and notifications.

```mermaid
classDiagram
class User {
+string id
+string name
+string email
+string avatar
+string role
+string location
+string timezone
+boolean verified
}
class Freelancer {
+string role
+string title
+number hourlyRate
+Skill[] skills
+Project[] portfolio
+FreelancerStats stats
+string availability
}
class Company {
+string role
+string companyName
+string industry
+string size
+string website
+CompanyStats stats
}
class Mission {
+string id
+string title
+string description
+string status
+string priority
+Budget budget
+string deadline
+string[] skills
+number progress
+string createdAt
+string updatedAt
}
User <|-- Freelancer
User <|-- Company
```

**Diagram sources**
- [index.ts](file://src/types/index.ts#L1-L235)

**Section sources**
- [index.ts](file://src/types/index.ts#L1-L235)

### Dashboard Data Flow
The Dashboard component:
- Imports mock user and mission data.
- Computes role-specific stats and lists.
- Renders charts and performance indicators.
- Demonstrates state lifting via a role toggle to switch between freelancer and company views.

```mermaid
sequenceDiagram
participant Dash as "Dashboard.tsx"
participant Mock as "mock.ts"
participant Types as "types/index.ts"
participant UI as "Charts/UI"
Dash->>Mock : Import currentUser, missions, earningsData
Dash->>Types : Use Mission, Freelancer, Company interfaces
Dash->>Dash : Compute active missions and deadlines
Dash->>UI : Render stats cards, area chart, pie chart
UI-->>Dash : Props and events (no state lifting shown)
```

**Diagram sources**
- [Dashboard.tsx](file://src/pages/Dashboard.tsx#L1-L454)
- [mock.ts](file://src/data/mock.ts#L1-L559)
- [index.ts](file://src/types/index.ts#L1-L235)

**Section sources**
- [Dashboard.tsx](file://src/pages/Dashboard.tsx#L1-L454)
- [mock.ts](file://src/data/mock.ts#L1-L559)
- [index.ts](file://src/types/index.ts#L1-L235)

### Missions Kanban Board
The Missions page:
- Filters missions by search query.
- Groups missions by status into columns.
- Opens a modal with task details and related mission data.

```mermaid
flowchart TD
Start(["Render Missions"]) --> ImportData["Import missions, tasks"]
ImportData --> Filter["Filter by search query"]
Filter --> Group["Group by status columns"]
Group --> RenderCards["Render mission cards"]
RenderCards --> Select["Select mission to view details"]
Select --> Tasks["Filter tasks by missionId"]
Tasks --> Modal["Show mission details modal"]
Modal --> End(["Done"])
```

**Diagram sources**
- [Missions.tsx](file://src/pages/Missions.tsx#L1-L365)
- [mock.ts](file://src/data/mock.ts#L1-L559)

**Section sources**
- [Missions.tsx](file://src/pages/Missions.tsx#L1-L365)
- [mock.ts](file://src/data/mock.ts#L1-L559)

### Messaging Flow and Simulated Real-Time Updates
The Messages page:
- Maintains local state for selected conversation, input, and message list.
- Adds new messages to the list and scrolls to the bottom.
- Filters messages per selected conversation.

```mermaid
sequenceDiagram
participant Msg as "Messages.tsx"
participant Mock as "mock.ts"
participant UI as "Chat UI"
Msg->>Mock : Import conversations, messages
Msg->>Msg : Initialize state (selectedConversation, messages)
Msg->>UI : Render conversation list and chat area
UI->>Msg : User submits message
Msg->>Msg : Append new message to state
Msg->>UI : Scroll to bottom
Msg->>UI : Render updated message list
```

**Diagram sources**
- [Messages.tsx](file://src/pages/Messages.tsx#L1-L317)
- [mock.ts](file://src/data/mock.ts#L1-L559)

**Section sources**
- [Messages.tsx](file://src/pages/Messages.tsx#L1-L317)
- [mock.ts](file://src/data/mock.ts#L1-L559)

### Analytics Reporting
The Analytics page:
- Uses mock performance metrics, recommendations, and benchmarking data.
- Provides time-range selection and renders charts and tables.

```mermaid
flowchart TD
Start(["Render Analytics"]) --> ImportData["Import performanceMetrics, aiRecommendations, peerBenchmarking"]
ImportData --> SelectRange["User selects time range"]
SelectRange --> RenderCharts["Render charts and metrics"]
RenderCharts --> RenderTable["Render recent projects summary"]
RenderTable --> End(["Done"])
```

**Diagram sources**
- [Analytics.tsx](file://src/pages/Analytics.tsx#L1-L492)
- [mock.ts](file://src/data/mock.ts#L1-L559)

**Section sources**
- [Analytics.tsx](file://src/pages/Analytics.tsx#L1-L492)
- [mock.ts](file://src/data/mock.ts#L1-L559)

### Role-Based Data Filtering and UI
The Header component:
- Consumes notifications and user data to display unread counts and user menu.
- Demonstrates role-aware labels and links.

```mermaid
sequenceDiagram
participant Header as "Header.tsx"
participant Mock as "mock.ts"
participant UI as "Header UI"
Header->>Mock : Import notifications, currentUser
Header->>Header : Compute unread count
Header->>UI : Render notifications dropdown and user menu
```

**Diagram sources**
- [Header.tsx](file://src/components/layout/Header.tsx#L1-L183)
- [mock.ts](file://src/data/mock.ts#L1-L559)

**Section sources**
- [Header.tsx](file://src/components/layout/Header.tsx#L1-L183)
- [mock.ts](file://src/data/mock.ts#L1-L559)

### Authentication Flow
The Login page:
- Manages form state locally and navigates after submission.
- Integrates with routing for protected areas.

```mermaid
sequenceDiagram
participant Login as "Login.tsx"
participant Router as "App.tsx"
participant UI as "Form UI"
Login->>UI : Render form with controlled inputs
UI->>Login : Submit handler
Login->>Router : Navigate to dashboard
```

**Diagram sources**
- [Login.tsx](file://src/pages/Login.tsx#L1-L190)
- [App.tsx](file://src/App.tsx#L1-L45)

**Section sources**
- [Login.tsx](file://src/pages/Login.tsx#L1-L190)
- [App.tsx](file://src/App.tsx#L1-L45)

## Dependency Analysis
The following diagram highlights key dependencies among components and data sources:

```mermaid
graph LR
APP["App.tsx"] --> LAYOUT["Layout.tsx"]
LAYOUT --> HEADER["Header.tsx"]
LAYOUT --> DASH["Dashboard.tsx"]
LAYOUT --> MISSIONS["Missions.tsx"]
LAYOUT --> MESSAGES["Messages.tsx"]
LAYOUT --> ANALYTICS["Analytics.tsx"]
DASH --> MOCK["mock.ts"]
MISSIONS --> MOCK
MESSAGES --> MOCK
ANALYTICS --> MOCK
DASH --> TYPES["types/index.ts"]
MISSIONS --> TYPES
MESSAGES --> TYPES
ANALYTICS --> TYPES
HEADER --> MOCK
HEADER --> TYPES
DASH --> UTILS["lib/utils.ts"]
MISSIONS --> UTILS
MESSAGES --> UTILS
ANALYTICS --> UTILS
LOGIN["Login.tsx"] --> UTILS
DASH --> USEMOBILE["hooks/use-mobile.ts"]
MISSIONS --> USEMOBILE
MESSAGES --> USEMOBILE
ANALYTICS --> USEMOBILE
LOGIN --> USEMOBILE
```

**Diagram sources**
- [App.tsx](file://src/App.tsx#L1-L45)
- [Layout.tsx](file://src/components/layout/Layout.tsx#L1-L35)
- [Header.tsx](file://src/components/layout/Header.tsx#L1-L183)
- [Dashboard.tsx](file://src/pages/Dashboard.tsx#L1-L454)
- [Missions.tsx](file://src/pages/Missions.tsx#L1-L365)
- [Messages.tsx](file://src/pages/Messages.tsx#L1-L317)
- [Analytics.tsx](file://src/pages/Analytics.tsx#L1-L492)
- [Login.tsx](file://src/pages/Login.tsx#L1-L190)
- [mock.ts](file://src/data/mock.ts#L1-L559)
- [index.ts](file://src/types/index.ts#L1-L235)
- [utils.ts](file://src/lib/utils.ts#L1-L7)
- [use-mobile.ts](file://src/hooks/use-mobile.ts#L1-L20)

**Section sources**
- [App.tsx](file://src/App.tsx#L1-L45)
- [Layout.tsx](file://src/components/layout/Layout.tsx#L1-L35)
- [Header.tsx](file://src/components/layout/Header.tsx#L1-L183)
- [Dashboard.tsx](file://src/pages/Dashboard.tsx#L1-L454)
- [Missions.tsx](file://src/pages/Missions.tsx#L1-L365)
- [Messages.tsx](file://src/pages/Messages.tsx#L1-L317)
- [Analytics.tsx](file://src/pages/Analytics.tsx#L1-L492)
- [Login.tsx](file://src/pages/Login.tsx#L1-L190)
- [mock.ts](file://src/data/mock.ts#L1-L559)
- [index.ts](file://src/types/index.ts#L1-L235)
- [utils.ts](file://src/lib/utils.ts#L1-L7)
- [use-mobile.ts](file://src/hooks/use-mobile.ts#L1-L20)

## Performance Considerations
- Local filtering and rendering: Components filter arrays in memory; for large datasets, consider virtualization and memoization.
- Chart rendering: Recharts components re-render on prop changes; avoid unnecessary re-computation of datasets.
- State updates: Batch state updates (e.g., appending messages) to minimize re-renders.
- Responsive behavior: useIsMobile hook prevents redundant listeners; ensure media queries are efficient.
- Bundle size: Keep mock datasets scoped to pages to reduce initial load where applicable.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Missing mock data: Verify imports in the consuming component and ensure dataset keys match expected shapes.
- Type errors: Confirm TypeScript interfaces are used consistently; mismatched fields cause build-time errors.
- State not updating: Ensure state setters are called with new references to trigger re-renders.
- Real-time simulation: Simulated updates rely on local state; for true real-time, integrate WebSocket handlers and update state accordingly.
- Notifications unread count: Recompute unread count based on read flags; ensure UI reflects changes after state updates.

**Section sources**
- [Messages.tsx](file://src/pages/Messages.tsx#L1-L317)
- [Header.tsx](file://src/components/layout/Header.tsx#L1-L183)
- [mock.ts](file://src/data/mock.ts#L1-L559)
- [index.ts](file://src/types/index.ts#L1-L235)

## Conclusion
The Kimi Agent system demonstrates a clean data flow pattern using a mock data layer, TypeScript interfaces, and React hooks. Data moves from mock sources into page components, which derive and transform state for UI rendering. Role-based views, filtering, and simulated real-time updates illustrate practical patterns for building scalable UIs. Extending the system to external APIs involves replacing mock imports with API calls while preserving the existing type contracts and component structure.