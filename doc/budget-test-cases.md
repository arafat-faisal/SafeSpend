# SafeSpend - Budget Management Test Cases

Project: SafeSpend  
Prepared by: Tasnim Akter  
Role: **Software Testing and Reports Generation**  
Document Type: Budget Management Test Cases

## Test: Successfully create a monthly budget

**Input:**
- Category: Food
- Monthly budget amount: 5000

**Expected result:**
- Monthly budget is successfully created.
- Budget appears in the budget list.
- Budget amount is displayed correctly.

## Test: Create budget with empty amount

**Input:**
- Category: Food
- Monthly budget amount: Empty

**Expected result:**
- System rejects the empty amount.
- An appropriate validation message is displayed.
- Budget is not created.

## Test: Create budget with negative amount

**Input:**
- Category: Transport
- Monthly budget amount: -2000

**Expected result:**
- System rejects the negative amount.
- An appropriate validation message is displayed.
- Budget is not saved.

## Test: Create budget with zero amount

**Input:**
- Category: Shopping
- Monthly budget amount: 0

**Expected result:**
- System rejects the zero amount.
- An appropriate validation message is displayed.
- Budget is not created.

## Test: Successfully update a monthly budget

**Input:**
- Existing category: Food
- Existing budget: 5000
- Updated budget: 7000

**Expected result:**
- Budget amount is successfully updated.
- Updated amount appears in the budget list.
- Remaining budget is recalculated correctly.

## Test: Budget spending calculation

**Input:**
- Category: Food
- Monthly budget: 5000
- Total expenses: 3000

**Expected result:**
- Total spending is displayed as 3000.
- Remaining budget is displayed as 2000.
- Budget usage is displayed as 60%.

## Test: Budget threshold alert

**Input:**
- Category: Food
- Monthly budget: 5000
- Total expenses: 4500

**Expected result:**
- Budget usage reaches 90%.
- System displays an appropriate budget warning.
- Budget progress reflects the current spending.

## Test: Monthly budget exceeded

**Input:**
- Category: Food
- Monthly budget: 5000
- Total expenses: 5500

**Expected result:**
- System identifies that the budget is exceeded.
- Budget usage is displayed as 110%.
- An appropriate budget exceeded alert is displayed.

## Test: Multiple category budgets

**Input:**
- Food budget: 5000
- Transport budget: 2000
- Shopping budget: 3000

**Expected result:**
- All category budgets are saved successfully.
- Each category displays its correct budget amount.
- Total monthly budget equals 10000.

## Test: Budget data persistence

**Input:**
- Create a monthly budget.
- Refresh the page.
- Log out and log back in.

**Expected result:**
- Previously saved budget remains available.
- Budget amount remains unchanged.
- No duplicate budget is created.

## Test: Budget for a new month

**Input:**
- Current month: January
- January Food budget: 5000
- Navigate to February.

**Expected result:**
- January's budget remains associated with January.
- February's spending is calculated separately.
- The system does not incorrectly include January expenses in February.