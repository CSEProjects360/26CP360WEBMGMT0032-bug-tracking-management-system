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
