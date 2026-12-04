# Duplicate order submission

- **Status:** Pending implementation
- **DSA / concepts:** Frontend loading state, request handling, idempotency

## Scenario

A customer clicks the Place Order button more than once while the first request is still processing. The backend may receive multiple requests.

## Application flow

Button click → frontend request → order route → controller → service → database

## Bug report

The UI does not prevent repeated clicks, and the backend has no duplicate-request protection.

## Expected behaviour

The UI should prevent accidental repeated submission. For robust backend protection, the server should support an idempotency key and safely return the original result for a repeated key.

## Files to inspect

Frontend order form/component, `orderController.js`, `orderService.js`, and API tests.

## Learning objective

A loading state improves the UI, but it alone does not guarantee that duplicate orders cannot be created. Server-side idempotency is a separate protection.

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
