# Order input validation

- **Status:** Discussed
- **DSA / concepts:** Conditions, validation, edge cases

## Scenario

The order endpoint accepts a zero or negative price or quantity.

## Application flow

Controller receives request → service validates → model creates order

## Bug report

Invalid values are not rejected before order creation.

## Expected behaviour

Price and quantity must both be positive numbers.

## Files to inspect

`orderController.js`, `orderService.js`, and order tests.

## Learning objective

Validate untrusted input before performing database writes.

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
