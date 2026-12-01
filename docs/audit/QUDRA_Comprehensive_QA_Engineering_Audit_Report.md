# QUDRA — Comprehensive QA & Engineering Audit Report

**Audit date:** 2026-12-01
**Auditor:** automated engineering audit (OpenCode agent)
**Audited tree:** `workspace/qudra` (isolated clone, branch `audit/handoff-integration-2026-11-30`, base commit `e35dfd3`)
**Handoff package:** `C:\Users\Dana\Desktop\QUDRA-team-handoff-2026-11-26`
**Final readiness:** **NOT READY** (details in section 12)

> This report distinguishes four result classes everywhere: **PASS** (executed and verified),
> **PARTIAL** (implemented but only partially verified), **BLOCKED** (cannot be verified without
> credentials/infrastructure the auditor does not have), and **NOT RUN** (not attempted).
> No claim in this report is based on an unexecuted step.

---

## 1. Executive Summary

The handoff package could not run at all when delivered. It contained only modified files, no
dependency manifests, no `conftest.py`, no migrations for the new columns, and a frontend router
that imported eight page modules that do not exist. Baseline execution confirmed the breakage:
**41 failed, 94 passed, 22 errors** in the backend suite and **114 `TS2307` "cannot find module"**
errors in the frontend typecheck.

After reconstruction, repair and regression testing on an isolated clone:

| Dimension | Before | After |
|---|---|---|
| Backend tests | 41 failed, 94 passed, 22 errors | **185 passed, 0 failed** (67.0 s) |
| Frontend typecheck | 114 `TS2307` errors | **0 errors** (exit 0) |
| Frontend lint | 2 errors, 2 warnings | **0 errors, 2 warnings** |
| Frontend production build | failed | **exit 0** |
| Alembic heads | multiple divergent heads | **1 head** (`m4_project_evidence_fields`) |
| Fresh SQLite `alembic upgrade head` | failed | **exit 0** |

Three defects were security-relevant and are now closed by default: silent keyword "AI" output
presented as AI analysis, owners self-verifying their own evidence, and email verification being
unenforced. Three defects were release-blocking for the frontend: the broken router, missing
password-reset UI, and a GitHub PAT persisted to browser storage.

What is **not** proven, and why the rating is **NOT READY**: no real Gemini/Resend/GitHub OAuth
call was made (no credentials), no migration was executed against a live PostgreSQL server, there is
no real OAuth callback/token-exchange path, no browser/E2E UI run, no RBAC, and no rate limiting on
auth endpoints.

---

## 2. Scope, Environment and Method

### 2.1 Scope

In scope: FastAPI backend (routers, services, repositories, schemas, models, AI layer, Alembic
migrations, auth), React/TypeScript frontend (`qudra-final`), API contract, database portability,
and the handoff claims in `QUDRA_errors_fixed.md`.

Out of scope / not permitted: production databases, remote environments, git push, deployment,
credential acquisition, and any destructive operation on the original source folders.

### 2.2 Isolation

| Item | Value |
|---|---|
| Working clone | `workspace/qudra` (copy of `C:\Users\Dana\Desktop\qudra_backend`) |
| Branch | `audit/handoff-integration-2026-11-30` |
| Base commit | `e35dfd3` — "Feature 10: Mini Project Workspace and full pipeline E2E test" |
| Reference only | `C:\Users\Dana\Desktop\qudra_full\QUDRA_Backend_Enhanced` |
| Originals | untouched |
| Test database | SQLite file `audit_test.db` / `audit_migration.db` |
| Python | `.venv-audit312` (project virtualenv created for the audit) |

### 2.3 Method

1. **Phase 0 read-only audit** (`QUDRA_Phase0_PreAudit_Report.md`) — completed before any edit.
2. Overlay of every delivered file into the clone; hash/commit comparison against both local
   projects.
3. Baseline execution of backend tests, frontend typecheck, lint and build; evidence captured.
4. Fixes applied strictly in **P0 → P1 → P2 → P3** order, each with a regression test.
5. Full-suite re-execution, migration-graph validation, offline PostgreSQL SQL generation, and
   static secret scanning.
6. No commit, no push, no deployment, no remote mutation.

