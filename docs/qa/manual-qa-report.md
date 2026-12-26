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

Verified locally against `http://localhost:3010` on `2026-12-26` after merging `main` (`docs/qa/` path + unified landing page) and refreshing `app/package-lock.json` via `npm install`:

| Suite | Status | Verified Result |
|---|---|---|
| Unit tests (`npm run test:unit`) | **PASS** | `13/13` passed, `0` failed (`53ms`) |
| HTTP smoke tests (`BASE_URL=http://localhost:3010 npm run test:smoke`) | **PASS** | `7/7` passed (`/` `/login` `/signup` -> `200`; `/dashboard` `/expenses` `/budgets` `/reports` -> `307 /login`) |
| Production build (`npm run build`) | **PASS** | Exit `0`, all 10 static pages compiled |
| Playwright E2E (`npm run test:e2e`) | **NOT RUN** | Updated landing heading selector in `e2e.spec.ts` to match PR #24; requires Playwright Chromium browser binary + optional `TEST_EMAIL`/`TEST_PASSWORD` |

*(Note: A separate 28-screenshot multi-viewport Chrome UI audit was executed externally across all 7 public and authenticated routes with `0` console errors, `0` page errors, and `0px` horizontal overflow.)*

## Follow-up completed before merge

1. Ran `npm install` in `app` to refresh `package-lock.json` for `@playwright/test` (`0` vulnerabilities).
2. Resolved `doc/` -> `docs/qa/` rename and updated `app/tests/e2e.spec.ts` landing heading selector.
3. Ran `test:unit`, `test:smoke`, and `npm run build` — all passed.
4. Confirmed zero secrets or `.env.local` files are included in the branch.

## Existing known issue

BUG-001 (landing page Get Started navigation) was previously fixed and merged to `main` in PR #21. The new landing-page E2E test covers that behavior.
