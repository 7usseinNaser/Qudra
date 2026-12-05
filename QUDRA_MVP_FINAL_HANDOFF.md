# QUDRA MVP — Final Integration Handoff

**Date:** 2026-12-04  
**Branch:** `integration/mvp-stabilization`  
**Repository:** https://github.com/7usseinNaser/Qudra  
**Baseline snapshot:** `94486dd` (local integration snapshot, preserved history)  
**Feature commits:** `8ca71c6`, `4c6b71c`, `81c3762` (plus the handoff commit)

---

## 1. Status at a glance

| Area | Status | Evidence |
|---|---|---|
| Backend test suite | **PASS** | `171 passed in 83.96s` (full `python -m pytest -q`) |
| Frontend typecheck | **PASS** | `npm run typecheck` → no output/errors |
| Frontend lint | **PASS (0 errors, 2 pre-existing warnings)** | `npm run lint` |
| Frontend production build | **PASS** | `npm run build` → 2618 modules, built in 14.80s |
| Google Sign-In code (backend + frontend) | **PASS (unit/integration, mocked / unconfigured paths)** | `tests/test_google_auth.py`, live 503 check without client ID |
| Real Google OAuth end-to-end | **BLOCKED** | No Google Cloud OAuth Client ID / test user available |
| Local email/password auth through UI | **PASS** | Browser: signup → notice → login → `/onboarding/role`, token stored |
| Backend ↔ frontend integration | **PASS (SQLite smoke)** | health, register, login, me, projects, capability tagging, evidence, profile |
| Alembic migration chain | **PASS (graph only)** | single head `m6_project_evidence_fields` |
| Migrations against real PostgreSQL | **NOT RUN** | PostgreSQL/Docker unavailable in this environment |
| `npm audit` remediation | **NOT DONE** | 24 advisories (2 critical) still open |

This is an **MVP stabilization handoff**, not a production-readiness claim. The items marked BLOCKED / NOT RUN require credentials or infrastructure that were not available.

---

## 2. What changed

### 2.1 Real Google Sign-In (no simulation)

Flow: Google Identity Services in the browser → signed ID token (JWT) → `POST /auth/google` → backend verifies → QUDRA JWT session.

- **Backend verification** (`app/services/google_auth.py`): `google-auth` validates signature, issuer, expiry, and audience (`GOOGLE_CLIENT_ID`). Verified email is required.
- **Account linking** (`app/services/auth_service.py`):
  - Stable identity is the Google `sub`, stored in `users.google_sub`.
  - Existing accounts are linked **only** by a Google-verified email and only if no conflicting Google subject exists.
  - New accounts get an unguessable random password hash, so password login stays unavailable until the owner sets one.
  - Unverified Google emails are rejected; no silent auto-linking.
- **Endpoint**: `POST /api/v1/auth/google` and `POST /api/auth/google` (the app mounts both prefixes). Returns `503` when `GOOGLE_CLIENT_ID` is unset (fail closed), `401` for invalid tokens, `409` for subject conflicts.
- **Migration** `m5_google_identity`: adds nullable unique `users.google_sub`.
- **Frontend** (`qudra-final/src/components/auth/GoogleSignInButton.tsx`):
  - Loads `https://accounts.google.com/gsi/client` once, renders the official button, Arabic locale, RTL-safe layout.
  - Shows a clear Arabic "not configured in this environment" state when `VITE_GOOGLE_CLIENT_ID` is empty.
  - Handles load failure, missing credential, duplicate submits, and busy state.
- **Frontend service**: `AuthService.loginWithGoogle(credential)` exchanges the credential, stores the token, loads `/users/me`, and returns the domain user. No mock fallback.

### 2.2 Local/demo registration fallback (production still fails closed)

`app/routers/auth.py` auto-verifies a new account **only when all** of the following hold:

