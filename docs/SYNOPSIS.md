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
