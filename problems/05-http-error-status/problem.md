# Incorrect HTTP error status

- **Status:** Discussed
- **DSA / concepts:** Error handling, HTTP status codes

## Scenario

The registration service reports that an email already exists, but the controller returns HTTP 500 for every error.

## Application flow

Service throws an error → controller catch block → HTTP response

## Bug report

The controller treats a known client conflict as an internal server error.

## Expected behaviour

Return HTTP 409 for duplicate email; reserve HTTP 500 for unexpected server errors.

## Files to inspect

`userController.js`, `userService.js`, and controller tests.

## Learning objective

Map known application errors to appropriate HTTP responses without hiding unexpected failures.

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
