# SafeSpend – Authentication Test Cases

Project: SafeSpend  
Prepared by: Tasnim Akter 
Role: **Software Testing and Reports Generation*
Document Type: Authentication Test Cases



## Test: Successful signup

Input:
- Name: Valid user's name
- Email: Valid, unused email address
- Password: Valid password
- Confirm Password: Same as password

**Expected result:**
- User account is successfully created.
- User receives a success confirmation.
- User can proceed to the appropriate next screen.

## Test: Invalid email

Input:
- Name: Valid user's name
- Email: `tasnim@invalid`
- Password: Valid password
- Confirm Password: Same as password

Expected result:
- System rejects the invalid email address.
- An appropriate email validation message is displayed.
- User account is not created.

## Test: Password mismatch

**Input:**
- Name: Valid user's name
- Email: Valid, unused email address
- Password: `Test@12345`
- Confirm Password: `Test@54321`

**Expected result:**
- System detects that the passwords do not match.
- An appropriate error message is displayed.
- User account is not created.

## Test: Successful login

**Input:**
- Email: Valid registered user email
- Password: Correct password

**Expected result:**
- User successfully logs in.
- User is redirected to the dashboard.

## Test: Wrong password

**Input:**
- Email: Valid registered user email
- Password: Incorrect password

**Expected result:**
- System rejects the login attempt.
- An appropriate error message is displayed.
- User is not redirected to the dashboard.

## Test: Empty fields

**Input:**
- Email: Empty
- Password: Empty

**Expected result:**
- System does not allow login with empty required fields.
- Appropriate validation messages are displayed.
- User remains on the login page.