1. `RESEND_API_KEY` is empty/unset,
2. `ENVIRONMENT` is not `production`/`prod`,
3. `DEV_AUTO_VERIFY_EMAILS` is true (default in `.env.example`, documented as local/demo only).

Any real email provider configuration, or a production environment, follows the normal verification flow. Production defaults remain secure.

### 2.3 Integration repairs (restored from the `e2f223b` implementation patterns)

- **Projects**: `technologies` and `contribution` persisted on the model, schemas, repository, and service (JSON on SQLite, JSONB on PostgreSQL).
- **Capability tagging**: tagging a capability on a project auto-creates `PROJECT` evidence in `PENDING` state. Linking a project is a user claim, not independent verification.
- **Capability profile**: `/users/me/capabilities` now returns a `breakdown` object; new `/users/me/capability-profile` returns `{ full_name, capabilities[] }`.
- **Evidence gating**:
  - Owner-submitted evidence can no longer self-verify by default.
  - `ALLOW_SELF_VERIFIED_EVIDENCE=false` in production; tests/local opt in explicitly.
  - `ALLOW_MOCK_AI=false` by default; mock AI providers are refused unless explicitly enabled.
  - Evidence creation updates accumulated capability strength and recalculates the score.
- **Migration** `m6_project_evidence_fields`: normalizes legacy `technologies` / `contribution` columns to JSON/JSONB (handles both fresh databases and databases that already ran `h5c6d7e8f9g0`). Current single Alembic head.

### 2.4 Test-only security opt-ins

`tests/conftest.py` sets, for the test process only:

```
REQUIRE_EMAIL_VERIFICATION=false
ALLOW_SELF_VERIFIED_EVIDENCE=true
ALLOW_MOCK_AI=true
```

Production defaults in `app/core/config.py` stay secure.

---

## 3. Verification evidence (actually executed)

### 3.1 Backend

```
python -m pytest -q
171 passed in 83.96s (0:01:23)
```

New/updated test files:

- `tests/test_google_auth.py` — verified/unverified email, invalid token, unconfigured server, account linking, subject conflict.
- `tests/test_local_registration.py` — local auto-verify on/off matrix, production fail-closed.
- `tests/test_auth.py` — updated for the verification/reset flow.

### 3.2 Frontend

```
cd qudra-final
npm run typecheck   # PASS
npm run lint        # 0 errors, 2 pre-existing warnings
npm run build       # PASS (2618 modules, 14.80s)
```

Pre-existing lint warnings (not introduced by this work):

- `src/pages/github/RepoDeepInspectorPage.tsx:108` — missing `selectedRepoName` dependency.
- `src/pages/import/m04/M04DetailsPage.tsx:130` — missing `source` dependency.

Pre-existing esbuild CSS warnings about camelCase properties (e.g. `justifyContent`) still appear during build; they do not fail the build.

### 3.3 Live API smoke test (SQLite, `uvicorn` on `127.0.0.1:8000`)

Result of the scripted smoke run:

```
health                          : ok
register_email_verified         : True
login_token                     : True
me_email                        : integration…@example.com
project_technologies            : FastAPI,PostgreSQL
project_contribution_count      : 2
tag_status                      : created
evidence_count                  : 1
project_evidence_type           : PROJECT
capability_name                 : Backend Development
breakdown_keys                  : practical_evidence,project_evidence,oral_evidence,freshness
profile_full_name               : Integration User
profile_capabilities            : 1
google_without_client_id_status : 503
```

The Google `503` is the expected fail-closed behavior without credentials — **not** a successful OAuth test.

### 3.4 Browser UI checks (Vite on `127.0.0.1:5173`)

- `/login` renders in Arabic RTL with no console errors.
- Without `VITE_GOOGLE_CLIENT_ID`, the Google block correctly shows: `تسجيل الدخول عبر Google — غير مُعدّ في هذه البيئة.`
- `/signup` with a fresh email redirects to `/login` with the notice: `تم إنشاء حسابك وتفعيله محليًا. سجّل الدخول للمتابعة.`
- Email/password login for that account reaches `/onboarding/role`; `qudra_auth_token` is present in `localStorage`; no console errors.

