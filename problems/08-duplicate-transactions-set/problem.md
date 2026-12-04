# Duplicate transaction detection with Set

- **Status:** Discussed
- **DSA / concepts:** Set, hashing, C++ unordered_set

## Scenario

A payment report sums transactions. Duplicate transaction IDs must only contribute once.

## Application flow

Controller → payment service → total-calculation helper

## Bug report

The helper adds every transaction amount, including repeated transaction IDs.

## Expected behaviour

Count the first occurrence of each transaction ID only.

## Files to inspect

`paymentController.js`, `paymentService.js`, `calculateTotal.js`, and payment tests.

## Learning objective

Use a Set when you only need to know whether an ID has already appeared. Average lookup/insertion is O(1).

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
