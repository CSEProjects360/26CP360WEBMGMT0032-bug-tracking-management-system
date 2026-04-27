# Bug Tracking Management System Project Report

Generated on 2026-04-27.

# Synopsis

## Project Title

Bug Tracking Management System

## Project Category

Project / Task

## Synopsis

Bug Tracking Management System is a web-based management system designed to help users manage Bug Tracking Projects, Bug Tracking Tasks, Bug Tracking Issues, Bug Tracking Milestones, and Bug Tracking Team Members through a secure dashboard, structured CRUD workflows, reports, and audit history.

The project uses the Student Project Factory management template and adapts it for the bug-tracking domain. It includes domain-specific modules, sample seed data, dashboard statistics, API documentation, and demo credentials so students can run and explain the project confidently.

## Main Features

- Assign Task: Assign Task for bug tracking with clear steps, ownership, and audit-ready status updates.
- Resolve Issue: Resolve Issue for bug tracking with clear steps, ownership, and audit-ready status updates.
- Release Milestone: Release Milestone for bug tracking with clear steps, ownership, and audit-ready status updates.

## Main Modules

- Dashboard
- Bug Tracking Projects
- Bug Tracking Tasks
- Bug Tracking Issues
- Bug Tracking Milestones
- Bug Tracking Team Members
- Assign Task
- Resolve Issue
- Release Milestone
- Reports
- Audit Trail

## Technology Stack

- Frontend: HTML + Tailwind
- Backend: Laravel
- Database: MySQL
- API Docs: Swagger
- Runtime: Docker Compose

## Domain Entities

- Bug Tracking Projects: Bug Tracking Project Code, Bug Tracking Project Name, Bug Tracking Category, Project & Task Management Owner, Bug Tracking Project Status, Bug Tracking Project Code, Bug Tracking Client Name, Bug Tracking Deadline
- Bug Tracking Tasks: Bug Tracking Task Code, Bug Tracking Task Name, Bug Tracking Category, Project & Task Management Owner, Bug Tracking Task Status, Bug Tracking Task Number, Bug Tracking Priority, Bug Tracking Due Date
- Bug Tracking Issues: Bug Tracking Issue Code, Bug Tracking Issue Name, Bug Tracking Category, Project & Task Management Owner, Bug Tracking Issue Status, Bug Tracking Issue Number, Bug Tracking Severity, Bug Tracking Reported Date
- Bug Tracking Milestones: Bug Tracking Milestone Code, Bug Tracking Milestone Name, Bug Tracking Category, Project & Task Management Owner, Bug Tracking Milestone Status, Bug Tracking Milestone Number, Bug Tracking Target Date, Bug Tracking Completion Rate
- Bug Tracking Team Members: Bug Tracking TeamMember Code, Bug Tracking TeamMember Name, Bug Tracking Category, Project & Task Management Owner, Bug Tracking TeamMember Status, Bug Tracking Member Code, Bug Tracking Role, Bug Tracking Allocation

## Domain Workflows

- Assign Task: Select Project -> Choose Owner -> Set Priority -> Confirm Assignment
- Resolve Issue: Review Issue -> Add Fix Notes -> Verify Resolution -> Close Issue
- Release Milestone: Review Tasks -> Confirm QA -> Publish Milestone -> Update Report

## Demo Access

```txt
Email: admin@example.com
Password: Admin@123
```


---

# Abstract

Bug Tracking Management System is developed to simplify and digitize the daily operations of a bug-tracking management environment. Manual record keeping can cause delays, duplicate entries, weak reporting, and difficulty in tracking important activities. This system provides a centralized platform for managing Bug Tracking Projects, Bug Tracking Tasks, Bug Tracking Issues, Bug Tracking Milestones, and Bug Tracking Team Members with proper authentication, validation, reports, and audit logs.

The application follows a modular architecture with separate frontend, backend, and database layers. The frontend uses HTML + Tailwind to provide a clean student-friendly dashboard, while the backend uses Laravel to expose REST APIs documented through Swagger. MySQL stores structured data such as Bug Tracking Projects, Bug Tracking Tasks, Bug Tracking Issues, Bug Tracking Milestones, and Bug Tracking Team Members and configured domain workflows.

The project includes seed data based on bugs with reproduction steps, environment, severity, and build number, testers and developers with product assignments, and Assign Task, Resolve Issue, Release Milestone. This makes the system easy to demonstrate during project reviews, viva sessions, and final-year submissions.


---

# Problem Statement