---

## 4. Configuration

### 4.1 Backend (`.env`)

```dotenv
ENVIRONMENT=development
DATABASE_URL=postgresql+psycopg://qudra:qudra@db:5432/qudra
JWT_SECRET_KEY=<long random secret>

FRONTEND_BASE_URL=http://localhost:5173
ALLOWED_ORIGINS=http://localhost:5173,http://127.0.0.1:5173,https://qudra-platform.pages.dev

# Google Sign-In — same Web client ID as the frontend
GOOGLE_CLIENT_ID=<your-client-id>.apps.googleusercontent.com

# Local/demo only
DEV_AUTO_VERIFY_EMAILS=true
ALLOW_SELF_VERIFIED_EVIDENCE=false
ALLOW_MOCK_AI=false

# Email provider (production)
RESEND_API_KEY=<resend key>
MAIL_FROM=QUDRA <onboarding@resend.dev>
```

### 4.2 Frontend (`qudra-final/.env`)

```dotenv
VITE_API_BASE_URL=http://127.0.0.1:8000
VITE_GOOGLE_CLIENT_ID=<your-client-id>.apps.googleusercontent.com
```

Leave `VITE_GOOGLE_CLIENT_ID` empty to hide the Google button; the app stays usable with email/password.

### 4.3 Google Cloud setup (required to unblock real OAuth)

1. Create an **OAuth 2.0 Client ID → Web application**.
2. Authorized JavaScript origins:
   - `http://localhost:5173`
   - `http://127.0.0.1:5173`
   - the deployed frontend origin (e.g. `https://qudra-platform.pages.dev`)
3. No client secret is needed for the ID-token flow.
4. Put the same client ID in backend `GOOGLE_CLIENT_ID` and frontend `VITE_GOOGLE_CLIENT_ID`.
5. Add test users in the OAuth consent screen if the app is in testing mode.
6. Restart both servers, then verify: Google button renders → account chooser → `/onboarding/role` with a QUDRA token.

---

## 5. Blockers and not-run items (explicit)

| Item | Why it is blocked | What is needed |
|---|---|---|
| Real Google OAuth end-to-end | No Google Cloud OAuth Client ID or test user in this environment | Client ID + authorized origins + test user (section 4.3) |
| PostgreSQL migrations | No PostgreSQL/Docker locally; tests use SQLite | Run `alembic upgrade head` against a real Postgres branch/staging DB and re-run the backend suite |
| Production deployment | Render/Vercel credentials and env ownership | Set env vars, run migrations, redeploy backend + frontend |
| `npm audit` fixes | 24 advisories (2 critical) not triaged | `npm audit` review; upgrade or override affected packages; re-run typecheck/lint/build |
| Frontend automated tests | Project has no frontend unit/E2E suite | Add tests if required; current verification is manual browser smoke |

Known environment note: `pip install -r requirements.txt` previously failed on `cryptography` via `python-jose[cryptography]` under Python 3.14. Packages were installed individually for validation. Pin or adjust the Python version in CI/deployment.

---

## 6. Files changed (high level)

**Backend**

- `app/core/config.py`, `app/core/exceptions.py`
- `app/db/models/user.py`, `app/db/models/project.py`
- `app/repositories/user_repository.py`, `app/repositories/project_repository.py`
- `app/routers/auth.py`, `app/routers/users.py`
- `app/schemas/auth.py`, `app/schemas/capability.py`, `app/schemas/evidence.py`, `app/schemas/project.py`
- `app/services/auth_service.py`, `app/services/google_auth.py`, `app/services/evidence_service.py`, `app/services/project_service.py`
- `alembic/versions/m5_google_identity.py`, `alembic/versions/m6_project_evidence_fields.py`
- `tests/conftest.py`, `tests/test_auth.py`, `tests/test_google_auth.py`, `tests/test_local_registration.py`
- `.env.example`, `requirements.txt`

