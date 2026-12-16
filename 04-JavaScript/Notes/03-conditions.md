# JavaScript Conditional Statements

## Concepts
- if: Executes when a condition is truthy.
- else: Executes when the if condition is falsy.
- else if: Checks alternative conditions.
- switch: Compares against specific values.
- break: Prevents switch fall-through.

## Important Rules
- Order of conditions matters.
- Validate inputs before processing.
- Prefer strict equality (=== and !==).
- Printing a calculation does not update a variable.

## Input Validation
```javascript
if (!Number.isFinite(amount) || amount <= 0)
```

## Updating Variables
```javascript
balance -= amount;
```

## My Mistakes
1. Did not validate invalid numbers.
2. Incorrect order of conditions.
3. Printed remaining balance without updating it.

## Practical Project
ATM Simulator

Score: 8/10