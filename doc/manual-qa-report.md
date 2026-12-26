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

**Execution date:** 2026-12-26

All three automated test suites were executed locally.

| Suite | Status | Results |
|---|---|---|
| Unit tests | PASS | 13 passed, 0 failed |
| HTTP smoke tests | PASS | 7 passed, 0 failed |
| Playwright E2E | PASS | 4 passed, 0 failed, 0 skipped |
| **Total** | **PASS** | **24 passed, 0 failed, 0 skipped** |

### Actual commands executed

```powershell
npm run test:unit
npm run test:smoke
npm run test:e2e
```

### Execution notes

- Supabase environment variables were configured locally in `app/.env.local`.
- Chromium was installed using `npx playwright install chromium`.
- Authenticated E2E navigation was tested using a dedicated test account.
- No credentials or `.env.local` files should be committed.


## Follow-up before merge

1. Review all test files and the updated package lockfile.
2. Confirm no secrets or `.env.local` files are included in the branch.
3. Review the pull request and obtain approval before merging.
4. Confirm no secrets or `.env.local` files are included in the branch.

## Existing known issue

BUG-001 (landing page Get Started navigation) was previously fixed and merged to `main` in PR #21. The new landing-page E2E test covers that behavior.