**Frontend (`qudra-final/`)**

- `src/components/auth/GoogleSignInButton.tsx` + `.module.css`
- `src/types/google-identity.d.ts`
- `src/pages/auth/LoginPage.tsx` + `.module.css`
- `src/pages/auth/SignUpPage.tsx`
- `src/services/auth.service.ts`
- `.env.example`

---

## 7. Migration and deployment order

```bash
# 1) Backend
pip install -r requirements.txt
alembic upgrade head          # expects single head m6_project_evidence_fields
uvicorn app.main:app --host 0.0.0.0 --port 8000

# 2) Frontend
cd qudra-final
npm ci
npm run typecheck && npm run lint && npm run build
npm run dev                   # or deploy dist/
```

Deployment checklist:

- Set backend `GOOGLE_CLIENT_ID`, `JWT_SECRET_KEY`, `DATABASE_URL`, `RESEND_API_KEY`, `FRONTEND_BASE_URL`, `ALLOWED_ORIGINS`.
- Keep `DEV_AUTO_VERIFY_EMAILS=false` in production.
- Keep `ALLOW_SELF_VERIFIED_EVIDENCE=false` and `ALLOW_MOCK_AI=false` in production.
- Set frontend `VITE_API_BASE_URL` to the deployed backend and `VITE_GOOGLE_CLIENT_ID` to the same client ID.
- Run migrations before starting the new backend revision.
- Verify CORS includes the deployed frontend origin.

---

## 8. Rollback

- The branch is additive; `main` was not modified.
- To roll back a deployment, redeploy the previous backend/frontend revision.
- Alembic downgrade for the two new revisions:

```bash
alembic downgrade m4_safe_verification_defaults
```

`m6` drops `technologies`/`contribution`; `m5` drops `google_sub`. Review data impact before downgrading in any shared environment.

---

## 9. Recommended next steps (priority order)

1. **Unblock Google OAuth** with a real Client ID and test user; repeat the browser flow and record the result in `TEST_REPORT.md`.
2. **Run `alembic upgrade head` on a real PostgreSQL branch/staging DB**, then re-run the 171-test suite against Postgres.
3. **Triage `npm audit`** (2 critical) before any public deployment.
4. Add frontend auth tests (Google button unconfigured/ready/error, signup notice, login redirect).
5. Update project tracking docs (`STATUS.md`, `TASKS.md`, `CHANGELOG.md`, `PROJECT_MAP.md`) per `qudra-final/AGENTS.md` for the new auth files and endpoints.

---

## 10. Bottom line

The MVP now runs as one integrated app with real Google ID-token support, a usable local registration path, restored project/capability/evidence flows, and a passing backend suite plus clean frontend checks. The only thing between this branch and a verified Google login in production is the Google Cloud OAuth configuration and a PostgreSQL migration run — both external to the code and documented above.


---

## Final Completion Sprint — December 5, 2026

### 1) GitHub Push Status
- **PASS (resolved).** The previous HTTP 408 / send-pack disconnect issue did not reproduce on this run.
- Push used HTTPS with `http.version=HTTP/1.1` (repo already had `http.postbuffer` configured locally). Branch was pushed successfully.
- No force-push, no history rewrite, no remote branch deletion, no commit deletion.

### 2) Remote Branch Verification
- `git ls-remote --heads origin integration/mvp-stabilization` verified remote HEAD at:
  - `57c0f254aa0c082e0c412eee2d1be46597d2cce0` (latest code/security commit pushed before this doc update)
- Local/remote match was verified after each push.