### 2.4 Reproduce

```powershell
# Backend
$env:TEST_DATABASE_URL='sqlite:///./audit_test.db'
.\.venv-audit312\Scripts\python.exe -m pytest -q

# Frontend
cd qudra-final
npm run typecheck; npm run lint; npm run build

# Migrations
$env:JWT_SECRET_KEY='audit-only-secret'
$env:DATABASE_URL='sqlite:///./audit_migration.db'
.\.venv-audit312\Scripts\python.exe -m alembic upgrade head
```

---

## 3. Handoff Integrity and Baseline

### 3.1 Handoff claims vs. reality

`QUDRA_errors_fixed.md` claimed seven fixes. The commits it references
(`30526aa`, `66e35f0773688226e2c1600a4e3aec4150aa1a84`) **do not exist** in either local
repository, and the delivered files are **not byte-identical** to either local project. The package
was therefore treated as an untrusted patch set, not as a verified release.

Concrete consequences found in Phase 0:

| Finding | Impact |
|---|---|
| No `requirements.txt`, `pytest.ini`, `package.json`, `alembic.ini`, `conftest.py` | Package not runnable as delivered |
| `routes.tsx` imported 8 nonexistent page modules | Frontend build impossible |
| Only 1 test file delivered | Claimed fixes unverifiable from the package |
| No migration for new columns | Fresh DB could not reach the code's expected schema |

### 3.2 Baseline evidence (before)

| Check | Result | Evidence file |
|---|---|---|
| Backend test suite | **41 failed, 94 passed, 22 errors** | `workspace/qudra/qudra-final/pytest-before.txt` |
| Frontend typecheck | **114 × TS2307** | `workspace/qudra/qudra-final/typecheck-before.txt` |
| Migrations | Multiple heads / duplicate DDL | `workspace/qudra/qudra-final/alembic-upgrade.txt` |

---

## 4. Backend Core and API Surface

### 4.1 Defect: routers on disk but unreachable

`challenges`, `gaps` and `opportunities` existed as modules but were never registered in
`app/main.py`, so every related frontend screen would 404. Fixed by registering them under **both**
`/api/v1` and `/api`.

### 4.2 Defect: route shadowing between task routers

`workspace_tasks` (`/tasks/{task_id}/detail`, state-machine endpoints) and the generic `tasks`
router shared the `/tasks` prefix. Registration order determined which handler won. The
workspace-aware router is now registered **before** the generic router, deterministically.

### 4.3 API inventory

Generated from the live `app.openapi()` and stored at `QUDRA_API_Inventory.md`:

| Metric | Value |
|---|---|
| OpenAPI paths | **99** |
| Operations | **123** |
| Canonical `/api/v1` operations | **61** |
| `/api` compatibility aliases | **61** |
| Public operations | **13** (health + 6 auth ops × 2 prefixes) |
| Authenticated business operations | 110 |

Dual mounting is a deliberate compatibility decision: the delivered frontend calls a mix of
`/api/...` and `/api/v1/...`. It is implemented by including each router twice and is covered by
`tests/integration/api/test_api_contract.py`.

### 4.4 Contract verification (PASS)

- `/health` public → 200.
- Protected endpoint without token → 401.
- Canonical and alias prefixes both present for auth, users, capabilities, projects, evidence,
  problems, tasks, workspaces, challenges, gaps, opportunities.

---

## 5. Authentication, Authorization and Account Security

### 5.1 Defect: email verification was cosmetic

`email_verified` existed and defaulted to **true**, registration returned a usable access token, and
there was no verify/resend/forgot/reset endpoint. Anyone could register with an arbitrary address
and immediately use the account.

Fix:

- `REQUIRE_EMAIL_VERIFICATION` **defaults to true**.
- Registration creates `email_verified = false` and returns **no** session token.
- Login is gated: unverified → `EmailNotVerifiedError` (403), including for tokens minted directly
  by `AuthService.create_token_for_user` (verified by test).
- New endpoints: `POST /auth/verify-email`, `POST /auth/resend-verification`,
  `POST /auth/forgot-password`, `POST /auth/reset-password`.
