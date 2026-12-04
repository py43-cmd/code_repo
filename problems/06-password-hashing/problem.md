# Plaintext password storage

- **Status:** Discussed
- **DSA / concepts:** Password hashing, asynchronous code

## Scenario

The registration service saves the password exactly as received from the request.

## Application flow

Registration request → service → hash password → save user

## Bug report

The raw password is stored in the database.

## Expected behaviour

Hash the password using a password-hashing library such as bcrypt before saving it. Never store plaintext passwords.

## Files to inspect

`userService.js`, `models/User.js`, and registration tests.

## Learning objective

Hashing is one-way; do not confuse it with reversible encryption. In a real application, use an appropriate work factor and handle errors.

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
