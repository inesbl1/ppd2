# Mission Management

<cite>
**Referenced Files in This Document**
- [App.tsx](file://src/App.tsx)
- [Layout.tsx](file://src/components/layout/Layout.tsx)
- [Header.tsx](file://src/components/layout/Header.tsx)
- [Sidebar.tsx](file://src/components/layout/Sidebar.tsx)
- [Dashboard.tsx](file://src/pages/Dashboard.tsx)
- [Missions.tsx](file://src/pages/Missions.tsx)
- [Publish.tsx](file://src/pages/Publish.tsx)
- [Messages.tsx](file://src/pages/Messages.tsx)
- [Contracts.tsx](file://src/pages/Contracts.tsx)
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
This document provides comprehensive documentation for the Mission Management system, covering mission creation, publishing, assignment, and tracking. It explains the mission lifecycle from creation to completion, including status management, priority levels, deadline tracking, and progress monitoring. The document details the mission publishing workflow, client-side mission browsing, and freelancer application processes. It also covers the mission data model, filtering and sorting capabilities, real-time status updates, implementation patterns for mission CRUD operations, milestone management, and team collaboration features. Finally, it addresses the integration with the dashboard for mission tracking and the mock data architecture supporting mission operations.

## Project Structure
The Mission Management system is organized around React pages, shared UI components, and mock data. The routing is configured in the main application file, with protected routes rendered inside a layout that provides navigation and header functionality.

```mermaid
graph TB
App["App.tsx<br/>Routing Configuration"] --> Layout["Layout.tsx<br/>Protected Layout"]
Layout --> Header["Header.tsx<br/>Navigation & Notifications"]
Layout --> Sidebar["Sidebar.tsx<br/>Navigation Items"]
Layout --> Dashboard["Dashboard.tsx<br/>Mission Overview"]
Layout --> Missions["Missions.tsx<br/>Mission Board & Details"]
Layout --> Publish["Publish.tsx<br/>Mission Creation Wizard"]
Layout --> Messages["Messages.tsx<br/>Team Collaboration"]
Layout --> Contracts["Contracts.tsx<br/>Milestone Management"]
Mock["mock.ts<br/>Mock Data"] --> Dashboard
Mock --> Missions
Mock --> Messages
Mock --> Contracts
```

**Diagram sources**
- [App.tsx](file://src/App.tsx#L17-L42)
- [Layout.tsx](file://src/components/layout/Layout.tsx#L10-L23)
- [Header.tsx](file://src/components/layout/Header.tsx#L31-L182)
- [Sidebar.tsx](file://src/components/layout/Sidebar.tsx#L47-L163)
- [Dashboard.tsx](file://src/pages/Dashboard.tsx#L45-L420)
- [Missions.tsx](file://src/pages/Missions.tsx#L39-L131)
- [Publish.tsx](file://src/pages/Publish.tsx#L52-L484)
- [Messages.tsx](file://src/pages/Messages.tsx#L24-L316)
- [Contracts.tsx](file://src/pages/Contracts.tsx#L38-L133)
- [mock.ts](file://src/data/mock.ts#L120-L190)

**Section sources**
- [App.tsx](file://src/App.tsx#L17-L42)
- [Layout.tsx](file://src/components/layout/Layout.tsx#L10-L23)
- [Sidebar.tsx](file://src/components/layout/Sidebar.tsx#L47-L163)

## Core Components
The Mission Management system comprises several key components:

- **Mission Board**: Displays missions in a Kanban-style layout with columns representing different statuses (To Do, In Progress, In Review, Completed).
- **Mission Details Modal**: Provides comprehensive details about a selected mission, including description, budget, deadline, required skills, tasks, and client information.
- **Publish Wizard**: Guides users through creating a new mission with a multi-step form covering general information, skills and budget, and review and publish steps.
- **Dashboard Integration**: Shows active missions, upcoming deadlines, and performance metrics related to mission tracking.
- **Messages**: Facilitates team collaboration through conversation threads and file sharing.
- **Contracts**: Manages milestone-based contracts with status tracking and progress visualization.

**Section sources**
- [Missions.tsx](file://src/pages/Missions.tsx#L39-L131)
- [Publish.tsx](file://src/pages/Publish.tsx#L52-L484)
- [Dashboard.tsx](file://src/pages/Dashboard.tsx#L45-L420)
- [Messages.tsx](file://src/pages/Messages.tsx#L24-L316)
- [Contracts.tsx](file://src/pages/Contracts.tsx#L38-L133)

## Architecture Overview
The system follows a client-side architecture with mock data serving as the data layer. Pages are organized under a protected layout with navigation and header components. The mock data provides realistic mission, task, conversation, and contract datasets for demonstration and development.

```mermaid
graph TB
subgraph "UI Layer"
Dashboard["Dashboard Page"]
Missions["Missions Page"]
Publish["Publish Page"]
Messages["Messages Page"]
Contracts["Contracts Page"]
end
subgraph "Layout & Navigation"
Layout["Layout Component"]
Header["Header Component"]
Sidebar["Sidebar Component"]
end
subgraph "Data Layer"
Mock["Mock Data Module"]
end
App["App Router"] --> Layout
Layout --> Header
Layout --> Sidebar
Layout --> Dashboard
Layout --> Missions
Layout --> Publish
Layout --> Messages
Layout --> Contracts
Dashboard --> Mock
Missions --> Mock
Publish --> Mock
Messages --> Mock
Contracts --> Mock
```

**Diagram sources**
- [App.tsx](file://src/App.tsx#L17-L42)
- [Layout.tsx](file://src/components/layout/Layout.tsx#L10-L23)
- [Header.tsx](file://src/components/layout/Header.tsx#L31-L182)
- [Sidebar.tsx](file://src/components/layout/Sidebar.tsx#L47-L163)
- [Dashboard.tsx](file://src/pages/Dashboard.tsx#L45-L420)
- [Missions.tsx](file://src/pages/Missions.tsx#L39-L131)
- [Publish.tsx](file://src/pages/Publish.tsx#L52-L484)
- [Messages.tsx](file://src/pages/Messages.tsx#L24-L316)
- [Contracts.tsx](file://src/pages/Contracts.tsx#L38-L133)
- [mock.ts](file://src/data/mock.ts#L120-L190)

## Detailed Component Analysis

### Mission Lifecycle Management
The mission lifecycle spans from creation to completion, with distinct statuses and progression indicators.

```mermaid
stateDiagram-v2
[*] --> Draft
Draft --> Open : "Publish"
Open --> In_Progress : "Assignment"
In_Progress --> In_Review : "Completion"
In_Review --> Completed : "Approval"
In_Progress --> Cancelled : "Cancellation"
Open --> Cancelled : "Cancellation"
Draft --> Cancelled : "Cancellation"
```

**Diagram sources**
- [index.ts](file://src/types/index.ts#L87-L87)
- [mock.ts](file://src/data/mock.ts#L120-L190)

**Section sources**
- [index.ts](file://src/types/index.ts#L67-L87)
- [mock.ts](file://src/data/mock.ts#L120-L190)

### Mission Data Model
The mission data model defines the structure for missions, tasks, and related entities.

```mermaid
classDiagram
class Mission {
+string id
+string title
+string description
+MissionStatus status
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
class Task {
+string id
+string missionId
+string title
+string description
+TaskStatus status
+string priority
+User assignee
+string dueDate
+number timeSpent
+string createdAt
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
class Contract {
+string id
+string missionId
+string title
+Company client
+Freelancer freelancer
+ContractTerms terms
+ContractStatus status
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
+MilestoneStatus status
}
Mission --> Company : "client"
Mission --> Freelancer : "freelancer"
Task --> Mission : "belongsTo"
Contract --> Company : "client"
Contract --> Freelancer : "freelancer"
Contract --> Mission : "relates to"
Contract --> ContractTerms : "has"
ContractTerms --> Milestone : "contains"
```

**Diagram sources**
- [index.ts](file://src/types/index.ts#L67-L205)
- [mock.ts](file://src/data/mock.ts#L120-L429)

**Section sources**
- [index.ts](file://src/types/index.ts#L67-L205)
- [mock.ts](file://src/data/mock.ts#L120-L429)

### Mission Publishing Workflow
The publishing workflow is implemented as a multi-step wizard with validation and progress tracking.

```mermaid
sequenceDiagram
participant User as "User"
participant Publish as "Publish Page"
participant Mock as "Mock Data"
User->>Publish : "Open Publish Page"
Publish->>Publish : "Initialize Form State"
User->>Publish : "Step 1 - General Info"
Publish->>Publish : "Validate Title & Description"
User->>Publish : "Step 2 - Skills & Budget"
Publish->>Publish : "Validate Skills & Budget Range"
User->>Publish : "Step 3 - Review & Post"
Publish->>Mock : "Create Mission Record"
Mock-->>Publish : "Mission Created"
Publish-->>User : "Success Confirmation"
```

**Diagram sources**
- [Publish.tsx](file://src/pages/Publish.tsx#L52-L484)
- [mock.ts](file://src/data/mock.ts#L120-L190)

**Section sources**
- [Publish.tsx](file://src/pages/Publish.tsx#L52-L484)
- [mock.ts](file://src/data/mock.ts#L120-L190)

### Mission Board and Filtering
The mission board displays missions in a Kanban layout with filtering by status and search functionality.

```mermaid
flowchart TD
Start(["Load Missions"]) --> Filter["Apply Search Filter"]
Filter --> Group["Group by Status"]
Group --> Render["Render Kanban Columns"]
Render --> Select["Select Mission"]
Select --> Modal["Show Mission Details Modal"]
Modal --> End(["Close Modal"])
```

**Diagram sources**
- [Missions.tsx](file://src/pages/Missions.tsx#L39-L131)
- [mock.ts](file://src/data/mock.ts#L120-L190)

**Section sources**
- [Missions.tsx](file://src/pages/Missions.tsx#L39-L131)
- [mock.ts](file://src/data/mock.ts#L120-L190)

### Task Management and Milestones
Tasks are associated with missions and tracked through different statuses. Milestones are part of contracts and track payment phases.

```mermaid
classDiagram
class Task {
+string id
+string missionId
+string title
+string description
+TaskStatus status
+string priority
+User assignee
+string dueDate
+number timeSpent
+string createdAt
}
class Contract {
+string id
+string missionId
+string title
+Company client
+Freelancer freelancer
+ContractTerms terms
+ContractStatus status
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
+MilestoneStatus status
}
Task --> Mission : "belongs to"
Contract --> Mission : "relates to"
Contract --> ContractTerms : "has"
ContractTerms --> Milestone : "contains"
```

**Diagram sources**
- [index.ts](file://src/types/index.ts#L89-L205)
- [mock.ts](file://src/data/mock.ts#L192-L429)

**Section sources**
- [index.ts](file://src/types/index.ts#L89-L205)
- [mock.ts](file://src/data/mock.ts#L192-L429)

### Team Collaboration Features
Messaging enables real-time communication between clients and freelancers, with file attachment support and read receipts.

```mermaid
sequenceDiagram
participant Client as "Client"
participant Messages as "Messages Page"
participant Mock as "Mock Data"
Client->>Messages : "Select Conversation"
Messages->>Mock : "Load Messages"
Mock-->>Messages : "Messages List"
Client->>Messages : "Send Message"
Messages->>Mock : "Create Message Record"
Mock-->>Messages : "Message Saved"
Messages-->>Client : "Display Updated Chat"
```

**Diagram sources**
- [Messages.tsx](file://src/pages/Messages.tsx#L24-L316)
- [mock.ts](file://src/data/mock.ts#L235-L321)

**Section sources**
- [Messages.tsx](file://src/pages/Messages.tsx#L24-L316)
- [mock.ts](file://src/data/mock.ts#L235-L321)

## Dependency Analysis
The system exhibits clear separation of concerns with data, presentation, and navigation layers.

```mermaid
graph TB
subgraph "Presentation Layer"
Pages["Page Components<br/>Dashboard, Missions, Publish, Messages, Contracts"]
Layout["Layout & Navigation<br/>Header, Sidebar"]
end
subgraph "Data Layer"
Mock["Mock Data Module<br/>missions, tasks, conversations, contracts"]
Types["Type Definitions<br/>Interfaces & Enums"]
end
subgraph "Routing"
App["App Router<br/>Protected Routes"]
end
App --> Layout
Layout --> Pages
Pages --> Mock
Pages --> Types
Layout --> Types
Mock --> Types
```

**Diagram sources**
- [App.tsx](file://src/App.tsx#L17-L42)
- [Layout.tsx](file://src/components/layout/Layout.tsx#L10-L23)
- [Header.tsx](file://src/components/layout/Header.tsx#L31-L182)
- [Sidebar.tsx](file://src/components/layout/Sidebar.tsx#L47-L163)
- [Dashboard.tsx](file://src/pages/Dashboard.tsx#L45-L420)
- [Missions.tsx](file://src/pages/Missions.tsx#L39-L131)
- [Publish.tsx](file://src/pages/Publish.tsx#L52-L484)
- [Messages.tsx](file://src/pages/Messages.tsx#L24-L316)
- [Contracts.tsx](file://src/pages/Contracts.tsx#L38-L133)
- [mock.ts](file://src/data/mock.ts#L120-L429)
- [index.ts](file://src/types/index.ts#L67-L205)

**Section sources**
- [App.tsx](file://src/App.tsx#L17-L42)
- [mock.ts](file://src/data/mock.ts#L120-L429)
- [index.ts](file://src/types/index.ts#L67-L205)

## Performance Considerations
- **Client-Side Rendering**: All mission data is loaded client-side via mock data, which simplifies deployment but may impact initial load time for large datasets.
- **Component Re-rendering**: Mission filtering and search trigger re-computation of filtered lists; consider memoization for large datasets.
- **Real-Time Updates**: Current implementation uses mock data; real-time updates would require WebSocket connections or polling mechanisms.
- **Image Loading**: Avatar images are loaded from external URLs; consider lazy loading and caching strategies.
- **Chart Rendering**: Dashboard charts use recharts; ensure proper cleanup of chart instances to prevent memory leaks.

## Troubleshooting Guide
Common issues and their resolutions:

- **Mission Not Visible**: Verify mission status filters and search queries. Check that the mission status matches the current column view.
- **Publish Wizard Validation**: Ensure all required fields are filled before proceeding to the next step. Check that budget range is valid and skills are selected.
- **Message Sending Failures**: Confirm network connectivity and that the message input is not empty. Check browser console for JavaScript errors.
- **Contract Details Modal**: Ensure the selected contract exists in the mock data and that the modal is properly mounted.
- **Dashboard Stats**: Verify that mock data arrays contain sufficient entries for the dashboard components to render properly.

**Section sources**
- [Missions.tsx](file://src/pages/Missions.tsx#L39-L131)
- [Publish.tsx](file://src/pages/Publish.tsx#L85-L94)
- [Messages.tsx](file://src/pages/Messages.tsx#L40-L55)
- [Contracts.tsx](file://src/pages/Contracts.tsx#L125-L132)
- [mock.ts](file://src/data/mock.ts#L120-L429)

## Conclusion
The Mission Management system provides a comprehensive solution for managing missions from creation to completion. It offers a robust publishing workflow, intuitive mission browsing, real-time collaboration features, and milestone-based contract management. The modular architecture with mock data support enables rapid development and testing while maintaining clean separation of concerns. Future enhancements could include real-time data synchronization, advanced filtering capabilities, and expanded collaboration features.