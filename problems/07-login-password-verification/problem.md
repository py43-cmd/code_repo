# Login password verification

- **Status:** Discussed
- **DSA / concepts:** Hash verification, authentication flow

## Scenario

During login, the application needs to verify the password entered by the user against the password hash stored during registration.

## Application flow

Login request → find user by email → bcrypt.compare(enteredPassword, storedHash) → allow or reject login

## Bug report

Comparing the entered password directly with the stored hash will not work.

## Expected behaviour

Use `bcrypt.compare(enteredPassword, storedHash)` and reject the login if it returns false.

## Files to inspect

`authController.js`, `authService.js`, `User.js`, and login tests.

## Learning objective

Do not hash the entered password again and compare strings; password-hashing algorithms use salts. Use the library's compare/verify function.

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
