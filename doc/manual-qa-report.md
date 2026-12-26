# SafeSpend - Manual QA Report

Project: SafeSpend
Prepared by: Tasnim Akter
Role: Software Testing and Reports Generation

## Test Environment

- Application: SafeSpend
- Framework: Next.js 16
- Browser: Google Chrome
- Testing Type: Manual Functional Testing
- Git Branch: tasnim/testing-documentation

## Test Results

| Test ID | Test Scenario | Expected Result | Actual Result | Status |
|---------|---------------|-----------------|---------------|--------|
| QA-001 | Open landing page | Landing page loads correctly | Landing page displayed successfully | PASS |
| QA-002 | Click Get Started | Navigate to login or signup page | Fixed: navigates to `/signup` (and Log In link navigates to `/login`) | FIXED |

## Bug Reports

### BUG-001: Get Started Button Does Not Navigate

**Module:** Landing Page

**Severity:** Medium

**Priority:** High

**Status:** Fixed (PR: `fix/landing-get-started` — Get Started linked to `/signup`, Log In linked to `/login`)

**Assigned To:** Frontend Developer

**Steps to Reproduce:**

1. Start the SafeSpend development server.
2. Open the landing page.
3. Click the Get Started button.

**Expected Result:**
- User is redirected to the login or signup page.

**Actual Result:**
- No navigation occurs.
- User remains on the landing page.

**Root Cause:**
- The Get Started button in `app/src/app/page.tsx`
  has no navigation handler or link.

**Suggested Fix:**
- Connect the Get Started button to the login or signup route.

## Additional Observations

- Next.js development WebSocket connection errors were observed
  when accessing the application using a local network IP address.
- This issue should be investigated separately.
- No conclusion has been made about its effect on application functionality.

## Testing Progress

- Landing Page: Tested
- Authentication: Pending
- Expense Management: Pending
- Budget Management: Pending
- Dashboard: Pending
- Monthly Report PDF: Pending