- Verification/reset tokens are 32-byte URL-safe secrets, stored **hashed** (SHA-256) with expiry.
- Password reset invalidates outstanding reset tokens and is single-use.

### 5.2 Defect: email delivery reported false success

`send_account_email` failures in non-production were swallowed. Now non-production logs an explicit
warning (never "sent"), and **production returns 503** rather than pretending delivery succeeded.

### 5.3 Evidence

- `tests/test_auth.py` — registration, gate, verification, resend, forgot/reset, token reuse.
- `tests/integration/auth/test_verification_gate.py` — a freshly minted token cannot bypass the gate.
- `tests/unit/test_settings_defaults.py` — safe defaults are enforced when env vars are absent.

### 5.4 Authorization gaps (open, documented — not silently "fixed")

| Gap | Status |
|---|---|
| No admin/reviewer role | **PARTIAL** — self-verification blocked, but no reviewer role exists |
| `POST /capabilities` open to any authenticated user | **PARTIAL** — intentional, documented in code comment |
| No rate limiting / lockout on login, forgot-password | **NOT RUN** — not implemented |
| JWT stored in `localStorage` (frontend) | **PARTIAL** — XSS-exposed; not changed to httpOnly cookies |
| No refresh-token rotation | **NOT RUN** — single 24 h access token |

These are recorded as release blockers, not as fixed items.

---

## 6. AI Provider Integration

### 6.1 Defect: deterministic keyword output presented as AI

`ProblemAnalysisService` contained a `_generate_analysis` keyword-matching fallback. When Gemini was
unconfigured, the API returned templated text indistinguishable from a real analysis — a product
integrity failure, since QUDRA's premise is *proven, not claimed*.

Fix:

- Keyword fallback **deleted**.
- `resolve_ai_provider()` resolves in a strict order: explicit provider → real configured provider →
  mock **only if** `ALLOW_MOCK_AI=true` → otherwise `AIServiceUnavailableError`.
- `ALLOW_MOCK_AI` **defaults to false**; mock is never a silent default.
- `GeminiAIProvider` implements problem analysis, oral question generation and oral evaluation with
  schema-validated JSON parsing and explicit failure on malformed output.
- Missing `GEMINI_API_KEY` → HTTP **422** with a clear message (verified by test).
- The GitHub profile analyzer also fails closed instead of returning fabricated analysis.

### 6.2 Tests

- `tests/security/test_no_fake_ai.py` — asserts the fallback symbol is gone, missing key fails
  closed, and no deterministic text is returned as analysis.
- `tests/unit/test_ai_provider_resolution.py` — 5 cases covering resolution order and explicit
  opt-in precedence.
- `tests/integration/providers/test_provider_services.py` — services bind `GeminiAIProvider` when a
  key is configured.
- `tests/conftest.py` — injects a **clearly labelled test double**; no suite result is presented as
  real Gemini success.

### 6.3 Status

| Item | Status |
|---|---|
| Fail-closed behaviour, no fake AI | **PASS** |
| Provider selection logic | **PASS** |
| Real Gemini call against Google API | **BLOCKED** — no `GEMINI_API_KEY` |
| Oral assessment quality with real model | **BLOCKED** |

---

## 7. Evidence, Verification and Scoring Integrity

### 7.1 Defect: owners could verify their own evidence

`PATCH /evidence/{id}/status` allowed the submitter to move evidence to `VERIFIED`, which feeds
capability scores. That turns "proven" into "self-claimed".

Fix: self-verification is rejected unless `ALLOW_SELF_VERIFIED_EVIDENCE=true` (default **false**);
owners may still retract or downgrade. Covered by
`tests/security/test_evidence_self_verification.py` (4 tests).

### 7.2 Defect: project data silently discarded

The frontend sent `technologies` and `contribution`; the model, schema, service and migrations had
no such fields, so the data was dropped on create/update and never returned.

Fix: added JSONB-backed `technologies` / `contribution` (via migration
`m4_project_evidence_fields`), persisted on create and update, returned in `ProjectRead`.

### 7.3 Defect: tagging a capability produced no evidence

Attaching a capability to a project created no evidence row, so it never affected scores. Now it
creates a **PENDING PROJECT** evidence record owned by the project owner — pending, not verified.

