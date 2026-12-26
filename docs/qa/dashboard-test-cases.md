# SafeSpend - Dashboard Test Cases

Project: SafeSpend  
Prepared by: Tasnim Akter  
Role: **Software Testing and Reports Generation**  
Document Type: Dashboard Test Cases

## Test: Successfully load dashboard

**Input:**
- Log in using a valid registered account.
- Navigate to the Dashboard page.

**Expected result:**
- Dashboard loads successfully.
- Dashboard components are displayed correctly.
- No unexpected errors appear.

## Test: Display total expenses

**Input:**
- Expense 1: Food, 500
- Expense 2: Transport, 200
- Expense 3: Shopping, 1000

**Expected result:**
- Dashboard displays total expenses of 1700.
- All expenses are included in the calculation.
- No expense is counted more than once.

## Test: Display remaining budget

**Input:**
- Monthly budget: 5000
- Total monthly expenses: 3000

**Expected result:**
- Dashboard displays remaining budget of 2000.
- Budget calculations are accurate.

## Test: Dashboard updates after adding an expense

**Input:**
- Existing total expenses: 2000
- New expense: 500

**Expected result:**
- Total expenses update to 2500.
- Dashboard reflects the newly added expense.
- Remaining budget is recalculated correctly.

## Test: Dashboard updates after deleting an expense

**Input:**
- Existing total expenses: 3000
- Deleted expense amount: 500

**Expected result:**
- Total expenses decrease to 2500.
- Deleted expense is no longer included in dashboard calculations.

## Test: Display expense categories

**Input:**
- Food expenses: 1000
- Transport expenses: 500
- Shopping expenses: 1500

**Expected result:**
- Dashboard displays expense categories correctly.
- Each category shows its corresponding spending amount.
- Category totals match recorded expenses.

## Test: Display expense charts

**Input:**
- Add expenses in multiple categories.
- Navigate to the Dashboard.

**Expected result:**
- Expense charts are displayed correctly.
- Chart values correspond to recorded expenses.
- Chart labels are readable.

## Test: Dashboard with no expenses

**Input:**
- Log in using an account without recorded expenses.
- Navigate to the Dashboard.

**Expected result:**
- Dashboard loads without errors.
- Total expenses are displayed as zero.
- Empty charts or appropriate messages are displayed.

## Test: Dashboard budget warning

**Input:**
- Monthly budget: 5000
- Total monthly expenses: 4500

**Expected result:**
- Dashboard displays 90% budget usage.
- An appropriate budget warning is displayed.

## Test: Dashboard with exceeded budget

**Input:**
- Monthly budget: 5000
- Total monthly expenses: 5500

**Expected result:**
- Dashboard identifies that spending exceeds the budget.
- Budget usage is displayed as 110%.
- An appropriate warning is displayed.

## Test: Dashboard data after refresh

**Input:**
- Add valid expenses.
- Navigate to the Dashboard.
- Refresh the browser.

**Expected result:**
- Dashboard loads successfully after refreshing.
- Previously saved expense information remains available.
- Dashboard totals remain accurate.

## Test: Dashboard responsiveness

**Input:**
- Open the Dashboard on a desktop browser.
- Resize the browser to tablet and mobile screen widths.

**Expected result:**
- Dashboard layout adjusts to different screen sizes.
- Charts and summary cards remain readable.
- No important content is hidden or overlapping.

## Test: Dashboard access without authentication

**Input:**
- Log out of the application.
- Attempt to access the Dashboard URL directly.

**Expected result:**
- Unauthorized access is prevented.
- User is redirected to the login page.
- Private financial information is not displayed.