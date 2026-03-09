# Feature Modules

<cite>
**Referenced Files in This Document**
- [App.tsx](file://src/App.tsx)
- [Layout.tsx](file://src/components/layout/Layout.tsx)
- [Sidebar.tsx](file://src/components/layout/Sidebar.tsx)
- [Header.tsx](file://src/components/layout/Header.tsx)
- [Dashboard.tsx](file://src/pages/Dashboard.tsx)
- [Profile.tsx](file://src/pages/Profile.tsx)
- [Missions.tsx](file://src/pages/Missions.tsx)
- [Messages.tsx](file://src/pages/Messages.tsx)
- [Payments.tsx](file://src/pages/Payments.tsx)
- [Analytics.tsx](file://src/pages/Analytics.tsx)
- [Contracts.tsx](file://src/pages/Contracts.tsx)
- [Home.tsx](file://src/pages/Home.tsx)
- [index.ts](file://src/types/index.ts)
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
This document describes the feature modules that implement the core functionality of Kimi Agent. It focuses on:
- Mission management
- Financial tracking
- Communication hub
- Analytics dashboard
- Contract management
- User profile systems

It explains implementation patterns, data models, role-based differences between freelancer and company perspectives, feature interdependencies, state management patterns, and real-time data synchronization. Usage examples and configuration options are included for each feature module.

## Project Structure
The application is a React single-page app with route-based feature modules and a shared layout. The router mounts protected routes under a layout that renders a sidebar and header. Mock data is centralized for UI demonstration.

```mermaid
graph TB
subgraph "Routing"
R["Routes in App.tsx"]
end
subgraph "Layout"
L["Layout.tsx"]
S["Sidebar.tsx"]
H["Header.tsx"]
end
subgraph "Features"
D["Dashboard.tsx"]
P["Profile.tsx"]
M["Missions.tsx"]
MSG["Messages.tsx"]
PY["Payments.tsx"]
A["Analytics.tsx"]
C["Contracts.tsx"]
end
R --> L
L --> S
L --> H
L --> D
L --> P
L --> M
L --> MSG
L --> PY
L --> A
L --> C
```

**Diagram sources**
- [App.tsx](file://src/App.tsx#L17-L42)
- [Layout.tsx](file://src/components/layout/Layout.tsx#L10-L23)
- [Sidebar.tsx](file://src/components/layout/Sidebar.tsx#L47-L50)
- [Header.tsx](file://src/components/layout/Header.tsx#L31-L34)

**Section sources**
- [App.tsx](file://src/App.tsx#L17-L42)
- [Layout.tsx](file://src/components/layout/Layout.tsx#L10-L23)
- [Sidebar.tsx](file://src/components/layout/Sidebar.tsx#L47-L50)
- [Header.tsx](file://src/components/layout/Header.tsx#L31-L34)

## Core Components
- Data models define typed structures for users, missions, tasks, messages, contracts, transactions, and analytics.
- Mock data provides realistic datasets for UI demonstrations across all features.
- Shared layout components provide role-aware navigation and unified header behavior.

Key model highlights:
- User roles: freelancer and company with distinct stats and capabilities.
- Mission lifecycle and task management.
- Messaging with conversations and attachments.
- Financial tracking with wallet and transaction history.
- Contract lifecycle with milestones and signatures.
- Analytics with charts and performance metrics.

**Section sources**
- [index.ts](file://src/types/index.ts#L1-L235)
- [mock.ts](file://src/data/mock.ts#L1-L559)

## Architecture Overview
The system follows a route-driven SPA architecture:
- Router defines public and protected routes.
- Protected routes render within a layout that injects sidebar and header.
- Feature pages consume mock data and expose interactive UIs.
- Role selection toggles views between freelancer and company perspectives.

```mermaid
sequenceDiagram
participant U as "User"
participant R as "Router(App.tsx)"
participant L as "Layout(Layout.tsx)"
participant S as "Sidebar(Sidebar.tsx)"
participant H as "Header(Header.tsx)"
participant F as "Feature Page"
U->>R : Navigate to "/missions"
R->>L : Render layout with userRole="freelancer"
L->>S : Render navigation items (role-aware)
L->>H : Render header with notifications
L->>F : Render Missions page
F-->>U : Interactive UI with mock data
```

**Diagram sources**
- [App.tsx](file://src/App.tsx#L26-L37)
- [Layout.tsx](file://src/components/layout/Layout.tsx#L10-L23)
- [Sidebar.tsx](file://src/components/layout/Sidebar.tsx#L47-L50)
- [Header.tsx](file://src/components/layout/Header.tsx#L31-L34)
- [Missions.tsx](file://src/pages/Missions.tsx#L39-L131)

**Section sources**
- [App.tsx](file://src/App.tsx#L26-L37)
- [Layout.tsx](file://src/components/layout/Layout.tsx#L10-L23)
- [Sidebar.tsx](file://src/components/layout/Sidebar.tsx#L47-L50)
- [Header.tsx](file://src/components/layout/Header.tsx#L31-L34)

## Detailed Component Analysis

### Mission Management System
Implements mission lifecycle tracking with a Kanban-style board, filtering, search, and modal details. Tasks are associated with missions and displayed inside the mission modal.

Key implementation patterns:
- Local state for search, filtering, and selected mission.
- Column-based rendering for status buckets.
- Priority badges and progress indicators.
- Mission details modal with embedded task list and actions.

```mermaid
flowchart TD
Start(["Render Missions"]) --> State["Initialize search and selected mission state"]
State --> Filter["Filter missions by search query"]
Filter --> Columns["Group by status columns"]
Columns --> Cards["Render mission cards with priority and metadata"]
Cards --> Click{"User clicks card?"}
Click --> |Yes| OpenModal["Open mission details modal"]
Click --> |No| Wait["Wait for interaction"]
OpenModal --> Tasks["Load tasks for selected mission"]
Tasks --> Actions["Provide edit/add task actions"]
Actions --> End(["Done"])
```

**Diagram sources**
- [Missions.tsx](file://src/pages/Missions.tsx#L39-L131)
- [Missions.tsx](file://src/pages/Missions.tsx#L217-L364)
- [mock.ts](file://src/data/mock.ts#L120-L190)
- [mock.ts](file://src/data/mock.ts#L192-L233)

Role-based differences:
- Freelancer perspective: sees assigned missions, progress, deadlines, and client details.
- Company perspective: would see posted missions and candidate interactions (navigation differs in sidebar).

**Section sources**
- [Missions.tsx](file://src/pages/Missions.tsx#L39-L131)
- [Missions.tsx](file://src/pages/Missions.tsx#L133-L215)
- [Missions.tsx](file://src/pages/Missions.tsx#L217-L364)
- [mock.ts](file://src/data/mock.ts#L120-L190)
- [mock.ts](file://src/data/mock.ts#L192-L233)
- [Sidebar.tsx](file://src/components/layout/Sidebar.tsx#L26-L45)

### Financial Tracking (Payments)
Provides a payment dashboard with wallet summary, recent transactions, and controls for adding funds and withdrawing. Includes live updates indicator and export functionality.

Key implementation patterns:
- Local state for search within transactions.
- Wallet summary cards with trends.
- Transaction table with icons, amounts, and status badges.
- Dialog-based fund addition flow.

```mermaid
sequenceDiagram
participant U as "User"
participant P as "Payments Page"
participant T as "Transactions Table"
participant D as "Add Funds Dialog"
U->>P : Open Payments
P->>P : Compute wallet stats
P->>T : Render transactions with filters
U->>D : Open "Add Deposit"
D-->>U : Collect amount and method
U->>D : Submit payment
D-->>P : Close dialog and refresh
P->>T : Re-render updated transactions
```

**Diagram sources**
- [Payments.tsx](file://src/pages/Payments.tsx#L54-L329)
- [mock.ts](file://src/data/mock.ts#L376-L381)
- [mock.ts](file://src/data/mock.ts#L323-L374)

Role-based differences:
- Freelancer perspective: focuses on income, pending milestones, and withdrawals.
- Company perspective: would emphasize budget and invoice tracking (navigation differs in sidebar).

**Section sources**
- [Payments.tsx](file://src/pages/Payments.tsx#L54-L329)
- [mock.ts](file://src/data/mock.ts#L376-L381)
- [mock.ts](file://src/data/mock.ts#L323-L374)
- [Sidebar.tsx](file://src/components/layout/Sidebar.tsx#L37-L45)

### Communication Hub (Messages)
Implements a chat interface with conversation list, message threads, typing indicators, and file attachments. Supports online presence and unread counts.

Key implementation patterns:
- Local state for selected conversation, message input, and messages array.
- Auto-scroll to bottom on new messages.
- Message composition with text and file attachments.
- Conversation list with participant avatars and last message previews.

```mermaid
sequenceDiagram
participant U as "User"
participant MS as "Messages Page"
participant CL as "Conversations List"
participant CA as "Chat Area"
U->>MS : Open Messages
MS->>CL : Load conversations
U->>CL : Select conversation
CL-->>MS : Set selected conversation
MS->>CA : Render messages for selected conversation
U->>CA : Type and send message
CA->>MS : Append new message to state
MS->>CA : Scroll to bottom
CA-->>U : Display sent message with timestamp/read status
```

**Diagram sources**
- [Messages.tsx](file://src/pages/Messages.tsx#L24-L317)
- [mock.ts](file://src/data/mock.ts#L235-L281)
- [mock.ts](file://src/data/mock.ts#L283-L321)

**Section sources**
- [Messages.tsx](file://src/pages/Messages.tsx#L24-L317)
- [mock.ts](file://src/data/mock.ts#L235-L281)
- [mock.ts](file://src/data/mock.ts#L283-L321)

### Analytics Dashboard
Delivers performance insights with key metrics, time-series charts, peer benchmarking, and actionable AI recommendations.

Key implementation patterns:
- Local state for selected time range.
- Metric cards with trend indicators.
- Area chart for work quality score and pie chart for performance breakdown.
- Recommendations list with priority badges and actions.

```mermaid
flowchart TD
Start(["Render Analytics"]) --> Metrics["Render key metrics cards"]
Metrics --> Time["Select time range"]
Time --> Charts["Render area and pie charts"]
Charts --> Bench["Render peer benchmarking"]
Bench --> Recs["Render AI recommendations"]
Recs --> Export["Export report action"]
Export --> End(["Done"])
```

**Diagram sources**
- [Analytics.tsx](file://src/pages/Analytics.tsx#L45-L492)
- [mock.ts](file://src/data/mock.ts#L488-L558)

Role-based differences:
- Freelancer perspective: focuses on personal metrics, visibility, and recommendations.
- Company perspective: would emphasize team performance and hiring metrics (navigation differs in sidebar).

**Section sources**
- [Analytics.tsx](file://src/pages/Analytics.tsx#L45-L492)
- [mock.ts](file://src/data/mock.ts#L488-L558)
- [Sidebar.tsx](file://src/components/layout/Sidebar.tsx#L37-L45)

### Contract Management
Manages contracts with status tracking, milestone progress, and signature workflows. Provides a modal for viewing contract terms and actions.

Key implementation patterns:
- Local state for selected contract and tabbed view.
- Status mapping with color-coded badges.
- Milestone progress calculation and display.
- Contract details modal with parties, terms, and actions.

```mermaid
sequenceDiagram
participant U as "User"
participant CM as "Contracts Page"
participant TL as "Contracts List"
participant MD as "Contract Details Modal"
U->>CM : Open Contracts
CM->>TL : Filter contracts by status tabs
U->>TL : Click contract card
TL-->>CM : Set selected contract
CM->>MD : Open modal with contract details
MD-->>U : Show parties, milestones, and actions
U->>MD : Trigger "Sign Now" (if applicable)
MD-->>CM : Close modal after action
```

**Diagram sources**
- [Contracts.tsx](file://src/pages/Contracts.tsx#L38-L134)
- [Contracts.tsx](file://src/pages/Contracts.tsx#L202-L363)
- [mock.ts](file://src/data/mock.ts#L383-L429)

**Section sources**
- [Contracts.tsx](file://src/pages/Contracts.tsx#L38-L134)
- [Contracts.tsx](file://src/pages/Contracts.tsx#L136-L200)
- [Contracts.tsx](file://src/pages/Contracts.tsx#L202-L363)
- [mock.ts](file://src/data/mock.ts#L383-L429)

### User Profile Systems
Displays user profile with stats, portfolio, skills, languages, reviews, and work history. Tabs organize content for easy navigation.

Key implementation patterns:
- Local state for active tab.
- Gradient header with avatar and verification badge.
- Stats grid with progress indicators.
- Portfolio grid with technology tags.
- Skills and languages with proficiency bars.
- Reviews with star ratings and testimonials.
- Work history with status badges and feedback.

```mermaid
flowchart TD
Start(["Render Profile"]) --> Header["Render profile header with avatar and stats"]
Header --> Tabs["Initialize tabs (portfolio/skills/reviews/history)"]
Tabs --> Portfolio["Render portfolio grid"]
Tabs --> Skills["Render skills and languages"]
Tabs --> Reviews["Render client reviews"]
Tabs --> History["Render work history"]
Portfolio --> End(["Done"])
Skills --> End
Reviews --> End
History --> End
```

**Diagram sources**
- [Profile.tsx](file://src/pages/Profile.tsx#L76-L362)
- [mock.ts](file://src/data/mock.ts#L17-L99)

**Section sources**
- [Profile.tsx](file://src/pages/Profile.tsx#L76-L362)
- [mock.ts](file://src/data/mock.ts#L17-L99)

### Conceptual Overview
The following diagram shows how features interrelate conceptually: missions drive tasks and contracts; messages facilitate collaboration; payments track financial outcomes; analytics provides insights; profiles represent identities.

```mermaid
graph TB
Missions["Missions"]
Tasks["Tasks"]
Contracts["Contracts"]
Messages["Messages"]
Payments["Payments"]
Analytics["Analytics"]
Profile["Profile"]
Missions --> Tasks
Missions --> Contracts
Missions --> Messages
Contracts --> Payments
Tasks --> Payments
Profile --> Missions
Profile --> Contracts
Profile --> Messages
Profile --> Payments
Profile --> Analytics
Analytics --> Missions
Analytics --> Payments
```

[No sources needed since this diagram shows conceptual workflow, not actual code structure]

## Dependency Analysis
The feature modules share common dependencies:
- UI primitives from shared components.
- Data models from centralized types.
- Mock datasets for UI demonstration.
- Layout components for navigation and header.

```mermaid
graph TB
Types["Types (index.ts)"]
Mock["Mock Data (mock.ts)"]
Layout["Layout Components"]
Features["Feature Pages"]
Types --> Features
Mock --> Features
Layout --> Features
```

**Diagram sources**
- [index.ts](file://src/types/index.ts#L1-L235)
- [mock.ts](file://src/data/mock.ts#L1-L559)
- [Layout.tsx](file://src/components/layout/Layout.tsx#L10-L23)
- [Sidebar.tsx](file://src/components/layout/Sidebar.tsx#L47-L50)
- [Header.tsx](file://src/components/layout/Header.tsx#L31-L34)

**Section sources**
- [index.ts](file://src/types/index.ts#L1-L235)
- [mock.ts](file://src/data/mock.ts#L1-L559)
- [Layout.tsx](file://src/components/layout/Layout.tsx#L10-L23)
- [Sidebar.tsx](file://src/components/layout/Sidebar.tsx#L47-L50)
- [Header.tsx](file://src/components/layout/Header.tsx#L31-L34)

## Performance Considerations
- Rendering optimization: Use memoization for computed lists (e.g., filtered missions, contracts) to avoid unnecessary re-renders.
- Virtualized lists: For large message histories or transaction lists, consider virtualization to improve scrolling performance.
- Debounced search: Apply debouncing for search inputs to reduce filter computations during rapid typing.
- Lazy loading: Defer heavy chart rendering until tabs are activated to minimize initial load time.
- State normalization: Normalize deeply nested data to enable granular updates and reduce re-renders.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Navigation mismatch: Verify that the layout receives the correct user role prop so that the sidebar and header reflect the intended view.
- Missing mock data: Ensure that mock datasets are imported and initialized for each feature page.
- State not updating: Confirm that local state setters are invoked after asynchronous operations (e.g., sending messages).
- Chart rendering errors: Validate that chart libraries are properly configured and that data arrays are non-empty.

**Section sources**
- [Layout.tsx](file://src/components/layout/Layout.tsx#L10-L23)
- [Sidebar.tsx](file://src/components/layout/Sidebar.tsx#L47-L50)
- [Messages.tsx](file://src/pages/Messages.tsx#L32-L38)
- [mock.ts](file://src/data/mock.ts#L1-L559)

## Conclusion
Kimi Agent’s feature modules are structured around a clean route-based layout with role-aware navigation. The modules leverage shared types and mock data to present cohesive experiences for mission management, financial tracking, communication, analytics, contracts, and user profiles. Role-based differences are evident in navigation and dashboard summaries, while state management remains straightforward with React hooks. The modular design supports future enhancements such as real-time synchronization and expanded integrations.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Data Models Overview
```mermaid
classDiagram
class User {
+string id
+string name
+string email
+string avatar
+string role
+boolean verified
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
User <|-- Freelancer
User <|-- Company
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
class Conversation {
+string id
+User[] participants
+Message lastMessage
+number unreadCount
+string updatedAt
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
class Contract {
+string id
+string missionId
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
}
class Milestone {
+string id
+string title
+string description
+number amount
+string dueDate
+string status
}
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
User --> Mission : "client/freelancer"
Mission --> Task : "has many"
Conversation --> Message : "has many"
Contract --> Milestone : "has many"
Contract --> Mission : "based on"
Freelancer --> Transaction : "receives"
Company --> Transaction : "initiates"
```

**Diagram sources**
- [index.ts](file://src/types/index.ts#L2-L235)

### Usage Examples and Configuration Options
- Mission Management
  - Example: Open mission details modal by clicking a mission card.
  - Configuration: Adjust status columns and priority colors in the mission page.
  - Interdependencies: Tasks are loaded per mission in the modal.

- Payments
  - Example: Add funds via the "Add Deposit" dialog; withdraw funds using the "Withdraw Funds" button.
  - Configuration: Customize transaction types and status colors.
  - Interdependencies: Wallet summary reflects transaction history.

- Messages
  - Example: Compose and send a text message; attach files using the attachment button.
  - Configuration: Enable/disable file attachments; adjust input behavior.
  - Interdependencies: Unread counts and last messages update conversation list.

- Analytics
  - Example: Switch time range to compare performance metrics across periods.
  - Configuration: Modify metric cards and chart data sources.
  - Interdependencies: Recommendations and benchmarking rely on performance metrics.

- Contracts
  - Example: View contract details and trigger "Sign Now" if not yet signed.
  - Configuration: Update status mapping and milestone progress calculation.
  - Interdependencies: Payments release milestones aligned with contract terms.

- Profile
  - Example: Switch tabs to navigate portfolio, skills, reviews, and work history.
  - Configuration: Add/remove portfolio items and skills; adjust language proficiency.
  - Interdependencies: Stats and badges reflect underlying data.

**Section sources**
- [Missions.tsx](file://src/pages/Missions.tsx#L110-L128)
- [Payments.tsx](file://src/pages/Payments.tsx#L74-L114)
- [Messages.tsx](file://src/pages/Messages.tsx#L40-L55)
- [Analytics.tsx](file://src/pages/Analytics.tsx#L45-L69)
- [Contracts.tsx](file://src/pages/Contracts.tsx#L202-L208)
- [Profile.tsx](file://src/pages/Profile.tsx#L149-L163)