### 3) Main Branch Synchronization
- `git fetch origin --prune` succeeded. `origin/main` was at `dedb087` (`Resolve user schema merge conflict`) during this sprint.
- `origin/main` was merged into `integration/mvp-stabilization` (merge commit `72c90a3`), not the reverse; `main` was not modified.
- Conflict resolution strategy (evidence-based):
  - Kept **our** MVP/auth/integration files where this branch had feature fixes (Google auth, config, user model/repo, auth/users routers, auth/evidence schemas, auth/evidence services, frontend login/signup/auth service, auth tests).
  - For conflicted files not modified by our feature commits, attempted to take main; discovered `origin/main` contained committed unresolved merge-conflict markers in 48 files. Restored our clean baseline versions for those files to avoid shipping broken markers.
  - Kept auto-merged clean files from main where Git merged without conflicts (`alembic/env.py`, `app/core/exceptions.py`, `app/db/models/__init__.py`, `app/db/models/evidence.py`, `app/main.py`, `app/schemas/user.py`).
- Backend tests after merge: **171 passed**.

### 4) Google OAuth Real Test Status
- **BLOCKED (external credentials not available in this environment).**
- Checked environment presence only (no secrets printed): `GOOGLE_CLIENT_ID` not set, `VITE_GOOGLE_CLIENT_ID` not set.
- Code readiness (already implemented, unchanged by this sprint): real GIS ID-token flow (`POST /api/v1/auth/google`), backend signature/audience/issuer/expiry/verified-email checks, `google_sub` linking, 503 fail-closed when unconfigured.
- Required to complete real test:
  1. Create Google OAuth 2.0 Web Client ID.
  2. Add authorized JavaScript origins for the real frontend origins (at minimum `http://localhost:5173`, `http://127.0.0.1:5173`, deployed frontend origin).
  3. Set the same client ID in backend `GOOGLE_CLIENT_ID` and frontend `VITE_GOOGLE_CLIENT_ID`.
  4. Add test user(s) if OAuth consent screen is in Testing mode.
  5. Restart backend/frontend and verify in a real browser: new Google account, existing same-verified-email account, already-linked account, conflicting Google subject, invalid token, cancel flow, logout/login, refresh after login.

### 5) PostgreSQL Migration Status
- **BLOCKED (no safe PostgreSQL environment available).**
- Checked environment/tooling: `DATABASE_URL` not set, `docker` not found, `psql` not found.
- Alembic graph check (no DB required): `python -m alembic heads` => `m6_project_evidence_fields (head)`.
- Migration chain to run on a real test/staging PostgreSQL DB: `m4_safe_verification_defaults -> m5_google_identity -> m6_project_evidence_fields`.
- Not run: `alembic upgrade head` on PostgreSQL. SQLite remains a non-substitute for this required check.
- Safety: no production DB operations performed; no destructive DB commands used.

### 6) npm Audit Before/After
- Location: `qudra-final/`
- Before: **24 vulnerabilities (2 critical, 10 high, 12 moderate)**.
- Action: `npm audit fix` (non-breaking only). No `--force`.
- After: **2 vulnerabilities (1 high, 1 moderate)**.
- Remaining:
  - `react-router` / `react-router-dom` (installed `react-router-dom@6.30.6`) — advisories require upgrade to `7.18.7` (`npm audit fix --force`, breaking major upgrade v6->v7). Not applied to avoid routing regressions.
- Post-fix verification: `npm run typecheck` PASS, `npm run lint` PASS (0 errors, 2 pre-existing warnings), `npm run build` PASS.

### 7) Backend Test Results
- `python -m pytest -q` (after main-sync merge resolution): **PASS — 171 passed in 72.31s**.
- Google auth/local-registration tests included in suite (see prior sprint for specific coverage).

### 8) Frontend Test Results
- `npm run typecheck`: **PASS**.
- `npm run lint`: **PASS (0 errors, 2 pre-existing warnings)**.
  - `src/pages/github/RepoDeepInspectorPage.tsx:108` (`react-hooks/exhaustive-deps`, pre-existing)
  - `src/pages/import/m04/M04DetailsPage.tsx:130` (`react-hooks/exhaustive-deps`, pre-existing)
