# QUDRA API Inventory

Generated from `app.openapi()` on 2026-12-01 against the audited working tree.

## Summary

- OpenAPI paths: **99**
- Operations: **123**
- Canonical `/api/v1` operations: **61**
- Compatibility `/api` operations: **61** (same handlers, alias prefix)
- Public operations: **13** (health plus six auth operations on each prefix)
- Authentication: OAuth2 password bearer JWT for every non-auth business endpoint.

Every canonical endpoint is also mounted under `/api` for frontend compatibility, except `GET /health`.

## Canonical endpoints

| Method | Path | Auth | Tag | Summary |
|---|---|---|---|---|
| POST | `/api/v1/auth/forgot-password` | Public | auth | Forgot Password |
| POST | `/api/v1/auth/login` | Public | auth | Login |
| POST | `/api/v1/auth/register` | Public | auth | Register |
| POST | `/api/v1/auth/resend-verification` | Public | auth | Resend Verification |
| POST | `/api/v1/auth/reset-password` | Public | auth | Reset Password |
| POST | `/api/v1/auth/verify-email` | Public | auth | Verify Email |
| GET | `/api/v1/capabilities` | Bearer JWT | capabilities | List Capabilities |
| POST | `/api/v1/capabilities` | Bearer JWT | capabilities | Create Capability |
| GET | `/api/v1/capabilities/{capability_id}` | Bearer JWT | capabilities | Get Capability |
| GET | `/api/v1/challenges` | Bearer JWT | challenges | List Challenges |
| POST | `/api/v1/challenges` | Bearer JWT | challenges | Create Challenge |
| GET | `/api/v1/challenges/{challenge_id}` | Bearer JWT | challenges | Get Challenge |
| POST | `/api/v1/challenges/{challenge_id}/submit` | Bearer JWT | challenges | Submit Challenge |
| GET | `/api/v1/evidence` | Bearer JWT | evidence | List My Evidence |
| POST | `/api/v1/evidence` | Bearer JWT | evidence | Create Evidence |
| PATCH | `/api/v1/evidence/{evidence_id}/status` | Bearer JWT | evidence | Update Evidence Status |
| GET | `/api/v1/gaps` | Bearer JWT | gaps | List Gaps |
| POST | `/api/v1/gaps` | Bearer JWT | gaps | Create Gap |
| GET | `/api/v1/gaps/{gap_id}` | Bearer JWT | gaps | Get Gap |
| GET | `/api/v1/opportunities` | Bearer JWT | opportunities | List Opportunities |
| POST | `/api/v1/opportunities` | Bearer JWT | opportunities | Create Opportunity |
| GET | `/api/v1/opportunities/{opportunity_id}` | Bearer JWT | opportunities | Get Opportunity |
| GET | `/api/v1/problems` | Bearer JWT | problems | List Problems |
| POST | `/api/v1/problems` | Bearer JWT | problems | Create Problem |
| GET | `/api/v1/problems/{problem_id}` | Bearer JWT | problems | Get Problem |
| GET | `/api/v1/problems/{problem_id}/analysis` | Bearer JWT | problems | Get Problem Analysis |
| POST | `/api/v1/problems/{problem_id}/analyze` | Bearer JWT | problems | Analyze Problem |
| POST | `/api/v1/problems/{problem_id}/compose-team` | Bearer JWT | problems | Compose Problem Team |
| GET | `/api/v1/problems/{problem_id}/matches` | Bearer JWT | problems | Get Problem Matches |
| POST | `/api/v1/problems/{problem_id}/matches/recalculate` | Bearer JWT | problems | Recalculate Problem Matches |
| GET | `/api/v1/problems/{problem_id}/skill-gap` | Bearer JWT | problems | Get Problem Skill Gap |
| GET | `/api/v1/problems/{problem_id}/tasks` | Bearer JWT | problems | List Problem Tasks |
| POST | `/api/v1/problems/{problem_id}/workspace` | Bearer JWT | problems | Create Problem Workspace |
| GET | `/api/v1/projects` | Bearer JWT | projects | List My Projects |
| POST | `/api/v1/projects` | Bearer JWT | projects | Create Project |
| GET | `/api/v1/projects/{project_id}` | Bearer JWT | projects | Get Project |
| PATCH | `/api/v1/projects/{project_id}` | Bearer JWT | projects | Update Project |
| POST | `/api/v1/projects/{project_id}/capabilities` | Bearer JWT | projects | Add Project Capability |
| POST | `/api/v1/tasks` | Bearer JWT | tasks | Create Task |
| GET | `/api/v1/tasks/{task_id}` | Bearer JWT | tasks | Get Task |
| PATCH | `/api/v1/tasks/{task_id}` | Bearer JWT | workspace-tasks | Update Workspace Task |
| GET | `/api/v1/tasks/{task_id}/allocation` | Bearer JWT | tasks | Get Task Allocation |
| POST | `/api/v1/tasks/{task_id}/allocation` | Bearer JWT | tasks | Allocate Task |
| POST | `/api/v1/tasks/{task_id}/allocation/recalculate` | Bearer JWT | tasks | Recalculate Task Allocation |
| POST | `/api/v1/tasks/{task_id}/block` | Bearer JWT | workspace-tasks | Block Task |
| POST | `/api/v1/tasks/{task_id}/complete` | Bearer JWT | workspace-tasks | Complete Task |
| GET | `/api/v1/tasks/{task_id}/detail` | Bearer JWT | workspace-tasks | Get Workspace Task |
| POST | `/api/v1/tasks/{task_id}/start` | Bearer JWT | workspace-tasks | Start Task |
| GET | `/api/v1/users/me` | Bearer JWT | users | Read Current User |
| GET | `/api/v1/users/me/capabilities` | Bearer JWT | users | Read My Capability Profile |
| GET | `/api/v1/users/me/capabilities/{capability_id}` | Bearer JWT | users | Get My Capability Score |
| POST | `/api/v1/users/me/capabilities/{capability_id}/recalculate` | Bearer JWT | users | Recalculate My Capability Score |
| GET | `/api/v1/users/me/capability-profile` | Bearer JWT | users | Read Full Capability Profile |
| GET | `/api/v1/users/me/social-profiles` | Bearer JWT | users | Read My Social Profiles |
| PATCH | `/api/v1/users/me/social-profiles` | Bearer JWT | users | Update My Social Profiles |
| POST | `/api/v1/users/me/social-profiles/analyze-github` | Bearer JWT | users | Analyze My Github Profile |
| GET | `/api/v1/workspaces/{workspace_id}` | Bearer JWT | workspaces | Get Workspace |
| GET | `/api/v1/workspaces/{workspace_id}/members` | Bearer JWT | workspaces | Get Workspace Members |
| GET | `/api/v1/workspaces/{workspace_id}/progress` | Bearer JWT | workspaces | Get Workspace Progress |
| GET | `/api/v1/workspaces/{workspace_id}/tasks` | Bearer JWT | workspaces | List Workspace Tasks |
| POST | `/api/v1/workspaces/{workspace_id}/tasks` | Bearer JWT | workspaces | Create Workspace Task |

## Compatibility aliases

All canonical endpoints above are also available with `/api/v1` replaced by `/api`.
This is implemented by registering each router twice in `app/main.py`.

## Access-control notes

- There is no admin/reviewer role. `POST /api/v1/capabilities` is open to any authenticated user.
- Evidence self-verification is blocked by default (`ALLOW_SELF_VERIFIED_EVIDENCE=false`).
- `POST /api/v1/users/me/social-profiles/analyze-github` requires a configured `GEMINI_API_KEY`; without it the endpoint fails closed with HTTP 422.
- Email delivery is required in production for registration/reset flows; local/test environments log delivery failures instead of claiming delivery.
- No endpoint accepts or returns the GitHub PAT; it remains a browser-session-only credential.
