# Incorrect order total

- **Status:** Discussed
- **DSA / concepts:** Arithmetic, execution flow, service-layer debugging

## Scenario

An e-commerce API creates an order. The order stores the unit price as the total, even when the customer orders multiple units.

## Application flow

Route → controller → order service → Order model/database

## Bug report

The service assigns `total` from `price` instead of multiplying the unit price by quantity.

## Expected behaviour

For price 500 and quantity 2, total must be 1000.

## Files to inspect

`orderController.js`, `orderService.js`, `Order.js`, and the order tests.

## Learning objective

Trace the request to the service that calculates and persists the total.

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
