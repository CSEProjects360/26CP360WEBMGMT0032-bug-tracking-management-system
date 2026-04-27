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
