# Presentation Content

## Project

Bug Tracking Management System

## Slide 1: Title

Bug Tracking Management System

Final Year Major Project using HTML + Tailwind, Laravel, MySQL, Swagger, Docker, and config-driven generation.

## Slide 2: Problem Statement

Manual handling of Bug Tracking Projects, Bug Tracking Tasks, Bug Tracking Issues, Bug Tracking Milestones, and Bug Tracking Team Members causes delays, duplicate entries, weak reporting, and poor tracking in the bug-tracking domain.

## Slide 3: Objectives

Provide secure login, domain workflows, analytics dashboard, reports, audit history, seed data, documented APIs, and student-ready project material.

## Slide 4: Existing System

Existing work is usually managed using paper registers, spreadsheets, or disconnected tools with limited validation and reporting.

## Slide 5: Proposed System

Bug Tracking Management System centralizes Bug Tracking Projects, Bug Tracking Tasks, Bug Tracking Issues, Bug Tracking Milestones, and Bug Tracking Team Members in one web application with a frontend dashboard, backend REST API, and MySQL storage.

## Slide 6: Technology Stack

Frontend: HTML + Tailwind
Backend: Laravel
Database: MySQL
API Docs: Swagger
Runtime: Docker Compose

## Slide 7: System Architecture

Browser frontend communicates with the Laravel API. The API validates requests, applies authentication, stores data in MySQL, and exposes Swagger documentation.

## Slide 8: Modules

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

## Slide 9: Database Design

The data model includes users, roles, audit logs, and domain collections for Bug Tracking Projects, Bug Tracking Tasks, Bug Tracking Issues, Bug Tracking Milestones, Bug Tracking Team Members. Key fields include Bug Tracking Projects with Bug Tracking Project Code, Bug Tracking Project Name, Bug Tracking Category, Project & Task Management Owner, Bug Tracking Project Status, Bug Tracking Project Code, Bug Tracking Client Name, Bug Tracking Deadline; Bug Tracking Tasks with Bug Tracking Task Code, Bug Tracking Task Name, Bug Tracking Category, Project & Task Management Owner, Bug Tracking Task Status, Bug Tracking Task Number, Bug Tracking Priority, Bug Tracking Due Date; Bug Tracking Issues with Bug Tracking Issue Code, Bug Tracking Issue Name, Bug Tracking Category, Project & Task Management Owner, Bug Tracking Issue Status, Bug Tracking Issue Number, Bug Tracking Severity, Bug Tracking Reported Date; Bug Tracking Milestones with Bug Tracking Milestone Code, Bug Tracking Milestone Name, Bug Tracking Category, Project & Task Management Owner, Bug Tracking Milestone Status, Bug Tracking Milestone Number, Bug Tracking Target Date, Bug Tracking Completion Rate; Bug Tracking Team Members with Bug Tracking TeamMember Code, Bug Tracking TeamMember Name, Bug Tracking Category, Project & Task Management Owner, Bug Tracking TeamMember Status, Bug Tracking Member Code, Bug Tracking Role, Bug Tracking Allocation.

## Slide 10: Screenshots Placeholder

Use screenshots from docs/screenshots: login page, dashboard, management pages, reports, audit log, and Swagger.

## Slide 11: Testing

Testing includes backend build, frontend build, Docker config, migration, seed, health endpoint, Swagger endpoint, login API, CRUD smoke test, browser smoke test, screenshots, and uniqueness validation.

## Slide 12: Future Scope

- Assign Task: Assign Task for bug tracking with clear steps, ownership, and audit-ready status updates.
- Resolve Issue: Resolve Issue for bug tracking with clear steps, ownership, and audit-ready status updates.
- Release Milestone: Release Milestone for bug tracking with clear steps, ownership, and audit-ready status updates.
- PDF/Excel export
- role-based permissions
- email/SMS notifications
- advanced analytics

## Slide 13: Conclusion

Bug Tracking Management System is major-project ready because it includes working code, workflows, analytics scope, seed data, Docker setup, validation, browser testing, screenshots, config-driven project material, and complete submission documentation.