### 7.4 Capability profile contract

Added the breakdown fields the frontend expects (`evidence_strength`, `evidence_count`,
`breakdown`) and the aggregate endpoint `GET /api/v1/users/me/capability-profile`. Verified
end-to-end in `tests/e2e/test_account_to_capability_profile.py`.

### 7.5 Status

| Item | Status |
|---|---|
| No self-verification by default | **PASS** |
| Project fields persisted and returned | **PASS** |
| Capability→project creates pending evidence | **PASS** |
| Capability profile contract | **PASS** |
| Reviewer workflow with real second user | **PARTIAL** — guard only; no reviewer role |
| Score calibration against real evidence corpus | **NOT RUN** |

---

## 8. Database Schema and Migrations

### 8.1 Defects found

| Defect | Effect |
|---|---|
| Divergent Alembic heads | `alembic upgrade head` ambiguous |
| Duplicate `CREATE TYPE` for enums | upgrade fails on PostgreSQL |
| Duplicate `ADD COLUMN` (evidence, projects, user_capabilities) | upgrade fails on existing DB |
| Duplicate task indexes | upgrade fails |
| Legacy `h5c6d7e8f9g0` re-adding final-column DDL | conflicts with final migrations |
| `sa.text('now()')` server defaults | invalid on SQLite |
| Raw `postgresql.JSONB` columns | invalid on SQLite |
| `ALTER TABLE ... ADD CONSTRAINT / DROP CONSTRAINT` | unsupported on SQLite |
| `op.create_unique_constraint` in GitHub OAuth migration | unsupported on SQLite |

### 8.2 Fixes

- Merge migration `m1_merge_heads`; new linear chain `m2` → `m3` → `m4`; **single head**
  `m4_project_evidence_fields`.
- Enum creation made explicit and idempotent; columns use `postgresql.ENUM(create_type=False)` on
  PostgreSQL while remaining portable `sa.Enum` on SQLite.
- All duplicate column/index DDL removed; `h5c6d7e8f9g0` is now an intentional **no-op**.
- All 31 `sa.text('now()')` defaults replaced with dialect-aware `sa.func.now()`.
- All `postgresql.JSONB(...)` columns replaced with `sa.JSON().with_variant(JSONB(), 'postgresql')`.
- Constraint operations guarded by `bind.dialect.name == "postgresql"`.

### 8.3 Evidence

| Check | Result | Evidence |
|---|---|---|
| `alembic heads` | **1 head** | `qudra-final/alembic-heads.txt` |
| Fresh SQLite `upgrade head` | **exit 0** | `qudra-final/alembic-sqlite-upgrade-after.txt` |
| PostgreSQL **offline** SQL generation | **exit 0**, no duplicates | `qudra-final/alembic-upgrade-postgres-sql.txt` |
| Duplicate-DDL scan (12 patterns) | each appears exactly **once** | same file |
| Migration graph regression tests | **PASS** (3 tests) | `tests/integration/database/test_migration_chain.py` |
| Live PostgreSQL upgrade | **NOT RUN** — no server | — |
| `downgrade` path on PostgreSQL | **NOT RUN** | — |

> Important: offline SQL proves *generation*, not *execution*. A live PostgreSQL run on a disposable
> database remains mandatory before any deploy.

---

## 9. Frontend Integration and Build Health

### 9.1 Defects

1. **Router imported 8 nonexistent page modules** (`m18`, `m09`, `m04`, `m02`, `m10`, `m12`, …) →
   build impossible. Unsupported routes reverted; only routes backed by real modules kept.
2. `/profile/sources` did not render the sources tab → mapped to `ProfilePage`/`SourcesTab`.
3. No password-reset route → `PasswordResetPage` created and wired to
   `/auth/forgot-password` and `/auth/reset-password`.
4. Upstream M14 routes pointed at missing pages → mapped to the live GitHub pages.
5. GitHub PAT written to `localStorage` → now **session-memory only**; legacy `qudra_github_pat`
   key is consumed once and removed; UI states the storage is session-only.
6. Lint errors: one `any`, one useless `try/catch` → fixed.

