# SafeSpend - Monthly Report (Print to PDF) Test Cases

Project: SafeSpend  
Prepared by: Tasnim Akter  
Role: **Software Testing and Reports Generation**  
Document Type: Monthly Report Test Cases

## Test: Successfully open monthly report

**Input:**
- Log in using a valid registered account.
- Navigate to the Reports page.

**Expected result:**
- Reports page loads successfully.
- Monthly report information is displayed.
- No unexpected errors occur.

## Test: Generate report for selected month

**Input:**
- Select a month containing recorded expenses.
- Generate the monthly report.

**Expected result:**
- Report displays expenses for the selected month.
- Expenses from other months are excluded.
- Report totals are calculated correctly.

## Test: Monthly expense calculation

**Input:**
- Food expense: 500
- Transport expense: 200
- Shopping expense: 1000

**Expected result:**
- Total monthly expenses equal 1700.
- All three expenses are included.
- No expense is counted more than once.

## Test: Monthly budget summary

**Input:**
- Monthly budget: 5000
- Monthly expenses: 3000

**Expected result:**
- Report displays the correct budget amount.
- Total expenses are displayed as 3000.
- Remaining budget is displayed as 2000.

## Test: Generate report with no expenses

**Input:**
- Select a month without recorded expenses.
- Generate the report.

**Expected result:**
- Report displays zero expenses.
- An appropriate empty-state message is displayed.
- No unexpected errors occur.

## Test: Print monthly report

**Input:**
- Open a monthly report.
- Click the Print button.

**Expected result:**
- Browser print dialog opens.
- Report content is formatted for printing.
- No important information is missing.

## Test: Save monthly report as PDF

**Input:**
- Open a monthly report.
- Click Print.
- Select "Save as PDF".
- Save the file.

**Expected result:**
- PDF file is successfully created.
- PDF opens without errors.
- Report information matches the selected month.

## Test: PDF report content accuracy

**Input:**
- Monthly budget: 5000
- Food expenses: 1000
- Transport expenses: 500

**Expected result:**
- PDF displays total expenses of 1500.
- Remaining budget is displayed as 3500.
- Expense categories and amounts are correct.

## Test: PDF report formatting

**Input:**
- Generate a report containing multiple expenses.
- Save the report as PDF.

**Expected result:**
- Report title is clearly visible.
- Text and tables are readable.
- No content is cut off or overlapping.
- Page layout is suitable for printing.

## Test: Report with many expenses

**Input:**
- Add at least 30 expenses for one month.
- Generate the monthly report.
- Save as PDF.

**Expected result:**
- All relevant expenses are included.
- Report totals remain accurate.
- PDF pages are formatted correctly.
- No expense information is missing.

## Test: Report data after refresh

**Input:**
- Generate a monthly report.
- Refresh the browser.
- Open the same report again.

**Expected result:**
- Previously saved expenses remain available.
- Report totals remain consistent.
- No duplicate records appear.

## Test: Report access without authentication

**Input:**
- Log out of the application.
- Attempt to access the Reports page directly.

**Expected result:**
- Unauthorized access is prevented.
- User is redirected to the login page.
- Private financial information is not displayed.

## Test: Report responsiveness

**Input:**
- Open the Reports page on desktop.
- Resize the browser to tablet and mobile widths.

**Expected result:**
- Report layout adjusts appropriately.
- Text and controls remain accessible.
- No important content is hidden or overlapping.