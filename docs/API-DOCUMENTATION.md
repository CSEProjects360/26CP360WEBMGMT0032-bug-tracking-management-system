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
