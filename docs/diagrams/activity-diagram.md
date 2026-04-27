# Activity Diagram

```mermaid
flowchart TD
  Start([Start]) --> Login[Login]
  Login --> Valid{Valid user?}
  Valid -- No --> Error[Show error]
  Error --> Login
  Valid -- Yes --> Dashboard[Open dashboard]
  Dashboard --> Manage[Manage Bug Tracking Projects]
  Manage --> Workflow[Run Assign Task]
  Workflow --> Report[View reports]
  Report --> Logout[Logout]
  Logout --> End([End])
```
