# Day 36 — JavaScript Event Loop

## 1. Why the Event Loop matters

JavaScript executes one piece of JavaScript code at a time. The Event Loop coordinates synchronous code and asynchronous callbacks so that JavaScript can continue working without waiting for every asynchronous operation to finish.

The key components are:

1. **Call Stack** — keeps track of functions currently executing.
2. **Web APIs** — browser-provided facilities that handle operations such as timers and browser events.
3. **Microtask Queue** — holds Promise reaction callbacks and other microtasks.
4. **Task Queue** — holds tasks such as timer callbacks.
5. **Event Loop** — coordinates when queued work can run.

> In Node.js, the runtime has its own event-loop implementation and APIs. The browser model is a useful starting point, but the details are not identical.

## 2. Call Stack

The Call Stack tracks function calls. A function is pushed onto the stack when it starts and popped when it finishes.

```javascript
function first() {
    second();
    console.log("First");
}

function second() {
    console.log("Second");
}

first();
```

Output:

```text
Second
First
```

Execution:
1. `first()` is called and pushed onto the stack.
2. `second()` is called and pushed on top of `first()`.
3. `second()` prints `Second` and finishes.
4. `second()` is popped from the stack.
5. `first()` prints `First` and finishes.
6. `first()` is popped from the stack.

## 3. Asynchronous work and `setTimeout`

```javascript
console.log("Start");

setTimeout(() => {
    console.log("Timer");
}, 2000);

console.log("End");
```

Output:

```text
Start
End
Timer
```

What happens:
1. `Start` is printed.
2. The browser registers the timer.
3. JavaScript continues; `End` is printed.
4. When the timer's delay has elapsed, its callback becomes eligible to run as a task.
5. The callback runs when the Call Stack is clear and the runtime can process that task.

**Important:** The delay in `setTimeout` is a minimum delay, not a guarantee that the callback runs at exactly that time. `setTimeout(callback, 0)` does not execute the callback immediately.

## 4. Microtask Queue vs Task Queue

### Microtasks

Common examples:
- Promise `.then()`, `.catch()` and `.finally()` reaction callbacks.
- `queueMicrotask()` callbacks.

### Tasks

Common examples:
- `setTimeout()` callbacks.
- `setInterval()` callbacks.
- Many browser event callbacks.

After the current synchronous JavaScript finishes, the runtime processes the microtask queue before moving on to another task. In the browser, microtasks are drained until the queue is empty, including microtasks added by other microtasks.

| Microtask Queue | Task Queue |
|---|---|
| Promise reaction callbacks | `setTimeout` callbacks |
| `queueMicrotask()` | `setInterval` callbacks |
| Processed before the next task | Processed after the microtask checkpoint |

## 5. Event Loop example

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

Output:

```text
A
D
C
B
```

Why:
1. `A` runs synchronously.
2. The timer callback is scheduled as a task.
3. The Promise callback is queued as a microtask.
4. `D` runs synchronously.
5. Synchronous execution finishes.
6. The Promise microtask runs and prints `C`.
7. The timer task runs and prints `B`.

**Rule to remember:** Synchronous code first → microtasks → next task.

## 6. Another example with multiple callbacks

```javascript
console.log("1");

setTimeout(() => {
    console.log("2");
}, 0);

Promise.resolve().then(() => {
    console.log("3");
});

Promise.resolve().then(() => {
    console.log("4");
});

console.log("5");
```

Output:

```text
1
5
3
4
2
```

Both Promise callbacks are microtasks. They run in the order they were queued, before the timer task.

## 7. Practice challenge

Create `04-JavaScript/Practice/15-Event-Loop.js`.

Predict the output before running this code:

```javascript
console.log("College");

setTimeout(() => {
    console.log("Assignment");
}, 0);

Promise.resolve().then(() => {
    console.log("JavaScript");
});

console.log("Practice");

setTimeout(() => {
    console.log("DSA");
}, 0);

Promise.resolve().then(() => {
    console.log("React");
});
```

Tasks:
1. Write the exact output order.
2. Explain why Promise callbacks execute before timer callbacks.
3. Explain what happens to the Call Stack before queued callbacks execute.

## 8. Common mistakes

- Thinking `setTimeout(..., 0)` runs immediately.
- Thinking asynchronous callbacks interrupt currently executing synchronous code.
- Confusing the Call Stack with the task queue.
- Assuming every asynchronous API uses the same queue.
- Forgetting that Promise callbacks are microtasks and generally run before the next timer task.

## 9. Quick revision

- **Call Stack:** Executes the currently running JavaScript functions.
- **Web APIs:** Browser facilities that handle asynchronous operations such as timers.
- **Microtask Queue:** Holds Promise reactions and `queueMicrotask()` callbacks.
- **Task Queue:** Holds tasks such as timer callbacks.
- **Event Loop:** Coordinates execution of queued work when JavaScript can run it.
- **Typical order:** Synchronous code → microtasks → next task.

## 10. Checklist

- [ ] I can explain the Call Stack.
- [ ] I can explain what `setTimeout` does.
- [ ] I can distinguish microtasks from tasks.
- [ ] I can predict the order of Promise and timer callbacks.
- [ ] I can explain why a zero-delay timer is not immediate.