- `npm run build`: **PASS** (built successfully after audit fix).
- Frontend automated unit/E2E tests: **NOT RUN (no frontend test suite in project).**

### 9) Integration Test Results
- Prior sprint (unchanged runtime code) evidence: local API smoke PASS (health/register/login/me/project/capability/evidence/profile; Google endpoint without client ID returned 503 fail-closed). Browser UI smoke PASS (RTL login, Google-unconfigured state, signup notice, email/password login to `/onboarding/role`, token stored).
- This sprint: no runtime feature code changed after those smokes except merge-resolution selection and non-breaking lockfile updates; backend suite and frontend typecheck/lint/build re-run after changes: **PASS**.
- Real Google browser E2E: **BLOCKED** (no Google client/test user).
- PostgreSQL-backed integration: **BLOCKED** (no PostgreSQL).

### 10) Remaining Blockers
- Real Google OAuth end-to-end requires Google Cloud OAuth Web Client ID + authorized origins + test user.
- PostgreSQL migration execution and Postgres-backed test run require a safe PostgreSQL test/staging environment/credentials.
- 2 remaining frontend vulnerabilities in `react-router-dom` v6 require a planned v6->v7 migration (breaking).

### 11) Exact Required External Credentials / Inputs
- `GOOGLE_CLIENT_ID` (backend) = Google OAuth 2.0 Web Application client ID.
- `VITE_GOOGLE_CLIENT_ID` (frontend) = same client ID.
- Google OAuth consent screen test user(s) (if app is in Testing mode).
- Authorized JavaScript origins registered in Google Cloud for every frontend origin used.
- Safe PostgreSQL connection details for a test/staging DB (`DATABASE_URL`) with permission to run migrations (no production data).

### 12) React Router Vulnerability Assessment (remaining 2)
- Remaining advisories (after non-breaking `npm audit fix`): `react-router` / `react-router-dom@6.30.6` — **1 high, 1 moderate** (open redirect / ReDoS class advisories; fix reported as `react-router-dom@7.18.7`).
- Impact assessment: app uses `react-router-dom` v6 data-router APIs (`createBrowserRouter`) across many routes; upgrade to v7 is a **major/breaking migration** with import/behavior changes possible.
- Decision: **NOT applied on delivery branch** (too risky to force-upgrade without a dedicated migration/test pass). No `npm audit fix --force` used.
- Safe plan: create a separate migration branch, upgrade to v7, follow React Router v6->v7 migration guide, run full typecheck/lint/build and manual route smoke (login/signup/protected/dashboard/all major pages), then merge only after PASS.

### 13) Final Delivery Status Table

| Feature | Status | Test Evidence | Blocker |
|---|---|---|---|
| Google Login | Code ready / BLOCKED for real OAuth | Unit/integration tests pass (`test_google_auth.py` in 171-suite); local API without client ID returns 503 fail-closed; browser showed unconfigured state (prior sprint). | No Google OAuth Web Client ID / authorized origins / test user in environment |
| Backend | PASS | `python -m pytest -q` => 171 passed (72.31s) after main sync; local API smoke previously PASS. | No PostgreSQL-backed run in this environment |
| Frontend | PASS | `npm run typecheck` PASS; `npm run lint` PASS (0 errors, 2 pre-existing warnings); `npm run build` PASS. | No frontend automated E2E/unit suite |
| PostgreSQL | BLOCKED (not executed) | `alembic heads` => `m6_project_evidence_fields` (head). Migration chain verified statically. | No `DATABASE_URL` / no Docker / no psql / no safe test DB |
| AI Services | NOT RUN (this sprint) | Code present; no live AI-provider execution evidence collected this sprint. | No verified AI provider credentials/runtime smoke in this session |
| Project Management | PASS (local smoke, prior sprint) | API smoke: project create/read with `technologies`/`contribution` PASS on SQLite. | PostgreSQL-backed verification not run |
| Evidence | PASS (local smoke, prior sprint) | Capability tagging created PENDING PROJECT evidence; evidence listing PASS. | PostgreSQL-backed verification not run |
| Capability Profile | PASS (local smoke, prior sprint) | `/users/me/capabilities` breakdown + `/users/me/capability-profile` PASS. | PostgreSQL-backed verification not run |
| Skill Gap | NOT RUN (this sprint) | Not re-smoked end-to-end in this sprint. | Needs end-to-end flow/data verification in target environment |
| Matching | NOT RUN (this sprint) | Not re-smoked end-to-end in this sprint. | Needs end-to-end flow/data verification in target environment |
| Team Composer | NOT RUN (this sprint) | Not re-smoked end-to-end in this sprint. | Needs end-to-end flow/data verification in target environment |
| Workspace | NOT RUN (this sprint) | Not re-smoked end-to-end in this sprint. | Needs end-to-end flow/data verification in target environment |

