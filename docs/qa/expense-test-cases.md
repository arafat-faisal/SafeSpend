# SafeSpend - Expense Management Test Cases

Project: SafeSpend  
Prepared by: Tasnim Akter  
Role: **Software Testing and Reports Generation**  
Document Type: Expense Management Test Cases

## Test: Successfully add an expense

**Input:**
- Amount: 500
- Category: Food
- Date: Valid date
- Description: Lunch

**Expected result:**
- Expense is successfully added.
- A success confirmation is displayed.
- New expense appears in the expense list.
- Total expenses are updated accordingly.

## Test: Add expense with empty amount

**Input:**
- Amount: Empty
- Category: Food
- Date: Valid date
- Description: Lunch

**Expected result:**
- System rejects the expense.
- An appropriate validation message is displayed.
- Expense is not saved.

## Test: Add expense with negative amount

**Input:**
- Amount: -500
- Category: Food
- Date: Valid date
- Description: Lunch

**Expected result:**
- System rejects the negative amount.
- An appropriate validation message is displayed.
- Expense is not added.

## Test: Add expense with zero amount

**Input:**
- Amount: 0
- Category: Transport
- Date: Valid date
- Description: Bus fare

**Expected result:**
- System rejects the zero amount.
- An appropriate validation message is displayed.
- Expense is not saved.

## Test: Add expense without selecting a category

**Input:**
- Amount: 300
- Category: Not selected
- Date: Valid date
- Description: Shopping

**Expected result:**
- System requires the user to select a category.
- An appropriate validation message is displayed.
- Expense is not added.

## Test: Successfully edit an expense

**Input:**
- Existing expense: Food, 500
- Updated amount: 700
- Updated description: Dinner

**Expected result:**
- Expense details are successfully updated.
- Updated expense appears in the expense list.
- Total expenses are recalculated correctly.

## Test: Successfully delete an expense

**Input:**
- Existing expense: Food, 500
- Action: Delete expense

**Expected result:**
- Selected expense is deleted.
- Deleted expense no longer appears in the expense list.
- Total expenses are updated accordingly.

## Test: Cancel expense deletion

**Input:**
- Existing expense: Transport, 200
- Action: Cancel deletion

**Expected result:**
- Expense is not deleted.
- Expense remains visible in the expense list.
- Total expenses remain unchanged.

## Test: Add multiple expenses

**Input:**
- Expense 1: Food, 500
- Expense 2: Transport, 200
- Expense 3: Shopping, 1000

**Expected result:**
- All three expenses are successfully added.
- All expenses appear in the expense list.
- Total expense amount is 1700.

## Test: Expense data persistence

**Input:**
- Add a valid expense.
- Refresh the page.
- Log out and log back in.

**Expected result:**
- Previously saved expense remains available.
- Expense details remain unchanged.
- No duplicate expense is created.

## Test: Expense affects monthly budget

**Input:**
- Monthly budget: 5000
- Existing expenses: 3000
- New expense: 1000

**Expected result:**
- Total monthly expenses become 4000.
- Remaining budget becomes 1000.
- Budget progress is updated accordingly.

## Test: Expense exceeds monthly budget

**Input:**
- Monthly budget: 5000
- Existing expenses: 4500
- New expense: 1000

**Expected result:**
- Total monthly expenses become 5500.
- System identifies that the monthly budget is exceeded.
- Appropriate budget alert is displayed.