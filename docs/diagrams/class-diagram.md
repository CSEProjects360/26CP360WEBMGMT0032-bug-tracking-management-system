# Class Diagram

```mermaid
classDiagram
  class User {
    +id
    +name
    +email
    +role
  }
  class BugTrackingProject {
    +projectCode
    +name
    +category
    +ownerName
    +status
    +projectCode
  }
  class BugTrackingTask {
    +taskCode
    +name
    +category
    +ownerName
    +status
    +taskNo
  }
  class BugTrackingIssue {
    +issueCode
    +name
    +category
    +ownerName
    +status
    +issueNo
  }
  class BugTrackingMilestone {
    +milestoneCode
    +name
    +category
    +ownerName
    +status
    +milestoneNo
  }
  class BugTrackingTeamMember {
    +teamMemberCode
    +name
    +category
    +ownerName
    +status
    +memberCode
  }
  class AuditLog {
    +id
    +action
    +entity
    +createdAt
  }
  BugTrackingProject --> BugTrackingTask
  BugTrackingProject --> BugTrackingIssue
  BugTrackingProject --> BugTrackingMilestone
  BugTrackingProject --> BugTrackingTeamMember
  User --> AuditLog
```
