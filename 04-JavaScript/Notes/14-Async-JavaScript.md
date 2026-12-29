# Day 35 — Asynchronous JavaScript (Callbacks, Promises and async/await)

## 1. Synchronous vs asynchronous JavaScript

### Synchronous

Synchronous code runs one statement at a time, in order. Each statement finishes before the next one runs.

```javascript
console.log("First");
console.log("Second");
console.log("Third");
```

Output:

```text
First
Second
Third
```

### Asynchronous

An asynchronous operation can be started without blocking the rest of the program while it waits for completion.

```javascript
console.log("First");

setTimeout(() => {
    console.log("Second");
}, 2000);

console.log("Third");
```

Output:

```text
First
Third
Second
```

`setTimeout` schedules a callback to run after approximately the specified delay. It does not guarantee exact timing.

## 2. Callbacks

A callback is a function passed to another function so it can be called by that function, often later.

### Synchronous callback

```javascript
function greet(name, callback) {
    console.log("Hello " + name);
    callback();
}

function sayBye() {
    console.log("Goodbye!");
}

greet("Raunak", sayBye);
```

Output:

```text
Hello Raunak
Goodbye!
```

### Asynchronous callback

```javascript
console.log("Start");

setTimeout(() => {
    console.log("Task completed");
}, 2000);

console.log("End");
```

The callback is scheduled to run later.

## 3. Promises

A Promise represents the eventual result of an asynchronous operation.

A Promise has three states:

- **Pending:** the operation has not settled yet.
- **Fulfilled:** the operation completed successfully.
- **Rejected:** the operation failed.

### Creating a Promise

```javascript
const promise = new Promise((resolve, reject) => {
    const success = true;

    if (success) {
        resolve("Operation successful");
    } else {
        reject(new Error("Operation failed"));
    }
});
```

- `resolve(value)` fulfills the Promise with a value.
- `reject(error)` rejects the Promise with a reason, commonly an Error object.

### Consuming a Promise

```javascript
promise
    .then(result => {
        console.log(result);
    })
    .catch(error => {
        console.log(error.message);
    });
```

- `.then()` handles fulfillment.
- `.catch()` handles rejection.
- Both return Promises, so they can be chained.

### Using `.finally()`

```javascript
promise
    .then(result => console.log(result))
    .catch(error => console.log(error.message))
    .finally(() => console.log("Process completed"));
```

`.finally()` runs when the Promise settles, whether fulfilled or rejected.

## 4. Promise with `setTimeout`

This example simulates an operation that takes about two seconds.

```javascript
function fetchData() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("Data received successfully");
        }, 2000);
    });
}

fetchData()
    .then(data => console.log(data))
    .catch(error => console.log(error.message));
```

Flow:

1. `fetchData()` returns a Promise immediately.
2. `setTimeout()` schedules the callback.
3. After the delay, `resolve()` fulfills the Promise.
4. The `.then()` handler receives the resolved value.

## 5. `async` and `await`

`async/await` is syntax for working with Promises in a more sequential, readable style.

### `async`

An `async` function always returns a Promise.

```javascript
async function greet() {
    return "Hello Raunak";
}

greet().then(result => console.log(result));
```

The returned string is wrapped in a fulfilled Promise.

### `await`

`await` pauses the current async function until the awaited Promise settles. It does not block the entire JavaScript program.

```javascript
function fetchData() {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve("Data received");
        }, 2000);
    });
}

async function displayData() {
    console.log("Fetching...");

    const result = await fetchData();

    console.log(result);
}

displayData();
```

Output:

```text
Fetching...
Data received
```

## 6. Error handling with async/await

Use `try...catch` to handle a rejected Promise or an error thrown while running the async function.

```javascript
function fetchData() {
    return new Promise((resolve, reject) => {
        reject(new Error("Server unavailable"));
    });
}

async function displayData() {
    try {
        const result = await fetchData();
        console.log(result);
    } catch (error) {
        console.log(error.message);
    } finally {
        console.log("Request completed");
    }
}

displayData();
```

Output:

```text
Server unavailable
Request completed
```

## 7. Callbacks vs Promises vs async/await

| Feature | Callback | Promise | async/await |
|---|---|---|---|
| Purpose | Pass a function to run later | Represents a future result | Syntax for working with Promises |
| Error handling | Depends on callback convention | `.catch()` | `try...catch` |
| Readability | Can become nested | Chainable | Often reads sequentially |
| Common use | Event handlers and APIs | Async operations | API and database calls |

`async/await` does not replace Promises; it is built on top of them.

## 8. Real-world example — Fetch API

The Fetch API sends HTTP requests and returns a Promise.

```javascript
async function getUsers() {
    try {
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        if (!response.ok) {
            throw new Error("Failed to fetch users");
        }

        const users = await response.json();
        console.log(users);
    } catch (error) {
        console.log(error.message);
    }
}

getUsers();
```

Flow:

1. `fetch()` sends the HTTP request and returns a Promise.
2. `await` waits for the response.
3. `response.ok` checks whether the HTTP status is in the successful range.
4. `response.json()` asynchronously reads and parses the response body.
5. `catch` handles network errors and errors explicitly thrown in the `try` block.

**Important:** Fetch normally does not reject just because the server returns an HTTP error status such as 404 or 500. Check `response.ok` when you need to treat those statuses as errors.

## 9. Practice challenge

Create:

```text
04-JavaScript/
└── Practice/
    └── 14-Async-JavaScript.js
```

### Task 1 — Create a Promise

Create a function `checkResult(marks)`:

- Fulfill the Promise if marks are 40 or more.
- Reject the Promise if marks are below 40.

### Task 2 — Handle the Promise

Use `.then()` and `.catch()` to display the result.

### Task 3 — Use async/await

Create an asynchronous function `displayResult()` that calls `checkResult()` using `await`. Handle errors using `try...catch`.

### Task 4 — Predict the output

```javascript
console.log("A");

setTimeout(() => {
    console.log("B");
}, 0);

Promise.resolve().then(() => {
    console.log("C");
});

console.log("D");
```

Predict the exact output order. Consider synchronous code, Promise microtasks and timer callbacks.

## 10. Revision checklist

- [ ] I can distinguish synchronous and asynchronous execution.
- [ ] I understand what a callback is.
- [ ] I know the three Promise states.
- [ ] I can create a Promise using `resolve` and `reject`.
- [ ] I can handle a Promise with `.then()`, `.catch()` and `.finally()`.
- [ ] I understand what `async` and `await` do.
- [ ] I can handle rejected Promises with `try...catch`.
- [ ] I can make a request using Fetch and check `response.ok`.
- [ ] I understand that `async/await` works with Promises.
