# SafeSpend - Automated QA Report

Project: SafeSpend  
Prepared by: Tasnim Akter  
Role: Software Testing and Reports Generation  
Date: 2026-12-26  
Branch: `tasnim/test-suite`

## Scope added

- Node.js built-in unit tests for budget alert thresholds, monthly spending prediction, expense search/category filtering, and monthly report totals/remaining budget.
- HTTP smoke checks for public routes and unauthenticated redirects from protected routes.
- Playwright browser tests for landing-page navigation, invalid login feedback, signup validation, and authenticated module navigation.
- Playwright credentials are read only from `TEST_EMAIL` and `TEST_PASSWORD`; no credentials or environment files are committed.

## Commands

Run from the `app` directory:

```powershell
npm install
npm run test:unit
npm run dev
# In a second terminal:
npm run test:smoke
npm run test:e2e
```

For authenticated E2E coverage, set `TEST_EMAIL` and `TEST_PASSWORD` in the local shell before running `npm run test:e2e`. Configure the app's required Supabase environment variables locally. Do not commit `.env.local`.

## Execution results

**Not yet executed in this GitHub-connected session.** The repository was inspected and the test files/scripts were added remotely, but this session does not have the project's local runtime, installed dependencies, Supabase environment, or a running development server. No PASS/FAIL result is claimed.

| Suite | Status | Notes |
|---|---|---|
| Unit tests | NOT RUN | Run `npm run test:unit` |
| HTTP smoke tests | NOT RUN | Requires app running with valid local Supabase environment |
| Playwright E2E | NOT RUN | Requires installed browser; authenticated case also requires TEST_EMAIL and TEST_PASSWORD |

## Follow-up before merge

1. Run `npm install` in `app` to install Playwright and refresh `package-lock.json`.
2. Execute all three suites locally and record the actual console output and PASS/FAIL counts here.
3. Investigate and fix any failures, then update this report with observed results.
4. Confirm no secrets or `.env.local` files are included in the branch.

## Existing known issue

BUG-001 (landing page Get Started navigation) was previously fixed and merged to `main` in PR #21. The new landing-page E2E test covers that behavior.
