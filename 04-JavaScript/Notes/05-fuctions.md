Three ways to create functions
Function declaration
function add(a, b) {
    return a + b;
}

Function expression
const add = function(a, b) {
    return a + b;
};

Arrow function
const add = (a, b) => a + b;
synatax->dataType variable_name=(parameters)=> function task
All three perform the same calculation in this example.

Arrow functions are particularly common in React and modern JavaScript.

 Default parameters
function greet(name = "Guest") {
    console.log(`Hello ${name}`);
}

greet("Raunak");
greet();

Callback functions
A callback is a function passed as an argument to another function.
function add(a, b) {
    return a + b;
}

function multiply(a, b) {
    return a * b;
}

function calculate(a, b, operation) {
    return operation(a, b);
}

console.log(calculate(10, 5, add));
console.log(calculate(10, 5, multiply));
## arrow function syntax
const functionName = (parameters) => {
    // Function body
    return result;
}; if you are not using curly brackets then no need to use return statement.
# JavaScript Functions

## Function Declaration
```javascript
function add(a, b) {
    return a + b;
}
```

## Arrow Function
```javascript
const add = (a, b) => a + b;
```

## Callback
A function passed as an argument to another
function.

## Higher-Order Function
A function that accepts or returns a function.

```javascript
function calculate(a, b, operation) {
    return operation(a, b);
}
```

## Function Reference
- add: Reference to a function.
- add(): Executes the function.

## Default Parameters
Activated when an argument is missing or
undefined, but not when it is null.

## Important Rules
- JavaScript uses =>, not ->.
- return sends a value back to the caller.
- console.log only displays a value.
- Give each function a clear responsibility.

## My Mistakes
- Confused Java and JavaScript arrow syntax.
- Misunderstood default parameters.
- Returned incorrect values from functions.

## Assessment
Initial practical: 5/10
Callback retest: 10/10