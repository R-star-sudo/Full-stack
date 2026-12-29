# Day 34 — JavaScript Error Handling

## 1. What is an error?

An error is a problem that occurs during program execution. An uncaught error can interrupt normal execution.

```javascript
console.log(username); // ReferenceError: username is not defined
console.log("Program completed"); // Does not execute
```

Not every unexpected value is an exception. For example, `10 / 0` evaluates to `Infinity` in JavaScript; it does not throw an error.

## 2. `try` and `catch`

Use `try` for code that may throw an error and `catch` to handle an error thrown from the associated `try` block.

### Syntax

```javascript
try {
    // Code that might throw an error
} catch (error) {
    // Handle the error
}
```

### Example

```javascript
try {
    console.log(username);
} catch (error) {
    console.log("Something went wrong");
}

console.log("Program completed");
```

Output:

```text
Something went wrong
Program completed
```

The error is caught, so execution continues after the try/catch statement.

### The catch error object

```javascript
try {
    console.log(username);
} catch (error) {
    console.log(error.name);
    console.log(error.message);
}
```

- `error.name` gives the error type.
- `error.message` gives its description.

## 3. `finally`

The `finally` block runs whether the associated `try` block completes normally or throws an error, provided control reaches the try/finally structure.

```javascript
try {
    console.log("Trying operation");
    console.log(username);
} catch (error) {
    console.log("Error occurred");
} finally {
    console.log("Operation finished");
}
```

Output:

```text
Trying operation
Error occurred
Operation finished
```

Common uses include cleanup tasks, closing resources and resetting loading states.

## 4. `throw` — creating your own errors

Use `throw` when you want to raise an error for an invalid condition.

```javascript
const age = 15;

if (age < 18) {
    throw new Error("You must be 18 or older");
}
```

Combine `throw` with `try...catch` to handle the error:

```javascript
try {
    const age = 15;

    if (age < 18) {
        throw new Error("You must be 18 or older");
    }

    console.log("Access granted");
} catch (error) {
    console.log(error.message);
}
```

Output:

```text
You must be 18 or older
```

- `throw` raises an error.
- `catch` handles an error thrown in the associated `try` block.
- `new Error("message")` creates an Error object.

## 5. Common JavaScript error types

| Error | Meaning |
|---|---|
| `SyntaxError` | Invalid JavaScript syntax |
| `ReferenceError` | Accessing an undeclared variable |
| `TypeError` | An operation is used on an incompatible value |
| `RangeError` | A value is outside an allowed range |

Examples (run separately):

```javascript
// ReferenceError
console.log(myVariable);

// TypeError
const number = 10;
number.toUpperCase();

// RangeError
const arr = new Array(-5);
```

Each example throws an error when executed.

## 6. Practical example — bank withdrawal

```javascript
function withdraw(balance, amount) {
    if (amount <= 0) {
        throw new Error("Invalid withdrawal amount");
    }

    if (amount > balance) {
        throw new Error("Insufficient balance");
    }

    return balance - amount;
}

try {
    const remainingBalance = withdraw(5000, 6000);
    console.log("Remaining:", remainingBalance);
} catch (error) {
    console.log("Transaction failed:", error.message);
} finally {
    console.log("Transaction process completed");
}
```

Output:

```text
Transaction failed: Insufficient balance
Transaction process completed
```

The function validates the amount and throws an error instead of returning an invalid balance.

## 7. Important rules

1. `try` contains code that may throw an error.
2. `catch` handles an error thrown in its associated `try` block.
3. `finally` runs whether the associated `try` completes normally or throws, if control reaches it.
4. `throw new Error("message")` creates and throws an error.
5. Avoid empty `catch` blocks because they hide problems.
6. Error handling does not automatically fix the underlying problem.

## 8. Practice challenge

Create:

```text
04-JavaScript/
└── Practice/
    └── 13-Error-Handling.js
```

Starting data:

```javascript
const students = [
    { name: "Amit", marks: 85 },
    { name: "Rahul", marks: 65 },
    { name: "Priya", marks: 92 }
];
```

Tasks:

1. Create `getStudent(name)`.
2. If the student does not exist, throw an error.
3. Create `validateMarks(marks)`.
4. Throw an error if marks are below 0 or above 100.
5. Use `try...catch` to handle errors.
6. Use `finally` to print `"Validation completed"`.

Test these cases:

```javascript
getStudent("Priya");  // Valid
getStudent("Raunak"); // Error

validateMarks(85);  // Valid
validateMarks(120); // Error
validateMarks(-10); // Error
```

## 9. Revision checklist

- [ ] I understand what a runtime error is.
- [ ] I can use `try...catch`.
- [ ] I can read `error.name` and `error.message`.
- [ ] I understand when `finally` executes.
- [ ] I can create and throw custom errors.
- [ ] I can recognize common JavaScript error types.
- [ ] I can validate input and handle invalid cases.
