# Code Repo OA Practice

A hands-on collection of repository-based debugging challenges, code-comprehension exercises, DSA applications, and test-driven fixes for software engineering OA preparation.

## Goals

- Understand unfamiliar repositories and trace request execution.
- Locate bugs across routes, controllers, services, models, and utilities.
- Connect JavaScript implementation choices with C++ DSA concepts.
- Practise debugging, edge cases, testing, and time complexity.
- Build a consistent record of solved and pending exercises.

## Tech

- JavaScript (Node.js)
- Node.js built-in test runner (`node:test`)
- C++ concept comparisons in the learning notes

No third-party dependencies are required for the starter exercises.

## Repository structure

```text
code-repo-oa-practice/
├── README.md
├── PROGRESS.md
├── DAILY-PRACTICE.md
├── CONTRIBUTING.md
├── package.json
├── .gitignore
└── problems/
    ├── 01-order-total/
    ├── 02-order-validation/
    ├── 03-duplicate-order-submission/
    ├── 04-duplicate-email/
    ├── 05-http-error-status/
    ├── 06-password-hashing/
    ├── 07-login-password-verification/
    ├── 08-duplicate-transactions-set/
    ├── 09-suspicious-transactions-map/
    └── 10-active-users-time-window/
```

Each problem folder contains:
- `problem.md`: scenario, requirements, files to inspect, and learning points.
- `solution.js`: isolated reference implementation or a clearly marked pending stub.
- `solution.test.js`: executable tests where an implementation is available.

## Run the tests

Install Node.js, open a terminal in this repository, then run:

```bash
npm test
```

Run one exercise:

```bash
node --test problems/01-order-total/solution.test.js
```

## How to practise

1. Read `problem.md` before opening `solution.js`.
2. Explain the execution flow in your own words.
3. Identify the root cause before changing code.
4. Write or update tests for normal and edge cases.
5. Implement the smallest correct fix.
6. Record your own attempt and mistakes in `PROGRESS.md`.
7. Revisit problems marked `Needs revision`.

**Important:** Some folders contain reference implementations for issues already discussed. For fresh practice, hide `solution.js` until you have attempted the problem.

## JavaScript ↔ C++ quick mapping

| JavaScript | C++ | Common use |
|---|---|---|
| `Set` | `unordered_set` | Track unique values |
| `Map` | `unordered_map` | Store key-value associations |
| `Array` | `vector` | Ordered collection |
| `array.sort()` | `sort()` | Sorting |
| `for...of` | range-based `for` | Iteration |

## Progress

See [PROGRESS.md](./PROGRESS.md) for the current exercise status.
# code_repo