Organizations in the bug-tracking domain often manage Bug Tracking Projects, Bug Tracking Tasks, Bug Tracking Issues, Bug Tracking Milestones, and Bug Tracking Team Members using paper registers, spreadsheets, or disconnected tools. These methods become difficult to maintain as data volume increases.

## Existing Problems

- Data is scattered across multiple files or registers.
- Searching and updating Bug Tracking Projects takes unnecessary time.
- Reports are prepared manually and may contain mistakes.
- Tracking Assign Task and recent activity is difficult.
- There is no consistent audit history for important changes.
- Students and administrators cannot easily demonstrate a complete digital workflow.

## Proposed Problem Solution

Bug Tracking Management System solves these issues by providing a centralized web application with login, dashboard statistics, CRUD modules, reports, seed data, and documented APIs. The system is designed so that users can manage Bug Tracking Projects, Bug Tracking Tasks, Bug Tracking Issues, Bug Tracking Milestones, and Bug Tracking Team Members in a structured and reliable way.


---

# Objectives

The main objective of Bug Tracking Management System is to build a complete and easy-to-understand management system for the bug-tracking domain.

## Primary Objectives

- Provide secure admin login and protected dashboard access.
- Manage Bug Tracking Projects, Bug Tracking Tasks, Bug Tracking Issues, Bug Tracking Milestones, and Bug Tracking Team Members using CRUD operations.
- Store all project data in MySQL.
- Provide dashboard statistics such as Active Projects, Open Tasks, Critical Issues, and Milestones Due.
- Generate reports for monitoring and decision-making.
- Maintain audit logs for important user actions.
- Provide Swagger API documentation for backend testing.
- Include seed data for quick demonstration.

## Learning Objectives

- Understand full-stack project structure.
- Learn REST API design using Laravel.
- Practice database modeling and relationships.
- Build reusable frontend components.
- Use Docker Compose for local deployment.
- Prepare documentation required for college submission.


---

# Major Project Profile

## Project Category

Final Year Major Project

## Complexity

advanced

## Problem Depth

Bug Tracking Management System is positioned as a final-year major project.

## Advanced Modules

- Advanced module enrichment not available.

## Major Workflows

- Workflow enrichment not available.

## Analytics Reports

- Analytics enrichment not available.

## Config-Driven Generation Scope

Generation mode: deterministic-config

- Domain configuration was used for modules, workflows, seed data, and documentation.

## Acceptance Tests

- Standard validation checks apply.


---

# System Requirements

## Functional Requirements

- The system shall allow admin login using demo credentials.
- The system shall display dashboard statistics for Bug Tracking Management System.
- The system shall allow users to create, view, update, and delete Bug Tracking Projects, Bug Tracking Tasks, Bug Tracking Issues, Bug Tracking Milestones, and Bug Tracking Team Members.
- The system shall support searching and filtering Bug Tracking Projects.
- The system shall provide reports for key project data.
- The system shall maintain audit logs for important actions.
- The system shall expose REST APIs with Swagger documentation.

## Non-Functional Requirements

- The system should be easy to run locally.
- The UI should be simple and student-friendly.
- API responses should be structured and consistent.
- The database should support project data and domain-specific seed data.
- The project should be portable through Docker Compose.
- Documentation should be clear enough for viva and submission.

## Users

- Admin
- Staff or operator
- Viewer or report user


---

# Software Requirements

## Development Software

- Node.js 20 or later
- pnpm package manager
- Docker Desktop or Docker Engine
- MySQL, provided through Docker Compose or local configuration
- VS Code, Cursor, or another code editor
- Git

## Application Software

- Frontend: HTML + Tailwind
- Backend framework: Laravel
- Database: MySQL
- API documentation: Swagger
- Authentication: JWT-based auth structure

## Browser Requirement

Any modern browser such as Chrome, Edge, Firefox, or Safari can be used to access the frontend and Swagger documentation.


---

# Hardware Requirements

## Minimum Requirements

- Processor: Dual-core processor
- RAM: 4 GB
- Storage: 2 GB free space
- Network: Localhost access for frontend, backend, and database services

## Recommended Requirements

- Processor: Quad-core processor
- RAM: 8 GB or more
- Storage: 5 GB free space
- Docker-compatible development machine

## Deployment Environment

For college demonstration, the project can run on a laptop using Docker Compose. A separate production server is not required for basic project submission.


---

# Module Description

Bug Tracking Management System is divided into modules so each part of the system has a clear responsibility.

## Core Modules

