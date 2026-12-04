# QUDRA task — Social profile links

**Date:** 2026-11-26
**Status:** `DONE_UNVERIFIED`
**Scope:** Local isolated copy `work/Qudra-main-live`; no push or deployment.

## Goal
Let an authenticated user submit and manage their own GitHub and LinkedIn profile URLs, with explicit consent before fetching GitHub public profile data.

## Changes
- Added nullable profile URL fields to the backend user model and Alembic migration `m3_user_social_profiles`.
- Added authenticated `GET` and `PATCH /api/v1/users/me/social-profiles` endpoints. Inputs accept only https profile URLs on GitHub/LinkedIn hosts and normalize accepted URLs.
- Added a frontend API service and replaced mock SourceTab status cards with GitHub/LinkedIn link management.
- Added a consent-gated GitHub public snapshot (public repository count, followers, languages, latest owned repositories, update dates, and stars); no access token is sent.
- Reworked the direct GitHub source flow to fetch real languages and README headings for at most ten user-selected public repositories; result screens now display fetched metadata instead of fixed capability scores.
- Routed `/profile/sources`, onboarding, and legacy M14 paths to the active profile-link and public-metadata flow.
- Added individual link deletion. The backend response is scoped to the signed-in user.

## Verification
- TypeScript `tsc --noEmit`: passed with Node preserve-symlinks flags.
- ESLint on modified frontend files: passed.
- Vite production build was blocked before compiling the app because esbuild could not read the parent `C:\Users\HOME TECH` directory under the Windows sandbox.
- `git diff --check`: passed.
- Python/Alembic runtime and browser checks: not run because Python resolves to a WindowsApps placeholder and no local backend/database runtime is available.

## Known gaps
- LinkedIn data cannot be retrieved from a URL alone; no LinkedIn OAuth/approved API or profile import flow was added.
- No social profile skill scoring endpoint exists. GitHub numbers are public metadata, not verified skills or identity proof.
- Migration remains unapplied and the app was not deployed.
