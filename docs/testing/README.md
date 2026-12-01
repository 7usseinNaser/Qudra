# QUDRA Test Layout

Backend tests live in `tests/` and are split by intent:

| Directory | Purpose |
|---|---|
| `tests/unit/` | Pure unit checks (config defaults, provider resolution) |
| `tests/integration/api/` | API contract, prefixes, auth requirements |
| `tests/integration/auth/` | Registration, verification gate, password reset |
| `tests/integration/database/` | Alembic graph, portability, migration regressions |
| `tests/integration/providers/` | AI provider binding for services |
| `tests/e2e/` | Full backend journey from account to capability profile |
| `tests/security/` | No-fake-AI, evidence self-verification, browser secret handling |
| `tests/regression/` | Router registration and other shipped-feature guards |

## Running

```powershell
$env:TEST_DATABASE_URL='sqlite:///./audit_test.db'
.\.venv-audit312\Scripts\python.exe -m pytest -q
```

## Frontend

```powershell
cd qudra-final
npm run typecheck
npm run lint
npm run build
```

## Result vocabulary

- `PASS` — executed and verified
- `PARTIAL` — implemented, partially verified
- `BLOCKED` — cannot run without external credentials or infrastructure
- `NOT RUN` — not attempted
- `FAIL` — executed and failed

Evidence files produced during the audit are stored in `qudra-final/` with
`before` / `after` suffixes so results can be compared directly.