- Dashboard: Shows Bug Tracking Projects, Bug Tracking Tasks, Bug Tracking Issues, Bug Tracking Milestones, and Bug Tracking Team Members statistics, insight panels, and domain workflow status.
- Bug Tracking Projects: Manages bug tracking projects with bug tracking project code, bug tracking project name, bug tracking category, project & task management owner, bug tracking project status, bug tracking project code, bug tracking client name, bug tracking deadline.
- Bug Tracking Tasks: Manages bug tracking tasks with bug tracking task code, bug tracking task name, bug tracking category, project & task management owner, bug tracking task status, bug tracking task number, bug tracking priority, bug tracking due date.
- Bug Tracking Issues: Manages bug tracking issues with bug tracking issue code, bug tracking issue name, bug tracking category, project & task management owner, bug tracking issue status, bug tracking issue number, bug tracking severity, bug tracking reported date.
- Bug Tracking Milestones: Manages bug tracking milestones with bug tracking milestone code, bug tracking milestone name, bug tracking category, project & task management owner, bug tracking milestone status, bug tracking milestone number, bug tracking target date, bug tracking completion rate.
- Bug Tracking Team Members: Manages bug tracking team members with bug tracking teammember code, bug tracking teammember name, bug tracking category, project & task management owner, bug tracking teammember status, bug tracking member code, bug tracking role, bug tracking allocation.
- Assign Task: Supports workflow steps such as Select Project, Choose Owner, Set Priority, Confirm Assignment.
- Resolve Issue: Supports workflow steps such as Review Issue, Add Fix Notes, Verify Resolution, Close Issue.
- Release Milestone: Supports workflow steps such as Review Tasks, Confirm QA, Publish Milestone, Update Report.
- Reports: Provides summary views for Bug Tracking Projects, Bug Tracking Tasks, Bug Tracking Issues, Bug Tracking Milestones, and Bug Tracking Team Members and configured workflows.
- Audit Trail: Tracks important actions performed in the system.

## Domain Entities

- Bug Tracking Projects: Bug Tracking Project Code, Bug Tracking Project Name, Bug Tracking Category, Project & Task Management Owner, Bug Tracking Project Status, Bug Tracking Project Code, Bug Tracking Client Name, Bug Tracking Deadline
- Bug Tracking Tasks: Bug Tracking Task Code, Bug Tracking Task Name, Bug Tracking Category, Project & Task Management Owner, Bug Tracking Task Status, Bug Tracking Task Number, Bug Tracking Priority, Bug Tracking Due Date
- Bug Tracking Issues: Bug Tracking Issue Code, Bug Tracking Issue Name, Bug Tracking Category, Project & Task Management Owner, Bug Tracking Issue Status, Bug Tracking Issue Number, Bug Tracking Severity, Bug Tracking Reported Date
- Bug Tracking Milestones: Bug Tracking Milestone Code, Bug Tracking Milestone Name, Bug Tracking Category, Project & Task Management Owner, Bug Tracking Milestone Status, Bug Tracking Milestone Number, Bug Tracking Target Date, Bug Tracking Completion Rate
- Bug Tracking Team Members: Bug Tracking TeamMember Code, Bug Tracking TeamMember Name, Bug Tracking Category, Project & Task Management Owner, Bug Tracking TeamMember Status, Bug Tracking Member Code, Bug Tracking Role, Bug Tracking Allocation

## Domain Workflows

- Assign Task: Select Project -> Choose Owner -> Set Priority -> Confirm Assignment
- Resolve Issue: Review Issue -> Add Fix Notes -> Verify Resolution -> Close Issue
- Release Milestone: Review Tasks -> Confirm QA -> Publish Milestone -> Update Report

## Dashboard Statistics

- Active Projects
- Open Tasks
- Critical Issues
- Milestones Due

## Unique Domain Features

- Assign Task: Assign Task for bug tracking with clear steps, ownership, and audit-ready status updates.
- Resolve Issue: Resolve Issue for bug tracking with clear steps, ownership, and audit-ready status updates.
- Release Milestone: Release Milestone for bug tracking with clear steps, ownership, and audit-ready status updates.

## Seed Data Theme

- Primary Data: bugs with reproduction steps, environment, severity, and build number
- People / Owners: testers and developers with product assignments
- Workflows: Assign Task, Resolve Issue, Release Milestone


---

# ER Diagram

This ER diagram describes the main database relationships for Bug Tracking Management System.

```mermaid
erDiagram
  USERS ||--o{ AUDIT_LOGS : performs
  USERS ||--o{ DOMAIN_ITEMS : manages
  DOMAIN_ITEMS ||--o{ AUDIT_LOGS : tracks
  USERS {
    uuid id
    string name
    string email
    string role
  }
  DOMAIN_ITEMS {
    uuid id
    string entityName
    json payload
    string status
  }
  AUDIT_LOGS {
    uuid id
    string action
    string entity
    datetime createdAt
  }
```

