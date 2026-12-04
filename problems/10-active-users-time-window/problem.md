# Unique active users in a time window

- **Status:** Discussed
- **DSA / concepts:** Set, filtering, sliding window, two pointers

## Scenario

Count unique users who were active within the last 300 seconds.

## Application flow

Activity API → activity service → activity helper

## Bug report

The implementation may count old activities or count the same user multiple times.

## Expected behaviour

Count each user once when the activity timestamp is within the inclusive 300-second window and is not in the future.

## Files to inspect

`activityController.js`, `activityService.js`, activity helper, and tests.

## Learning objective

For unsorted input, filter by time and use a Set for unique users. For sorted input and more complex window processing, a two-pointer approach may be useful.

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
