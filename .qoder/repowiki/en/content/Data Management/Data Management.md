# Data Management

<cite>
**Referenced Files in This Document**
- [mock.ts](file://src/data/mock.ts)
- [index.ts](file://src/types/index.ts)
- [use-mobile.ts](file://src/hooks/use-mobile.ts)
- [utils.ts](file://src/lib/utils.ts)
- [Dashboard.tsx](file://src/pages/Dashboard.tsx)
- [Messages.tsx](file://src/pages/Messages.tsx)
- [Missions.tsx](file://src/pages/Missions.tsx)
- [Analytics.tsx](file://src/pages/Analytics.tsx)
- [Header.tsx](file://src/components/layout/Header.tsx)
- [Layout.tsx](file://src/components/layout/Layout.tsx)
- [App.tsx](file://src/App.tsx)
- [Home.tsx](file://src/pages/Home.tsx)
- [Profile.tsx](file://src/pages/Profile.tsx)
- [main.tsx](file://src/main.tsx)
- [package.json](file://package.json)
- [tsconfig.json](file://tsconfig.json)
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
This document describes the data management architecture of the Kimi Agent platform. The platform currently uses a mock data layer to power UI surfaces across multiple pages. The data model is defined in TypeScript interfaces, ensuring type safety across components. State management relies on React hooks for local UI state, while routing and layout orchestration are handled by React Router. The document explains data structures, relationships, validation rules, business logic, and performance considerations, and outlines strategies for persistence, caching, and real-time updates.

## Project Structure
The data management layer is organized around:
- Type definitions: Strongly typed models for users, missions, tasks, messages, contracts, analytics, and notifications.
- Mock data: Static datasets used to populate UI components.
- Pages: Feature pages that consume mock data and manage local state.
- Hooks and utilities: Responsive detection and Tailwind class merging helpers.
- Routing and layout: Application shell and navigation.

```mermaid
graph TB
subgraph "Types"
T1["User<br/>Freelancer<br/>Company"]
T2["Mission<br/>Task"]
T3["Message<br/>Conversation"]
T4["Transaction<br/>Wallet"]
T5["PerformanceMetrics<br/>TimeSeriesData<br/>AIRecommendation"]
T6["Contract<br/>Milestone"]
T7["Notification<br/>BehavioralAnalysis"]
end
subgraph "Mock Data"
M1["currentUser<br/>companyUser"]
M2["missions<br/>tasks"]
M3["conversations<br/>messages"]
M4["transactions<br/>wallet"]
M5["performanceMetrics<br/>earningsData<br/>workQualityData"]
M6["contracts<br/>notifications"]
M7["aiRecommendations<br/>behavioralAnalysis<br/>peerBenchmarking<br/>recentProjects"]
end
subgraph "Pages"
P1["Dashboard"]
P2["Missions"]
P3["Messages"]
P4["Analytics"]
P5["Profile"]
end
subgraph "Hooks & Utils"
H1["useIsMobile"]
H2["cn (clsx + tailwind-merge)"]
end
subgraph "Routing & Layout"
R1["App routes"]
L1["Layout"]
L2["Header"]
end
T1 --> M1
T2 --> M2
T3 --> M3
T4 --> M4
T5 --> M5
T6 --> M6
T7 --> M7
M1 --> P1
M2 --> P1
M2 --> P2
M3 --> P3
M4 --> P1
M5 --> P4
M6 --> P1
M7 --> P4
H1 --> P1
H1 --> P2
H1 --> P3
H1 --> P4
H1 --> P5
H2 --> P1
H2 --> P2
H2 --> P3
H2 --> P4
H2 --> P5
R1 --> L1
L1 --> L2
L1 --> P1
L1 --> P2
L1 --> P3
L1 --> P4
L1 --> P5
```

**Diagram sources**
- [index.ts](file://src/types/index.ts#L1-L235)
- [mock.ts](file://src/data/mock.ts#L1-L559)
- [Dashboard.tsx](file://src/pages/Dashboard.tsx#L1-L454)
- [Missions.tsx](file://src/pages/Missions.tsx#L1-L365)
- [Messages.tsx](file://src/pages/Messages.tsx#L1-L317)
- [Analytics.tsx](file://src/pages/Analytics.tsx#L1-L492)
- [Profile.tsx](file://src/pages/Profile.tsx#L1-L362)
- [use-mobile.ts](file://src/hooks/use-mobile.ts#L1-L20)
- [utils.ts](file://src/lib/utils.ts#L1-L7)
- [App.tsx](file://src/App.tsx#L1-L45)
- [Layout.tsx](file://src/components/layout/Layout.tsx#L1-L35)
- [Header.tsx](file://src/components/layout/Header.tsx#L1-L183)

**Section sources**
- [index.ts](file://src/types/index.ts#L1-L235)
- [mock.ts](file://src/data/mock.ts#L1-L559)
- [App.tsx](file://src/App.tsx#L1-L45)
- [Layout.tsx](file://src/components/layout/Layout.tsx#L1-L35)
- [Header.tsx](file://src/components/layout/Header.tsx#L1-L183)

## Core Components
- Type system: Defines strict shapes for all domain entities, including enums and nested structures. This ensures compile-time safety and predictable runtime behavior.
- Mock data provider: Centralized dataset exports for users, missions, tasks, conversations, messages, transactions, contracts, analytics, and notifications.
- Page-level state: Each page uses React hooks to manage UI state (filters, selections, inputs) and renders charts and lists from mock data.
- Utilities: Responsive hook and Tailwind class merging utility support mobile-first design and dynamic class composition.

Key responsibilities:
- Types define validation boundaries and relationships (e.g., Mission.client and Mission.freelancer are optional; Message.sender is required).
- Pages filter, transform, and render mock data; they do not persist changes locally.
- Layout and header integrate with pages and provide global UI affordances.

**Section sources**
- [index.ts](file://src/types/index.ts#L1-L235)
- [mock.ts](file://src/data/mock.ts#L1-L559)
- [Dashboard.tsx](file://src/pages/Dashboard.tsx#L1-L454)
- [Missions.tsx](file://src/pages/Missions.tsx#L1-L365)
- [Messages.tsx](file://src/pages/Messages.tsx#L1-L317)
- [Analytics.tsx](file://src/pages/Analytics.tsx#L1-L492)
- [Profile.tsx](file://src/pages/Profile.tsx#L1-L362)
- [use-mobile.ts](file://src/hooks/use-mobile.ts#L1-L20)
- [utils.ts](file://src/lib/utils.ts#L1-L7)

## Architecture Overview
The data lifecycle follows a unidirectional flow:
- Data definition: Types describe the shape and constraints of entities.
- Data provision: Mock datasets are imported into pages.
- State management: React hooks manage local UI state per page.
- Rendering: Components render charts, tables, and forms using the provided data.
- Persistence and real-time: Not implemented in the current codebase; see Performance Considerations for strategies.

```mermaid
sequenceDiagram
participant Router as "App Routes"
participant Layout as "Layout"
participant Header as "Header"
participant Page as "Page Component"
participant Types as "Type System"
participant Mock as "Mock Data"
Router->>Layout : Render with userRole
Layout->>Header : Pass userRole
Layout->>Page : Render selected route
Page->>Types : Use interfaces for props/state typing
Page->>Mock : Import datasets
Page->>Page : useState/useEffect for UI state
Page-->>Header : Optional notifications count
Page-->>Router : No external persistence in current code
```

**Diagram sources**
- [App.tsx](file://src/App.tsx#L17-L42)
- [Layout.tsx](file://src/components/layout/Layout.tsx#L10-L23)
- [Header.tsx](file://src/components/layout/Header.tsx#L31-L182)
- [Dashboard.tsx](file://src/pages/Dashboard.tsx#L45-L420)
- [Missions.tsx](file://src/pages/Missions.tsx#L39-L131)
- [Messages.tsx](file://src/pages/Messages.tsx#L24-L317)
- [Analytics.tsx](file://src/pages/Analytics.tsx#L45-L451)
- [index.ts](file://src/types/index.ts#L1-L235)
- [mock.ts](file://src/data/mock.ts#L1-L559)

## Detailed Component Analysis

### Type Safety and Data Structures
- Users: Discriminated union via role, with shared and role-specific fields.
- Missions: Rich entity with status and priority enums, budget object, and optional client/freelancer.
- Tasks: Linked to missions via missionId, with status and priority.
- Messages: Typed by type discriminator and optional attachments.
- Transactions: Income/expense categories with status and optional metadata.
- Contracts: Multi-party agreements with milestone schedules and status lifecycle.
- Analytics: Time series and performance metrics for insights.
- Notifications: Typed by category with read state and timestamps.

Validation rules and constraints:
- Enumerations enforce allowed values for status, priority, type, and milestone status.
- Optional fields indicate optional relationships (e.g., Mission.client/freelancer).
- Nested objects (budget, attachments) carry required sub-fields.

```mermaid
classDiagram
class User {
+string id
+string name
+string email
+string avatar
+boolean verified
+string role
+string location
+string timezone
}
class Freelancer {
+string title
+number hourlyRate
+Skill[] skills
+Project[] portfolio
+FreelancerStats stats
+string availability
}
class Company {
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
class Task {
+string id
+string missionId
+string title
+string description
+string status
+string priority
+number timeSpent
+string createdAt
}
class Message {
+string id
+string conversationId
+User sender
+string content
+string type
+Attachment[] attachments
+string createdAt
+boolean read
}
class Transaction {
+string id
+string type
+number amount
+string currency
+string status
+string description
+string date
}
class Contract {
+string id
+string missionId
+string title
+Company client
+Freelancer freelancer
+ContractTerms terms
+string status
+string createdAt
}
class PerformanceMetrics {
+number workQualityScore
+number reliabilityIndex
+number responseTime
+number clientRetention
+number marketRelevance
+number proposalAcceptance
}
User <|-- Freelancer
User <|-- Company
Mission --> User : "client/freelancer (optional)"
Task --> Mission : "belongsTo"
Message --> User : "sender"
Contract --> Company : "client"
Contract --> Freelancer : "freelancer"
```

**Diagram sources**
- [index.ts](file://src/types/index.ts#L1-L235)

**Section sources**
- [index.ts](file://src/types/index.ts#L1-L235)

### Mock Data Architecture
- Centralized exports for all domain datasets.
- Cohesive relationships (e.g., Mission.tasks via missionId, Message.conversationId).
- Representative samples for charts and dashboards.

```mermaid
graph LR
U["Users<br/>currentUser, companyUser"] --> MI["Missions"]
MI --> TA["Tasks"]
MI --> ME["Messages"]
U --> ME
TX["Transactions"] --> AN["Analytics"]
CT["Contracts"] --> MI
NO["Notifications"] --> HE["Header"]
```

**Diagram sources**
- [mock.ts](file://src/data/mock.ts#L17-L559)

**Section sources**
- [mock.ts](file://src/data/mock.ts#L1-L559)

### Dashboard Page: State and Data Flow
- Role toggle switches between freelancer and company views.
- Filters active missions and upcoming deadlines.
- Renders charts and KPIs from mock datasets.

```mermaid
flowchart TD
Start(["Dashboard mount"]) --> LoadData["Import currentUser, companyUser, missions, earningsData"]
LoadData --> SetRole["useState userRole ('freelancer'|'company')"]
SetRole --> ComputeStats["Compute stats based on userRole"]
ComputeStats --> RenderCharts["Render AreaChart and PieChart"]
RenderCharts --> End(["UI Ready"])
```

**Diagram sources**
- [Dashboard.tsx](file://src/pages/Dashboard.tsx#L45-L420)
- [mock.ts](file://src/data/mock.ts#L17-L190)
- [mock.ts](file://src/data/mock.ts#L497-L505)

**Section sources**
- [Dashboard.tsx](file://src/pages/Dashboard.tsx#L1-L454)
- [mock.ts](file://src/data/mock.ts#L1-L559)

### Missions Page: Kanban and Filtering
- Implements search and status-based filtering.
- Renders draggable cards and a modal for mission details.
- Uses tasks filtered by missionId.

```mermaid
sequenceDiagram
participant UI as "Missions UI"
participant State as "useState"
participant Data as "missions/tasks"
UI->>State : setSearchQuery
UI->>Data : filter missions by search
UI->>State : setSelectedMission
UI->>Data : filter tasks by selectedMission.id
UI-->>UI : render Kanban and modal
```

**Diagram sources**
- [Missions.tsx](file://src/pages/Missions.tsx#L39-L131)
- [mock.ts](file://src/data/mock.ts#L120-L190)
- [mock.ts](file://src/data/mock.ts#L192-L233)

**Section sources**
- [Missions.tsx](file://src/pages/Missions.tsx#L1-L365)
- [mock.ts](file://src/data/mock.ts#L1-L559)

### Messages Page: Realistic Messaging UI
- Manages conversation selection and message composition.
- Simulates sending new messages by appending to local state.
- Renders chat bubbles with sender avatars and timestamps.

```mermaid
sequenceDiagram
participant UI as "Messages UI"
participant State as "useState"
participant Data as "conversations/messages"
UI->>State : setSelectedConversation
UI->>State : setMessageInput
UI->>State : setMessages (append new message)
State-->>UI : messages array
UI-->>UI : render conversation list and chat area
```

**Diagram sources**
- [Messages.tsx](file://src/pages/Messages.tsx#L24-L317)
- [mock.ts](file://src/data/mock.ts#L235-L321)
- [mock.ts](file://src/data/mock.ts#L235-L281)

**Section sources**
- [Messages.tsx](file://src/pages/Messages.tsx#L1-L317)
- [mock.ts](file://src/data/mock.ts#L1-L559)

### Analytics Page: Insights and Recommendations
- Displays time series charts and peer benchmarking.
- Renders AI recommendations and recent impact summary.

```mermaid
flowchart TD
Init(["Analytics mount"]) --> ImportData["Import performanceMetrics, workQualityData, aiRecommendations, peerBenchmarking, recentProjects"]
ImportData --> RenderCharts["Render AreaChart and Peer Benchmarking"]
RenderCharts --> RenderRecs["Render AI Recommendations"]
RenderRecs --> RenderTable["Render Recent Impact Summary"]
RenderTable --> Done(["Insights Ready"])
```

**Diagram sources**
- [Analytics.tsx](file://src/pages/Analytics.tsx#L45-L451)
- [mock.ts](file://src/data/mock.ts#L488-L558)

**Section sources**
- [Analytics.tsx](file://src/pages/Analytics.tsx#L1-L492)
- [mock.ts](file://src/data/mock.ts#L1-L559)

### Header and Layout: Navigation and Notifications
- Integrates with mock notifications to compute unread counts.
- Provides user menu and settings actions.

```mermaid
sequenceDiagram
participant Header as "Header"
participant State as "useState"
participant Data as "notifications"
Header->>State : setSearchQuery
Header->>Data : filter unread notifications
Header-->>Header : render bell with badge count
```

**Diagram sources**
- [Header.tsx](file://src/components/layout/Header.tsx#L31-L182)
- [mock.ts](file://src/data/mock.ts#L431-L459)

**Section sources**
- [Header.tsx](file://src/components/layout/Header.tsx#L1-L183)
- [Layout.tsx](file://src/components/layout/Layout.tsx#L1-L35)
- [mock.ts](file://src/data/mock.ts#L1-L559)

### Mobile Responsiveness and Cross-Platform Patterns
- Responsive breakpoints and layout adjustments are driven by the useIsMobile hook.
- Utility function cn merges Tailwind classes safely, preventing conflicts.

```mermaid
flowchart TD
Detect(["useIsMobile effect"]) --> MediaQuery["matchMedia('(max-width: 767px)')"]
MediaQuery --> SetState["setState(isMobile)"]
SetState --> Components["Components adapt layouts<br/>based on isMobile"]
Components --> Classes["cn(...) merges classes safely"]
```

**Diagram sources**
- [use-mobile.ts](file://src/hooks/use-mobile.ts#L1-L20)
- [utils.ts](file://src/lib/utils.ts#L1-L7)

**Section sources**
- [use-mobile.ts](file://src/hooks/use-mobile.ts#L1-L20)
- [utils.ts](file://src/lib/utils.ts#L1-L7)

## Dependency Analysis
External libraries and their roles:
- React and React Router: Routing and component model.
- Recharts: Data visualization for charts.
- Radix UI and Sonner: UI primitives and toast notifications.
- Tailwind and clsx/tailwind-merge: Styling and class composition.

```mermaid
graph TB
R["react + react-router-dom"] --> APP["App.tsx"]
UI["@radix-ui/* + lucide-react + sonner"] --> PAGES["Pages & UI Components"]
CHARTS["recharts"] --> PAGES
UTILS["clsx + tailwind-merge"] --> PAGES
THREE["@react-three/fiber + three + drei"] --> BG["WebGLBackground (used in layouts/home)"]
LIBS["package.json deps"] --> APP
```

**Diagram sources**
- [package.json](file://package.json#L12-L61)
- [App.tsx](file://src/App.tsx#L1-L45)

**Section sources**
- [package.json](file://package.json#L1-L84)
- [App.tsx](file://src/App.tsx#L1-L45)

## Performance Considerations
Current state:
- All data is static and in-memory; no caching or persistence is implemented.
- Pages compute derived data (filters, totals) on render; this is acceptable for small datasets but can degrade with scale.

Recommendations:
- Caching
  - In-memory cache with TTL for computed results (e.g., filtered lists, aggregated stats).
  - Persist frequently accessed filters and selections in localStorage.
- Persistence
  - Introduce a simple in-memory store or lightweight IndexedDB wrapper for offline edits.
  - For production, replace mock data with API clients and implement optimistic updates.
- Real-time updates
  - WebSocket or polling to refresh messages, notifications, and analytics.
  - Use a pub/sub pattern to broadcast updates to interested components.
- Rendering performance
  - Memoize expensive computations with useMemo/useCallback.
  - Virtualize long lists (e.g., messages, task lists).
  - Defer heavy chart rendering until tab visibility or container intersection.
- Network resilience
  - Implement retry/backoff for failed fetches.
  - Show cached data while refreshing in the background.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and remedies:
- Type errors after adding new fields
  - Extend the appropriate interface in the type system and update mock data accordingly.
- Unexpected UI state during navigation
  - Reset local state on route changes or unmount using cleanup effects.
- Incorrect derived data
  - Verify filter predicates and sorting logic in pages; ensure consistent date parsing.
- Mobile layout regressions
  - Confirm useIsMobile returns the expected value and that responsive props are applied conditionally.
- Class conflicts in Tailwind
  - Use the cn utility to merge classes deterministically.

**Section sources**
- [index.ts](file://src/types/index.ts#L1-L235)
- [mock.ts](file://src/data/mock.ts#L1-L559)
- [use-mobile.ts](file://src/hooks/use-mobile.ts#L1-L20)
- [utils.ts](file://src/lib/utils.ts#L1-L7)

## Conclusion
The Kimi Agent platform employs a clean separation between type-safe models, centralized mock data, and page-level state management. The current architecture is ideal for rapid prototyping and demonstration. To evolve toward production readiness, adopt caching, persistence, and real-time update strategies while preserving the existing type safety and component modularity.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Data Model Reference
- Users: Discriminated union with role-specific fields.
- Missions: Status and priority enums; optional client/freelancer.
- Tasks: Linked to missions; time tracking.
- Messages: Text/file/system types; attachments.
- Transactions: Income/expense categories; status.
- Contracts: Multi-party with milestone schedules.
- Analytics: Time series and performance metrics.
- Notifications: Typed categories with read state.

**Section sources**
- [index.ts](file://src/types/index.ts#L1-L235)

### Path Aliases and Build Configuration
- Path alias @/* resolves to src/.
- TypeScript references app and node configs.

**Section sources**
- [tsconfig.json](file://tsconfig.json#L1-L17)