## Domain Mapping

The data model includes users, roles, audit logs, and domain collections for Bug Tracking Projects, Bug Tracking Tasks, Bug Tracking Issues, Bug Tracking Milestones, Bug Tracking Team Members. Key fields include Bug Tracking Projects with Bug Tracking Project Code, Bug Tracking Project Name, Bug Tracking Category, Project & Task Management Owner, Bug Tracking Project Status, Bug Tracking Project Code, Bug Tracking Client Name, Bug Tracking Deadline; Bug Tracking Tasks with Bug Tracking Task Code, Bug Tracking Task Name, Bug Tracking Category, Project & Task Management Owner, Bug Tracking Task Status, Bug Tracking Task Number, Bug Tracking Priority, Bug Tracking Due Date; Bug Tracking Issues with Bug Tracking Issue Code, Bug Tracking Issue Name, Bug Tracking Category, Project & Task Management Owner, Bug Tracking Issue Status, Bug Tracking Issue Number, Bug Tracking Severity, Bug Tracking Reported Date; Bug Tracking Milestones with Bug Tracking Milestone Code, Bug Tracking Milestone Name, Bug Tracking Category, Project & Task Management Owner, Bug Tracking Milestone Status, Bug Tracking Milestone Number, Bug Tracking Target Date, Bug Tracking Completion Rate; Bug Tracking Team Members with Bug Tracking TeamMember Code, Bug Tracking TeamMember Name, Bug Tracking Category, Project & Task Management Owner, Bug Tracking TeamMember Status, Bug Tracking Member Code, Bug Tracking Role, Bug Tracking Allocation.

## Entity Field Summary

- Bug Tracking Projects: Bug Tracking Project Code, Bug Tracking Project Name, Bug Tracking Category, Project & Task Management Owner, Bug Tracking Project Status, Bug Tracking Project Code, Bug Tracking Client Name, Bug Tracking Deadline
- Bug Tracking Tasks: Bug Tracking Task Code, Bug Tracking Task Name, Bug Tracking Category, Project & Task Management Owner, Bug Tracking Task Status, Bug Tracking Task Number, Bug Tracking Priority, Bug Tracking Due Date
- Bug Tracking Issues: Bug Tracking Issue Code, Bug Tracking Issue Name, Bug Tracking Category, Project & Task Management Owner, Bug Tracking Issue Status, Bug Tracking Issue Number, Bug Tracking Severity, Bug Tracking Reported Date
- Bug Tracking Milestones: Bug Tracking Milestone Code, Bug Tracking Milestone Name, Bug Tracking Category, Project & Task Management Owner, Bug Tracking Milestone Status, Bug Tracking Milestone Number, Bug Tracking Target Date, Bug Tracking Completion Rate
- Bug Tracking Team Members: Bug Tracking TeamMember Code, Bug Tracking TeamMember Name, Bug Tracking Category, Project & Task Management Owner, Bug Tracking TeamMember Status, Bug Tracking Member Code, Bug Tracking Role, Bug Tracking Allocation


---

# UML Diagrams

## Use Case Diagram

```mermaid
flowchart LR
  Admin((Admin))
  Staff((Staff))
  Viewer((Viewer))

  Login[Login]
  Dashboard[View Dashboard]
  ManagePrimary[Manage Bug Tracking Projects]
  ManageWorkflow[Run Assign Task]
  Reports[View Reports]
  Audit[View Audit Log]

  Admin --> Login
  Staff --> Login
  Viewer --> Login
  Admin --> Dashboard
  Staff --> Dashboard
  Viewer --> Dashboard
  Admin --> ManagePrimary
  Staff --> ManagePrimary
  Admin --> ManageWorkflow
  Staff --> ManageWorkflow
  Admin --> Reports
  Viewer --> Reports
  Admin --> Audit
```

## Class Diagram

```mermaid
classDiagram
  class User {
    +id
    +name
    +email
    +role
  }
  class DomainItem {
    +id
    +entityName
    +payload
    +status
  }
  class AuditLog {
    +id
    +action
    +entity
    +createdAt
  }

  User "1" --> "*" DomainItem
  DomainItem "1" --> "*" AuditLog
  User "1" --> "*" AuditLog
```

## Sequence Diagram

