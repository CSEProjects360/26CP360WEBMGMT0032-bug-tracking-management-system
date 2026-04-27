window.PROJECT_CONFIG = {
  "projectName": "bug-tracking-management-system",
  "displayName": "Bug Tracking",
  "shortDescription": "Bug Tracking for project & task management workflows, dashboard tracking, domain records, reports, and audit history.",
  "longDescription": "A student-ready bug tracking generated from the management template with domain modules, seed data, reports, Swagger docs, Docker support, screenshots, viva questions, PPT content, and submission documentation.",
  "targetUsers": [
    "Project Admin",
    "Project Manager",
    "Developer",
    "Reviewer"
  ],
  "useCases": [
    "Manage bug tracking projects for Bug Tracking",
    "Track bug tracking tasks and operational ownership",
    "Run assign task workflow",
    "Generate bug tracking reports and audit history"
  ],
  "projectCategory": "web",
  "projectCategoryName": "Web Application",
  "category": "Management",
  "layoutVariant": "process-board",
  "visualIdentity": {
    "icon": "KanbanSquare",
    "heroTitle": "Bug Tracking Workspace",
    "heroSubtitle": "Bug Tracking workspace for bug tracking projects, bug tracking tasks, bug tracking issues, bug tracking milestones, guided workflows, reports, and audit history.",
    "vectorTitle": "Bug Tracking vector dashboard",
    "vectorMotifs": [
      "Bug Tracking Projects",
      "Bug Tracking Tasks",
      "Bug Tracking Issues",
      "Bug Tracking Milestones",
      "Bug Tracking Team Members"
    ],
    "badge": "Delivery Major Project",
    "vectorStyle": "project-task-dashboard"
  },
  "sidebarGroups": [
    {
      "group": "Delivery Operations",
      "items": [
        {
          "label": "Dashboard",
          "icon": "KanbanSquare",
          "route": "/dashboard",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 1
        },
        {
          "label": "Bug Tracking Projects",
          "icon": "FolderKanban",
          "route": "/bug-tracking-projects",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 2
        },
        {
          "label": "Bug Tracking Tasks",
          "icon": "ListChecks",
          "route": "/bug-tracking-tasks",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 3
        },
        {
          "label": "Bug Tracking Issues",
          "icon": "Bug",
          "route": "/bug-tracking-issues",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 4
        },
        {
          "label": "Bug Tracking Milestones",
          "icon": "Flag",
          "route": "/bug-tracking-milestones",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 5
        },
        {
          "label": "Bug Tracking Team Members",
          "icon": "UsersRound",
          "route": "/bug-tracking-team-members",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 6
        },
        {
          "label": "Assign Task",
          "icon": "GitPullRequestArrow",
          "route": "/bug-tracking-workflows/assign-task",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 7
        },
        {
          "label": "Resolve Issue",
          "icon": "GitPullRequestArrow",
          "route": "/bug-tracking-workflows/resolve-issue",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 8
        },
        {
          "label": "Release Milestone",
          "icon": "GitPullRequestArrow",
          "route": "/bug-tracking-workflows/release-milestone",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 9
        },
        {
          "label": "Reports",
          "icon": "ChartGantt",
          "route": "/reports",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 10
        },
        {
          "label": "Audit Trail",
          "icon": "History",
          "route": "/audit-logs",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 11
        }
      ]
    }
  ],
  "entities": [
    {
      "name": "BugTrackingProject",
      "plural": "Bug Tracking Projects",
      "route": "/bug-tracking-projects",
      "icon": "FolderKanban",
      "fields": [
        {
          "name": "projectCode",
          "label": "Bug Tracking Project Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Bug Tracking Project Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Bug Tracking Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Project & Task Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Bug Tracking Project Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "projectCode",
          "label": "Bug Tracking Project Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "clientName",
          "label": "Bug Tracking Client Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "deadline",
          "label": "Bug Tracking Deadline",
          "type": "date",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "relationships": [],
      "page": {
        "title": "Bug Tracking Projects",
        "createAction": "Add Bug Tracking Project",
        "intro": "Bug Tracking uses bug tracking projects to handle bug tracking operations with domain-specific tracking.",
        "searchPlaceholder": "Search bug tracking projects by code, name, category, owner, or status...",
        "emptyState": "No bug tracking projects have been added yet.",
        "successMessage": "Bug Tracking Project saved successfully.",
        "validationMessage": "Please enter valid bug tracking projects details."
      },
      "seed": [
        {
          "projectCode": "BTP-2026-0001",
          "name": "Aarav Sharma",
          "category": "Bug Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "clientName": "Aarav Sharma",
          "deadline": "2026-05-01",
          "title": "Bug Tracking Bug Ticket"
        },
        {
          "projectCode": "BTP-2026-0002",
          "name": "Diya Patel",
          "category": "Bug Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "clientName": "Diya Patel",
          "deadline": "2026-05-02",
          "title": "Bug Tracking Milestone Review"
        },
        {
          "projectCode": "BTP-2026-0003",
          "name": "Rohan Mehta",
          "category": "Bug Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "clientName": "Rohan Mehta",
          "deadline": "2026-05-03",
          "title": "Bug Tracking Release Checklist"
        },
        {
          "projectCode": "BTP-2026-0004",
          "name": "Ananya Rao",
          "category": "Bug Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "clientName": "Ananya Rao",
          "deadline": "2026-05-04",
          "title": "Bug Tracking Sprint Task"
        },
        {
          "projectCode": "BTP-2026-0005",
          "name": "Kabir Singh",
          "category": "Bug Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "clientName": "Kabir Singh",
          "deadline": "2026-05-05",
          "title": "Bug Tracking Bug Ticket"
        },
        {
          "projectCode": "BTP-2026-0006",
          "name": "Isha Nair",
          "category": "Bug Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "clientName": "Isha Nair",
          "deadline": "2026-05-06",
          "title": "Bug Tracking Milestone Review"
        },
        {
          "projectCode": "BTP-2026-0007",
          "name": "Arjun Verma",
          "category": "Bug Review",
          "ownerName": "Arjun Verma",
          "status": "Active",
          "clientName": "Arjun Verma",
          "deadline": "2026-05-07",
          "title": "Bug Tracking Release Checklist"
        },
        {
          "projectCode": "BTP-2026-0008",
          "name": "Meera Iyer",
          "category": "Bug Support",
          "ownerName": "Meera Iyer",
          "status": "Pending Review",
          "clientName": "Meera Iyer",
          "deadline": "2026-05-08",
          "title": "Bug Tracking Sprint Task"
        },
        {
          "projectCode": "BTP-2026-0009",
          "name": "Vivaan Joshi",
          "category": "Bug Operations",
          "ownerName": "Vivaan Joshi",
          "status": "Approved",
          "clientName": "Vivaan Joshi",
          "deadline": "2026-05-09",
          "title": "Bug Tracking Bug Ticket"
        },
        {
          "projectCode": "BTP-2026-0010",
          "name": "Sara Khan",
          "category": "Bug Service",
          "ownerName": "Sara Khan",
          "status": "In Progress",
          "clientName": "Sara Khan",
          "deadline": "2026-05-10",
          "title": "Bug Tracking Milestone Review"
        }
      ]
    },
    {
      "name": "BugTrackingTask",
      "plural": "Bug Tracking Tasks",
      "route": "/bug-tracking-tasks",
      "icon": "ListChecks",
      "fields": [
        {
          "name": "taskCode",
          "label": "Bug Tracking Task Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Bug Tracking Task Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Bug Tracking Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Project & Task Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Bug Tracking Task Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "taskNo",
          "label": "Bug Tracking Task Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "priority",
          "label": "Bug Tracking Priority",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "dueDate",
          "label": "Bug Tracking Due Date",
          "type": "date",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "relationships": [],
      "page": {
        "title": "Bug Tracking Tasks",
        "createAction": "Manage Bug Tracking Task",
        "intro": "Bug Tracking uses bug tracking tasks to handle bug tracking operations with domain-specific tracking.",
        "searchPlaceholder": "Search bug tracking tasks by code, name, category, owner, or status...",
        "emptyState": "No bug tracking tasks have been added yet.",
        "successMessage": "Bug Tracking Task saved successfully.",
        "validationMessage": "Please enter valid bug tracking tasks details."
      },
      "seed": [
        {
          "taskCode": "BTT-2026-0001",
          "name": "Aarav Sharma",
          "category": "Bug Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "taskNo": "BTT-2026-0001",
          "priority": "High",
          "dueDate": "2026-05-01",
          "title": "Bug Tracking Bug Ticket"
        },
        {
          "taskCode": "BTT-2026-0002",
          "name": "Diya Patel",
          "category": "Bug Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "taskNo": "BTT-2026-0002",
          "priority": "Medium",
          "dueDate": "2026-05-02",
          "title": "Bug Tracking Milestone Review"
        },
        {
          "taskCode": "BTT-2026-0003",
          "name": "Rohan Mehta",
          "category": "Bug Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "taskNo": "BTT-2026-0003",
          "priority": "Low",
          "dueDate": "2026-05-03",
          "title": "Bug Tracking Release Checklist"
        },
        {
          "taskCode": "BTT-2026-0004",
          "name": "Ananya Rao",
          "category": "Bug Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "taskNo": "BTT-2026-0004",
          "priority": "Critical",
          "dueDate": "2026-05-04",
          "title": "Bug Tracking Sprint Task"
        },
        {
          "taskCode": "BTT-2026-0005",
          "name": "Kabir Singh",
          "category": "Bug Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "taskNo": "BTT-2026-0005",
          "priority": "High",
          "dueDate": "2026-05-05",
          "title": "Bug Tracking Bug Ticket"
        },
        {
          "taskCode": "BTT-2026-0006",
          "name": "Isha Nair",
          "category": "Bug Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "taskNo": "BTT-2026-0006",
          "priority": "Medium",
          "dueDate": "2026-05-06",
          "title": "Bug Tracking Milestone Review"
        }
      ]
    },
    {
      "name": "BugTrackingIssue",
      "plural": "Bug Tracking Issues",
      "route": "/bug-tracking-issues",
      "icon": "Bug",
      "fields": [
        {
          "name": "issueCode",
          "label": "Bug Tracking Issue Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Bug Tracking Issue Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Bug Tracking Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Project & Task Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Bug Tracking Issue Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "issueNo",
          "label": "Bug Tracking Issue Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "severity",
          "label": "Bug Tracking Severity",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "reportedDate",
          "label": "Bug Tracking Reported Date",
          "type": "date",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "relationships": [],
      "page": {
        "title": "Bug Tracking Issues",
        "createAction": "Manage Bug Tracking Issue",
        "intro": "Bug Tracking uses bug tracking issues to handle bug tracking operations with domain-specific tracking.",
        "searchPlaceholder": "Search bug tracking issues by code, name, category, owner, or status...",
        "emptyState": "No bug tracking issues have been added yet.",
        "successMessage": "Bug Tracking Issue saved successfully.",
        "validationMessage": "Please enter valid bug tracking issues details."
      },
      "seed": [
        {
          "issueCode": "BTI-2026-0001",
          "name": "Aarav Sharma",
          "category": "Bug Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "issueNo": "BTI-2026-0001",
          "severity": "High",
          "reportedDate": "2026-05-01",
          "title": "Bug Tracking Bug Ticket"
        },
        {
          "issueCode": "BTI-2026-0002",
          "name": "Diya Patel",
          "category": "Bug Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "issueNo": "BTI-2026-0002",
          "severity": "Medium",
          "reportedDate": "2026-05-02",
          "title": "Bug Tracking Milestone Review"
        },
        {
          "issueCode": "BTI-2026-0003",
          "name": "Rohan Mehta",
          "category": "Bug Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "issueNo": "BTI-2026-0003",
          "severity": "Low",
          "reportedDate": "2026-05-03",
          "title": "Bug Tracking Release Checklist"
        },
        {
          "issueCode": "BTI-2026-0004",
          "name": "Ananya Rao",
          "category": "Bug Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "issueNo": "BTI-2026-0004",
          "severity": "Critical",
          "reportedDate": "2026-05-04",
          "title": "Bug Tracking Sprint Task"
        },
        {
          "issueCode": "BTI-2026-0005",
          "name": "Kabir Singh",
          "category": "Bug Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "issueNo": "BTI-2026-0005",
          "severity": "High",
          "reportedDate": "2026-05-05",
          "title": "Bug Tracking Bug Ticket"
        },
        {
          "issueCode": "BTI-2026-0006",
          "name": "Isha Nair",
          "category": "Bug Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "issueNo": "BTI-2026-0006",
          "severity": "Medium",
          "reportedDate": "2026-05-06",
          "title": "Bug Tracking Milestone Review"
        }
      ]
    },
    {
      "name": "BugTrackingMilestone",
      "plural": "Bug Tracking Milestones",
      "route": "/bug-tracking-milestones",
      "icon": "Flag",
      "fields": [
        {
          "name": "milestoneCode",
          "label": "Bug Tracking Milestone Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Bug Tracking Milestone Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Bug Tracking Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Project & Task Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Bug Tracking Milestone Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "milestoneNo",
          "label": "Bug Tracking Milestone Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "targetDate",
          "label": "Bug Tracking Target Date",
          "type": "date",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "completionRate",
          "label": "Bug Tracking Completion Rate",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "relationships": [],
      "page": {
        "title": "Bug Tracking Milestones",
        "createAction": "Manage Bug Tracking Milestone",
        "intro": "Bug Tracking uses bug tracking milestones to handle bug tracking operations with domain-specific tracking.",
        "searchPlaceholder": "Search bug tracking milestones by code, name, category, owner, or status...",
        "emptyState": "No bug tracking milestones have been added yet.",
        "successMessage": "Bug Tracking Milestone saved successfully.",
        "validationMessage": "Please enter valid bug tracking milestones details."
      },
      "seed": [
        {
          "milestoneCode": "BTM-2026-0001",
          "name": "Aarav Sharma",
          "category": "Bug Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "milestoneNo": "BTM-2026-0001",
          "targetDate": "2026-05-01",
          "completionRate": "Northstar Operations Bug Tracking Milestone 1",
          "title": "Bug Tracking Bug Ticket"
        },
        {
          "milestoneCode": "BTM-2026-0002",
          "name": "Diya Patel",
          "category": "Bug Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "milestoneNo": "BTM-2026-0002",
          "targetDate": "2026-05-02",
          "completionRate": "Greenfield Services Bug Tracking Milestone 2",
          "title": "Bug Tracking Milestone Review"
        },
        {
          "milestoneCode": "BTM-2026-0003",
          "name": "Rohan Mehta",
          "category": "Bug Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "milestoneNo": "BTM-2026-0003",
          "targetDate": "2026-05-03",
          "completionRate": "BluePeak Solutions Bug Tracking Milestone 3",
          "title": "Bug Tracking Release Checklist"
        },
        {
          "milestoneCode": "BTM-2026-0004",
          "name": "Ananya Rao",
          "category": "Bug Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "milestoneNo": "BTM-2026-0004",
          "targetDate": "2026-05-04",
          "completionRate": "MetroCare Group Bug Tracking Milestone 4",
          "title": "Bug Tracking Sprint Task"
        },
        {
          "milestoneCode": "BTM-2026-0005",
          "name": "Kabir Singh",
          "category": "Bug Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "milestoneNo": "BTM-2026-0005",
          "targetDate": "2026-05-05",
          "completionRate": "Sunrise Associates Bug Tracking Milestone 5",
          "title": "Bug Tracking Bug Ticket"
        },
        {
          "milestoneCode": "BTM-2026-0006",
          "name": "Isha Nair",
          "category": "Bug Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "milestoneNo": "BTM-2026-0006",
          "targetDate": "2026-05-06",
          "completionRate": "Vertex Admin Office Bug Tracking Milestone 6",
          "title": "Bug Tracking Milestone Review"
        }
      ]
    },
    {
      "name": "BugTrackingTeamMember",
      "plural": "Bug Tracking Team Members",
      "route": "/bug-tracking-team-members",
      "icon": "UsersRound",
      "fields": [
        {
          "name": "teamMemberCode",
          "label": "Bug Tracking TeamMember Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Bug Tracking TeamMember Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Bug Tracking Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Project & Task Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Bug Tracking TeamMember Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "memberCode",
          "label": "Bug Tracking Member Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "role",
          "label": "Bug Tracking Role",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "allocation",
          "label": "Bug Tracking Allocation",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "relationships": [],
      "page": {
        "title": "Bug Tracking Team Members",
        "createAction": "Manage Bug Tracking TeamMember",
        "intro": "Bug Tracking uses bug tracking team members to handle bug tracking operations with domain-specific tracking.",
        "searchPlaceholder": "Search bug tracking team members by code, name, category, owner, or status...",
        "emptyState": "No bug tracking team members have been added yet.",
        "successMessage": "Bug Tracking Team Member saved successfully.",
        "validationMessage": "Please enter valid bug tracking team members details."
      },
      "seed": [
        {
          "teamMemberCode": "BTTM-2026-0001",
          "name": "Aarav Sharma",
          "category": "Bug Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "memberCode": "BTTM-2026-0001",
          "role": "Bug Operations",
          "allocation": "Pune",
          "title": "Bug Tracking Bug Ticket"
        },
        {
          "teamMemberCode": "BTTM-2026-0002",
          "name": "Diya Patel",
          "category": "Bug Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "memberCode": "BTTM-2026-0002",
          "role": "Bug Service",
          "allocation": "Mumbai",
          "title": "Bug Tracking Milestone Review"
        },
        {
          "teamMemberCode": "BTTM-2026-0003",
          "name": "Rohan Mehta",
          "category": "Bug Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "memberCode": "BTTM-2026-0003",
          "role": "Bug Review",
          "allocation": "Bengaluru",
          "title": "Bug Tracking Release Checklist"
        },
        {
          "teamMemberCode": "BTTM-2026-0004",
          "name": "Ananya Rao",
          "category": "Bug Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "memberCode": "BTTM-2026-0004",
          "role": "Bug Support",
          "allocation": "Hyderabad",
          "title": "Bug Tracking Sprint Task"
        },
        {
          "teamMemberCode": "BTTM-2026-0005",
          "name": "Kabir Singh",
          "category": "Bug Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "memberCode": "BTTM-2026-0005",
          "role": "Bug Operations",
          "allocation": "Ahmedabad",
          "title": "Bug Tracking Bug Ticket"
        },
        {
          "teamMemberCode": "BTTM-2026-0006",
          "name": "Isha Nair",
          "category": "Bug Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "memberCode": "BTTM-2026-0006",
          "role": "Bug Service",
          "allocation": "Jaipur",
          "title": "Bug Tracking Milestone Review"
        }
      ]
    }
  ],
  "workflows": [
    {
      "name": "AssignTask",
      "label": "Assign Task",
      "description": "Assign Task for bug tracking with clear steps, ownership, and audit-ready status updates.",
      "route": "/bug-tracking-workflows/assign-task",
      "steps": [
        "Select Project",
        "Choose Owner",
        "Set Priority",
        "Confirm Assignment"
      ],
      "actions": [
        "Select Project",
        "Choose Owner",
        "Set Priority",
        "Confirm Assignment"
      ],
      "serviceMethod": "assignTask",
      "pluginHook": "generateWorkflowActions"
    },
    {
      "name": "ResolveIssue",
      "label": "Resolve Issue",
      "description": "Resolve Issue for bug tracking with clear steps, ownership, and audit-ready status updates.",
      "route": "/bug-tracking-workflows/resolve-issue",
      "steps": [
        "Review Issue",
        "Add Fix Notes",
        "Verify Resolution",
        "Close Issue"
      ],
      "actions": [
        "Review Issue",
        "Add Fix Notes",
        "Verify Resolution",
        "Close Issue"
      ],
      "serviceMethod": "resolveIssue",
      "pluginHook": "generateWorkflowActions"
    },
    {
      "name": "ReleaseMilestone",
      "label": "Release Milestone",
      "description": "Release Milestone for bug tracking with clear steps, ownership, and audit-ready status updates.",
      "route": "/bug-tracking-workflows/release-milestone",
      "steps": [
        "Review Tasks",
        "Confirm QA",
        "Publish Milestone",
        "Update Report"
      ],
      "actions": [
        "Review Tasks",
        "Confirm QA",
        "Publish Milestone",
        "Update Report"
      ],
      "serviceMethod": "releaseMilestone",
      "pluginHook": "generateWorkflowActions"
    }
  ],
  "pluginHooks": [
    "beforeCreateEntity",
    "afterCreateEntity",
    "calculateDerivedFields",
    "generateWorkflowActions",
    "seedDomainData"
  ],
  "theme": {
    "accent": "project-task-bug-tracking",
    "sidebarTitle": "Bug Tracking for project & task management workflows, dashboard tracking, domain records, reports, and audit history."
  },
  "themeConfig": {
    "projectName": "bug-tracking-management-system",
    "displayName": "Bug Tracking",
    "domain": "project-task-bug-tracking",
    "designTemplateId": "project-task-process-board",
    "designTemplateName": "Bug Tracking Process Board",
    "style": "project-task-major-project",
    "styleDescription": "Bug Tracking layout with project-task-dashboard visuals and domain-specific controls.",
    "colors": {
      "primary": "#1d4ed8",
      "accent": "#22c55e",
      "background": "#eff6ff",
      "surface": "#ffffff",
      "muted": "#dbeafe",
      "text": "#111827"
    },
    "radius": "10px",
    "density": "comfortable",
    "vector": "project-task-dashboard",
    "vectorFamily": "project-task-bug-tracking",
    "illustration": {
      "title": "Bug Tracking visual",
      "motifs": [
        "Bug Tracking Projects",
        "Bug Tracking Tasks",
        "Bug Tracking Issues",
        "Bug Tracking Milestones"
      ]
    },
    "sidebarVariant": "process-board",
    "cardStyle": "insight-panel",
    "layout": {
      "variant": "process-board"
    }
  },
  "dashboardTitle": "Bug Tracking Command Center",
  "dashboardIntro": "Bug Tracking shows bug tracking projects, bug tracking tasks, bug tracking issues, bug tracking milestones, workflows, alerts, and reports.",
  "workflowPanelTitle": "Bug Tracking Workflow Board",
  "tableSearchPlaceholder": "Search bug tracking projects, bug tracking tasks, bug tracking issues...",
  "emptyState": "No bug tracking projects found for this filter.",
  "navigationLabels": [
    {
      "to": "/dashboard",
      "label": "Dashboard",
      "icon": "KanbanSquare",
      "group": "Delivery Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/bug-tracking-projects",
      "label": "Bug Tracking Projects",
      "icon": "FolderKanban",
      "group": "Delivery Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/bug-tracking-tasks",
      "label": "Bug Tracking Tasks",
      "icon": "ListChecks",
      "group": "Delivery Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/bug-tracking-issues",
      "label": "Bug Tracking Issues",
      "icon": "Bug",
      "group": "Delivery Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/bug-tracking-milestones",
      "label": "Bug Tracking Milestones",
      "icon": "Flag",
      "group": "Delivery Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/bug-tracking-team-members",
      "label": "Bug Tracking Team Members",
      "icon": "UsersRound",
      "group": "Delivery Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/bug-tracking-workflows/assign-task",
      "label": "Assign Task",
      "icon": "GitPullRequestArrow",
      "group": "Delivery Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/bug-tracking-workflows/resolve-issue",
      "label": "Resolve Issue",
      "icon": "GitPullRequestArrow",
      "group": "Delivery Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/bug-tracking-workflows/release-milestone",
      "label": "Release Milestone",
      "icon": "GitPullRequestArrow",
      "group": "Delivery Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/reports",
      "label": "Reports",
      "icon": "ChartGantt",
      "group": "Delivery Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/audit-logs",
      "label": "Audit Trail",
      "icon": "History",
      "group": "Delivery Operations",
      "roles": [
        "admin",
        "operator"
      ]
    }
  ],
  "dashboardCards": [
    {
      "key": "domain:BugTrackingProject",
      "title": "Active Projects",
      "helper": "count metric from BugTrackingProject",
      "sourceEntity": "BugTrackingProject",
      "metric": "count",
      "value": "14"
    },
    {
      "key": "domain:BugTrackingTask",
      "title": "Open Tasks",
      "helper": "pendingCount metric from BugTrackingTask",
      "sourceEntity": "BugTrackingTask",
      "metric": "pendingCount",
      "value": "23"
    },
    {
      "key": "domain:BugTrackingIssue",
      "title": "Critical Issues",
      "helper": "sumValue metric from BugTrackingIssue",
      "sourceEntity": "BugTrackingIssue",
      "metric": "sumValue",
      "value": "45"
    },
    {
      "key": "domain:BugTrackingMilestone",
      "title": "Milestones Due",
      "helper": "todayCount metric from BugTrackingMilestone",
      "sourceEntity": "BugTrackingMilestone",
      "metric": "todayCount",
      "value": "14"
    }
  ],
  "domainModules": [
    {
      "title": "Bug Tracking Projects",
      "description": "Bug Tracking Projects module with Bug Tracking Project Code, Bug Tracking Project Name, Bug Tracking Category, Project & Task Management Owner.",
      "metric": "12",
      "tone": "blue"
    },
    {
      "title": "Bug Tracking Tasks",
      "description": "Bug Tracking Tasks module with Bug Tracking Task Code, Bug Tracking Task Name, Bug Tracking Category, Project & Task Management Owner.",
      "metric": "36",
      "tone": "emerald"
    },
    {
      "title": "Bug Tracking Issues",
      "description": "Bug Tracking Issues module with Bug Tracking Issue Code, Bug Tracking Issue Name, Bug Tracking Category, Project & Task Management Owner.",
      "metric": "30",
      "tone": "amber"
    },
    {
      "title": "Bug Tracking Milestones",
      "description": "Bug Tracking Milestones module with Bug Tracking Milestone Code, Bug Tracking Milestone Name, Bug Tracking Category, Project & Task Management Owner.",
      "metric": "13",
      "tone": "rose"
    },
    {
      "title": "Bug Tracking Team Members",
      "description": "Bug Tracking Team Members module with Bug Tracking TeamMember Code, Bug Tracking TeamMember Name, Bug Tracking Category, Project & Task Management Owner.",
      "metric": "36",
      "tone": "violet"
    }
  ],
  "workflowSteps": [
    "Select Project",
    "Choose Owner",
    "Set Priority",
    "Confirm Assignment"
  ],
  "quickActions": [
    "Assign Task",
    "Resolve Issue",
    "Release Milestone"
  ],
  "insightPanels": [
    {
      "title": "Assign Task",
      "value": "5",
      "description": "Assign Task for bug tracking with clear steps, ownership, and audit-ready status updates."
    },
    {
      "title": "Resolve Issue",
      "value": "15",
      "description": "Resolve Issue for bug tracking with clear steps, ownership, and audit-ready status updates."
    },
    {
      "title": "Release Milestone",
      "value": "14",
      "description": "Release Milestone for bug tracking with clear steps, ownership, and audit-ready status updates."
    }
  ],
  "formSchema": [
    {
      "name": "projectCode",
      "label": "Bug Tracking Project Code",
      "type": "string",
      "required": true,
      "table": true,
      "form": true,
      "unique": true
    },
    {
      "name": "name",
      "label": "Bug Tracking Project Name",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "category",
      "label": "Bug Tracking Category",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "ownerName",
      "label": "Project & Task Management Owner",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "status",
      "label": "Bug Tracking Project Status",
      "type": "select",
      "required": true,
      "table": true,
      "form": true,
      "options": [
        "Active",
        "Pending Review",
        "Approved",
        "Closed"
      ]
    },
    {
      "name": "projectCode",
      "label": "Bug Tracking Project Code",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "clientName",
      "label": "Bug Tracking Client Name",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "deadline",
      "label": "Bug Tracking Deadline",
      "type": "date",
      "required": true,
      "table": true,
      "form": true
    }
  ],
  "recordPage": {
    "entityName": "BugTrackingProject",
    "title": "Bug Tracking Projects",
    "route": "/bug-tracking-projects",
    "createAction": "Add Bug Tracking Project",
    "intro": "Bug Tracking uses bug tracking projects to handle bug tracking operations with domain-specific tracking.",
    "searchPlaceholder": "Search bug tracking projects by code, name, category, owner, or status...",
    "emptyState": "No bug tracking projects have been added yet.",
    "fields": [
      {
        "name": "projectCode",
        "label": "Bug Tracking Project Code",
        "type": "string",
        "required": true,
        "table": true,
        "form": true,
        "unique": true
      },
      {
        "name": "name",
        "label": "Bug Tracking Project Name",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "category",
        "label": "Bug Tracking Category",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "ownerName",
        "label": "Project & Task Management Owner",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "status",
        "label": "Bug Tracking Project Status",
        "type": "select",
        "required": true,
        "table": true,
        "form": true,
        "options": [
          "Active",
          "Pending Review",
          "Approved",
          "Closed"
        ]
      },
      {
        "name": "projectCode",
        "label": "Bug Tracking Project Code",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "clientName",
        "label": "Bug Tracking Client Name",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "deadline",
        "label": "Bug Tracking Deadline",
        "type": "date",
        "required": true,
        "table": true,
        "form": true
      }
    ],
    "columns": [
      {
        "key": "projectCode",
        "label": "Bug Tracking Project Code"
      },
      {
        "key": "name",
        "label": "Bug Tracking Project Name"
      },
      {
        "key": "category",
        "label": "Bug Tracking Category"
      },
      {
        "key": "ownerName",
        "label": "Project & Task Management Owner"
      },
      {
        "key": "status",
        "label": "Bug Tracking Project Status"
      },
      {
        "key": "projectCode",
        "label": "Bug Tracking Project Code"
      },
      {
        "key": "clientName",
        "label": "Bug Tracking Client Name"
      },
      {
        "key": "deadline",
        "label": "Bug Tracking Deadline"
      }
    ]
  },
  "transactionPage": {
    "entityName": "BugTrackingTask",
    "title": "Bug Tracking Tasks",
    "route": "/bug-tracking-tasks",
    "createAction": "Manage Bug Tracking Task",
    "intro": "Bug Tracking uses bug tracking tasks to handle bug tracking operations with domain-specific tracking.",
    "searchPlaceholder": "Search bug tracking tasks by code, name, category, owner, or status...",
    "emptyState": "No bug tracking tasks have been added yet.",
    "fields": [
      {
        "name": "taskCode",
        "label": "Bug Tracking Task Code",
        "type": "string",
        "required": true,
        "table": true,
        "form": true,
        "unique": true
      },
      {
        "name": "name",
        "label": "Bug Tracking Task Name",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "category",
        "label": "Bug Tracking Category",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "ownerName",
        "label": "Project & Task Management Owner",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "status",
        "label": "Bug Tracking Task Status",
        "type": "select",
        "required": true,
        "table": true,
        "form": true,
        "options": [
          "Active",
          "Pending Review",
          "Approved",
          "Closed"
        ]
      },
      {
        "name": "taskNo",
        "label": "Bug Tracking Task Number",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "priority",
        "label": "Bug Tracking Priority",
        "type": "select",
        "required": true,
        "table": true,
        "form": true,
        "options": [
          "Active",
          "Pending",
          "Approved",
          "Closed"
        ]
      },
      {
        "name": "dueDate",
        "label": "Bug Tracking Due Date",
        "type": "date",
        "required": true,
        "table": true,
        "form": true
      }
    ],
    "columns": [
      {
        "key": "taskCode",
        "label": "Bug Tracking Task Code"
      },
      {
        "key": "name",
        "label": "Bug Tracking Task Name"
      },
      {
        "key": "category",
        "label": "Bug Tracking Category"
      },
      {
        "key": "ownerName",
        "label": "Project & Task Management Owner"
      },
      {
        "key": "status",
        "label": "Bug Tracking Task Status"
      },
      {
        "key": "taskNo",
        "label": "Bug Tracking Task Number"
      },
      {
        "key": "priority",
        "label": "Bug Tracking Priority"
      },
      {
        "key": "dueDate",
        "label": "Bug Tracking Due Date"
      }
    ]
  },
  "entityPages": {
    "BugTrackingProject": {
      "entityName": "BugTrackingProject",
      "title": "Bug Tracking Projects",
      "route": "/bug-tracking-projects",
      "createAction": "Add Bug Tracking Project",
      "intro": "Bug Tracking uses bug tracking projects to handle bug tracking operations with domain-specific tracking.",
      "searchPlaceholder": "Search bug tracking projects by code, name, category, owner, or status...",
      "emptyState": "No bug tracking projects have been added yet.",
      "fields": [
        {
          "name": "projectCode",
          "label": "Bug Tracking Project Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Bug Tracking Project Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Bug Tracking Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Project & Task Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Bug Tracking Project Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "projectCode",
          "label": "Bug Tracking Project Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "clientName",
          "label": "Bug Tracking Client Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "deadline",
          "label": "Bug Tracking Deadline",
          "type": "date",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "columns": [
        {
          "key": "projectCode",
          "label": "Bug Tracking Project Code"
        },
        {
          "key": "name",
          "label": "Bug Tracking Project Name"
        },
        {
          "key": "category",
          "label": "Bug Tracking Category"
        },
        {
          "key": "ownerName",
          "label": "Project & Task Management Owner"
        },
        {
          "key": "status",
          "label": "Bug Tracking Project Status"
        },
        {
          "key": "projectCode",
          "label": "Bug Tracking Project Code"
        },
        {
          "key": "clientName",
          "label": "Bug Tracking Client Name"
        },
        {
          "key": "deadline",
          "label": "Bug Tracking Deadline"
        }
      ]
    },
    "BugTrackingTask": {
      "entityName": "BugTrackingTask",
      "title": "Bug Tracking Tasks",
      "route": "/bug-tracking-tasks",
      "createAction": "Manage Bug Tracking Task",
      "intro": "Bug Tracking uses bug tracking tasks to handle bug tracking operations with domain-specific tracking.",
      "searchPlaceholder": "Search bug tracking tasks by code, name, category, owner, or status...",
      "emptyState": "No bug tracking tasks have been added yet.",
      "fields": [
        {
          "name": "taskCode",
          "label": "Bug Tracking Task Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Bug Tracking Task Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Bug Tracking Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Project & Task Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Bug Tracking Task Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "taskNo",
          "label": "Bug Tracking Task Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "priority",
          "label": "Bug Tracking Priority",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "dueDate",
          "label": "Bug Tracking Due Date",
          "type": "date",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "columns": [
        {
          "key": "taskCode",
          "label": "Bug Tracking Task Code"
        },
        {
          "key": "name",
          "label": "Bug Tracking Task Name"
        },
        {
          "key": "category",
          "label": "Bug Tracking Category"
        },
        {
          "key": "ownerName",
          "label": "Project & Task Management Owner"
        },
        {
          "key": "status",
          "label": "Bug Tracking Task Status"
        },
        {
          "key": "taskNo",
          "label": "Bug Tracking Task Number"
        },
        {
          "key": "priority",
          "label": "Bug Tracking Priority"
        },
        {
          "key": "dueDate",
          "label": "Bug Tracking Due Date"
        }
      ]
    },
    "BugTrackingIssue": {
      "entityName": "BugTrackingIssue",
      "title": "Bug Tracking Issues",
      "route": "/bug-tracking-issues",
      "createAction": "Manage Bug Tracking Issue",
      "intro": "Bug Tracking uses bug tracking issues to handle bug tracking operations with domain-specific tracking.",
      "searchPlaceholder": "Search bug tracking issues by code, name, category, owner, or status...",
      "emptyState": "No bug tracking issues have been added yet.",
      "fields": [
        {
          "name": "issueCode",
          "label": "Bug Tracking Issue Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Bug Tracking Issue Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Bug Tracking Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Project & Task Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Bug Tracking Issue Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "issueNo",
          "label": "Bug Tracking Issue Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "severity",
          "label": "Bug Tracking Severity",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "reportedDate",
          "label": "Bug Tracking Reported Date",
          "type": "date",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "columns": [
        {
          "key": "issueCode",
          "label": "Bug Tracking Issue Code"
        },
        {
          "key": "name",
          "label": "Bug Tracking Issue Name"
        },
        {
          "key": "category",
          "label": "Bug Tracking Category"
        },
        {
          "key": "ownerName",
          "label": "Project & Task Management Owner"
        },
        {
          "key": "status",
          "label": "Bug Tracking Issue Status"
        },
        {
          "key": "issueNo",
          "label": "Bug Tracking Issue Number"
        },
        {
          "key": "severity",
          "label": "Bug Tracking Severity"
        },
        {
          "key": "reportedDate",
          "label": "Bug Tracking Reported Date"
        }
      ]
    },
    "BugTrackingMilestone": {
      "entityName": "BugTrackingMilestone",
      "title": "Bug Tracking Milestones",
      "route": "/bug-tracking-milestones",
      "createAction": "Manage Bug Tracking Milestone",
      "intro": "Bug Tracking uses bug tracking milestones to handle bug tracking operations with domain-specific tracking.",
      "searchPlaceholder": "Search bug tracking milestones by code, name, category, owner, or status...",
      "emptyState": "No bug tracking milestones have been added yet.",
      "fields": [
        {
          "name": "milestoneCode",
          "label": "Bug Tracking Milestone Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Bug Tracking Milestone Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Bug Tracking Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Project & Task Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Bug Tracking Milestone Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "milestoneNo",
          "label": "Bug Tracking Milestone Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "targetDate",
          "label": "Bug Tracking Target Date",
          "type": "date",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "completionRate",
          "label": "Bug Tracking Completion Rate",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "columns": [
        {
          "key": "milestoneCode",
          "label": "Bug Tracking Milestone Code"
        },
        {
          "key": "name",
          "label": "Bug Tracking Milestone Name"
        },
        {
          "key": "category",
          "label": "Bug Tracking Category"
        },
        {
          "key": "ownerName",
          "label": "Project & Task Management Owner"
        },
        {
          "key": "status",
          "label": "Bug Tracking Milestone Status"
        },
        {
          "key": "milestoneNo",
          "label": "Bug Tracking Milestone Number"
        },
        {
          "key": "targetDate",
          "label": "Bug Tracking Target Date"
        },
        {
          "key": "completionRate",
          "label": "Bug Tracking Completion Rate"
        }
      ]
    },
    "BugTrackingTeamMember": {
      "entityName": "BugTrackingTeamMember",
      "title": "Bug Tracking Team Members",
      "route": "/bug-tracking-team-members",
      "createAction": "Manage Bug Tracking TeamMember",
      "intro": "Bug Tracking uses bug tracking team members to handle bug tracking operations with domain-specific tracking.",
      "searchPlaceholder": "Search bug tracking team members by code, name, category, owner, or status...",
      "emptyState": "No bug tracking team members have been added yet.",
      "fields": [
        {
          "name": "teamMemberCode",
          "label": "Bug Tracking TeamMember Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Bug Tracking TeamMember Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Bug Tracking Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Project & Task Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Bug Tracking TeamMember Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "memberCode",
          "label": "Bug Tracking Member Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "role",
          "label": "Bug Tracking Role",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "allocation",
          "label": "Bug Tracking Allocation",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "columns": [
        {
          "key": "teamMemberCode",
          "label": "Bug Tracking TeamMember Code"
        },
        {
          "key": "name",
          "label": "Bug Tracking TeamMember Name"
        },
        {
          "key": "category",
          "label": "Bug Tracking Category"
        },
        {
          "key": "ownerName",
          "label": "Project & Task Management Owner"
        },
        {
          "key": "status",
          "label": "Bug Tracking TeamMember Status"
        },
        {
          "key": "memberCode",
          "label": "Bug Tracking Member Code"
        },
        {
          "key": "role",
          "label": "Bug Tracking Role"
        },
        {
          "key": "allocation",
          "label": "Bug Tracking Allocation"
        }
      ]
    }
  },
  "reportSections": [
    {
      "heading": "Project Overview",
      "description": "A student-ready bug tracking generated from the management template with domain modules, seed data, reports, Swagger docs, Docker support, screenshots, viva questions, PPT content, and submission documentation."
    },
    {
      "heading": "Demo Use Cases",
      "description": "Manage bug tracking projects for Bug Tracking, Track bug tracking tasks and operational ownership, Run assign task workflow, Generate bug tracking reports and audit history"
    },
    {
      "heading": "Learning Outcomes",
      "description": "Bug Tracking domain modelling, Project & Task Management CRUD and dashboard design, Bug Tracking workflow automation, Student-ready documentation, screenshots, and Docker deployment"
    }
  ],
  "docs": {
    "problemStatement": "Bug Tracking needs a focused system for bug tracking projects, bug tracking tasks, bug tracking issues, bug tracking milestones, workflows, reports, and audit visibility instead of manual spreadsheets.",
    "learningOutcomes": [
      "Bug Tracking domain modelling",
      "Project & Task Management CRUD and dashboard design",
      "Bug Tracking workflow automation",
      "Student-ready documentation, screenshots, and Docker deployment"
    ]
  },
  "frontendType": "html-tailwind",
  "frontendName": "HTML + Tailwind",
  "frontendMode": "pure-html"
};

window.API_URL = 'http://localhost:18080/api';
