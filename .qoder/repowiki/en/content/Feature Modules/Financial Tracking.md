# Financial Tracking

<cite>
**Referenced Files in This Document**
- [App.tsx](file://src/App.tsx)
- [Layout.tsx](file://src/components/layout/Layout.tsx)
- [Sidebar.tsx](file://src/components/layout/Sidebar.tsx)
- [Dashboard.tsx](file://src/pages/Dashboard.tsx)
- [Payments.tsx](file://src/pages/Payments.tsx)
- [Missions.tsx](file://src/pages/Missions.tsx)
- [Contracts.tsx](file://src/pages/Contracts.tsx)
- [Analytics.tsx](file://src/pages/Analytics.tsx)
- [mock.ts](file://src/data/mock.ts)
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

## Introduction
This document describes the Financial Tracking system that powers payment processing, milestone management, and budget tracking within the application. It covers the payment workflow, milestone-based billing, invoice generation, transaction history management, financial data models, currency handling, payment status tracking, integration with external payment processors, wallet management, and financial reporting capabilities. Implementation patterns for payment validation, milestone fulfillment tracking, and financial analytics are explained, along with role-based financial views for freelancers and companies, and the mock data architecture supporting financial operations.

## Project Structure
The Financial Tracking system is organized around four primary pages and shared data models:
- Payment Dashboard: displays wallet balances, pending milestones, withdrawals, and transaction history
- Mission Management: tracks project progress and associated budgets
- Contracts: manages milestone-based agreements and payment terms
- Analytics: provides financial insights and performance metrics
- Shared Mock Data: provides realistic financial datasets for development and demonstration
- Type Definitions: define the core financial data models used across components

```mermaid
graph TB
subgraph "Navigation"
Sidebar["Sidebar.tsx"]
Layout["Layout.tsx"]
App["App.tsx"]
end
subgraph "Financial Views"
Dashboard["Dashboard.tsx"]
Payments["Payments.tsx"]
Missions["Missions.tsx"]
Contracts["Contracts.tsx"]
Analytics["Analytics.tsx"]
end
subgraph "Data Layer"
Mock["mock.ts"]
Types["types/index.ts"]
end
App --> Layout
Layout --> Sidebar
Sidebar --> Dashboard
Sidebar --> Payments
Sidebar --> Missions
Sidebar --> Contracts
Sidebar --> Analytics
Payments --> Mock
Missions --> Mock
Contracts --> Mock
Analytics --> Mock
Payments --> Types
Missions --> Types
Contracts --> Types
Analytics --> Types
```

**Diagram sources**
- [App.tsx](file://src/App.tsx#L17-L42)
- [Layout.tsx](file://src/components/layout/Layout.tsx#L10-L23)
- [Sidebar.tsx](file://src/components/layout/Sidebar.tsx#L47-L50)
- [Payments.tsx](file://src/pages/Payments.tsx#L54-L328)
- [Missions.tsx](file://src/pages/Missions.tsx#L39-L131)
- [Contracts.tsx](file://src/pages/Contracts.tsx#L38-L134)
- [Analytics.tsx](file://src/pages/Analytics.tsx#L45-L451)
- [mock.ts](file://src/data/mock.ts#L1-L559)
- [index.ts](file://src/types/index.ts#L1-L235)

**Section sources**
- [App.tsx](file://src/App.tsx#L17-L42)
- [Layout.tsx](file://src/components/layout/Layout.tsx#L10-L23)
- [Sidebar.tsx](file://src/components/layout/Sidebar.tsx#L47-L50)

## Core Components
The Financial Tracking system comprises the following core components:

- Payment Dashboard (Payments): Displays wallet statistics, recent transactions, and provides actions for adding funds and withdrawing money. It integrates with mock transaction data and wallet state.
- Mission Management (Missions): Visualizes mission progress, deadlines, and associated budgets. Supports filtering and detailed mission views with task lists.
- Contracts (Contracts): Manages milestone-based contracts, displaying progress, statuses, and payment terms. Provides modal details for contract terms and milestone tracking.
- Analytics (Analytics): Presents financial insights, charts, and performance metrics derived from mock data.
- Mock Data (mock.ts): Supplies realistic financial datasets including transactions, wallet state, contracts, missions, and analytics data.
- Type Definitions (types/index.ts): Defines the financial data models used across components, including Transaction, Wallet, Contract, Milestone, and related entities.

**Section sources**
- [Payments.tsx](file://src/pages/Payments.tsx#L54-L328)
- [Missions.tsx](file://src/pages/Missions.tsx#L39-L131)
- [Contracts.tsx](file://src/pages/Contracts.tsx#L38-L134)
- [Analytics.tsx](file://src/pages/Analytics.tsx#L45-L451)
- [mock.ts](file://src/data/mock.ts#L1-L559)
- [index.ts](file://src/types/index.ts#L130-L235)

## Architecture Overview
The Financial Tracking system follows a component-driven architecture with a clear separation of concerns:
- Presentation Layer: Pages render financial data and handle user interactions
- Data Layer: Mock data provides realistic datasets for development and demonstration
- Type System: Strongly typed models ensure consistency across components
- Routing and Navigation: Centralized routing and sidebar navigation connect users to financial features

```mermaid
sequenceDiagram
participant User as "User"
participant Sidebar as "Sidebar.tsx"
participant Router as "App.tsx"
participant Page as "Payments.tsx"
participant Mock as "mock.ts"
participant Types as "types/index.ts"
User->>Sidebar : Click "Payments"
Sidebar->>Router : Navigate to "/payments"
Router->>Page : Render Payments page
Page->>Mock : Load transactions and wallet
Page->>Types : Use Transaction and Wallet types
Page-->>User : Display wallet stats and transactions
```

**Diagram sources**
- [Sidebar.tsx](file://src/components/layout/Sidebar.tsx#L47-L50)
- [App.tsx](file://src/App.tsx#L27-L37)
- [Payments.tsx](file://src/pages/Payments.tsx#L54-L328)
- [mock.ts](file://src/data/mock.ts#L323-L381)
- [index.ts](file://src/types/index.ts#L130-L148)

## Detailed Component Analysis

### Payment Dashboard (Payments)
The Payment Dashboard centralizes financial visibility and controls:
- Wallet Statistics: Shows current balance, pending milestones, and total withdrawn amounts
- Transaction History: Lists recent transactions with search, filtering, and export capabilities
- Payment Controls: Provides dialogs for adding funds and initiating withdrawals
- Security Indicators: Displays encryption and security assurances

```mermaid
flowchart TD
Start(["Load Payments"]) --> FetchData["Fetch transactions and wallet from mock"]
FetchData --> RenderStats["Render wallet statistics cards"]
RenderStats --> RenderTable["Render transaction table"]
RenderTable --> Search["Apply search filters"]
Search --> Paginate["Pagination controls"]
Paginate --> End(["Ready"])
```

**Diagram sources**
- [Payments.tsx](file://src/pages/Payments.tsx#L54-L328)
- [mock.ts](file://src/data/mock.ts#L323-L381)

**Section sources**
- [Payments.tsx](file://src/pages/Payments.tsx#L54-L328)
- [mock.ts](file://src/data/mock.ts#L323-L381)
- [index.ts](file://src/types/index.ts#L130-L148)

### Mission Management (Missions)
Mission Management provides project oversight with financial context:
- Kanban-style boards: Visualizes missions across statuses (open, in_progress, in_review, completed)
- Mission Details: Modal view with budget, deadline, required skills, and task lists
- Filtering and Search: Allows quick discovery of missions by title or description
- Progress Tracking: Shows completion percentage and progress bars

```mermaid
sequenceDiagram
participant User as "User"
participant Missions as "Missions.tsx"
participant Mock as "mock.ts"
participant Types as "types/index.ts"
User->>Missions : Open Missions page
Missions->>Mock : Load missions and tasks
Missions->>Types : Use Mission and Task types
Missions-->>User : Display Kanban board and details
```

**Diagram sources**
- [Missions.tsx](file://src/pages/Missions.tsx#L39-L131)
- [mock.ts](file://src/data/mock.ts#L120-L233)
- [index.ts](file://src/types/index.ts#L66-L100)

**Section sources**
- [Missions.tsx](file://src/pages/Missions.tsx#L39-L131)
- [mock.ts](file://src/data/mock.ts#L120-L233)
- [index.ts](file://src/types/index.ts#L66-L100)

### Contracts (Contracts)
Contracts manages milestone-based agreements and payment terms:
- Contract List: Displays contracts with status, parties, and milestone progress
- Contract Details: Modal view showing contract terms, milestones, and actions
- Status Tracking: Visual indicators for contract and milestone statuses
- Actions: Preview, download, and sign options depending on contract state

```mermaid
classDiagram
class Contract {
+string id
+string title
+Company client
+Freelancer freelancer
+ContractTerms terms
+string status
+string createdAt
+string signedAt
+string clientSignedAt
+string freelancerSignedAt
}
class ContractTerms {
+string startDate
+string endDate
+string paymentTerms
+Milestone[] milestones
+string[] deliverables
+string[] additionalClauses
}
class Milestone {
+string id
+string title
+string description
+number amount
+string dueDate
+string status
}
Contract --> ContractTerms : "has"
ContractTerms --> Milestone : "contains"
```

**Diagram sources**
- [Contracts.tsx](file://src/pages/Contracts.tsx#L38-L134)
- [index.ts](file://src/types/index.ts#L174-L205)

**Section sources**
- [Contracts.tsx](file://src/pages/Contracts.tsx#L38-L134)
- [index.ts](file://src/types/index.ts#L174-L205)

### Analytics (Analytics)
Analytics provides financial insights and performance metrics:
- Key Metrics: Total earnings, profile visibility, success rate, and active bids
- Charts: Work quality score over time and peer benchmarking comparisons
- Performance Metrics: Reliability index, response time, and peer comparisons
- Recent Impact Summary: Project impact summaries with quality and reliability indicators

```mermaid
flowchart TD
Start(["Load Analytics"]) --> FetchMetrics["Fetch performance metrics and data"]
FetchMetrics --> RenderCharts["Render charts and metrics"]
RenderCharts --> PeerBenchmark["Display peer benchmarking"]
PeerBenchmark --> ImpactSummary["Show recent impact summary"]
ImpactSummary --> End(["Ready"])
```

**Diagram sources**
- [Analytics.tsx](file://src/pages/Analytics.tsx#L45-L451)
- [mock.ts](file://src/data/mock.ts#L488-L558)

**Section sources**
- [Analytics.tsx](file://src/pages/Analytics.tsx#L45-L451)
- [mock.ts](file://src/data/mock.ts#L488-L558)

### Financial Data Models
The system defines robust financial data models:

```mermaid
classDiagram
class Transaction {
+string id
+string type
+number amount
+string currency
+string status
+string description
+string project
+string date
+string paymentMethod
}
class Wallet {
+number balance
+string currency
+number pendingMilestones
+number totalWithdrawn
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
+Company client
+Freelancer freelancer
+number progress
+string createdAt
+string updatedAt
}
class Budget {
+number min
+number max
+string currency
}
class Company {
+string id
+string name
+string email
+string avatar
+string role
+string companyName
+string industry
+string size
+string website
+boolean verified
+CompanyStats stats
}
class Freelancer {
+string id
+string name
+string email
+string avatar
+string role
+string title
+number hourlyRate
+Skill[] skills
+Project[] portfolio
+FreelancerStats stats
+string availability
}
class FreelancerStats {
+number jobSuccess
+number totalEarnings
+number totalProjects
+number hourlyRate
+number responseRate
+number clientSatisfaction
+number onTimeDelivery
}
class CompanyStats {
+number totalHired
+number activeBudget
+number pendingInvoices
+number openPositions
}
Transaction --> Wallet : "tracked in"
Mission --> Company : "client"
Mission --> Freelancer : "freelancer"
Mission --> Budget : "has"
Company --> CompanyStats : "has"
Freelancer --> FreelancerStats : "has"
```

**Diagram sources**
- [index.ts](file://src/types/index.ts#L130-L235)

**Section sources**
- [index.ts](file://src/types/index.ts#L130-L235)

## Dependency Analysis
The Financial Tracking system exhibits clear, layered dependencies:
- Pages depend on mock data and type definitions
- Sidebar and routing connect users to financial features
- Components share common UI primitives and icons
- Mock data provides realistic datasets for all financial views

```mermaid
graph TB
Payments["Payments.tsx"] --> Mock["mock.ts"]
Payments --> Types["types/index.ts"]
Missions["Missions.tsx"] --> Mock
Missions --> Types
Contracts["Contracts.tsx"] --> Mock
Contracts --> Types
Analytics["Analytics.tsx"] --> Mock
Analytics --> Types
Sidebar["Sidebar.tsx"] --> Payments
Sidebar --> Missions
Sidebar --> Contracts
Sidebar --> Analytics
Layout["Layout.tsx"] --> Sidebar
App["App.tsx"] --> Layout
```

**Diagram sources**
- [Payments.tsx](file://src/pages/Payments.tsx#L54-L328)
- [Missions.tsx](file://src/pages/Missions.tsx#L39-L131)
- [Contracts.tsx](file://src/pages/Contracts.tsx#L38-L134)
- [Analytics.tsx](file://src/pages/Analytics.tsx#L45-L451)
- [Sidebar.tsx](file://src/components/layout/Sidebar.tsx#L47-L50)
- [Layout.tsx](file://src/components/layout/Layout.tsx#L10-L23)
- [App.tsx](file://src/App.tsx#L17-L42)
- [mock.ts](file://src/data/mock.ts#L1-L559)
- [index.ts](file://src/types/index.ts#L1-L235)

**Section sources**
- [Payments.tsx](file://src/pages/Payments.tsx#L54-L328)
- [Missions.tsx](file://src/pages/Missions.tsx#L39-L131)
- [Contracts.tsx](file://src/pages/Contracts.tsx#L38-L134)
- [Analytics.tsx](file://src/pages/Analytics.tsx#L45-L451)
- [Sidebar.tsx](file://src/components/layout/Sidebar.tsx#L47-L50)
- [Layout.tsx](file://src/components/layout/Layout.tsx#L10-L23)
- [App.tsx](file://src/App.tsx#L17-L42)
- [mock.ts](file://src/data/mock.ts#L1-L559)
- [index.ts](file://src/types/index.ts#L1-L235)

## Performance Considerations
- Mock Data Efficiency: Using local mock data avoids network latency during development and enables deterministic testing
- Component Rendering: Pages leverage lightweight rendering patterns with minimal re-renders through controlled state updates
- Chart Performance: Recharts components are efficient for small to medium datasets typical in mock scenarios
- Pagination: Transaction lists include pagination to limit DOM rendering and improve responsiveness

## Troubleshooting Guide
Common issues and resolutions:
- Missing Financial Data: Ensure mock data is imported and accessible to components
- Currency Display: Verify currency fields are consistently formatted across components
- Status Tracking: Confirm status enums match between models and UI badges
- Navigation Issues: Check sidebar navigation items and route configurations
- Contract Details: Validate milestone status transitions and contract term calculations

**Section sources**
- [mock.ts](file://src/data/mock.ts#L323-L459)
- [index.ts](file://src/types/index.ts#L130-L235)
- [Sidebar.tsx](file://src/components/layout/Sidebar.tsx#L47-L50)
- [Contracts.tsx](file://src/pages/Contracts.tsx#L291-L341)

## Conclusion
The Financial Tracking system provides a comprehensive foundation for payment processing, milestone management, and budget tracking. Its modular architecture, strong typing, and mock data support enable rapid development and iteration while maintaining clear separation of concerns. The system supports both freelancer and company perspectives, with dedicated views for payments, missions, contracts, and analytics. Future enhancements could include real-time data synchronization, external payment processor integrations, and expanded financial reporting capabilities.