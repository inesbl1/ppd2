# User Profiles & Portfolio

<cite>
**Referenced Files in This Document**
- [Profile.tsx](file://src/pages/Profile.tsx)
- [mock.ts](file://src/data/mock.ts)
- [index.ts](file://src/types/index.ts)
- [AI.tsx](file://src/pages/AI.tsx)
- [Analytics.tsx](file://src/pages/Analytics.tsx)
- [Missions.tsx](file://src/pages/Missions.tsx)
- [Publish.tsx](file://src/pages/Publish.tsx)
- [App.tsx](file://src/App.tsx)
- [package.json](file://package.json)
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
This document describes the User Profiles & Portfolio system, focusing on profile management, portfolio showcase, skill assessment, and professional development tracking. It explains the user profile data model, verification processes, and role-based profile customization. It documents the portfolio management system, project showcasing, skill validation, and integration with the AI recommendation system. It also details profile completeness scoring, visibility controls, and professional networking features, including implementation patterns for profile updates, media handling for portfolios, and integration with the AI recommendation system. Role-based differences between freelancers and companies are highlighted, along with the mock data architecture supporting profile operations.

## Project Structure
The system is organized around React pages and shared data models:
- Pages: Profile, AI Behavioral Analysis, Analytics, Missions, Publish, and others
- Data: Mock data for users, missions, contracts, recommendations, and analytics
- Types: Strongly typed interfaces for users, projects, skills, contracts, and metrics
- Routing: Protected routes under a shared layout

```mermaid
graph TB
subgraph "Pages"
Profile["Profile Page"]
AIPage["AI Behavioral Analysis"]
AnalyticsPage["Performance Analytics"]
MissionsPage["Missions Management"]
PublishPage["Mission Publishing"]
end
subgraph "Data"
Mock["Mock Data"]
end
subgraph "Types"
Types["Type Definitions"]
end
subgraph "Routing"
App["App Router"]
end
App --> Profile
App --> AIPage
App --> AnalyticsPage
App --> MissionsPage
App --> PublishPage
Profile --> Mock
AIPage --> Mock
AnalyticsPage --> Mock
MissionsPage --> Mock
PublishPage --> Mock
Profile --> Types
AIPage --> Types
AnalyticsPage --> Types
MissionsPage --> Types
PublishPage --> Types
```

**Diagram sources**
- [App.tsx](file://src/App.tsx#L17-L42)
- [Profile.tsx](file://src/pages/Profile.tsx#L76-L361)
- [AI.tsx](file://src/pages/AI.tsx#L104-L466)
- [Analytics.tsx](file://src/pages/Analytics.tsx#L45-L451)
- [Missions.tsx](file://src/pages/Missions.tsx#L39-L131)
- [Publish.tsx](file://src/pages/Publish.tsx#L52-L485)
- [mock.ts](file://src/data/mock.ts#L1-L559)
- [index.ts](file://src/types/index.ts#L1-L235)

**Section sources**
- [App.tsx](file://src/App.tsx#L17-L42)
- [package.json](file://package.json#L1-L84)

## Core Components
- User Profile Page: Displays verified identity badges, stats, portfolio, skills, reviews, and work history.
- AI Behavioral Analysis: Provides behavioral insights, wellness metrics, and AI-driven recommendations.
- Performance Analytics: Shows key metrics, charts, peer benchmarking, and recent impact summaries.
- Missions Management: Kanban-style project tracking with filtering, search, and details modal.
- Mission Publishing: Multi-step wizard for creating missions with skills, budget, attachments, and review.
- Mock Data: Centralized fixtures for users, missions, contracts, recommendations, and analytics.
- Type System: Strong typing for users, projects, skills, contracts, and metrics.

**Section sources**
- [Profile.tsx](file://src/pages/Profile.tsx#L76-L361)
- [AI.tsx](file://src/pages/AI.tsx#L104-L466)
- [Analytics.tsx](file://src/pages/Analytics.tsx#L45-L451)
- [Missions.tsx](file://src/pages/Missions.tsx#L39-L131)
- [Publish.tsx](file://src/pages/Publish.tsx#L52-L485)
- [mock.ts](file://src/data/mock.ts#L1-L559)
- [index.ts](file://src/types/index.ts#L1-L235)

## Architecture Overview
The system follows a layered architecture:
- Presentation Layer: Pages render UI and orchestrate user interactions.
- Data Layer: Mock data provides realistic datasets for profiles, missions, contracts, and analytics.
- Type Layer: Shared TypeScript interfaces define the shape of all data structures.
- Routing Layer: React Router manages protected routes and navigation.

```mermaid
graph TB
UI_Profile["Profile UI"]
UI_AI["AI Insights UI"]
UI_Analytics["Analytics UI"]
UI_Missions["Missions UI"]
UI_Publish["Publish UI"]
Data_Mock["Mock Data"]
Types_Models["Type Definitions"]
Router_App["App Router"]
Router_App --> UI_Profile
Router_App --> UI_AI
Router_App --> UI_Analytics
Router_App --> UI_Missions
Router_App --> UI_Publish
UI_Profile --> Data_Mock
UI_AI --> Data_Mock
UI_Analytics --> Data_Mock
UI_Missions --> Data_Mock
UI_Publish --> Data_Mock
UI_Profile --> Types_Models
UI_AI --> Types_Models
UI_Analytics --> Types_Models
UI_Missions --> Types_Models
UI_Publish --> Types_Models
```

**Diagram sources**
- [App.tsx](file://src/App.tsx#L17-L42)
- [Profile.tsx](file://src/pages/Profile.tsx#L76-L361)
- [AI.tsx](file://src/pages/AI.tsx#L104-L466)
- [Analytics.tsx](file://src/pages/Analytics.tsx#L45-L451)
- [Missions.tsx](file://src/pages/Missions.tsx#L39-L131)
- [Publish.tsx](file://src/pages/Publish.tsx#L52-L485)
- [mock.ts](file://src/data/mock.ts#L1-L559)
- [index.ts](file://src/types/index.ts#L1-L235)

## Detailed Component Analysis

### User Profile Data Model
The profile system defines two primary user roles with distinct attributes:
- Freelancer: includes title, hourly rate, skills, portfolio, stats, and availability.
- Company: includes company name, industry, size, website, and stats.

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
+string link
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
Freelancer --> FreelancerStats : "has"
Company --> CompanyStats : "has"
```

**Diagram sources**
- [index.ts](file://src/types/index.ts#L2-L64)

**Section sources**
- [index.ts](file://src/types/index.ts#L2-L64)

### Profile Page: Verification, Stats, Portfolio, Skills, Reviews, Work History
The Profile page showcases:
- Verified identity badge and basic info
- Stats cards with progress indicators
- Portfolio grid with thumbnails and tech tags
- Skills tab with level badges and endorsements
- Reviews tab with star ratings
- Work history with status badges and feedback

```mermaid
sequenceDiagram
participant U as "User"
participant P as "Profile Page"
participant M as "Mock Data"
participant T as "Types"
U->>P : Open Profile
P->>M : Load currentUser
M-->>P : Freelancer data
P->>T : Use types for rendering
P-->>U : Display verified header, stats, portfolio, skills, reviews, history
```

**Diagram sources**
- [Profile.tsx](file://src/pages/Profile.tsx#L76-L361)
- [mock.ts](file://src/data/mock.ts#L17-L99)
- [index.ts](file://src/types/index.ts#L13-L64)

**Section sources**
- [Profile.tsx](file://src/pages/Profile.tsx#L76-L361)
- [mock.ts](file://src/data/mock.ts#L17-L99)
- [index.ts](file://src/types/index.ts#L13-L64)

### AI Recommendation System Integration
The AI Behavioral Analysis and Performance Analytics pages integrate AI recommendations and behavioral insights:
- AI Insights: Behavioral radar, wellness bar charts, and actionable insights
- Performance Analytics: Work quality score, reliability index, peer benchmarking, and recent impact summary
- Mock recommendations: Skill, rate, and portfolio suggestions

```mermaid
sequenceDiagram
participant U as "User"
participant A as "AI Page"
participant AN as "Analytics Page"
participant M as "Mock Data"
U->>A : Open AI Behavioral Analysis
A->>M : Load behavioralAnalysis, currentUser
M-->>A : Behavioral metrics and user stats
A-->>U : Render radar chart, insights, wellness metrics
U->>AN : Open Performance Analytics
AN->>M : Load performanceMetrics, aiRecommendations, peerBenchmarking
M-->>AN : Metrics and recommendations
AN-->>U : Render charts, recommendations, benchmarking
```

**Diagram sources**
- [AI.tsx](file://src/pages/AI.tsx#L104-L466)
- [Analytics.tsx](file://src/pages/Analytics.tsx#L45-L451)
- [mock.ts](file://src/data/mock.ts#L461-L559)

**Section sources**
- [AI.tsx](file://src/pages/AI.tsx#L104-L466)
- [Analytics.tsx](file://src/pages/Analytics.tsx#L45-L451)
- [mock.ts](file://src/data/mock.ts#L461-L559)

### Portfolio Management System
The portfolio is modeled as a collection of projects with metadata and technology tags. The Profile page renders a grid of project cards with thumbnails and categories.

```mermaid
flowchart TD
Start(["Load Portfolio"]) --> Iterate["Iterate Projects"]
Iterate --> Card["Render Project Card"]
Card --> Thumbnail["Display Thumbnail"]
Card --> Title["Show Title"]
Card --> Category["Show Category Badge"]
Card --> Description["Show Description"]
Card --> TechTags["Show Technology Tags"]
TechTags --> End(["Done"])
Description --> End
Category --> End
Title --> End
Thumbnail --> End
```

**Diagram sources**
- [Profile.tsx](file://src/pages/Profile.tsx#L166-L210)
- [index.ts](file://src/types/index.ts#L39-L47)

**Section sources**
- [Profile.tsx](file://src/pages/Profile.tsx#L166-L210)
- [index.ts](file://src/types/index.ts#L39-L47)

### Skill Assessment and Validation
Skills are represented with levels and endorsements. The Profile page displays skills with level badges and endorsement counts. The AI page surfaces skill development suggestions.

```mermaid
flowchart TD
LoadSkills["Load Skills from Mock"] --> Render["Render Skill Cards"]
Render --> LevelBadge["Apply Level Badge"]
Render --> Endorsements["Show Endorsement Count"]
LevelBadge --> Suggestions["AI Suggests New Skills"]
Endorsements --> Suggestions
Suggestions --> Action["Action Button"]
```

**Diagram sources**
- [Profile.tsx](file://src/pages/Profile.tsx#L212-L275)
- [AI.tsx](file://src/pages/AI.tsx#L65-L102)
- [mock.ts](file://src/data/mock.ts#L461-L486)
- [index.ts](file://src/types/index.ts#L32-L37)

**Section sources**
- [Profile.tsx](file://src/pages/Profile.tsx#L212-L275)
- [AI.tsx](file://src/pages/AI.tsx#L65-L102)
- [mock.ts](file://src/data/mock.ts#L461-L486)
- [index.ts](file://src/types/index.ts#L32-L37)

### Professional Development Tracking
Professional development is tracked via:
- Performance metrics: work quality score, reliability index, response time
- Peer benchmarking: percentile rankings
- Recent impact summary: project statuses, quality impact, feedback scores
- AI recommendations: targeted suggestions for skills, rates, and portfolio improvements

```mermaid
graph LR
Perf["Performance Metrics"]
Bench["Peer Benchmarking"]
Impact["Recent Impact Summary"]
Rec["AI Recommendations"]
Perf --> Impact
Bench --> Impact
Rec --> Impact
```

**Diagram sources**
- [Analytics.tsx](file://src/pages/Analytics.tsx#L45-L451)
- [AI.tsx](file://src/pages/AI.tsx#L104-L466)
- [mock.ts](file://src/data/mock.ts#L488-L559)

**Section sources**
- [Analytics.tsx](file://src/pages/Analytics.tsx#L45-L451)
- [AI.tsx](file://src/pages/AI.tsx#L104-L466)
- [mock.ts](file://src/data/mock.ts#L488-L559)

### Role-Based Profile Differences
- Freelancer profile emphasizes technical skills, hourly rate, portfolio, and client satisfaction metrics.
- Company profile emphasizes company branding, industry, size, and hiring statistics.

```mermaid
classDiagram
class FreelancerProfile {
+title
+hourlyRate
+skills[]
+portfolio[]
+stats
+availability
}
class CompanyProfile {
+companyName
+industry
+size
+website
+stats
}
FreelancerProfile <..> CompanyProfile : "Different Fields"
```

**Diagram sources**
- [index.ts](file://src/types/index.ts#L13-L30)

**Section sources**
- [index.ts](file://src/types/index.ts#L13-L30)

### Implementation Patterns for Profile Updates
- Controlled updates via form components and state management
- Mock data updates simulate persistence for demonstration
- Tabs-based navigation organizes profile sections

**Section sources**
- [Profile.tsx](file://src/pages/Profile.tsx#L76-L361)

### Media Handling for Portfolios
- Project thumbnails are rendered from URLs
- Technology tags are displayed as interactive badges
- Hover effects enhance user experience for portfolio items

**Section sources**
- [Profile.tsx](file://src/pages/Profile.tsx#L166-L210)
- [index.ts](file://src/types/index.ts#L39-L47)

### Verification Processes
- Identity verification badge is displayed prominently on the profile header
- Verified flag is part of the base user model

**Section sources**
- [Profile.tsx](file://src/pages/Profile.tsx#L96-L99)
- [index.ts](file://src/types/index.ts#L2-L11)

### Visibility Controls
- Profile visibility metrics are shown in analytics
- Recommendations aim to improve profile exposure

**Section sources**
- [Analytics.tsx](file://src/pages/Analytics.tsx#L71-L106)
- [mock.ts](file://src/data/mock.ts#L461-L486)

### Professional Networking Features
- Messaging and hiring actions are present in the profile header
- Missions and contracts pages facilitate networking and collaboration

**Section sources**
- [Profile.tsx](file://src/pages/Profile.tsx#L113-L122)
- [Missions.tsx](file://src/pages/Missions.tsx#L39-L131)
- [mock.ts](file://src/data/mock.ts#L383-L429)

### Mock Data Architecture Supporting Profile Operations
- Centralized mock data exports for users, missions, contracts, recommendations, and analytics
- Strong typing ensures consistency across components

**Section sources**
- [mock.ts](file://src/data/mock.ts#L1-L559)
- [index.ts](file://src/types/index.ts#L1-L235)

## Dependency Analysis
The system relies on:
- React and React Router for routing and UI composition
- Radix UI primitives for accessible components
- Recharts for data visualization
- Tailwind CSS for styling

```mermaid
graph TB
React["React"]
Router["React Router"]
Radix["Radix UI"]
Recharts["Recharts"]
Tailwind["Tailwind CSS"]
App --> React
App --> Router
Profile --> Radix
AI --> Recharts
Analytics --> Recharts
Missions --> Radix
Publish --> Radix
AI --> Radix
Analytics --> Radix
Profile --> Tailwind
AI --> Tailwind
Analytics --> Tailwind
Missions --> Tailwind
Publish --> Tailwind
```

**Diagram sources**
- [package.json](file://package.json#L12-L61)
- [App.tsx](file://src/App.tsx#L17-L42)

**Section sources**
- [package.json](file://package.json#L12-L61)

## Performance Considerations
- Use virtualized lists for large datasets (not currently implemented)
- Lazy load images and charts to reduce initial payload
- Debounce search filters for improved responsiveness
- Optimize chart rendering by avoiding unnecessary re-renders

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
- If profile data does not display, verify mock data exports and type definitions.
- If charts fail to render, ensure Recharts is installed and configured.
- If routing issues occur, confirm route paths and layout wrapping.

**Section sources**
- [mock.ts](file://src/data/mock.ts#L1-L559)
- [index.ts](file://src/types/index.ts#L1-L235)
- [package.json](file://package.json#L12-L61)

## Conclusion
The User Profiles & Portfolio system integrates role-based profiles, portfolio showcases, skill assessments, and AI-driven professional development insights. The mock data architecture and strong typing enable rapid iteration and reliable UI rendering. The system’s modular pages and shared types support scalable enhancements for verification, visibility controls, and networking features.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices
- Additional pages (Contracts, Messages, Payments) are part of the routing structure and complement the profile ecosystem.

**Section sources**
- [App.tsx](file://src/App.tsx#L17-L42)