### 9.2 Static regression guards

- `tests/security/test_frontend_pat_storage.py` asserts no `localStorage.setItem` /
  `sessionStorage.setItem` in the GitHub service, that the legacy key is removed, and that the router
  does not import unshipped modules.

### 9.3 Evidence

| Check | Result | Evidence |
|---|---|---|
| `npm run typecheck` | **exit 0** | `qudra-final/typecheck-after-phase2.txt` |
| `npm run build` | **exit 0** | `qudra-final/build-after-phase2.txt` |
| `npm run lint` | **exit 0**, 0 errors, 2 warnings | `qudra-final/lint-after-phase2.txt` |
| Browser / device testing | **NOT RUN** | no runtime harness |
| Responsive / RTL / dark-mode / a11y manual pass | **NOT RUN** | — |

Remaining warnings (non-blocking, real):
`ChallengeSandboxPage.tsx:45` missing `language` dependency;
`RepoDeepInspectorPage.tsx:108` missing `selectedRepoName` dependency.

---

## 10. Test Evidence and Coverage Matrix

### 10.1 Executed evidence

| # | Check | Command | Result | Status |
|---|---|---|---|---|
| 1 | Backend full suite | `pytest -q` | 185 passed, 309 warnings, 67.0 s | **PASS** |
| 2 | Audit-focused suites | `pytest tests/unit tests/integration tests/e2e tests/security tests/regression` | 25 passed | **PASS** |
| 3 | Python syntax | `python -m compileall -q app tests alembic` | exit 0 | **PASS** |
| 4 | Frontend typecheck | `npm run typecheck` | exit 0 | **PASS** |
| 5 | Frontend lint | `npm run lint` | 0 errors, 2 warnings | **PARTIAL** |
| 6 | Frontend build | `npm run build` | exit 0 | **PASS** |
| 7 | Alembic single head | `alembic heads` | `m4_project_evidence_fields` | **PASS** |
| 8 | SQLite migration | `alembic upgrade head` | exit 0 | **PASS** |
| 9 | PostgreSQL offline SQL | `alembic upgrade head --sql` | exit 0, no duplicate DDL | **PASS** |
| 10 | Live PostgreSQL migration | requires server | not executed | **NOT RUN** |
| 11 | Real Gemini call | requires key | not executed | **BLOCKED** |
| 12 | Real Resend email delivery | requires key | not executed | **BLOCKED** |
| 13 | Google / GitHub OAuth flow | requires app credentials + callback | not executed | **BLOCKED** |
| 14 | LinkedIn integration | link-only by design | not executed | **BLOCKED** |
| 15 | Browser / E2E UI | requires runtime + account | not executed | **NOT RUN** |
| 16 | Deployment smoke test | forbidden | not executed | **NOT RUN** |
| 17 | Secret scan (`AIza…`, `re_…`, `ghp_…`, `sk-…`) | ripgrep | only UI placeholders found | **PASS** |
| 18 | `git diff --check` | whitespace/conflict check | clean | **PASS** |

### 10.2 Coverage matrix

| Area | Tests | Status | Notes |
|---|---|---|---|
| Auth: register / verify / resend | 8 | **PASS** | Gate enforced for raw tokens too |
| Auth: forgot / reset password | 4 | **PASS** | Single-use, hash-stored tokens |
| Auth: delivery failure semantics | 2 | **PASS** | 503 in production, warn in dev |
| AI: fail-closed / no fake output | 4 | **PASS** | Fallback removed |
| AI: provider resolution | 5 | **PASS** | Explicit opt-in only |
| AI: real provider round-trip | 0 | **BLOCKED** | No key |
| Evidence: self-verification guard | 4 | **PASS** | Owner blocked |
| Evidence: retraction/downgrade | 2 | **PASS** | Still permitted |
| Projects: technologies/contribution | 3 | **PASS** | Persisted + returned |
| Projects: capability tagging → evidence | 2 | **PASS** | Creates PENDING |
| Capability scoring / profile | 6 | **PASS** | Breakdown fields present |
| Matching / team composer / allocation | 30+ | **PASS** | Pre-existing suites |
| Workspace state machine | 20+ | **PASS** | Pre-existing suite |
| API contract & aliases | 3 | **PASS** | 61 + 61 operations |
| Router registration regressions | 2 | **PASS** | challenges/gaps/opportunities |
| Migrations: graph + portability | 3 | **PASS** | Single head, no raw `now()` |
| Frontend static guards (PAT, router) | 2 | **PASS** | No storage persistence |
| Frontend runtime behaviour | 0 | **NOT RUN** | No browser harness |
| RBAC / admin role | 0 | **NOT RUN** | Not implemented |
| Rate limiting / lockout | 0 | **NOT RUN** | Not implemented |

