# Suspicious duplicate transactions with Map

- **Status:** Discussed
- **DSA / concepts:** Map, key-value storage, C++ unordered_map

## Scenario

A transaction ID may appear more than once. An identical repeated amount is a duplicate, but a different amount for the same ID should be flagged as suspicious.

## Application flow

Payment service → transaction validation helper → report or alert

## Bug report

A Set can tell whether an ID was seen, but it cannot remember the earlier amount for comparison.

## Expected behaviour

Store transaction ID → first amount in a Map. Ignore identical repeats and report conflicting amounts.

## Files to inspect

`paymentService.js`, transaction helper, and payment tests.

## Learning objective

Use Map when you need associated data, not just membership. This is analogous to `unordered_map<int, int>` in C++.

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