```mermaid
sequenceDiagram
  actor Admin
  participant UI as Frontend
  participant API as Backend API
  participant DB as MySQL

  Admin->>UI: Submit login
  UI->>API: POST /api/auth/login
  API->>DB: Verify user
  DB-->>API: User found
  API-->>UI: JWT token
  Admin->>UI: Create Bug Tracking Projects
  UI->>API: POST /api/domain/BugTrackingProject
  API->>DB: Save BugTrackingProject
  API-->>UI: Created response
```


---

# API Documentation

The backend exposes REST APIs for Bug Tracking Management System. Swagger documentation is available at:

```txt
http://localhost:18080/api/docs
```

## Authentication

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/api/auth/login` | Login and receive an access token |

## Common APIs

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/health` | Check backend health |
| GET | `/api/dashboard/stats` | Fetch dashboard statistics |
| GET | `/api/reports/summary` | View report summary |
| GET | `/api/audit-log` | View audit history |

## Domain APIs

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/domain/BugTrackingProject` | List Bug Tracking Projects |
| POST | `/api/domain/BugTrackingProject` | Create Bug Tracking Projects entry |
| GET | `/api/domain/BugTrackingTask` | List Bug Tracking Tasks |
| POST | `/api/domain/BugTrackingTask` | Create Bug Tracking Tasks entry |
| GET | `/api/domain/BugTrackingIssue` | List Bug Tracking Issues |
| POST | `/api/domain/BugTrackingIssue` | Create Bug Tracking Issues entry |
| GET | `/api/domain/BugTrackingMilestone` | List Bug Tracking Milestones |
| POST | `/api/domain/BugTrackingMilestone` | Create Bug Tracking Milestones entry |
| GET | `/api/domain/BugTrackingTeamMember` | List Bug Tracking Team Members |
| POST | `/api/domain/BugTrackingTeamMember` | Create Bug Tracking Team Members entry |

## Demo Login

```json
{
  "email": "admin@example.com",
  "password": "Admin@123"
}
```


---

# Test Cases

| Test Case ID | Scenario | Steps | Expected Result |
| --- | --- | --- | --- |
| TC-001 | Admin login | Enter valid demo credentials and submit | Dashboard opens successfully |
| TC-002 | Invalid login | Enter wrong password and submit | Error message is displayed |
| TC-003 | View dashboard | Login and open dashboard | Statistics for Active Projects, Open Tasks, Critical Issues, and Milestones Due are shown |
| TC-004 | Create BugTrackingProject | Open Bug Tracking Projects page and submit valid form | New BugTrackingProject entry is created |
| TC-005 | Edit record | Update an existing Bug Tracking Projects item | Updated values are saved |
| TC-006 | Delete record | Delete an existing item after confirmation | Item is removed or marked inactive |
| TC-007 | Search Bug Tracking Projects | Search by domain fields | Matching Bug Tracking Projects are displayed |
| TC-008 | View reports | Open reports page | Summary report loads correctly |
| TC-009 | Swagger check | Open `/api/docs` | Swagger documentation is visible |
| TC-010 | Health check | Call `/api/health` | API returns healthy status |

## Domain-Specific Test Focus

The tester should verify that seed data correctly represents bugs with reproduction steps, environment, severity, and build number, testers and developers with product assignments, and Assign Task, Resolve Issue, Release Milestone.


---

# Future Scope

Bug Tracking Management System can be extended with more advanced features after the base project is complete.

## Possible Enhancements

- Add role-based permissions for each module.
- Add advanced analytics and charts.
- Add PDF and Excel export for reports.
- Add email or SMS notifications.
- Add file upload support for documents and receipts.
- Add multi-branch or multi-location support.
- Add mobile-friendly progressive web app behavior.
- Add automated backups for MySQL.
- Add approval workflows for important Assign Task actions.

## Domain-Specific Enhancements

- Assign Task: Assign Task for bug tracking with clear steps, ownership, and audit-ready status updates.
- Resolve Issue: Resolve Issue for bug tracking with clear steps, ownership, and audit-ready status updates.
- Release Milestone: Release Milestone for bug tracking with clear steps, ownership, and audit-ready status updates.


---

# Conclusion

Bug Tracking Management System provides a complete full-stack management project for the bug-tracking domain. It solves common problems related to manual record keeping, slow searching, weak reporting, and lack of centralized data.

The system includes secure login, dashboard statistics, CRUD modules, reports, audit logs, seed data, API documentation, and Docker-based setup. The project also helps students understand frontend development, backend APIs, database design, authentication, deployment, and project documentation.

Overall, Bug Tracking Management System is suitable for college demonstrations, viva preparation, and final-year project submission because it combines practical domain features with a clear and explainable technical architecture.