Warnings: 309 backend warnings, dominated by `python-jose` using deprecated
`datetime.utcnow()` (dependency issue, not project code) — tracked, non-blocking.

---

## 11. Defects Found, Fixes Applied and Residual Risks

### 11.1 Fixes applied (ordered by severity)

| # | Sev | Defect | Fix | Regression test |
|---|---|---|---|---|
| 1 | P0 | Routers `challenges`/`gaps`/`opportunities` unregistered | Registered on both prefixes | `tests/regression/test_routers_registered.py` |
| 2 | P0 | Frontend router imported 8 missing modules | Reverted to shipped routes | `tests/security/test_frontend_pat_storage.py::test_router_does_not_import_unshipped_page_modules` |
| 3 | P0 | Email verification unenforced, no verify/reset endpoints | Full flow + gate by default | `tests/test_auth.py`, `tests/integration/auth/test_verification_gate.py` |
| 4 | P0 | Keyword fallback presented as AI | Removed; fail closed 422 | `tests/security/test_no_fake_ai.py` |
| 5 | P0 | Owners self-verified their evidence | Blocked by default | `tests/security/test_evidence_self_verification.py` |
| 6 | P0 | Divergent Alembic heads + duplicate DDL | Merge + dedupe + guards | `tests/integration/database/test_migration_chain.py` |
| 7 | P1 | `technologies`/`contribution` dropped | Schema + model + migration `m4` | `tests/e2e/test_account_to_capability_profile.py` |
| 8 | P1 | Capability tagging produced no evidence | Auto-create PENDING PROJECT evidence | same e2e |
| 9 | P1 | `/users/me/capability-profile` missing / shape mismatch | Endpoint + `breakdown` fields | same e2e |
| 10 | P1 | `/api` vs `/api/v1` mismatch | Dual mounting | `tests/integration/api/test_api_contract.py` |
| 11 | P1 | No password-reset UI route | `PasswordResetPage` + routes | typecheck/build |
| 12 | P1 | GitHub PAT in `localStorage` | Session-only + legacy cleanup | `tests/security/test_frontend_pat_storage.py` |
| 13 | P1 | Task route shadowing | Workspace router registered first | API contract test |
| 14 | P2 | SQLite-incompatible migrations | `func.now()`, JSON variants, dialect guards | SQLite upgrade + chain test |
| 15 | P2 | Legacy `h5…` migration re-added final columns | No-op | chain test |
| 16 | P2 | Non-production email failure reported success | Explicit warn / prod 503 | `tests/test_auth.py` |
| 17 | P2 | Unsafe config defaults | Safe defaults enforced | `tests/unit/test_settings_defaults.py` |
| 18 | P3 | Lint errors (`any`, useless catch) | Typed and simplified | `npm run lint` |

### 11.2 Residual risks (open)

1. **No live PostgreSQL execution.** Offline SQL and SQLite are green; production-grade DDL
   ordering, enum alteration and constraint drops are unproven.
2. **No real external providers.** Gemini, Resend, Google OAuth and GitHub OAuth are unverified
   against live services.
3. **No OAuth callback / token exchange.** GitHub integration uses public metadata plus optional
   session PAT; LinkedIn is link-only. There is no server-side code exchange.
4. **JWT in `localStorage`.** XSS-exposed; httpOnly cookie strategy not implemented.
5. **No RBAC.** No reviewer/admin role; capability creation is open to any authenticated user.
6. **No rate limiting / account lockout** on login or password-reset.
7. **Dockerfile now auto-runs `alembic upgrade head` on container start.** Convenient, but it
   applies migrations automatically in every environment and is unsafe with multiple replicas or
   without a migration gate. Requires an explicit deployment-policy decision.