### 14) Final Handoff Summary (required)
- آخر Commit مدفوع ومُتحقق منه على Remote قبل تعديل هذه الإضافة: `0bfe91cb756638faedc856e40c4434b3cc9dd41b`. (Commit هذا التحديث النهائي سيُدفع ويُتحقق منه مباشرة بعد الحفظ.)
- رابط الفرع: https://github.com/7usseinNaser/Qudra/tree/integration/mvp-stabilization
- الاختبارات المنفذة: `pytest -q` (171 PASS)، `alembic heads` (PASS)، `npm audit --json` + `npm audit fix` (non-breaking)، `npm run typecheck` (PASS)، `npm run lint` (PASS, 2 pre-existing warnings)، `npm run build` (PASS)، فحص/دفع/تحقق Git remote (PASS). اختبار Google OAuth الحقيقي بالمتصفح = BLOCKED. تنفيذ migration على PostgreSQL = BLOCKED.
- المشاكل المتبقية: Google OAuth يحتاج بيانات Google Cloud حقيقية؛ PostgreSQL يحتاج بيئة اختبار آمنة؛ ثغرتا `react-router-dom` v6 تحتاجان ترقية major إلى v7 بخطة منفصلة؛ لا توجد اختبارات E2E frontend آلية.
- خطوات تشغيل المشروع: انظر قسم "15) Final Run Instructions".
- متطلبات تشغيل Google OAuth: `GOOGLE_CLIENT_ID` (backend) + `VITE_GOOGLE_CLIENT_ID` (frontend) نفس Web Client ID، Authorized JavaScript Origins، Test User إذا كان consent screen بوضع Testing.
- متطلبات PostgreSQL: `DATABASE_URL` لقاعدة اختبار/ستيج آمنة، تشغيل `alembic upgrade head`، ثم إعادة اختبارات backend على Postgres.

### 15) Final Run Instructions
```bash
# Backend (from repo root)
python -m pip install -r requirements.txt
# set env vars (do not commit): DATABASE_URL, JWT_SECRET_KEY, GOOGLE_CLIENT_ID, FRONTEND_BASE_URL, ALLOWED_ORIGINS
python -m alembic upgrade head   # run only against a safe test/staging PostgreSQL DB
python -m uvicorn app.main:app --host 0.0.0.0 --port 8000

# Frontend
cd qudra-final
npm ci
# set qudra-final/.env: VITE_API_BASE_URL, VITE_GOOGLE_CLIENT_ID
npm run typecheck && npm run lint && npm run build
npm run dev -- --host 127.0.0.1 --port 5173
```

Verification commands used in this sprint:
```bash
git status
git fetch origin --prune
git ls-remote --heads origin integration/mvp-stabilization
python -m pytest -q
python -m alembic heads
cd qudra-final && npm audit --json
cd qudra-final && npm audit fix
cd qudra-final && npm run typecheck
cd qudra-final && npm run lint
cd qudra-final && npm run build
```
