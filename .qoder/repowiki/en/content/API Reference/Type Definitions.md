# Type Definitions

<cite>
**Referenced Files in This Document**
- [index.ts](file://src/types/index.ts)
- [mock.ts](file://src/data/mock.ts)
- [Missions.tsx](file://src/pages/Missions.tsx)
- [Messages.tsx](file://src/pages/Messages.tsx)
- [Payments.tsx](file://src/pages/Payments.tsx)
- [Contracts.tsx](file://src/pages/Contracts.tsx)
- [Profile.tsx](file://src/pages/Profile.tsx)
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
This document provides comprehensive type definition documentation for the Kimi Agent application. It focuses on the TypeScript interfaces and types that define the domain model, including user types (User, Freelancer, Company), mission types (Mission, Task), message types (Conversation, Message), payment types (Transaction, Wallet), analytics types (PerformanceMetrics, TimeSeriesData), contract types (Contract, Milestone), and other domain-specific types. The documentation explains inheritance patterns, union types, optional properties, and generic type constraints, and demonstrates how these types are used throughout the application to ensure type safety.

## Project Structure
The type definitions are centralized in a single module that exports all domain interfaces and types. Pages consume these types to ensure strong typing across components, while mock data validates the shape of these types during development.

```mermaid
graph TB
subgraph "Types Module"
T1["User"]
T2["Freelancer"]
T3["Company"]
T4["Skill"]
T5["Project"]
T6["FreelancerStats"]
T7["CompanyStats"]
T8["Mission"]
T9["Task"]
T10["Conversation"]
T11["Message"]
T12["Attachment"]
T13["Transaction"]
T14["Wallet"]
T15["PerformanceMetrics"]
T16["TimeSeriesData"]
T17["Contract"]
T18["ContractTerms"]
T19["Milestone"]
T20["Notification"]
T21["AIRecommendation"]
T22["BehavioralAnalysis"]
T23["SkillAssessment"]
end
subgraph "Pages"
P1["Missions.tsx"]
P2["Messages.tsx"]
P3["Payments.tsx"]
P4["Contracts.tsx"]
P5["Profile.tsx"]
end
subgraph "Mock Data"
M1["mock.ts"]
end
P1 --> T8
P1 --> T9
P2 --> T10
P2 --> T11
P3 --> T13
P3 --> T14
P4 --> T17
P4 --> T18
P4 --> T19
P5 --> T1
P5 --> T2
P5 --> T3
P5 --> T4
P5 --> T5
P5 --> T6
P5 --> T7
M1 --> T1
M1 --> T2
M1 --> T3
M1 --> T8
M1 --> T9
M1 --> T10
M1 --> T11
M1 --> T13
M1 --> T14
M1 --> T17
M1 --> T18
M1 --> T19
M1 --> T20
M1 --> T21
M1 --> T22
M1 --> T23
```

**Diagram sources**
- [index.ts](file://src/types/index.ts#L1-L235)
- [Missions.tsx](file://src/pages/Missions.tsx#L24-L24)
- [Messages.tsx](file://src/pages/Messages.tsx#L22-L22)
- [Payments.tsx](file://src/pages/Payments.tsx#L31-L31)
- [Contracts.tsx](file://src/pages/Contracts.tsx#L66-L289)
- [Profile.tsx](file://src/pages/Profile.tsx#L76-L78)
- [mock.ts](file://src/data/mock.ts#L1-L15)

**Section sources**
- [index.ts](file://src/types/index.ts#L1-L235)
- [mock.ts](file://src/data/mock.ts#L1-L15)

## Core Components
This section documents the primary type categories and their relationships.

- User Types
  - User: Base interface for all users with shared properties such as identifiers, contact information, role discriminator, and verification status.
  - Freelancer: Extends User with professional attributes including title, hourly rate, skills, portfolio, statistics, and availability.
  - Company: Extends User with organizational details such as company name, industry, size, website, and statistics.
  - Skill: Represents a professional skill with name, proficiency level, and endorsement count.
  - Project: Represents a portfolio project with metadata and optional link.
  - FreelancerStats: Metrics for freelancer performance and profile statistics.
  - CompanyStats: Metrics for company hiring and budget statistics.

- Mission Types
  - Mission: Represents a project opportunity with status, priority, budget range, deadline, required skills, client and freelancer associations, progress, and timestamps.
  - Task: Represents a unit of work within a mission with status, priority, assignee, due date, time spent, and creation timestamp.

- Message Types
  - Conversation: Represents a messaging thread with participants, last message, unread count, and update timestamp.
  - Message: Represents a single message with sender, content, type, optional attachments, creation timestamp, and read status.
  - Attachment: Represents a file attachment with metadata.

- Payment Types
  - Transaction: Represents financial activity with type, amount, currency, status, description, optional project association, date, and optional payment method.
  - Wallet: Represents account balance and withdrawal/payout metrics.

- Analytics Types
  - PerformanceMetrics: Composite metrics for performance analysis.
  - TimeSeriesData: Represents a single data point in a time series.

- Contract Types
  - Contract: Represents a legal agreement between client and freelancer with terms, status, and timestamps.
  - ContractTerms: Includes dates, payment terms, milestone list, deliverables, and optional clauses.
  - Milestone: Represents a payment milestone with amount, due date, and status.

- Other Domain Types
  - Notification: Represents system or user notifications with type, title, message, read status, creation timestamp, and optional link.
  - AIRecommendation: Represents AI-driven suggestions with type, title, description, action text, and priority.
  - BehavioralAnalysis: Behavioral metrics for AI analysis.
  - SkillAssessment: Skill-level assessment with trend and recommendations.

**Section sources**
- [index.ts](file://src/types/index.ts#L1-L235)

## Architecture Overview
The type system enforces strong contracts across the application. Pages import types to ensure component props and state adhere to the defined shapes. Mock data validates that runtime objects match the expected types, preventing runtime errors and ensuring consistency.

```mermaid
classDiagram
class User {
+string id
+string name
+string email
+string avatar
+"'freelancer'|'company'" role
+string? location
+string? timezone
+boolean verified
}
class Freelancer {
+"freelancer" role
+string title
+number hourlyRate
+Skill[] skills
+Project[] portfolio
+FreelancerStats stats
+"available'|'busy'|'unavailable'" availability
}
class Company {
+"company" role
+string companyName
+string industry
+string size
+string? website
+CompanyStats stats
}
class Mission {
+string id
+string title
+string description
+"draft'|'open'|'in_progress'|'in_review'|'completed'|'cancelled'" status
+"low'|'medium'|'high'" priority
+budget
+string deadline
+string[] skills
+Company? client
+Freelancer? freelancer
+number progress
+string createdAt
+string updatedAt
}
class Task {
+string id
+string missionId
+string title
+string description
+"todo'|'in_progress'|'done'" status
+"low'|'medium'|'high'" priority
+User? assignee
+string? dueDate
+number timeSpent
+string createdAt
}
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
+"text'|'file'|'system'" type
+Attachment[]? attachments
+string createdAt
+boolean read
}
class Transaction {
+string id
+"income'|'expense'|'withdrawal'|'deposit'" type
+number amount
+string currency
+"pending'|'processing'|'completed'|'failed'" status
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
class Contract {
+string id
+string missionId
+string title
+Company client
+Freelancer freelancer
+ContractTerms terms
+"draft'|'sent'|'signed_by_client'|'signed_by_freelancer'|'active'|'completed'" status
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
+"pending'|'in_progress'|'submitted'|'approved'|'paid'" status
}
User <|-- Freelancer
User <|-- Company
Mission --> Company : "client"
Mission --> Freelancer : "freelancer"
Task --> User : "assignee"
Conversation --> User : "participants"
Message --> User : "sender"
Contract --> Company : "client"
Contract --> Freelancer : "freelancer"
Contract --> ContractTerms : "terms"
ContractTerms --> Milestone : "milestones"
```

**Diagram sources**
- [index.ts](file://src/types/index.ts#L1-L235)

## Detailed Component Analysis

### User Types
- User: Centralized base type for all identities. Role discriminator enables discriminated unions and safe branching logic.
- Freelancer: Adds professional profile data and availability. Inherits all User properties.
- Company: Adds organizational profile data. Inherits all User properties.
- Skill: Lightweight type representing a skill with level and endorsements.
- Project: Lightweight type representing a portfolio item.
- FreelancerStats and CompanyStats: Numeric metrics aggregated per user type.

Usage examples:
- Profile page consumes Freelancer, Skill, Project, and FreelancerStats to render user profiles and statistics.
- Missions page references Mission.client and Mission.freelancer, which are typed as Company and Freelancer respectively.

Type safety benefits:
- Discriminated union via role prevents incorrect property access.
- Optional properties (website, timezone, location) are properly typed as nullable.
- Enum-like union types for status and priority ensure consistent values.

**Section sources**
- [index.ts](file://src/types/index.ts#L1-L64)
- [Profile.tsx](file://src/pages/Profile.tsx#L76-L78)
- [Missions.tsx](file://src/pages/Missions.tsx#L123-L214)

### Mission Types
- Mission: Encapsulates lifecycle, budget, timeline, and relationships to client and freelancer. Budget is an embedded object with min, max, and currency.
- Task: Encapsulates work unit with status and priority, optionally assigned to a User.

Usage examples:
- Missions page filters and renders Mission instances, displaying progress, skills, and associated freelancer/client.
- Tasks are filtered by missionId to display within the mission details modal.

Type safety benefits:
- Embedded budget object ensures consistent currency and numeric bounds.
- Status and priority are union types, preventing invalid values.
- Optional associations (freelancer, client) are typed as optional, enabling safe rendering.

**Section sources**
- [index.ts](file://src/types/index.ts#L66-L100)
- [Missions.tsx](file://src/pages/Missions.tsx#L24-L24)
- [Missions.tsx](file://src/pages/Missions.tsx#L217-L364)

### Message Types
- Conversation: Manages participants, last message, unread count, and update timestamp.
- Message: Supports text and file types, with optional attachments.
- Attachment: File metadata for message attachments.

Usage examples:
- Messages page renders Conversation and Message arrays, handles sending new messages, and displays file attachments.

Type safety benefits:
- Message.type union restricts content types.
- Optional attachments array prevents null pointer exceptions.
- Participants array ensures sender identity is always a User.

**Section sources**
- [index.ts](file://src/types/index.ts#L102-L128)
- [Messages.tsx](file://src/pages/Messages.tsx#L22-L22)
- [Messages.tsx](file://src/pages/Messages.tsx#L40-L55)

### Payment Types
- Transaction: Financial activity with type, amount, currency, status, and optional project/payment method.
- Wallet: Account-level metrics for balance, pending milestones, and total withdrawn.

Usage examples:
- Payments page renders Transaction and Wallet data, filtering and formatting amounts and statuses.

Type safety benefits:
- Union types for transaction type and status enforce valid states.
- Optional project and paymentMethod prevent misuse of undefined fields.

**Section sources**
- [index.ts](file://src/types/index.ts#L130-L148)
- [Payments.tsx](file://src/pages/Payments.tsx#L31-L31)
- [Payments.tsx](file://src/pages/Payments.tsx#L376-L381)

### Analytics Types
- PerformanceMetrics: Composite metrics for quality, reliability, response time, retention, relevance, and acceptance.
- TimeSeriesData: Generic point-in-time data for charts and reports.

Usage examples:
- Mock data provides PerformanceMetrics and TimeSeriesData arrays consumed by analytics pages.

Type safety benefits:
- Numeric fields ensure consistent calculations and formatting.
- TimeSeriesData provides a reusable structure for various metrics.

**Section sources**
- [index.ts](file://src/types/index.ts#L150-L172)
- [mock.ts](file://src/data/mock.ts#L488-L515)

### Contract Types
- Contract: Aggregates client, freelancer, terms, status, and timestamps.
- ContractTerms: Includes start/end dates, payment terms, milestones, deliverables, and optional clauses.
- Milestone: Individual payment stage with amount, due date, and status.

Usage examples:
- Contracts page renders Contract instances, computes milestone completion, and displays contract details.

Type safety benefits:
- Enum-like status and milestone status unions prevent invalid states.
- Terms embeds Milestone array, ensuring consistent milestone definitions.

**Section sources**
- [index.ts](file://src/types/index.ts#L174-L205)
- [Contracts.tsx](file://src/pages/Contracts.tsx#L66-L289)
- [mock.ts](file://src/data/mock.ts#L383-L429)

### Additional Domain Types
- Notification: System/user alerts with type, title, message, read status, and optional link.
- AIRecommendation: AI-driven suggestions with type, priority, and action text.
- BehavioralAnalysis and SkillAssessment: Specialized analytics types.

Usage examples:
- Mock data provides Notification, AIRecommendation, BehavioralAnalysis, and SkillAssessment instances.

Type safety benefits:
- Union types for type and priority ensure consistent categorization.
- Optional fields are explicitly typed as nullable.

**Section sources**
- [index.ts](file://src/types/index.ts#L207-L235)
- [mock.ts](file://src/data/mock.ts#L431-L525)

## Dependency Analysis
The type module acts as the central contract provider. Pages depend on types for props and state, while mock data depends on types to ensure realistic test fixtures.

```mermaid
graph LR
Types["src/types/index.ts"] --> MissionsPage["src/pages/Missions.tsx"]
Types --> MessagesPage["src/pages/Messages.tsx"]
Types --> PaymentsPage["src/pages/Payments.tsx"]
Types --> ContractsPage["src/pages/Contracts.tsx"]
Types --> ProfilePage["src/pages/Profile.tsx"]
Mock["src/data/mock.ts"] --> Types
Mock --> MissionsPage
Mock --> MessagesPage
Mock --> PaymentsPage
Mock --> ContractsPage
Mock --> ProfilePage
```

**Diagram sources**
- [index.ts](file://src/types/index.ts#L1-L235)
- [Missions.tsx](file://src/pages/Missions.tsx#L24-L24)
- [Messages.tsx](file://src/pages/Messages.tsx#L22-L22)
- [Payments.tsx](file://src/pages/Payments.tsx#L31-L31)
- [Contracts.tsx](file://src/pages/Contracts.tsx#L66-L289)
- [Profile.tsx](file://src/pages/Profile.tsx#L76-L78)
- [mock.ts](file://src/data/mock.ts#L1-L15)

**Section sources**
- [index.ts](file://src/types/index.ts#L1-L235)
- [mock.ts](file://src/data/mock.ts#L1-L15)

## Performance Considerations
- Prefer union types for enums to enable exhaustive checks and reduce runtime branching overhead.
- Keep embedded objects (e.g., Mission.budget) minimal to avoid unnecessary serialization costs.
- Use optional properties judiciously; when optional, ensure defensive rendering to prevent re-renders due to undefined access.
- Leverage discriminated unions (role) to minimize conditional checks and improve type inference performance.

## Troubleshooting Guide
Common type-related issues and resolutions:
- Incorrect role usage: Ensure role is properly narrowed using discriminated unions to access role-specific properties safely.
- Optional property access: Always check for presence of optional fields (e.g., website, dueDate) before rendering.
- Enum-like unions: Validate against allowed values for status and priority to prevent runtime errors.
- Embedded objects: When destructuring budget or terms, validate presence and types to avoid unexpected behavior.

Validation rules:
- Mission.status and Task.status must belong to their respective union types.
- Transaction.type and Transaction.status must be valid enumerations.
- Contract.status and Milestone.status must be valid enumerations.

Migration strategies:
- When adding new fields, introduce optional properties initially to maintain backward compatibility.
- Use union literal expansion carefully; add new literals to existing unions to preserve existing values.
- For embedded objects, introduce new keys as optional and provide defaults to avoid breaking consumers.

## Conclusion
The Kimi Agent type system establishes a robust foundation for domain modeling across user profiles, missions, messaging, payments, contracts, and analytics. By leveraging discriminated unions, union types, optional properties, and embedded objects, the application achieves strong type safety, predictable behavior, and maintainable code. Consistent adherence to these types across pages and mock data ensures reliable development and deployment workflows.