8. **Two React hook-dependency warnings** remain.
9. **No browser/UI verification.** RTL, responsive, dark mode and a11y are unverified at runtime.
10. **No CI pipeline evidence.** All runs were local and manual.
11. **Duplicate project copies in the tree** (`skill-gap-analyzer-implementation/…`) create drift
    risk; only the primary tree was audited.
12. **309 test warnings** (dependency-level `utcnow` deprecation) will become errors on a future
    `python-jose` upgrade.

---

## 12. Readiness Rating, Blocked Items and Recommended Next Steps

### 12.1 Rating

# **NOT READY**

| Dimension | Score | Rationale |
|---|---|---|
| Code correctness (unit/integration) | 8/10 | 185/185 backend tests, clean typecheck/build |
| Security posture | 4/10 | Critical guards added, but no RBAC, no rate limiting, JWT in `localStorage` |
| Data-layer confidence | 5/10 | SQLite + offline SQL only; no live PostgreSQL run |
| External integrations | 2/10 | Zero real provider calls; no OAuth exchange |
| Frontend runtime confidence | 3/10 | Builds and lints clean; never exercised in a browser |
| Operational readiness | 2/10 | No CI, no deploy smoke test, auto-migration on boot |
| **Overall** | **NOT READY** | Blockers are verification and platform gaps, not unaddressed code defects |

This is a **material improvement over the delivered handoff**, which was non-buildable. It is still
not a production candidate, and it must not be described as "fully tested" or "production ready".

### 12.2 Blocked items (require assets the auditor does not hold)

| Item | Required to unblock |
|---|---|
| Real Gemini problem analysis / oral assessment | `GEMINI_API_KEY` + budget + rate-limit policy |
| Real verification / reset emails | `RESEND_API_KEY` + verified sending domain |
| Google OAuth login | Google client ID/secret + registered redirect URI |
| GitHub OAuth login and repo access | GitHub OAuth app + callback + scope review |
| LinkedIn authentication | LinkedIn app credentials (currently link-only by design) |
| Live PostgreSQL migration | Disposable PostgreSQL instance |
| Browser/E2E UI validation | Running frontend + backend + seeded account |

### 12.3 Recommended next steps (priority order)

1. **Run migrations on a disposable PostgreSQL instance**, then `downgrade base` and re-`upgrade
   head` to prove reversibility.
2. **Decide the migration-on-boot policy** (keep `alembic upgrade head` in the container, or move it
   to a release job) before any deploy.
3. **Execute one real Gemini analysis and one real Resend email**, capture request IDs, and attach
   them as evidence.
4. **Implement GitHub OAuth code exchange server-side** and stop treating a browser PAT as the
   integration path.
5. **Add RBAC** (reviewer/admin) so verification has a real second party, then enforce
   `ALLOW_SELF_VERIFIED_EVIDENCE=false` in every environment.
6. **Add rate limiting and lockout** to `/auth/login`, `/auth/forgot-password`,
   `/auth/resend-verification`.
7. **Move the JWT out of `localStorage`** to httpOnly, SameSite cookies with CSRF protection.
8. **Add a Playwright/Cypress E2E suite** covering register → verify → project → evidence →
   capability profile, plus RTL and responsive checks.
9. **Add CI** running pytest, typecheck, lint, build and `alembic upgrade head` on both SQLite and
   PostgreSQL.
10. **Resolve the two React hook-dependency warnings** and pin/upgrade `python-jose`.

### 12.4 Delivery statement

All work was performed in `workspace/qudra` on `audit/handoff-integration-2026-11-30` at base
`e35dfd3`. Changes remain **uncommitted**: 61 tracked files modified (+2,390 / −934), plus new
migration, service, schema and test files. `git diff --check` is clean. **No commit, no push, no
deployment, and no production or remote mutation occurred.** Evidence files are under
`workspace/qudra/qudra-final/`, with the API inventory at `QUDRA_API_Inventory.md` and the Phase 0
report at `QUDRA_Phase0_PreAudit_Report.md`.
