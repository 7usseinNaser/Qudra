# QUDRA deployment handoff

## Existing live services

- Frontend: `https://qudra-platform.pages.dev` (Cloudflare Pages Direct Upload project)
- Backend: `https://qudra-platform-api.onrender.com` (Render Web Service, GitHub `main`)
- PostgreSQL: existing Render database, same connection remains in Render environment

The current free Render PostgreSQL instance is scheduled to expire on **2026-12-03**. Export or migrate its data before that date to avoid losing the database.

The existing Cloudflare Pages project is Direct Upload. Cloudflare does not allow changing that project to Git integration; deploy the built `dist/` output with Wrangler to keep the same URL. Do not create a replacement project unless a new public URL is acceptable.

## Render environment

Set these variables on the existing `qudra-platform-api` service:

| Variable | Value |
| --- | --- |
| `FRONTEND_BASE_URL` | `https://qudra-platform.pages.dev` |
| `ALLOWED_ORIGINS` | `https://qudra-platform.pages.dev` plus local origins if needed |
| `MAIL_FROM` | `QUDRA <onboarding@resend.dev>` for test sender only; use a verified sender domain for real users |
| `RESEND_API_KEY` | Create a restricted sending key in Resend and store it as a secret |
| `GEMINI_API_KEY` | Store the existing AI Studio key as a secret |
| `GEMINI_MODEL` | `gemini-3.8-flash` |
| `ENVIRONMENT` | `production` |

`DATABASE_URL` and `JWT_SECRET_KEY` are already configured on the current service. The container runs `alembic upgrade head` before starting FastAPI.

## Cloudflare Pages build

Use the repository root as the build root, build command `npm ci --prefix qudra-final && npm run build`, and output directory `dist`. The frontend defaults to the current Render API URL. When deploying this direct-upload Pages project, run `wrangler pages deploy dist --project-name qudra-platform` after the build.

## Authentication behavior

New accounts require an email verification link. Verification links expire after 24 hours; password reset links expire after one hour and are single-use. The existing account rows remain verified by the migration default so current users are not locked out.

## GitHub integration status

The repository itself is connected to the Render backend through the GitHub `main` branch. The product's end-user GitHub flow is separate: public repositories can be listed by username, but there is no working OAuth callback/backend token exchange yet. The current “Demo Mode” is local demo state, and GitHub PAT storage is browser-side. Do not describe this as secure GitHub OAuth; a GitHub OAuth App and server-side token handling are still required for private repositories.
