# Dashboard & Analytics

<cite>
**Referenced Files in This Document**
- [Dashboard.tsx](file://src/pages/Dashboard.tsx)
- [Analytics.tsx](file://src/pages/Analytics.tsx)
- [mock.ts](file://src/data/mock.ts)
- [index.ts](file://src/types/index.ts)
- [chart.tsx](file://src/components/ui/chart.tsx)
- [card.tsx](file://src/components/ui/card.tsx)
- [button.tsx](file://src/components/ui/button.tsx)
- [badge.tsx](file://src/components/ui/badge.tsx)
- [progress.tsx](file://src/components/ui/progress.tsx)
- [App.tsx](file://src/App.tsx)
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
This document describes the Dashboard & Analytics feature module, focusing on the dual-role dashboard system that provides distinct perspectives for freelancers and companies. It explains real-time statistics cards, performance metrics visualization, earnings charts using Recharts, and upcoming deadlines system. It also covers role-based UI adaptation, data visualization components (area charts and pie charts), responsive grid layouts, implementation patterns for metric calculations, data formatting, and integration with the mock data layer.

## Project Structure
The Dashboard & Analytics feature is implemented as two primary pages:
- Dashboard page: Presents role-based summaries, statistics cards, earnings chart, performance score visualization, active missions, and upcoming deadlines.
- Analytics page: Provides detailed performance insights, time-series charts, AI recommendations, peer benchmarking, and recent impact summary.

Both pages rely on a shared mock data layer and common UI components.

```mermaid
graph TB
subgraph "Pages"
D["Dashboard.tsx"]
A["Analytics.tsx"]
end
subgraph "Data Layer"
M["mock.ts"]
T["types/index.ts"]
end
subgraph "UI Components"
C["card.tsx"]
B["button.tsx"]
BD["badge.tsx"]
P["progress.tsx"]
RC["chart.tsx"]
end
subgraph "Routing"
APP["App.tsx"]
end
APP --> D
APP --> A
D --> M
A --> M
D --> T
A --> T
D --> C
A --> C
D --> B
A --> B
D --> BD
A --> BD
D --> P
A --> P
D --> RC
A --> RC
```

**Diagram sources**
- [Dashboard.tsx](file://src/pages/Dashboard.tsx#L1-L454)
- [Analytics.tsx](file://src/pages/Analytics.tsx#L1-L492)
- [mock.ts](file://src/data/mock.ts#L1-L559)
- [index.ts](file://src/types/index.ts#L1-L235)
- [chart.tsx](file://src/components/ui/chart.tsx#L1-L358)
- [card.tsx](file://src/components/ui/card.tsx#L1-L93)
- [button.tsx](file://src/components/ui/button.tsx#L1-L63)
- [badge.tsx](file://src/components/ui/badge.tsx#L1-L47)
- [progress.tsx](file://src/components/ui/progress.tsx#L1-L30)
- [App.tsx](file://src/App.tsx#L1-L45)

**Section sources**
- [Dashboard.tsx](file://src/pages/Dashboard.tsx#L1-L454)
- [Analytics.tsx](file://src/pages/Analytics.tsx#L1-L492)
- [mock.ts](file://src/data/mock.ts#L1-L559)
- [index.ts](file://src/types/index.ts#L1-L235)
- [chart.tsx](file://src/components/ui/chart.tsx#L1-L358)
- [card.tsx](file://src/components/ui/card.tsx#L1-L93)
- [button.tsx](file://src/components/ui/button.tsx#L1-L63)
- [badge.tsx](file://src/components/ui/badge.tsx#L1-L47)
- [progress.tsx](file://src/components/ui/progress.tsx#L1-L30)
- [App.tsx](file://src/App.tsx#L1-L45)

## Core Components
- Role-based dashboard switching: A toggle allows switching between freelancer and company views, dynamically selecting the appropriate user profile and metrics.
- Statistics cards: Role-specific KPI cards (e.g., total earnings, active missions, job success, response rate for freelancers; total hired, active budget, pending invoices, open positions for companies).
- Earnings chart: Area chart visualizing earnings over time using Recharts.
- Performance score: Pie chart displaying performance metrics across categories with an overall score.
- Active missions: List of ongoing missions with progress indicators and priority badges.
- Upcoming deadlines: Deadline cards with countdown and urgency badges.
- Analytics page: Detailed performance insights, time-series charts, AI recommendations, peer benchmarking, and recent projects summary.

**Section sources**
- [Dashboard.tsx](file://src/pages/Dashboard.tsx#L45-L420)
- [Analytics.tsx](file://src/pages/Analytics.tsx#L45-L451)
- [mock.ts](file://src/data/mock.ts#L17-L118)
- [index.ts](file://src/types/index.ts#L49-L64)

## Architecture Overview
The Dashboard and Analytics pages share a common data model and UI primitives. The mock data layer supplies typed data for users, missions, earnings, performance metrics, and analytics datasets. Recharts is used for visualizations, while Radix UI components provide interactive elements.

```mermaid
sequenceDiagram
participant U as "User"
participant R as "Router(App.tsx)"
participant D as "Dashboard Page(Dashboard.tsx)"
participant A as "Analytics Page(Analytics.tsx)"
participant M as "Mock Data(mock.ts)"
participant T as "Types(index.ts)"
U->>R : Navigate to "/dashboard" or "/analytics"
R->>D : Render Dashboard
R->>A : Render Analytics
D->>M : Import currentUser, companyUser, missions, earningsData
A->>M : Import performanceMetrics, workQualityData, aiRecommendations, recentProjects, peerBenchmarking
D->>T : Use types for FreelancerStats, CompanyStats, Mission
A->>T : Use types for PerformanceMetrics, TimeSeriesData, AIRecommendation
```

**Diagram sources**
- [App.tsx](file://src/App.tsx#L17-L42)
- [Dashboard.tsx](file://src/pages/Dashboard.tsx#L30-L31)
- [Analytics.tsx](file://src/pages/Analytics.tsx#L29-L35)
- [mock.ts](file://src/data/mock.ts#L1-L559)
- [index.ts](file://src/types/index.ts#L1-L235)

## Detailed Component Analysis

### Dashboard Page
The Dashboard page implements a dual-role experience:
- Role toggle switches between freelancer and company views.
- Stats grid displays role-specific metrics.
- Earnings chart shows time-series data.
- Performance score pie chart visualizes composite metrics.
- Active missions list and upcoming deadlines cards.

```mermaid
flowchart TD
Start(["Render Dashboard"]) --> Toggle["Toggle Role<br/>freelancer/company"]
Toggle --> SelectUser["Select user profile"]
SelectUser --> FilterMissions["Filter active missions"]
FilterMissions --> StatsGrid["Render stats grid<br/>role-specific cards"]
StatsGrid --> EarningsChart["Render area chart<br/>earnings over time"]
EarningsChart --> PerfScore["Render pie chart<br/>performance metrics"]
PerfScore --> ActiveMissions["Render active missions<br/>with progress bars"]
ActiveMissions --> UpcomingDeadlines["Render upcoming deadlines<br/>countdown badges"]
UpcomingDeadlines --> End(["Done"])
```

**Diagram sources**
- [Dashboard.tsx](file://src/pages/Dashboard.tsx#L45-L420)

Key implementation patterns:
- Role-based rendering: Uses a state variable to switch between currentUser and companyUser and conditionally renders stats and chart titles.
- Data filtering: Filters missions by status and slices top items for upcoming deadlines.
- Metric formatting: Formats currency and percentages for display.
- Real-time updates: The demo includes a role toggle; in production, this would be replaced by state updates from a data source.

**Section sources**
- [Dashboard.tsx](file://src/pages/Dashboard.tsx#L45-L420)
- [mock.ts](file://src/data/mock.ts#L17-L118)
- [index.ts](file://src/types/index.ts#L49-L64)

### Analytics Page
The Analytics page focuses on performance insights:
- Key metrics cards with trends and subtitles.
- Time range selector for data periods.
- Work quality score area chart.
- AI recommendations panel.
- Reliability index circular progress visualization.
- Response time metrics.
- Peer benchmarking comparisons.
- Recent impact summary table.

```mermaid
flowchart TD
StartA(["Render Analytics"]) --> Metrics["Render key metrics cards"]
Metrics --> TimeRange["Time range selector"]
TimeRange --> QualityChart["Render area chart<br/>work quality score"]
QualityChart --> AIRec["Render AI recommendations"]
AIRec --> Reliability["Render reliability index<br/>circular progress"]
Reliability --> ResponseTime["Render response time metrics"]
ResponseTime --> Peer["Render peer benchmarking"]
Peer --> Recent["Render recent impact summary table"]
Recent --> EndA(["Done"])
```

**Diagram sources**
- [Analytics.tsx](file://src/pages/Analytics.tsx#L45-L451)

Key implementation patterns:
- Time-series visualization: Uses Recharts AreaChart with gradient fills and tooltips.
- Circular progress: SVG-based circular progress for reliability index.
- Peer benchmarking: Horizontal bars with percentile badges.
- Table formatting: Styled table with colored badges and star ratings.

**Section sources**
- [Analytics.tsx](file://src/pages/Analytics.tsx#L45-L451)
- [mock.ts](file://src/data/mock.ts#L488-L559)
- [index.ts](file://src/types/index.ts#L150-L172)

### Data Model and Mock Layer
The mock data layer defines typed structures for users, missions, earnings, performance metrics, and analytics datasets. It provides realistic sample data for both freelancer and company roles, enabling comprehensive visualization and interaction.

```mermaid
erDiagram
FREELANCER {
string id PK
string name
string email
string avatar
string role
string title
number hourlyRate
string availability
}
COMPANY {
string id PK
string name
string email
string avatar
string role
string companyName
string industry
string size
string website
}
MISSION {
string id PK
string title
string description
string status
string priority
number budget_min
number budget_max
string currency
string deadline
number progress
string createdAt
string updatedAt
}
TIME_SERIES_DATA {
string date
number value
}
PERFORMANCE_METRICS {
number workQualityScore
number reliabilityIndex
number responseTime
number clientRetention
number marketRelevance
number proposalAcceptance
}
FREELANCER ||--o{ MISSION : "works on"
COMPANY ||--o{ MISSION : "posts"
```

**Diagram sources**
- [mock.ts](file://src/data/mock.ts#L17-L190)
- [index.ts](file://src/types/index.ts#L13-L87)

**Section sources**
- [mock.ts](file://src/data/mock.ts#L1-L559)
- [index.ts](file://src/types/index.ts#L1-L235)

### UI Components and Visualization Libraries
- Card, Button, Badge, Progress: Shared UI primitives used across both pages for consistent layout and interactions.
- Recharts integration: Dashboard uses AreaChart and PieChart; Analytics uses AreaChart and custom SVG for circular progress.
- Responsive containers: Both pages use ResponsiveContainer to adapt charts to grid layouts.

```mermaid
classDiagram
class Dashboard {
+toggleRole()
+renderStatsGrid()
+renderEarningsChart()
+renderPerformanceScore()
+renderActiveMissions()
+renderUpcomingDeadlines()
}
class Analytics {
+selectTimeRange()
+renderKeyMetricsCards()
+renderWorkQualityChart()
+renderAIRecommendations()
+renderReliabilityIndex()
+renderResponseTime()
+renderPeerBenchmarking()
+renderRecentImpactSummary()
}
class MockData {
+currentUser
+companyUser
+missions
+earningsData
+performanceMetrics
+workQualityData
+aiRecommendations
+peerBenchmarking
+recentProjects
}
Dashboard --> MockData : "consumes"
Analytics --> MockData : "consumes"
```

**Diagram sources**
- [Dashboard.tsx](file://src/pages/Dashboard.tsx#L45-L420)
- [Analytics.tsx](file://src/pages/Analytics.tsx#L45-L451)
- [mock.ts](file://src/data/mock.ts#L17-L559)

**Section sources**
- [card.tsx](file://src/components/ui/card.tsx#L1-L93)
- [button.tsx](file://src/components/ui/button.tsx#L1-L63)
- [badge.tsx](file://src/components/ui/badge.tsx#L1-L47)
- [progress.tsx](file://src/components/ui/progress.tsx#L1-L30)
- [chart.tsx](file://src/components/ui/chart.tsx#L1-L358)

## Dependency Analysis
- Pages depend on the mock data layer for runtime data.
- Pages depend on shared UI components for consistent styling and behavior.
- Recharts is used for data visualization in both pages.
- Routing integrates pages under a protected layout.

```mermaid
graph LR
D["Dashboard.tsx"] --> M["mock.ts"]
A["Analytics.tsx"] --> M
D --> C["card.tsx"]
A --> C
D --> B["button.tsx"]
A --> B
D --> BD["badge.tsx"]
A --> BD
D --> P["progress.tsx"]
A --> P
D --> RC["chart.tsx"]
A --> RC
APP["App.tsx"] --> D
APP --> A
```

**Diagram sources**
- [Dashboard.tsx](file://src/pages/Dashboard.tsx#L1-L454)
- [Analytics.tsx](file://src/pages/Analytics.tsx#L1-L492)
- [mock.ts](file://src/data/mock.ts#L1-L559)
- [card.tsx](file://src/components/ui/card.tsx#L1-L93)
- [button.tsx](file://src/components/ui/button.tsx#L1-L63)
- [badge.tsx](file://src/components/ui/badge.tsx#L1-L47)
- [progress.tsx](file://src/components/ui/progress.tsx#L1-L30)
- [chart.tsx](file://src/components/ui/chart.tsx#L1-L358)
- [App.tsx](file://src/App.tsx#L1-L45)

**Section sources**
- [Dashboard.tsx](file://src/pages/Dashboard.tsx#L1-L454)
- [Analytics.tsx](file://src/pages/Analytics.tsx#L1-L492)
- [mock.ts](file://src/data/mock.ts#L1-L559)
- [App.tsx](file://src/App.tsx#L1-L45)

## Performance Considerations
- Recharts rendering: Area and Pie charts are efficient for small to medium datasets; consider virtualization for large datasets.
- Responsive containers: Ensure charts resize smoothly on window changes.
- Data filtering: Filtering missions is O(n); cache filtered lists if re-render frequency increases.
- Currency and percentage formatting: Use locale-aware formatting for international users.
- SVG vs Canvas: For heavy visualizations, consider trade-offs between SVG and canvas-based libraries.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Missing mock data: Verify imports and ensure mock data exports are correctly typed.
- Chart rendering errors: Confirm data shapes match expected props for Recharts components.
- Type mismatches: Ensure types align with mock data structures.
- Layout responsiveness: Adjust grid breakpoints and container heights for optimal display.

**Section sources**
- [mock.ts](file://src/data/mock.ts#L1-L559)
- [index.ts](file://src/types/index.ts#L1-L235)
- [chart.tsx](file://src/components/ui/chart.tsx#L1-L358)

## Conclusion
The Dashboard & Analytics feature module delivers a robust, role-based experience with rich visualizations and actionable insights. The dual-role dashboard adapts seamlessly to freelancer and company contexts, while the Analytics page provides in-depth performance analysis. The modular design, strong typing, and reusable UI components enable maintainability and scalability. Future enhancements could include live data synchronization, advanced filtering, and export capabilities.