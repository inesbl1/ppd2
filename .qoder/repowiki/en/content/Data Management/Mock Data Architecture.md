# Mock Data Architecture

<cite>
**Referenced Files in This Document**
- [src/types/index.ts](file://src/types/index.ts)
- [src/data/mock.ts](file://src/data/mock.ts)
- [src/pages/Dashboard.tsx](file://src/pages/Dashboard.tsx)
- [src/pages/Missions.tsx](file://src/pages/Missions.tsx)
- [src/pages/Analytics.tsx](file://src/pages/Analytics.tsx)
- [src/pages/Contracts.tsx](file://src/pages/Contracts.tsx)
- [src/pages/Payments.tsx](file://src/pages/Payments.tsx)
- [src/pages/Messages.tsx](file://src/pages/Messages.tsx)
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
This document describes the mock data architecture used by the Kimi Agent platform. The system uses TypeScript interfaces to define strict data contracts for user profiles, missions, tasks, communications, financial transactions, contracts, notifications, and analytics. Mock data is centralized in a single module and consumed by page components to render dashboards, lists, and modals. The architecture emphasizes type safety, cross-entity relationships, and realistic temporal data patterns to support both freelancer and company user roles.

## Project Structure
The mock data architecture is organized around a small set of files:
- Type definitions: Strongly typed interfaces for all entities
- Mock data: Centralized dataset for all entities
- Pages: UI components that import and render mock data

```mermaid
graph TB
subgraph "Types"
T1["User<br/>Freelancer<br/>Company"]
T2["Mission<br/>Task"]
T3["Conversation<br/>Message<br/>Attachment"]
T4["Transaction<br/>Wallet"]
T5["Contract<br/>Milestone<br/>Terms"]
T6["Notification<br/>PerformanceMetrics<br/>TimeSeriesData<br/>AIRecommendation<br/>BehavioralAnalysis"]
end
subgraph "Mock Data"
M1["currentUser<br/>companyUser"]
M2["missions<br/>tasks"]
M3["conversations<br/>messages"]
M4["transactions<br/>wallet"]
M5["contracts"]
M6["notifications<br/>aiRecommendations<br/>performanceMetrics<br/>earningsData<br/>workQualityData<br/>behavioralAnalysis<br/>peerBenchmarking<br/>recentProjects"]
end
subgraph "Pages"
P1["Dashboard"]
P2["Missions"]
P3["Analytics"]
P4["Contracts"]
P5["Payments"]
P6["Messages"]
end
T1 --> M1
T2 --> M2
T3 --> M3
T4 --> M4
T5 --> M5
T6 --> M6
M1 --> P1
M2 --> P1
M2 --> P2
M3 --> P6
M4 --> P5
M5 --> P4
M6 --> P3
M6 --> P4
M6 --> P5
M6 --> P6
```

**Diagram sources**
- [src/types/index.ts](file://src/types/index.ts#L1-L235)
- [src/data/mock.ts](file://src/data/mock.ts#L1-L559)
- [src/pages/Dashboard.tsx](file://src/pages/Dashboard.tsx#L30-L419)
- [src/pages/Missions.tsx](file://src/pages/Missions.tsx#L23-L364)
- [src/pages/Analytics.tsx](file://src/pages/Analytics.tsx#L35-L451)
- [src/pages/Contracts.tsx](file://src/pages/Contracts.tsx#L26-L364)
- [src/pages/Payments.tsx](file://src/pages/Payments.tsx#L31-L329)
- [src/pages/Messages.tsx](file://src/pages/Messages.tsx#L21-L317)

**Section sources**
- [src/types/index.ts](file://src/types/index.ts#L1-L235)
- [src/data/mock.ts](file://src/data/mock.ts#L1-L559)

## Core Components
This section defines the core data structures and their relationships.

- User Profiles
  - Base User: shared fields across roles
  - Freelancer: extends User with professional attributes
  - Company: extends User with organizational attributes
- Mission Lifecycle
  - Mission: encapsulates lifecycle, budget, deadlines, skills, and progress
  - Task: granular work items linked to missions
- Communication
  - Conversation: group of participants with last message and unread counts
  - Message: typed content with attachments
  - Attachment: metadata for file uploads
- Financial Transactions
  - Transaction: income, expense, withdrawal, deposit with status and timestamps
  - Wallet: balance and pending milestone tracking
- Contracts
  - Contract: legal agreement with milestones and terms
  - Milestone: deliverable with status and due dates
  - Terms: schedule and deliverables
- Notifications and Analytics
  - Notification: categorized alerts with links
  - PerformanceMetrics: composite scores
  - TimeSeriesData: temporal series for charts
  - AIRecommendation: actionable insights
  - BehavioralAnalysis: behavioral indicators

**Section sources**
- [src/types/index.ts](file://src/types/index.ts#L1-L235)

## Architecture Overview
The mock data architecture follows a unidirectional data flow:
- Types define immutable contracts
- Mock data provides realistic datasets
- Pages import and transform data for rendering
- UI components remain decoupled from external APIs

```mermaid
sequenceDiagram
participant Page as "Page Component"
participant Mock as "Mock Data Module"
participant Types as "Type Definitions"
Page->>Mock : Import entities (e.g., missions, tasks)
Mock-->>Page : Return typed arrays/objects
Page->>Types : Use interfaces for type checks
Page-->>Page : Render UI with mock data
```

**Diagram sources**
- [src/pages/Dashboard.tsx](file://src/pages/Dashboard.tsx#L30-L419)
- [src/pages/Missions.tsx](file://src/pages/Missions.tsx#L23-L364)
- [src/pages/Analytics.tsx](file://src/pages/Analytics.tsx#L35-L451)
- [src/pages/Contracts.tsx](file://src/pages/Contracts.tsx#L26-L364)
- [src/pages/Payments.tsx](file://src/pages/Payments.tsx#L31-L329)
- [src/pages/Messages.tsx](file://src/pages/Messages.tsx#L21-L317)
- [src/data/mock.ts](file://src/data/mock.ts#L1-L559)
- [src/types/index.ts](file://src/types/index.ts#L1-L235)

## Detailed Component Analysis

### User Profiles (Freelancer, Company)
- Data model
  - User: base identity fields and role discriminator
  - Freelancer: professional stats, availability, skills, portfolio
  - Company: organizational stats and profile
- Relationships
  - Missions reference client (Company) and freelancer (optional)
  - Conversations reference participants (User[])
  - Contracts reference client and freelancer
- Validation and constraints
  - Role union type ensures correct discriminator usage
  - Optional fields allow partial profiles
  - Availability enum restricts values

```mermaid
classDiagram
class User {
+string id
+string name
+string email
+string avatar
+string role
+string? location
+string? timezone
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
+string? website
+CompanyStats stats
}
class Skill {
+string id
+string name
+string level
+number endorsements
}
class Project {
+string id
+string title
+string description
+string thumbnail
+string category
+string[] technologies
+string? link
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
User <|-- Freelancer
User <|-- Company
Freelancer --> Skill : "has many"
Freelancer --> Project : "has many"
Freelancer --> FreelancerStats : "has one"
Company --> CompanyStats : "has one"
```

**Diagram sources**
- [src/types/index.ts](file://src/types/index.ts#L1-L64)

**Section sources**
- [src/types/index.ts](file://src/types/index.ts#L1-L64)
- [src/data/mock.ts](file://src/data/mock.ts#L17-L118)

### Mission Lifecycle Data
- Data model
  - Mission: status, priority, budget, deadline, skills, progress, timestamps
  - Task: status, priority, assignee, due date, time spent, timestamps
- Relationships
  - Task.missionId links to Mission.id
  - Mission.client references Company
  - Mission.freelancer references Freelancer
- Validation and constraints
  - Status enum enforces lifecycle states
  - Priority enum restricts values
  - Budget min/max ensure sensible ranges
  - Progress numeric and bounded

```mermaid
classDiagram
class Mission {
+string id
+string title
+string description
+string status
+string priority
+Budget budget
+string deadline
+string[] skills
+Company? client
+Freelancer? freelancer
+number progress
+string createdAt
+string updatedAt
}
class Budget {
+number min
+number max
+string currency
}
class Task {
+string id
+string missionId
+string title
+string description
+string status
+string priority
+User? assignee
+string? dueDate
+number timeSpent
+string createdAt
}
Mission --> Budget : "has one"
Task --> Mission : "belongs to"
Mission --> User : "client/freelancer"
```

**Diagram sources**
- [src/types/index.ts](file://src/types/index.ts#L67-L100)

**Section sources**
- [src/types/index.ts](file://src/types/index.ts#L67-L100)
- [src/data/mock.ts](file://src/data/mock.ts#L120-L190)
- [src/data/mock.ts](file://src/data/mock.ts#L192-L233)

### Communication Systems
- Data model
  - Conversation: participants, last message, unread count, updated timestamp
  - Message: sender, content, type, attachments, timestamps, read flag
  - Attachment: file metadata
- Relationships
  - Message.conversationId links to Conversation.id
  - Conversation.participants reference User[]
  - Message.sender references User
- Validation and constraints
  - Message type union restricts content types
  - Read flag supports presence/absence semantics
  - Attachments optional for text messages

```mermaid
classDiagram
class Conversation {
+string id
+User[] participants
+Message? lastMessage
+number unreadCount
+string updatedAt
}
class Message {
+string id
+string conversationId
+User sender
+string content
+string type
+Attachment[]? attachments
+string createdAt
+boolean read
}
class Attachment {
+string id
+string name
+number size
+string type
+string url
}
Conversation --> Message : "has many"
Message --> Attachment : "has many"
Conversation --> User : "has many"
Message --> User : "has one"
```

**Diagram sources**
- [src/types/index.ts](file://src/types/index.ts#L103-L128)

**Section sources**
- [src/types/index.ts](file://src/types/index.ts#L103-L128)
- [src/data/mock.ts](file://src/data/mock.ts#L235-L281)
- [src/data/mock.ts](file://src/data/mock.ts#L283-L321)

### Financial Transactions
- Data model
  - Transaction: type, amount, currency, status, description, project, date, payment method
  - Wallet: balance, currency, pending milestones, total withdrawn
- Relationships
  - Transactions grouped by project
  - Wallet aggregates balances and pending amounts
- Validation and constraints
  - Type and status enums enforce allowed values
  - Amounts are numeric with currency awareness
  - Dates use ISO-like strings

```mermaid
classDiagram
class Transaction {
+string id
+string type
+number amount
+string currency
+string status
+string description
+string? project
+string date
+string? paymentMethod
}
class Wallet {
+number balance
+string currency
+number pendingMilestones
+number totalWithdrawn
}
Wallet --> Transaction : "aggregates"
```

**Diagram sources**
- [src/types/index.ts](file://src/types/index.ts#L131-L148)

**Section sources**
- [src/types/index.ts](file://src/types/index.ts#L131-L148)
- [src/data/mock.ts](file://src/data/mock.ts#L323-L381)
- [src/data/mock.ts](file://src/data/mock.ts#L323-L374)
- [src/data/mock.ts](file://src/data/mock.ts#L376-L381)

### Contracts
- Data model
  - Contract: missionId, title, client, freelancer, terms, status, timestamps
  - Terms: start/end dates, payment terms, milestones, deliverables, clauses
  - Milestone: title, description, amount, dueDate, status
- Relationships
  - Contract.terms.milestones reference Milestone[]
  - Contract.client and freelancer reference User
- Validation and constraints
  - Status enum covers lifecycle stages
  - Milestone status tracks progress
  - Dates and amounts validated by structure

```mermaid
classDiagram
class Contract {
+string id
+string missionId
+string title
+Company client
+Freelancer freelancer
+ContractTerms terms
+string status
+string createdAt
+string? signedAt
+string? clientSignedAt
+string? freelancerSignedAt
}
class ContractTerms {
+string startDate
+string endDate
+string paymentTerms
+Milestone[] milestones
+string[] deliverables
+string[]? additionalClauses
}
class Milestone {
+string id
+string title
+string description
+number amount
+string dueDate
+string status
}
Contract --> ContractTerms : "has one"
ContractTerms --> Milestone : "has many"
Contract --> Company : "client"
Contract --> Freelancer : "freelancer"
```

**Diagram sources**
- [src/types/index.ts](file://src/types/index.ts#L175-L205)

**Section sources**
- [src/types/index.ts](file://src/types/index.ts#L175-L205)
- [src/data/mock.ts](file://src/data/mock.ts#L383-L429)

### Notifications and Analytics
- Data model
  - Notification: type, title, message, read, createdAt, link
  - PerformanceMetrics: composite scores
  - TimeSeriesData: date/value pairs
  - AIRecommendation: type, title, description, actionText, priority
  - BehavioralAnalysis: behavioral indicators
- Relationships
  - Notifications used across pages for alerts
  - Analytics data drives charts and summaries
- Validation and constraints
  - Type unions limit categories
  - Scores and percentages bounded
  - TimeSeriesData supports chart rendering

```mermaid
classDiagram
class Notification {
+string id
+string type
+string title
+string message
+boolean read
+string createdAt
+string? link
}
class PerformanceMetrics {
+number workQualityScore
+number reliabilityIndex
+number responseTime
+number clientRetention
+number marketRelevance
+number proposalAcceptance
}
class TimeSeriesData {
+string date
+number value
}
class AIRecommendation {
+string id
+string type
+string title
+string description
+string actionText
+string priority
}
class BehavioralAnalysis {
+number regularity
+number timeManagement
+number stressLevel
+number communication
+number reliability
+number engagement
+number deadlineAdherence
}
```

**Diagram sources**
- [src/types/index.ts](file://src/types/index.ts#L208-L235)

**Section sources**
- [src/types/index.ts](file://src/types/index.ts#L208-L235)
- [src/data/mock.ts](file://src/data/mock.ts#L431-L459)
- [src/data/mock.ts](file://src/data/mock.ts#L488-L525)
- [src/data/mock.ts](file://src/data/mock.ts#L497-L515)
- [src/data/mock.ts](file://src/data/mock.ts#L461-L486)
- [src/data/mock.ts](file://src/data/mock.ts#L527-L558)

### Mock Data Generation Strategies
- Centralized seeding
  - All entities are defined in a single module for easy consumption
- Cross-referencing
  - Foreign keys like missionId and conversationId link entities
  - Participants and client/freelancer references ensure referential integrity
- Temporal patterns
  - createdAt/updatedAt fields support sorting and filtering
  - Deadline fields enable countdowns and overdue detection
- Role-based views
  - Dashboard toggles between freelancer and company views
  - Missions display client/company branding based on role

```mermaid
flowchart TD
Start(["Load Mock Data"]) --> SeedUsers["Seed Users<br/>currentUser, companyUser"]
SeedUsers --> SeedMissions["Seed Missions<br/>with client/freelancer refs"]
SeedMissions --> SeedTasks["Seed Tasks<br/>by missionId"]
SeedMissions --> SeedConversations["Seed Conversations<br/>with participants"]
SeedConversations --> SeedMessages["Seed Messages<br/>by conversationId"]
SeedMissions --> SeedContracts["Seed Contracts<br/>with terms/milestones"]
SeedContracts --> SeedTransactions["Seed Transactions<br/>grouped by project"]
SeedTransactions --> SeedWallet["Seed Wallet<br/>balance/pending"]
SeedMissions --> SeedAnalytics["Seed Analytics<br/>metrics, series, recommendations"]
SeedAnalytics --> End(["Ready for Rendering"])
```

**Diagram sources**
- [src/data/mock.ts](file://src/data/mock.ts#L17-L118)
- [src/data/mock.ts](file://src/data/mock.ts#L120-L190)
- [src/data/mock.ts](file://src/data/mock.ts#L192-L233)
- [src/data/mock.ts](file://src/data/mock.ts#L235-L281)
- [src/data/mock.ts](file://src/data/mock.ts#L283-L321)
- [src/data/mock.ts](file://src/data/mock.ts#L383-L429)
- [src/data/mock.ts](file://src/data/mock.ts#L323-L381)
- [src/data/mock.ts](file://src/data/mock.ts#L488-L558)

**Section sources**
- [src/data/mock.ts](file://src/data/mock.ts#L17-L118)
- [src/data/mock.ts](file://src/data/mock.ts#L120-L190)
- [src/data/mock.ts](file://src/data/mock.ts#L192-L233)
- [src/data/mock.ts](file://src/data/mock.ts#L235-L281)
- [src/data/mock.ts](file://src/data/mock.ts#L283-L321)
- [src/data/mock.ts](file://src/data/mock.ts#L323-L381)
- [src/data/mock.ts](file://src/data/mock.ts#L383-L429)
- [src/data/mock.ts](file://src/data/mock.ts#L431-L459)
- [src/data/mock.ts](file://src/data/mock.ts#L461-L486)
- [src/data/mock.ts](file://src/data/mock.ts#L488-L525)
- [src/data/mock.ts](file://src/data/mock.ts#L497-L515)
- [src/data/mock.ts](file://src/data/mock.ts#L527-L558)

### Data Consumption Patterns
- Dashboard
  - Imports currentUser, companyUser, missions, earningsData
  - Renders stats cards, charts, and upcoming deadlines
- Missions
  - Imports missions and tasks
  - Filters and renders kanban board with modal details
- Analytics
  - Imports performanceMetrics, workQualityData, aiRecommendations, recentProjects
  - Renders charts and recommendations
- Contracts
  - Imports contracts
  - Filters by status and renders milestone progress
- Payments
  - Imports transactions and wallet
  - Renders balance and transaction history
- Messages
  - Imports conversations and messages
  - Manages real-time message composition and display

```mermaid
sequenceDiagram
participant Dashboard as "Dashboard.tsx"
participant Missions as "Missions.tsx"
participant Analytics as "Analytics.tsx"
participant Contracts as "Contracts.tsx"
participant Payments as "Payments.tsx"
participant Messages as "Messages.tsx"
participant Mock as "mock.ts"
Dashboard->>Mock : Import currentUser, companyUser, missions, earningsData
Missions->>Mock : Import missions, tasks
Analytics->>Mock : Import performanceMetrics, workQualityData, aiRecommendations, recentProjects
Contracts->>Mock : Import contracts
Payments->>Mock : Import transactions, wallet
Messages->>Mock : Import conversations, messages
Dashboard-->>Dashboard : Render stats and charts
Missions-->>Missions : Render kanban board
Analytics-->>Analytics : Render recommendations and metrics
Contracts-->>Contracts : Render milestone progress
Payments-->>Payments : Render transactions and wallet
Messages-->>Messages : Render chat UI
```

**Diagram sources**
- [src/pages/Dashboard.tsx](file://src/pages/Dashboard.tsx#L30-L419)
- [src/pages/Missions.tsx](file://src/pages/Missions.tsx#L23-L364)
- [src/pages/Analytics.tsx](file://src/pages/Analytics.tsx#L35-L451)
- [src/pages/Contracts.tsx](file://src/pages/Contracts.tsx#L26-L364)
- [src/pages/Payments.tsx](file://src/pages/Payments.tsx#L31-L329)
- [src/pages/Messages.tsx](file://src/pages/Messages.tsx#L21-L317)
- [src/data/mock.ts](file://src/data/mock.ts#L1-L559)

**Section sources**
- [src/pages/Dashboard.tsx](file://src/pages/Dashboard.tsx#L30-L419)
- [src/pages/Missions.tsx](file://src/pages/Missions.tsx#L23-L364)
- [src/pages/Analytics.tsx](file://src/pages/Analytics.tsx#L35-L451)
- [src/pages/Contracts.tsx](file://src/pages/Contracts.tsx#L26-L364)
- [src/pages/Payments.tsx](file://src/pages/Payments.tsx#L31-L329)
- [src/pages/Messages.tsx](file://src/pages/Messages.tsx#L21-L317)

## Dependency Analysis
- Internal dependencies
  - Pages depend on mock.ts for data
  - mock.ts depends on types/index.ts for type definitions
- External dependencies
  - UI libraries (Radix UI, Recharts) consume mock data
  - No runtime external API dependencies in the mock architecture

```mermaid
graph LR
Types["src/types/index.ts"] --> Mock["src/data/mock.ts"]
Mock --> Dashboard["src/pages/Dashboard.tsx"]
Mock --> Missions["src/pages/Missions.tsx"]
Mock --> Analytics["src/pages/Analytics.tsx"]
Mock --> Contracts["src/pages/Contracts.tsx"]
Mock --> Payments["src/pages/Payments.tsx"]
Mock --> Messages["src/pages/Messages.tsx"]
```

**Diagram sources**
- [src/types/index.ts](file://src/types/index.ts#L1-L235)
- [src/data/mock.ts](file://src/data/mock.ts#L1-L559)
- [src/pages/Dashboard.tsx](file://src/pages/Dashboard.tsx#L30-L419)
- [src/pages/Missions.tsx](file://src/pages/Missions.tsx#L23-L364)
- [src/pages/Analytics.tsx](file://src/pages/Analytics.tsx#L35-L451)
- [src/pages/Contracts.tsx](file://src/pages/Contracts.tsx#L26-L364)
- [src/pages/Payments.tsx](file://src/pages/Payments.tsx#L31-L329)
- [src/pages/Messages.tsx](file://src/pages/Messages.tsx#L21-L317)

**Section sources**
- [src/types/index.ts](file://src/types/index.ts#L1-L235)
- [src/data/mock.ts](file://src/data/mock.ts#L1-L559)

## Performance Considerations
- Data volume
  - Current datasets are small and suitable for development
- Rendering efficiency
  - Filtering and sorting occur in memory; consider virtualization for larger datasets
- Temporal computations
  - Date calculations are lightweight; cache computed values if reused frequently
- Network simulation
  - Mock data eliminates network latency; consider adding throttling for realistic UX

## Troubleshooting Guide
- Type errors
  - Ensure all imported entities match their TypeScript interfaces
  - Verify enums and union types (status, priority, type) are correctly assigned
- Missing references
  - Confirm foreign keys (missionId, conversationId) exist in parent collections
  - Validate that client/freelancer references resolve to existing users
- Date parsing
  - Use consistent date formats; convert strings to Date objects when needed
- UI synchronization
  - For dynamic message composition, ensure new messages are appended and scrolled into view

**Section sources**
- [src/types/index.ts](file://src/types/index.ts#L1-L235)
- [src/data/mock.ts](file://src/data/mock.ts#L1-L559)
- [src/pages/Messages.tsx](file://src/pages/Messages.tsx#L40-L55)

## Conclusion
The Kimi Agent platform’s mock data architecture provides a robust, type-safe foundation for building UI components. By centralizing data definitions and realistic datasets, the system supports seamless role-based experiences, lifecycle management, and analytical insights. The modular design enables easy extension and maintenance while preserving strong typing and cross-entity relationships.