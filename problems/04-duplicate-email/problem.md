# Duplicate email registration

- **Status:** Discussed
- **DSA / concepts:** Database lookup, Map-like key reasoning, conditional logic

## Scenario

A registration test creates a user with an email, then submits another registration request with the same email. The application creates a duplicate user.

## Application flow

POST /register → user route → controller → user service → User model/database

## Bug report

The service creates the user without checking whether the email already exists.

## Expected behaviour

Look up the email before creating the user. If it already exists, report a conflict.

## Files to inspect

`userRoutes.js`, `userController.js`, `userService.js`, `models/User.js`, and registration tests.

## Learning objective

The service owns the registration business rule and database lookup. A database unique index is also important for production safety.

## Your attempt

Before reading `solution.js`, write down:
1. Which file do you think owns the bug?
2. What is the root cause?
3. What is the smallest safe fix?
4. Which edge cases should be tested?
5. What are the time and space complexities?

## Notes

- **My original approach:**
- **Root cause found:**
- **Files changed:**
- **Tests run:**
- **What I learned:**
